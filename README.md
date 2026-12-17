# DimasMCE + D'File Manager

**DimasMCE** adalah package *Rich Text Editor* modern berbasis **TipTap/ProseMirror + DOMPurify** yang dilengkapi **D'File Manager (DimasFM)** — *Secure Role-Based File Manager* sebagai pengganti aman untuk TinyMCE + Responsive Filemanager.

---

## Fitur Utama

### 1. DimasMCE (Rich Text Editor)
- **Anti-XSS Bawaan:** Sanitasi ketat menggunakan **DOMPurify** saat *paste* (`transformPastedHTML`), saat render awal, maupun saat mengambil output (`getContent()`).
- **Toolbar Lengkap & Ikon SVG Tajam:**
  - Undo / Redo
  - Format Blok (`Paragraph`, `Heading 1–4`, `Quote`, `Code Block`)
  - **Font Family** & **Font Size** (`12px–32px`)
  - Bold, Italic, Underline, Strikethrough, Subscript (`X₂`), Superscript (`X²`), Text Color, Highlight/Stabilo, Hapus Format
  - Alignment (`Left`, `Center`, `Right`, `Justify`), Bullet List, Numbered List, Garis Horizontal
  - **Modal Link Modern** (URL + validasi protokol aman, Teks Tampilan, opsi `target="_blank"`, tombol Hapus Link)
  - **Sisipkan Gambar & Dokumen** langsung dari **D'File Manager**
  - **Modal Embed Video YouTube** aman (`youtube-nocookie.com` — seluruh `<iframe>` non-YouTube otomatis diblokir)
  - **Tabel** (sisipkan 3×3, tambah baris, tambah kolom, hapus tabel)
  - **Pratinjau (Preview Modal)**, **Source HTML View**, **Fullscreen Mode**, dan **Word & Character Counter** live
- **Anti-Konflik CKEditor Legacy:** Otomatis menonaktifkan `CKEDITOR.disableAutoInline` agar tidak bentrok pada proyek lama.

### 2. D'File Manager (Secure Role-Based File Manager)
- **Zero Standalone Public PHP:** Tidak ada folder `filemanager/*.php` publik; semua request wajib melewati router, session login, RBAC, dan CSRF framework.
- **Role-Based UI & Policy:** Tampilan (`full`, `scoped`, `compact`) dan hak akses (`can_upload`, `can_mkdir`, `can_delete`, tipe file, batas KB, isolasi folder per unit) dapat berbeda untuk setiap role.
- **Pipeline Anti-Web Shell (`DimasFMCore.php`):**
  - Anti-Path Traversal (`realpath()` prefix lock, blokir `..`, `\0`, symlink)
  - Whitelist ekstensi ketat (`jpg`, `jpeg`, `png`, `webp`, `pdf`, `docx`, `xlsx`, `pptx`) & blokir *double extension* (`.php.jpg`, `.phtml`, dll.)
  - Validasi MIME & Magic Bytes (`finfo_file()` + `getimagesize()`)
  - **GD Image Re-encoding** untuk menghancurkan payload PHP tersembunyi di EXIF/chunk
  - **Random Safe Filename** (`YYYYMMDD_His_randomhex.ext`)
  - Helper `.htaccess` hardening (`php_flag engine off`, `Options -ExecCGI -Indexes`)
- **Web-Based Self-Setup:** Halaman setup khusus Admin/`root` dengan **Auto-Install 1 klik** untuk membuat tabel policy dan mengatur aturan setiap role langsung dari browser.

---

## Cara Instalasi

### 1. Via jsDelivr CDN (Paling Cepat — HTML / PHP / CI3)
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/DimasPiteraAriyanto/dimasmce@1.0.0/dist/dimasmce.min.css">
<script src="https://cdn.jsdelivr.net/gh/DimasPiteraAriyanto/dimasmce@1.0.0/dist/dimasmce.min.js"></script>
```

### 2. Via NPM (Laravel / Vite / Modern JS)
```bash
npm install github:DimasPiteraAriyanto/dimasmce
```
```js
import DimasMCE from 'dimasmce';
import 'dimasmce/dist/dimasmce.min.css';

DimasMCE.init({
  selector: '#editor',
  height: 400,
  fileManagerUrl: '/api/dimasfm'
});
```

### 3. Via Composer (PHP 8+ / CodeIgniter / Laravel)
```bash
composer require dimaspiteraariyanto/dimasmce
```
Class `DimasFMCore` otomatis ter-autoload, sedangkan file `dist/` dan adapter CI3 tersedia di `vendor/dimaspiteraariyanto/dimasmce/`.

### 4. Manual / Offline
Download repository/release ZIP, salin `dist/dimasmce.min.js` & `dist/dimasmce.min.css` ke folder publik proyek Anda (misal `assets/dimasmce/`).

---

## Penggunaan Dasar (Frontend)

```html
<form method="post" action="/simpan">
  <textarea id="konten" name="content" class="dimasmce-editor"></textarea>
  <button type="submit">Simpan</button>
</form>

<script>
  DimasMCE.init({
    selector: '.dimasmce-editor',
    height: 400,
    placeholder: 'Tulis konten di sini...',
    fileManagerUrl: '/cms/dimasfm', // opsional; hapus/null jika tanpa File Manager
    csrfName: 'csrf_token',         // opsional jika CSRF aktif
    csrfHash: '...',                // opsional jika CSRF aktif
    sanitize: true
  });
</script>
```

### Opsi Konfigurasi `DimasMCE.init(options)`
| Opsi | Tipe | Default | Keterangan |
|---|---|---|---|
| `selector` | `string \| Element` | `'.textarea'` | Selector CSS atau elemen `<textarea>` target. |
| `height` | `number` | `380` | Tinggi minimum area editor (`px`). |
| `placeholder` | `string` | `'Tulis konten di sini...'` | Teks placeholder saat editor kosong. |
| `fileManagerUrl` | `string \| null` | `null` | Base URL endpoint D'File Manager (`/config`, `/list`, `/upload`, `/mkdir`, `/delete`). |
| `csrfName` / `csrfHash` | `string` | `''` | Nama & nilai CSRF token untuk request `POST` ke D'File Manager. |
| `sanitize` | `boolean` | `true` | Aktifkan sanitasi DOMPurify pada paste & output HTML. |
| `readonly` | `boolean` | `false` | Mode baca saja. |

### API Instance
```js
const editor = DimasMCE.get('#konten');

editor.getContent();              // Ambil HTML bersih (tersanitasi DOMPurify)
editor.setContent('<p>Halo</p>'); // Set konten (otomatis tersanitasi)
editor.insertImage(url, alt);     // Sisipkan gambar (validasi URL aman)
editor.openFileManager('image');  // Buka D'File Manager ('image' | 'document' | 'all')
editor.openPreview();             // Buka modal pratinjau konten
editor.toggleSourceView();        // Toggle mode sumber HTML
editor.toggleFullscreen();        // Toggle mode layar penuh
editor.destroy();                 // Hapus instance & kembalikan <textarea> asli
```

---

## Integrasi CodeIgniter 3 (Plug & Play)

1. **Salin Aset & Adapter:**
   - `dist/dimasmce.min.js` & `dist/dimasmce.min.css` → `assets/dimasmce/`
   - `php/core/DimasFMCore.php` → `application/libraries/DimasFMCore.php`
   - `php/ci3/controllers/cms/Dimasfm.php` → `application/controllers/cms/Dimasfm.php`
   - `php/ci3/controllers/cms/Dimasfm_setup.php` → `application/controllers/cms/Dimasfm_setup.php`
   - `php/ci3/views/cms/dimasfm_setup_view.php` → `application/views/cms/dimasfm_setup_view.php`
   - `php/ci3/helpers/dimasmce_helper.php` → `application/helpers/dimasmce_helper.php`
2. **Jalankan Web-Based Auto-Install:**
   - Login sebagai **Administrator / `root`**.
   - Buka `/cms/dimasfm_setup`.
   - Klik **"Auto-Install Tabel & Proteksi Sekarang"** untuk membuat tabel `cms_dimasfm_role_policy`, mengisi policy default dari `ref_role`, dan memasang proteksi `uploads/.htaccess`.
   - Atur tampilan (`full` / `scoped` / `compact`), scope folder, hak aksi, dan batas ukuran per role langsung dari tab **Aturan Role (RBAC)**.
3. **Panggil di View Form:**
   ```php
   $this->load->helper('dimasmce');
   echo dimasmce_assets();
   echo dimasmce_init('.text-area', 400);
   ```

---

## Penggunaan Backend `DimasFMCore.php` di Framework Lain (Laravel / PHP Native)

`DimasFMCore` tidak bergantung pada CodeIgniter. Anda cukup membuat endpoint `/config`, `/list`, `/upload`, `/mkdir`, `/delete` di controller framework Anda dan meneruskan policy user aktif:

```php
$fm = new DimasFMCore([
    'base_dir' => '/path/to/public/uploads/unit_1',
    'base_url' => 'https://domain.com/uploads/unit_1',
    'policy' => [
        'ui_mode' => 'scoped',          // 'full' | 'scoped' | 'compact'
        'root_label' => 'Media Unit 1',
        'can_upload' => true,
        'can_mkdir' => true,
        'can_delete' => false,
        'allowed_types' => ['image', 'document'],
        'max_file_size_kb' => 2048,
    ],
]);

// Contoh endpoint:
// GET  /list   -> $fm->listDir($_GET['dir'] ?? '', $_GET['type'] ?? 'all', $_GET['q'] ?? '');
// POST /upload -> $fm->uploadFile($_POST['dir'] ?? '', $_FILES['file']);
// POST /mkdir  -> $fm->makeDir($_POST['dir'] ?? '', $_POST['name'] ?? '');
// POST /delete -> $fm->deletePath($_POST['path'] ?? '');
```

---

## Migrasi dari Editor Lama

| Editor Lama | Pengganti di DimasMCE |
|---|---|
| **TinyMCE** (`tinymce.init({ selector: '.text-area' })`) | `DimasMCE.init({ selector: '.text-area', fileManagerUrl: '/cms/dimasfm' })` |
| **CKEditor 4/5** (`CKEDITOR.replace('editor1')`) | `DimasMCE.init({ selector: '#editor1', fileManagerUrl: '/cms/dimasfm' })` |
| **Summernote** (`$('.editor').summernote()`) | `DimasMCE.init({ selector: '.editor', fileManagerUrl: '/cms/dimasfm' })` |

---

## Development & Build dari Source

```bash
npm install
npm run build
```
Output build tersedia di `dist/` (`dimasmce.min.js`, `dimasmce.es.js`, `dimasmce.min.css`).

## Lisensi
MIT License — Copyright (c) Dimas Pitera Ariyanto.
