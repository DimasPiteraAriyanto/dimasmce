<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/**
 * DimasFMCore — Framework-Agnostic Secure File Manager Engine (PHP 8+)
 *
 * Fitur keamanan:
 * - Anti-Path Traversal (realpath prefix lock, blokir .., null byte, symlink)
 * - Whitelist ekstensi ketat & blokir double extension (.php.jpg)
 * - Validasi MIME & Magic Bytes (finfo + getimagesize)
 * - Image Re-encoding via GD untuk menghancurkan payload PHP di EXIF/chunk
 * - Random safe filename (YYYYMMDD_randomhex.ext)
 */
class DimasFMCore
{
    private $baseDir;
    private $baseUrl;
    private $policy;

    private static $IMAGE_EXTS = ['jpg', 'jpeg', 'png', 'webp'];
    private static $DOC_EXTS = ['pdf', 'docx', 'xlsx', 'pptx'];
    private static $FORBIDDEN_EXTS = [
        'php', 'phtml', 'phar', 'php3', 'php4', 'php5', 'php7', 'php8',
        'shtml', 'cgi', 'pl', 'py', 'sh', 'exe', 'bat', 'cmd', 'js', 'html', 'htm', 'svg', 'htaccess'
    ];

    public function __construct($config = [])
    {
        if (!empty($config)) {
            $this->configure($config);
        }
    }

    public function configure($config)
    {
        $dir = isset($config['base_dir']) ? $config['base_dir'] : '';
        if ($dir !== '' && !is_dir($dir)) {
            @mkdir($dir, 0755, true);
        }
        $real = $dir !== '' ? realpath($dir) : false;
        if ($real === false) {
            throw new RuntimeException('Direktori root DimasFM tidak valid.');
        }

        $this->baseDir = rtrim(str_replace('\\', '/', $real), '/');
        $this->baseUrl = rtrim((string)($config['base_url'] ?? ''), '/');
        $this->policy = array_merge([
            'ui_mode' => 'compact',
            'root_label' => 'Media Library',
            'can_upload' => false,
            'can_mkdir' => false,
            'can_delete' => false,
            'allowed_types' => ['image'],
            'max_file_size_kb' => 2048,
        ], $config['policy'] ?? []);
    }

    public function getPolicy()
    {
        return $this->policy;
    }

    /**
     * Validasi & resolve path relatif agar selalu terkunci di dalam $this->baseDir.
     */
    public function resolveSafePath($relativePath = '', $mustExist = true)
    {
        $relativePath = (string)$relativePath;
        if (strpos($relativePath, "\0") !== false || strpos($relativePath, '\\') !== false) {
            throw new RuntimeException('Path tidak valid.');
        }

        $segments = array_filter(explode('/', trim($relativePath, '/')), function ($s) {
            return $s !== '' && $s !== '.';
        });

        foreach ($segments as $seg) {
            if ($seg === '..' || !preg_match('/^[a-zA-Z0-9._-]+$/', $seg)) {
                throw new RuntimeException('Karakter path tidak diizinkan (anti-path traversal).');
            }
        }

        $cleanRel = implode('/', $segments);
        $target = $cleanRel === '' ? $this->baseDir : $this->baseDir . '/' . $cleanRel;

        if ($mustExist) {
            $realTarget = realpath($target);
            if ($realTarget === false) {
                throw new RuntimeException('Path tidak ditemukan.');
            }
            $realTarget = rtrim(str_replace('\\', '/', $realTarget), '/');
            if ($realTarget !== $this->baseDir && strpos($realTarget, $this->baseDir . '/') !== 0) {
                throw new RuntimeException('Akses di luar direktori yang diizinkan ditolak.');
            }
            if (is_link($realTarget)) {
                throw new RuntimeException('Symlink tidak diizinkan.');
            }
            return [$realTarget, $cleanRel];
        }

        // Untuk target baru (upload/mkdir), pastikan parent-nya valid
        $parentRel = count($segments) > 1 ? implode('/', array_slice($segments, 0, -1)) : '';
        $this->resolveSafePath($parentRel, true);
        return [$target, $cleanRel];
    }

    public function listDir($relativeDir = '', $filterType = 'all', $query = '')
    {
        list($absDir, $cleanRel) = $this->resolveSafePath($relativeDir, true);
        if (!is_dir($absDir)) {
            throw new RuntimeException('Target bukan direktori.');
        }

        $entries = @scandir($absDir);
        if ($entries === false) {
            throw new RuntimeException('Gagal membaca direktori.');
        }

        $qLower = strtolower(trim((string)$query));
        $dirs = [];
        $files = [];

        foreach ($entries as $name) {
            if ($name === '.' || $name === '..' || $name === '.htaccess' || $name === 'index.html') {
                continue;
            }
            if ($qLower !== '' && strpos(strtolower($name), $qLower) === false) {
                continue;
            }

            $full = $absDir . '/' . $name;
            if (is_link($full)) {
                continue;
            }

            $itemRel = $cleanRel === '' ? $name : $cleanRel . '/' . $name;
            if (is_dir($full)) {
                $dirs[] = [
                    'name' => $name,
                    'path' => $itemRel,
                    'is_dir' => true,
                    'is_image' => false,
                    'url' => '',
                    'size_human' => '',
                ];
            } elseif (is_file($full)) {
                $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
                $isImage = in_array($ext, self::$IMAGE_EXTS, true);
                $isDoc = in_array($ext, self::$DOC_EXTS, true);
                if (!$isImage && !$isDoc) {
                    continue;
                }
                if ($filterType === 'image' && !$isImage) {
                    continue;
                }
                if ($filterType === 'document' && !$isDoc) {
                    continue;
                }

                $size = (int)@filesize($full);
                $files[] = [
                    'name' => $name,
                    'path' => $itemRel,
                    'is_dir' => false,
                    'is_image' => $isImage,
                    'url' => $this->baseUrl . '/' . implode('/', array_map('rawurlencode', explode('/', $itemRel))),
                    'size' => $size,
                    'size_human' => $this->formatBytes($size),
                ];
            }
        }

        return array_merge($dirs, $files);
    }

    public function makeDir($relativeDir, $folderName)
    {
        if (empty($this->policy['can_mkdir'])) {
            throw new RuntimeException('Role Anda tidak memiliki izin membuat folder.');
        }
        $folderName = trim((string)$folderName);
        if (!preg_match('/^[a-zA-Z0-9_-]{1,50}$/', $folderName)) {
            throw new RuntimeException('Nama folder hanya boleh berisi huruf, angka, - dan _ (maks 50 karakter).');
        }

        $targetRel = trim($relativeDir, '/') === '' ? $folderName : trim($relativeDir, '/') . '/' . $folderName;
        list($absTarget, $cleanRel) = $this->resolveSafePath($targetRel, false);

        if (file_exists($absTarget)) {
            throw new RuntimeException('Folder sudah ada.');
        }
        if (!@mkdir($absTarget, 0755, false)) {
            throw new RuntimeException('Gagal membuat folder.');
        }
        return ['path' => $cleanRel, 'name' => $folderName];
    }

    public function deletePath($relativePath)
    {
        if (empty($this->policy['can_delete'])) {
            throw new RuntimeException('Role Anda tidak memiliki izin menghapus file/folder.');
        }
        list($absTarget, $cleanRel) = $this->resolveSafePath($relativePath, true);
        if ($cleanRel === '' || $absTarget === $this->baseDir) {
            throw new RuntimeException('Direktori root tidak boleh dihapus.');
        }

        if (is_dir($absTarget)) {
            $children = array_diff(@scandir($absTarget) ?: [], ['.', '..']);
            if (!empty($children)) {
                throw new RuntimeException('Hanya folder kosong yang dapat dihapus.');
            }
            if (!@rmdir($absTarget)) {
                throw new RuntimeException('Gagal menghapus folder.');
            }
        } else {
            if (!@unlink($absTarget)) {
                throw new RuntimeException('Gagal menghapus file.');
            }
        }
        return true;
    }

    public function uploadFile($relativeDir, $file)
    {
        if (empty($this->policy['can_upload'])) {
            throw new RuntimeException('Role Anda tidak memiliki izin mengunggah file.');
        }
        if (!is_array($file) || !isset($file['error']) || $file['error'] !== UPLOAD_ERR_OK) {
            throw new RuntimeException('Upload file gagal atau tidak ada file yang dikirim.');
        }

        $maxBytes = ((int)$this->policy['max_file_size_kb']) * 1024;
        if ((int)$file['size'] <= 0 || (int)$file['size'] > $maxBytes) {
            throw new RuntimeException('Ukuran file melebihi batas maksimal (' . $this->policy['max_file_size_kb'] . ' KB).');
        }

        $origName = (string)($file['name'] ?? '');
        $parts = explode('.', strtolower($origName));
        if (count($parts) < 2) {
            throw new RuntimeException('File tidak memiliki ekstensi.');
        }

        // Tolak double extension berbahaya seperti shell.php.jpg
        foreach ($parts as $p) {
            if (in_array($p, self::$FORBIDDEN_EXTS, true)) {
                throw new RuntimeException('Ekstensi file dilarang demi keamanan.');
            }
        }

        $ext = end($parts);
        $allowedTypes = is_array($this->policy['allowed_types']) ? $this->policy['allowed_types'] : ['image'];
        $allowedExts = [];
        if (in_array('image', $allowedTypes, true)) {
            $allowedExts = array_merge($allowedExts, self::$IMAGE_EXTS);
        }
        if (in_array('document', $allowedTypes, true)) {
            $allowedExts = array_merge($allowedExts, self::$DOC_EXTS);
        }

        if (!in_array($ext, $allowedExts, true)) {
            throw new RuntimeException('Tipe file .' . $ext . ' tidak diizinkan untuk role Anda.');
        }

        // Validasi MIME dengan finfo
        $tmpPath = $file['tmp_name'];
        $mime = '';
        if (function_exists('finfo_open')) {
            $finfo = finfo_open(FILEINFO_MIME_TYPE);
            $mime = $finfo ? (string)finfo_file($finfo, $tmpPath) : '';
        }

        list($absDir, $cleanRel) = $this->resolveSafePath($relativeDir, true);
        if (!is_dir($absDir)) {
            throw new RuntimeException('Folder tujuan tidak valid.');
        }

        $safeName = date('Ymd_His') . '_' . bin2hex(random_bytes(8)) . '.' . $ext;
        $destPath = $absDir . '/' . $safeName;
        $isImage = in_array($ext, self::$IMAGE_EXTS, true);

        if ($isImage) {
            $imgInfo = @getimagesize($tmpPath);
            $validImageMimes = ['image/jpeg', 'image/png', 'image/webp'];
            if ($imgInfo === false || ($mime !== '' && !in_array($mime, $validImageMimes, true))) {
                throw new RuntimeException('File bukan gambar valid.');
            }
            // Re-encode via GD untuk menghancurkan payload PHP di EXIF/chunk
            $this->reencodeImage($tmpPath, $destPath, $imgInfo['mime']);
        } else {
            if (!@move_uploaded_file($tmpPath, $destPath)) {
                throw new RuntimeException('Gagal menyimpan file dokumen.');
            }
        }

        $itemRel = $cleanRel === '' ? $safeName : $cleanRel . '/' . $safeName;
        return [
            'name' => $safeName,
            'path' => $itemRel,
            'is_image' => $isImage,
            'url' => $this->baseUrl . '/' . implode('/', array_map('rawurlencode', explode('/', $itemRel))),
        ];
    }

    private function reencodeImage($srcPath, $destPath, $mime)
    {
        if (!function_exists('imagecreatetruecolor')) {
            if (!@move_uploaded_file($srcPath, $destPath)) {
                throw new RuntimeException('Gagal menyimpan gambar.');
            }
            return;
        }

        $img = null;
        if ($mime === 'image/jpeg' && function_exists('imagecreatefromjpeg')) {
            $img = @imagecreatefromjpeg($srcPath);
            if ($img) {
                imagejpeg($img, $destPath, 88);
                return;
            }
        } elseif ($mime === 'image/png' && function_exists('imagecreatefrompng')) {
            $img = @imagecreatefrompng($srcPath);
            if ($img) {
                imagesavealpha($img, true);
                imagepng($img, $destPath, 6);
                return;
            }
        } elseif ($mime === 'image/webp' && function_exists('imagecreatefromwebp')) {
            $img = @imagecreatefromwebp($srcPath);
            if ($img) {
                imagewebp($img, $destPath, 88);
                return;
            }
        }

        throw new RuntimeException('Gagal memproses ulang gambar (kemungkinan file rusak atau tidak valid).');
    }

    public static function ensureHtaccess($dir)
    {
        $htPath = rtrim($dir, '/\\') . '/.htaccess';
        $content = "<IfModule mod_php.c>\n    php_flag engine off\n</IfModule>\n"
            . "<IfModule mod_php7.c>\n    php_flag engine off\n</IfModule>\n"
            . "Options -ExecCGI -Indexes\n"
            . "<FilesMatch \"\\.(php|phtml|phar|php3|php4|php5|php7|php8|cgi|pl|py|sh)$\">\n"
            . "    Require all denied\n"
            . "</FilesMatch>\n";
        return @file_put_contents($htPath, $content) !== false;
    }

    private function formatBytes($bytes)
    {
        if ($bytes >= 1048576) return round($bytes / 1048576, 1) . ' MB';
        if ($bytes >= 1024) return round($bytes / 1024, 1) . ' KB';
        return $bytes . ' B';
    }
}
