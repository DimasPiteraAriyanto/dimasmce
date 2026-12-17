<?php
defined('BASEPATH') OR exit('No direct script access allowed');

/**
 * Helper DimasMCE — Pengganti aman untuk tinymce_helper.php
 */

if (!function_exists('dimasmce_assets')) {
    function dimasmce_assets($asset_path = 'assets/dimasmce')
    {
        $css = base_url(rtrim($asset_path, '/') . '/dimasmce.min.css');
        $js = base_url(rtrim($asset_path, '/') . '/dimasmce.min.js');
        return '<link rel="stylesheet" href="' . htmlspecialchars($css, ENT_QUOTES, 'UTF-8') . '">' . "\n"
            . '<script src="' . htmlspecialchars($js, ENT_QUOTES, 'UTF-8') . '"></script>';
    }
}

if (!function_exists('dimasmce_init')) {
    function dimasmce_init($selector = '.textarea', $height = 400, $options = [])
    {
        $CI =& get_instance();
        $csrf_name = '';
        $csrf_hash = '';
        if ($CI->config->item('csrf_protection')) {
            $csrf_name = $CI->security->get_csrf_token_name();
            $csrf_hash = $CI->security->get_csrf_hash();
        }

        $cfg = array_merge([
            'selector' => $selector,
            'height' => (int)$height,
            'fileManagerUrl' => site_url('cms/dimasfm'),
            'csrfName' => $csrf_name,
            'csrfHash' => $csrf_hash,
            'sanitize' => true,
        ], $options);

        return '<script>document.addEventListener("DOMContentLoaded",function(){if(window.DimasMCE){DimasMCE.init('
            . json_encode($cfg, JSON_UNESCAPED_SLASHES)
            . ');}});</script>';
    }
}
