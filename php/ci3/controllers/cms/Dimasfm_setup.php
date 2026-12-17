<?php
defined('BASEPATH') OR exit('No direct script access allowed');

#[\AllowDynamicProperties]
class Dimasfm_setup extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->library('DimasFMCore');

        if (!$this->_is_admin()) {
            show_error('Akses ditolak. Halaman Setup DimasFM hanya untuk Administrator / root.', 403);
        }
    }

    public function index()
    {
        $uploadsDir = rtrim(FCPATH, '/\\') . '/uploads';
        $tableExists = $this->db->table_exists('cms_dimasfm_role_policy');
        $roles = $this->db->select('id_role, nama_role')->from('ref_role')->order_by('id_role', 'ASC')->get()->result();

        $policies = [];
        if ($tableExists) {
            $rows = $this->db->get('cms_dimasfm_role_policy')->result();
            foreach ($rows as $r) {
                $policies[(int)$r->id_role] = $r;
            }
        }

        $data = [
            'title' => '<i class="fa fa-folder-open"></i> &nbsp; Pengaturan DimasMCE &amp; DimasFM',
            'breadcrumb' => ['' => 'Manajemen', 'cms/dimasfm_setup' => 'DimasMCE & DimasFM'],
            'content' => 'cms/dimasfm_setup_view',
            'php_version' => PHP_VERSION,
            'has_gd' => function_exists('imagecreatetruecolor'),
            'has_fileinfo' => function_exists('finfo_open'),
            'has_htaccess' => file_exists($uploadsDir . '/.htaccess'),
            'table_exists' => $tableExists,
            'roles' => $roles,
            'policies' => $policies,
            'flash_ok' => $this->session->flashdata('dimasfm_ok'),
            'flash_err' => $this->session->flashdata('dimasfm_err'),
        ];

        $this->load->view('home', $data);
    }

    /**
     * Auto-Install 1 klik: buat tabel cms_dimasfm_role_policy, seed role default, dan pasang .htaccess hardening.
     */
    public function install()
    {
        if (strtoupper($this->input->method()) !== 'POST') {
            redirect('cms/dimasfm_setup');
        }

        $sql = "CREATE TABLE IF NOT EXISTS `cms_dimasfm_role_policy` (
            `id_policy` INT(11) NOT NULL AUTO_INCREMENT,
            `id_role` INT(11) NOT NULL,
            `ui_mode` VARCHAR(20) NOT NULL DEFAULT 'compact',
            `scope_type` VARCHAR(20) NOT NULL DEFAULT 'fixed_folder',
            `base_folder` VARCHAR(150) NOT NULL DEFAULT 'media',
            `can_upload` TINYINT(1) NOT NULL DEFAULT 1,
            `can_mkdir` TINYINT(1) NOT NULL DEFAULT 0,
            `can_delete` TINYINT(1) NOT NULL DEFAULT 0,
            `allowed_types` VARCHAR(50) NOT NULL DEFAULT 'image',
            `max_file_size_kb` INT(11) NOT NULL DEFAULT 2048,
            `updated_at` DATETIME NULL,
            PRIMARY KEY (`id_policy`),
            UNIQUE KEY `uniq_role` (`id_role`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;";

        $this->db->query($sql);

        // Seed default untuk semua role yang ada di ref_role
        $roles = $this->db->select('id_role, nama_role')->from('ref_role')->get()->result();
        foreach ($roles as $r) {
            $id_role = (int)$r->id_role;
            $exists = $this->db->get_where('cms_dimasfm_role_policy', ['id_role' => $id_role])->row();
            if ($exists) continue;

            $isAdmin = ($id_role === 3 || stripos((string)$r->nama_role, 'administrator') !== false);
            $isOpd = (stripos((string)$r->nama_role, 'operator') !== false);

            $this->db->insert('cms_dimasfm_role_policy', [
                'id_role' => $id_role,
                'ui_mode' => $isAdmin ? 'full' : ($isOpd ? 'scoped' : 'compact'),
                'scope_type' => $isAdmin ? 'all' : ($isOpd ? 'by_unit' : 'fixed_folder'),
                'base_folder' => $isAdmin ? '' : ($isOpd ? 'unit' : 'berita'),
                'can_upload' => 1,
                'can_mkdir' => ($isAdmin || $isOpd) ? 1 : 0,
                'can_delete' => ($isAdmin || $isOpd) ? 1 : 0,
                'allowed_types' => $isAdmin ? 'image,document' : 'image',
                'max_file_size_kb' => $isAdmin ? 5120 : 2048,
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        // Pastikan .htaccess anti-PHP terpasang di uploads/
        DimasFMCore::ensureHtaccess(rtrim(FCPATH, '/\\') . '/uploads');

        $this->session->set_flashdata('dimasfm_ok', 'Inisialisasi DimasFM berhasil! Tabel policy dan proteksi .htaccess sudah aktif.');
        redirect('cms/dimasfm_setup');
    }

    /**
     * Simpan perubahan aturan 1 role langsung dari web admin.
     */
    public function save_policy()
    {
        if (strtoupper($this->input->method()) !== 'POST' || !$this->db->table_exists('cms_dimasfm_role_policy')) {
            redirect('cms/dimasfm_setup');
        }

        $id_role = (int)$this->input->post('id_role');
        $ui_mode = in_array($this->input->post('ui_mode'), ['full', 'scoped', 'compact'], true)
            ? $this->input->post('ui_mode') : 'compact';
        $scope_type = in_array($this->input->post('scope_type'), ['all', 'by_unit', 'fixed_folder'], true)
            ? $this->input->post('scope_type') : 'fixed_folder';
        $base_folder = preg_replace('/[^a-zA-Z0-9_\/-]/', '', trim((string)$this->input->post('base_folder'), '/'));
        $allowed_types = in_array($this->input->post('allowed_types'), ['image', 'document', 'image,document'], true)
            ? $this->input->post('allowed_types') : 'image';
        $max_kb = max(128, min(20480, (int)$this->input->post('max_file_size_kb')));

        $payload = [
            'id_role' => $id_role,
            'ui_mode' => $ui_mode,
            'scope_type' => $scope_type,
            'base_folder' => $base_folder,
            'can_upload' => $this->input->post('can_upload') ? 1 : 0,
            'can_mkdir' => $this->input->post('can_mkdir') ? 1 : 0,
            'can_delete' => $this->input->post('can_delete') ? 1 : 0,
            'allowed_types' => $allowed_types,
            'max_file_size_kb' => $max_kb,
            'updated_at' => date('Y-m-d H:i:s'),
        ];

        $exists = $this->db->get_where('cms_dimasfm_role_policy', ['id_role' => $id_role])->row();
        if ($exists) {
            $this->db->where('id_role', $id_role)->update('cms_dimasfm_role_policy', $payload);
        } else {
            $this->db->insert('cms_dimasfm_role_policy', $payload);
        }

        $this->session->set_flashdata('dimasfm_ok', 'Aturan role #' . $id_role . ' berhasil disimpan.');
        redirect('cms/dimasfm_setup');
    }

    private function _is_admin()
    {
        $log = $this->session->userdata('login_state');
        if ($log === 'root') return true;
        if (empty($log)) return false;

        $id_pegawai = (int)$this->session->userdata('id_pegawai');
        $isAdmin = $this->db->where(['id_pegawai' => $id_pegawai, 'id_role' => 3])
            ->count_all_results('pegawai_role');
        return $isAdmin > 0;
    }
}
