import { openLinkDialog, openYoutubeDialog } from './dialogs.js';

const SAFE_URL_REGEX = /^(?:(?:https?|mailto|tel):|\/(?!\/))/i;

export function isSafeUrl(url) {
  if (!url || typeof url !== 'string') return false;
  return SAFE_URL_REGEX.test(url.trim());
}

const ICONS = {
  undo: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>',
  redo: '<svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>',
  alignLeft: '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="18" y2="18"/></svg>',
  alignCenter: '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
  alignRight: '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="6" y1="18" x2="21" y2="18"/></svg>',
  alignJustify: '<svg viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  bulletList: '<svg viewBox="0 0 24 24"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="1.2"/><circle cx="4" cy="12" r="1.2"/><circle cx="4" cy="18" r="1.2"/></svg>',
  orderedList: '<svg viewBox="0 0 24 24"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>',
  link: '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  image: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/></svg>',
  video: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><polygon points="10 9 15 12 10 15 10 9"/></svg>',
  table: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>',
  code: '<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  preview: '<svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  fullscreen: '<svg viewBox="0 0 24 24"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
};

export function buildToolbar(instance) {
  const { toolbarEl, editor } = instance;
  toolbarEl.innerHTML = '';

  const controls = [];

  const addBtn = (content, title, onClick, isActive = null, isHtml = false) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dimasmce-btn';
    btn.title = title;
    if (isHtml) btn.innerHTML = content;
    else btn.textContent = content;
    btn.addEventListener('click', onClick);
    toolbarEl.appendChild(btn);
    controls.push({ btn, isActive });
    return btn;
  };

  const addSep = () => {
    const sep = document.createElement('span');
    sep.className = 'dimasmce-sep';
    toolbarEl.appendChild(sep);
  };

  const addSelect = (title, options, onChange) => {
    const sel = document.createElement('select');
    sel.className = 'dimasmce-select';
    sel.title = title;
    options.forEach((opt) => {
      const el = document.createElement('option');
      el.value = opt.value;
      el.textContent = opt.label;
      sel.appendChild(el);
    });
    sel.addEventListener('change', () => onChange(sel.value));
    toolbarEl.appendChild(sel);
    return sel;
  };

  // 1. Undo / Redo
  addBtn(ICONS.undo, 'Undo (Ctrl+Z)', () => editor.chain().focus().undo().run(), null, true);
  addBtn(ICONS.redo, 'Redo (Ctrl+Y)', () => editor.chain().focus().redo().run(), null, true);
  addSep();

  // 2. Block Format, Font Family & Font Size
  const formatSelect = addSelect('Format Blok', [
    { value: 'p', label: 'Paragraph' },
    { value: 'h1', label: 'Heading 1' },
    { value: 'h2', label: 'Heading 2' },
    { value: 'h3', label: 'Heading 3' },
    { value: 'h4', label: 'Heading 4' },
    { value: 'blockquote', label: 'Quote' },
    { value: 'codeBlock', label: 'Code Block' },
  ], (v) => {
    if (v === 'p') editor.chain().focus().setParagraph().run();
    else if (v === 'blockquote') editor.chain().focus().toggleBlockquote().run();
    else if (v === 'codeBlock') editor.chain().focus().toggleCodeBlock().run();
    else if (v.startsWith('h')) editor.chain().focus().toggleHeading({ level: parseInt(v.slice(1), 10) }).run();
  });

  const fontSelect = addSelect('Jenis Huruf', [
    { value: '', label: 'Font Default' },
    { value: 'Arial, sans-serif', label: 'Arial' },
    { value: 'Georgia, serif', label: 'Georgia' },
    { value: '"Times New Roman", serif', label: 'Times New Roman' },
    { value: 'Verdana, sans-serif', label: 'Verdana' },
    { value: 'monospace', label: 'Monospace' },
  ], (v) => {
    if (!v) editor.chain().focus().unsetFontFamily().run();
    else editor.chain().focus().setFontFamily(v).run();
  });

  const sizeSelect = addSelect('Ukuran Huruf', [
    { value: '', label: 'Ukuran' },
    { value: '12px', label: '12px' },
    { value: '14px', label: '14px' },
    { value: '16px', label: '16px' },
    { value: '18px', label: '18px' },
    { value: '20px', label: '20px' },
    { value: '24px', label: '24px' },
    { value: '32px', label: '32px' },
  ], (v) => {
    if (!v) editor.chain().focus().unsetFontSize().run();
    else editor.chain().focus().setFontSize(v).run();
  });
  addSep();

  // 3. Inline Formatting + Sub/Sup + Colors
  addBtn('B', 'Bold (Ctrl+B)', () => editor.chain().focus().toggleBold().run(), () => editor.isActive('bold'));
  addBtn('I', 'Italic (Ctrl+I)', () => editor.chain().focus().toggleItalic().run(), () => editor.isActive('italic'));
  addBtn('U', 'Underline (Ctrl+U)', () => editor.chain().focus().toggleUnderline().run(), () => editor.isActive('underline'));
  addBtn('S', 'Strikethrough', () => editor.chain().focus().toggleStrike().run(), () => editor.isActive('strike'));
  addBtn('X₂', 'Subscript', () => editor.chain().focus().toggleSubscript().run(), () => editor.isActive('subscript'));
  addBtn('X²', 'Superscript', () => editor.chain().focus().toggleSuperscript().run(), () => editor.isActive('superscript'));

  // Text Color Picker
  const colorWrap = document.createElement('label');
  colorWrap.className = 'dimasmce-color-btn';
  colorWrap.title = 'Warna Teks';
  colorWrap.innerHTML = '<span>A</span><input type="color" value="#0f172a">';
  colorWrap.querySelector('input').addEventListener('input', (e) => {
    editor.chain().focus().setColor(e.target.value).run();
  });
  toolbarEl.appendChild(colorWrap);

  // Highlight Picker
  const hlWrap = document.createElement('label');
  hlWrap.className = 'dimasmce-color-btn dimasmce-hl-btn';
  hlWrap.title = 'Stabilo / Warna Latar Teks';
  hlWrap.innerHTML = '<span>H</span><input type="color" value="#fef08a">';
  hlWrap.querySelector('input').addEventListener('input', (e) => {
    editor.chain().focus().toggleHighlight({ color: e.target.value }).run();
  });
  toolbarEl.appendChild(hlWrap);

  addBtn('Tx', 'Hapus Format', () => editor.chain().focus().unsetAllMarks().clearNodes().run());
  addSep();

  // 4. Alignment
  addBtn(ICONS.alignLeft, 'Rata Kiri', () => editor.chain().focus().setTextAlign('left').run(), () => editor.isActive({ textAlign: 'left' }), true);
  addBtn(ICONS.alignCenter, 'Rata Tengah', () => editor.chain().focus().setTextAlign('center').run(), () => editor.isActive({ textAlign: 'center' }), true);
  addBtn(ICONS.alignRight, 'Rata Kanan', () => editor.chain().focus().setTextAlign('right').run(), () => editor.isActive({ textAlign: 'right' }), true);
  addBtn(ICONS.alignJustify, 'Rata Kanan-Kiri', () => editor.chain().focus().setTextAlign('justify').run(), () => editor.isActive({ textAlign: 'justify' }), true);
  addSep();

  // 5. Lists & HR
  addBtn(ICONS.bulletList, 'Bullet List', () => editor.chain().focus().toggleBulletList().run(), () => editor.isActive('bulletList'), true);
  addBtn(ICONS.orderedList, 'Numbered List', () => editor.chain().focus().toggleOrderedList().run(), () => editor.isActive('orderedList'), true);
  addBtn('―', 'Garis Horizontal', () => editor.chain().focus().setHorizontalRule().run());
  addSep();

  // 6. Media & Link (Safe)
  addBtn(ICONS.link, 'Sisipkan/Ubah Link', () => openLinkDialog(instance), () => editor.isActive('link'), true);

  addBtn(ICONS.image, 'Sisipkan Gambar (DimasFM)', () => {
    if (instance.options.fileManagerUrl) {
      instance.openFileManager('image');
      return;
    }
    const url = window.prompt('Masukkan URL gambar (https:// atau /uploads/...):', '');
    if (!url || !isSafeUrl(url)) return;
    const alt = window.prompt('Teks alternatif (alt):', '') || '';
    instance.insertImage(url.trim(), alt);
  }, null, true);

  if (instance.options.fileManagerUrl) {
    addBtn(ICONS.file, 'Sisipkan Dokumen PDF/Office (DimasFM)', () => {
      instance.openFileManager('document');
    }, null, true);
  }

  addBtn(ICONS.video, 'Embed Video YouTube (Aman)', () => openYoutubeDialog(instance), null, true);
  addSep();

  // 7. Table
  addBtn(ICONS.table, 'Sisipkan Tabel 3x3', () => {
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  }, null, true);
  addBtn('+Baris', 'Tambah Baris Tabel', () => editor.chain().focus().addRowAfter().run());
  addBtn('+Kolom', 'Tambah Kolom Tabel', () => editor.chain().focus().addColumnAfter().run());
  addBtn('×Tabel', 'Hapus Tabel', () => editor.chain().focus().deleteTable().run());
  addSep();

  // 8. Preview, Source HTML & Fullscreen
  addBtn(ICONS.preview, 'Pratinjau Artikel', () => instance.openPreview(), null, true);

  const sourceBtn = addBtn(ICONS.code, 'Mode Sumber HTML (Bersih)', () => {
    instance.toggleSourceView();
    sourceBtn.classList.toggle('is-active', instance.isSourceMode);
  }, null, true);

  const fsBtn = addBtn(ICONS.fullscreen, 'Layar Penuh (Fullscreen)', () => {
    instance.toggleFullscreen();
    fsBtn.classList.toggle('is-active', instance.isFullscreen);
  }, null, true);

  return function updateState() {
    if (editor.isActive('heading', { level: 1 })) formatSelect.value = 'h1';
    else if (editor.isActive('heading', { level: 2 })) formatSelect.value = 'h2';
    else if (editor.isActive('heading', { level: 3 })) formatSelect.value = 'h3';
    else if (editor.isActive('heading', { level: 4 })) formatSelect.value = 'h4';
    else if (editor.isActive('blockquote')) formatSelect.value = 'blockquote';
    else if (editor.isActive('codeBlock')) formatSelect.value = 'codeBlock';
    else formatSelect.value = 'p';

    const attrs = editor.getAttributes('textStyle') || {};
    fontSelect.value = attrs.fontFamily || '';
    sizeSelect.value = attrs.fontSize || '';

    controls.forEach(({ btn, isActive }) => {
      if (typeof isActive === 'function') {
        btn.classList.toggle('is-active', isActive());
      }
    });
  };
}
