# DimasMCE + DimasFM

**DimasMCE** adalah package *Rich Text Editor* modern berbasis **TipTap/ProseMirror + DOMPurify** yang dilengkapi **DimasFM (Secure Role-Based File Manager)** sebagai pengganti aman untuk TinyMCE + Responsive Filemanager.

## Fitur Utama
- **Anti-XSS:** Sanitasi ketat menggunakan **DOMPurify** saat *paste* (`transformPastedHTML`) maupun saat mengambil/mengatur output HTML (`getContent()`, `setContent()`).
- **Toolbar Lengkap:** Undo/Redo, Heading (`H1–H4`), Quote, Bold/Italic/Underline/Strike, Alignment, Bullet/Numbered List, Link (validasi protokol aman), Image, Table, Source HTML View, dan Fullscreen.
- **DimasFM (Secure File Manager):**
  - *Zero Standalone PHP* — berjalan melalui router & session auth framework.
  - **Role-Based UI & Policy:** Tampilan (`full`, `scoped`, `compact`) dan hak akses (`upload`, `mkdir`, `delete`, tipe file, maks ukuran, isolasi folder) berbeda untuk setiap role.
  - **Anti-Web Shell:** Validasi `realpath` (anti-path traversal), blokir *double extension* (`.php.jpg`), cek MIME/magic bytes, **GD image re-encoding**, random filename, dan `.htaccess` hardening.
  - **Web-Based Setup:** 1-klik Auto-Install tabel & pengaturan role langsung melalui login Admin (`root` / `Administrator`).

---

## Pemasangan Cepat

### 1. HTML / PHP Biasa
```html
<link rel="stylesheet" href="/assets/dimasmce/dimasmce.min.css">
<script src="/assets/dimasmce/dimasmce.min.js"></script>

<textarea name="isi" class="dimasmce-editor"></textarea>
<script>
  DimasMCE.init({
    selector: '.dimasmce-editor',
    height: 400,
    fileManagerUrl: '/cms/dimasfm'
  });
</script>
```

### 2. CodeIgniter 3 (Plug & Play)
1. Salin `dist/dimasmce.min.js` dan `dist/dimasmce.min.css` ke `assets/dimasmce/`.
2. Salin `DimasFMCore.php` ke `application/libraries/`, `Dimasfm.php` & `Dimasfm_setup.php` ke `application/controllers/cms/`, `dimasfm_setup_view.php` ke `application/views/cms/`, serta `dimasmce_helper.php` ke `application/helpers/`.
3. Login sebagai **Administrator / `root`**, buka `/cms/dimasfm_setup`, lalu klik **"Auto-Install Tabel & Proteksi Sekarang"**.
4. Di view form CMS, ganti `tinymce_helper` dengan:
   ```php
   $this->load->helper('dimasmce');
   echo dimasmce_assets();
   echo dimasmce_init('.textarea', 420);
   ```

### 3. Build dari Source (Development)
```bash
cd packages/dimasmce
npm install
npm run build
```
Hasil build tersedia di `packages/dimasmce/dist/` (`dimasmce.min.js`, `dimasmce.es.js`, `dimasmce.min.css`).

---

## API Reference
```js
const editor = DimasMCE.get('#editor');
editor.getContent();              // HTML bersih (tersanitasi DOMPurify)
editor.setContent('<p>Halo</p>'); // Set konten tersanitasi
editor.insertImage(url, alt);     // Sisipkan gambar (validasi URL aman)
editor.openFileManager('image');  // Buka modal DimasFM
editor.destroy();                 // Hapus instance editor
```
