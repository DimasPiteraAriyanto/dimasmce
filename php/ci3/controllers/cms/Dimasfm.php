<?php
defined('BASEPATH') OR exit('No direct script access allowed');

#[\AllowDynamicProperties]
class Dimasfm extends CI_Controller
{
    private $fm;

    public function __construct()
    {
        parent::__construct();
        $this->load->library('DimasFMCore');

        if (!$this->_is_authenticated()) {
            $this->_json(['status' => false, 'message' => 'Akses ditolak. Silakan login terlebih dahulu.'], 401);
        }

        try {
            $resolved = $this->_resolve_user_policy();
            $this->dimasfmcore->configure($resolved);
            $this->fm = $this->dimasfmcore;
        } catch (Throwable $e) {
            $this->_json(['status' => false, 'message' => $e->getMessage()], 403);
        }
    }

    public function config()
    {
        $this->_json([
            'status' => true,
            'config' => $this->fm->getPolicy(),
        ]);
    }

    public function list()
    {
        try {
            $dir = (string)$this->input->get('dir', TRUE);
            $type = (string)($this->input->get('type', TRUE) ?: 'all');
            $q = (string)$this->input->get('q', TRUE);
            $items = $this->fm->listDir($dir, $type, $q);
            $this->_json(['status' => true, 'items' => $items]);
        } catch (Throwable $e) {
            $this->_json(['status' => false, 'message' => $e->getMessage()], 400);
        }
    }

    public function upload()
    {
        if (strtoupper($this->input->method()) !== 'POST') {
            $this->_json(['status' => false, 'message' => 'Method tidak diizinkan.'], 405);
        }
        try {
            $dir = (string)$this->input->post('dir', TRUE);
            $file = isset($_FILES['file']) ? $_FILES['file'] : null;
            $result = $this->fm->uploadFile($dir, $file);
            $this->_json(['status' => true, 'file' => $result]);
        } catch (Throwable $e) {
            $this->_json(['status' => false, 'message' => $e->getMessage()], 400);
        }
    }

    public function mkdir()
    {
        if (strtoupper($this->input->method()) !== 'POST') {
            $this->_json(['status' => false, 'message' => 'Method tidak diizinkan.'], 405);
        }
        try {
            $dir = (string)$this->input->post('dir', TRUE);
            $name = (string)$this->input->post('name', TRUE);
            $result = $this->fm->makeDir($dir, $name);
            $this->_json(['status' => true, 'folder' => $result]);
        } catch (Throwable $e) {
            $this->_json(['status' => false, 'message' => $e->getMessage()], 400);
        }
    }

    public function delete()
    {
        if (strtoupper($this->input->method()) !== 'POST') {
            $this->_json(['status' => false, 'message' => 'Method tidak diizinkan.'], 405);
        }
        try {
            $path = (string)$this->input->post('path', TRUE);
            $this->fm->deletePath($path);
            $this->_json(['status' => true]);
        } catch (Throwable $e) {
            $this->_json(['status' => false, 'message' => $e->getMessage()], 400);
        }
    }

    private function _is_authenticated()
    {
        $log = $this->session->userdata('login_state');
        return !empty($log);
    }

    /**
     * Resolusi policy berdasarkan session login_state, pegawai_role, ref_role_unit, dan cms_dimasfm_role_policy.
     */
    private function _resolve_user_policy()
    {
        $log = $this->session->userdata('login_state');
        $uploadsRoot = rtrim(FCPATH, '/\\') . '/uploads';
        $uploadsUrl = rtrim(base_url('uploads'), '/');

        // Superadmin / root selalu mendapat mode full
        if ($log === 'root') {
            return [
                'base_dir' => $uploadsRoot,
                'base_url' => $uploadsUrl,
                'policy' => [
                    'ui_mode' => 'full',
                    'root_label' => 'Root Media (Admin)',
                    'can_upload' => true,
                    'can_mkdir' => true,
                    'can_delete' => true,
                    'allowed_types' => ['image', 'document'],
                    'max_file_size_kb' => 5120,
                ],
            ];
        }

        $id_pegawai = (int)$this->session->userdata('id_pegawai');
        $roleRow = $this->db->select('pr.id_role, r.nama_role')
            ->from('pegawai_role pr')
            ->join('ref_role r', 'r.id_role = pr.id_role', 'left')
            ->where('pr.id_pegawai', $id_pegawai)
            ->order_by('pr.id_role', 'ASC')
            ->limit(1)
            ->get()
            ->row();

        $id_role = $roleRow ? (int)$roleRow->id_role : 0;
        $roleName = $roleRow && !empty($roleRow->nama_role) ? $roleRow->nama_role : 'Operator';

        // Cek policy di database jika tabel sudah terpasang
        $policyRow = null;
        if ($id_role > 0 && $this->db->table_exists('cms_dimasfm_role_policy')) {
            $policyRow = $this->db->get_where('cms_dimasfm_role_policy', ['id_role' => $id_role])->row();
        }

        if ($policyRow) {
            $scope = (string)$policyRow->scope_type;
            $subFolder = trim((string)$policyRow->base_folder, '/');
            if ($scope === 'by_unit') {
                $unitRow = $this->db->select('id_unit')->from('ref_role_unit')->where('id_role', $id_role)->limit(1)->get()->row();
                $unitId = $unitRow ? (int)$unitRow->id_unit : $id_role;
                $subFolder = ($subFolder !== '' ? $subFolder . '/' : '') . 'unit_' . $unitId;
            }
            $relSub = $subFolder !== '' ? '/' . $subFolder : '';
            $types = array_filter(array_map('trim', explode(',', (string)$policyRow->allowed_types)));

            return [
                'base_dir' => $uploadsRoot . $relSub,
                'base_url' => $uploadsUrl . $relSub,
                'policy' => [
                    'ui_mode' => (string)$policyRow->ui_mode,
                    'root_label' => $roleName,
                    'can_upload' => (bool)$policyRow->can_upload,
                    'can_mkdir' => (bool)$policyRow->can_mkdir,
                    'can_delete' => (bool)$policyRow->can_delete,
                    'allowed_types' => !empty($types) ? $types : ['image'],
                    'max_file_size_kb' => max(128, (int)$policyRow->max_file_size_kb),
                ],
            ];
        }

        // Fallback default aman jika tabel belum di-install
        $isAdmin = ($id_role === 3);
        return [
            'base_dir' => $isAdmin ? $uploadsRoot : $uploadsRoot . '/media',
            'base_url' => $isAdmin ? $uploadsUrl : $uploadsUrl . '/media',
            'policy' => [
                'ui_mode' => $isAdmin ? 'full' : 'compact',
                'root_label' => $roleName,
                'can_upload' => true,
                'can_mkdir' => $isAdmin,
                'can_delete' => $isAdmin,
                'allowed_types' => $isAdmin ? ['image', 'document'] : ['image'],
                'max_file_size_kb' => $isAdmin ? 5120 : 2048,
            ],
        ];
    }

    private function _json($payload, $statusCode = 200)
    {
        if ($this->config->item('csrf_protection')) {
            $payload['csrf_name'] = $this->security->get_csrf_token_name();
            $payload['csrf_hash'] = $this->security->get_csrf_hash();
        }
        $this->output
            ->set_status_header($statusCode)
            ->set_content_type('application/json', 'utf-8')
            ->set_output(json_encode($payload, JSON_UNESCAPED_SLASHES))
            ->_display();
        exit;
    }
}
