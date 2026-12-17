import { isSafeUrl } from './toolbar.js';

/**
 * DimasFM — Decoupled Role-Based Secure File Manager Modal UI
 */
export function openDimasFM(instance, filterType = 'image') {
  const baseUrl = (instance.options.fileManagerUrl || '').replace(/\/+$/, '');
  if (!baseUrl) return;

  const state = {
    dir: '',
    type: filterType,
    query: '',
    config: {
      ui_mode: 'compact',
      root_label: 'Media Library',
      can_upload: false,
      can_mkdir: false,
      can_delete: false,
      allowed_types: ['image'],
      max_file_size_kb: 2048,
      csrf_name: instance.options.csrfName || '',
      csrf_hash: instance.options.csrfHash || '',
    },
    items: [],
    selected: null,
    loading: false,
  };

  // Overlay & Modal DOM
  const overlay = document.createElement('div');
  overlay.className = 'dimasfm-overlay';
  overlay.innerHTML = `
    <div class="dimasfm-modal" role="dialog" aria-modal="true" aria-label="D'File Manager">
      <div class="dimasfm-header">
        <div class="dimasfm-title">
          <strong>D'File Manager</strong>
          <span class="dimasfm-mode-badge" data-el="mode-badge">Memuat...</span>
        </div>
        <button type="button" class="dimasfm-close" data-el="close" title="Tutup">&times;</button>
      </div>
      <div class="dimasfm-toolbar">
        <div class="dimasfm-breadcrumb" data-el="breadcrumb"></div>
        <div class="dimasfm-actions">
          <input type="search" class="dimasfm-search" data-el="search" placeholder="Cari file...">
          <button type="button" class="dimasfm-btn" data-el="btn-mkdir" style="display:none;">+ Folder</button>
          <button type="button" class="dimasfm-btn dimasfm-btn-primary" data-el="btn-upload" style="display:none;">+ Upload</button>
          <input type="file" data-el="file-input" multiple style="display:none;">
        </div>
      </div>
      <div class="dimasfm-body" data-el="dropzone">
        <div class="dimasfm-status" data-el="status"></div>
        <div class="dimasfm-grid" data-el="grid"></div>
      </div>
      <div class="dimasfm-footer">
        <div class="dimasfm-selected-info" data-el="selected-info">Pilih file untuk disisipkan</div>
        <div class="dimasfm-footer-actions">
          <button type="button" class="dimasfm-btn dimasfm-btn-danger" data-el="btn-delete" style="display:none;" disabled>Hapus</button>
          <button type="button" class="dimasfm-btn" data-el="btn-cancel">Batal</button>
          <button type="button" class="dimasfm-btn dimasfm-btn-primary" data-el="btn-insert" disabled>Sisipkan ke Editor</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  const q = (name) => overlay.querySelector(`[data-el="${name}"]`);

  const modeBadge = q('mode-badge');
  const breadcrumbEl = q('breadcrumb');
  const searchInput = q('search');
  const btnMkdir = q('btn-mkdir');
  const btnUpload = q('btn-upload');
  const fileInput = q('file-input');
  const dropzone = q('dropzone');
  const statusEl = q('status');
  const gridEl = q('grid');
  const selectedInfo = q('selected-info');
  const btnDelete = q('btn-delete');
  const btnInsert = q('btn-insert');

  const close = () => overlay.remove();
  q('close').addEventListener('click', close);
  q('btn-cancel').addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  function setStatus(msg, isError = false) {
    statusEl.textContent = msg || '';
    statusEl.className = `dimasfm-status ${isError ? 'is-error' : ''}`.trim();
    statusEl.style.display = msg ? 'block' : 'none';
  }

  function updateCsrf(data) {
    if (data && data.csrf_hash) {
      state.config.csrf_hash = data.csrf_hash;
      instance.options.csrfHash = data.csrf_hash;
    }
    if (data && data.csrf_name) {
      state.config.csrf_name = data.csrf_name;
      instance.options.csrfName = data.csrf_name;
    }
  }

  function buildFormData(extra = {}) {
    const fd = new FormData();
    if (state.config.csrf_name && state.config.csrf_hash) {
      fd.append(state.config.csrf_name, state.config.csrf_hash);
    }
    Object.entries(extra).forEach(([k, v]) => fd.append(k, v));
    return fd;
  }

  function applyConfigUI() {
    const cfg = state.config;
    const modal = overlay.querySelector('.dimasfm-modal');
    modal.dataset.mode = cfg.ui_mode || 'compact';
    modeBadge.textContent = `${cfg.root_label || 'Media'} (${cfg.ui_mode || 'compact'})`;

    btnUpload.style.display = cfg.can_upload ? 'inline-flex' : 'none';
    btnMkdir.style.display = (cfg.can_mkdir && cfg.ui_mode !== 'compact') ? 'inline-flex' : 'none';
    btnDelete.style.display = (cfg.can_delete && cfg.ui_mode !== 'compact') ? 'inline-flex' : 'none';
  }

  function renderBreadcrumb() {
    breadcrumbEl.innerHTML = '';
    const parts = state.dir ? state.dir.split('/').filter(Boolean) : [];

    const addCrumb = (label, targetDir) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dimasfm-crumb';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        state.dir = targetDir;
        loadList();
      });
      breadcrumbEl.appendChild(btn);
    };

    addCrumb(state.config.root_label || 'Root', '');
    let acc = '';
    parts.forEach((p) => {
      const sep = document.createElement('span');
      sep.textContent = ' / ';
      breadcrumbEl.appendChild(sep);
      acc = acc ? `${acc}/${p}` : p;
      addCrumb(p, acc);
    });
  }

  function renderGrid() {
    gridEl.innerHTML = '';
    state.selected = null;
    updateSelectionUI();

    if (!state.items.length) {
      gridEl.innerHTML = '<div class="dimasfm-empty">Folder ini masih kosong.</div>';
      return;
    }

    state.items.forEach((item) => {
      const card = document.createElement('div');
      card.className = `dimasfm-card ${item.is_dir ? 'is-dir' : ''}`;

      if (item.is_dir) {
        card.innerHTML = `
          <div class="dimasfm-thumb dimasfm-folder-icon">📁</div>
          <div class="dimasfm-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</div>
        `;
        card.addEventListener('dblclick', () => {
          state.dir = item.path;
          loadList();
        });
        card.addEventListener('click', () => selectItem(item, card));
      } else {
        const thumb = item.is_image && isSafeUrl(item.url)
          ? `<img src="${escapeHtml(item.url)}" alt="${escapeHtml(item.name)}" loading="lazy">`
          : '<div class="dimasfm-file-icon">📄</div>';
        card.innerHTML = `
          <div class="dimasfm-thumb">${thumb}</div>
          <div class="dimasfm-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</div>
          <div class="dimasfm-meta">${escapeHtml(item.size_human || '')}</div>
        `;
        card.addEventListener('click', () => selectItem(item, card));
        card.addEventListener('dblclick', () => {
          selectItem(item, card);
          insertSelected();
        });
      }

      gridEl.appendChild(card);
    });
  }

  function selectItem(item, cardEl) {
    gridEl.querySelectorAll('.dimasfm-card.is-selected').forEach((el) => el.classList.remove('is-selected'));
    cardEl.classList.add('is-selected');
    state.selected = item;
    updateSelectionUI();
  }

  function updateSelectionUI() {
    const sel = state.selected;
    if (!sel) {
      selectedInfo.textContent = 'Pilih file untuk disisipkan';
      btnInsert.disabled = true;
      btnDelete.disabled = true;
      return;
    }
    selectedInfo.textContent = sel.is_dir
      ? `Folder: ${sel.name} (klik 2x untuk membuka)`
      : `${sel.name}${sel.size_human ? ` (${sel.size_human})` : ''}`;
    btnInsert.disabled = !!sel.is_dir;
    btnDelete.disabled = !state.config.can_delete;
  }

  function insertSelected() {
    const sel = state.selected;
    if (!sel || sel.is_dir || !isSafeUrl(sel.url)) return;
    if (sel.is_image) {
      instance.insertImage(sel.url, sel.name);
    } else {
      instance.editor.chain().focus().insertContent(
        `<a href="${escapeHtml(sel.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(sel.name)}</a>`
      ).run();
      instance.sync();
    }
    close();
  }

  async function loadConfig() {
    setStatus('Memuat konfigurasi DimasFM...');
    try {
      const res = await fetch(`${baseUrl}/config`, { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok || data.status === false) {
        throw new Error(data.message || 'Gagal memuat konfigurasi DimasFM');
      }
      state.config = { ...state.config, ...(data.config || data) };
      updateCsrf(data);
      applyConfigUI();
      setStatus('');
      await loadList();
    } catch (err) {
      setStatus(err.message || 'Tidak dapat terhubung ke server DimasFM.', true);
    }
  }

  async function loadList() {
    renderBreadcrumb();
    setStatus('Memuat daftar file...');
    try {
      const params = new URLSearchParams({
        dir: state.dir,
        type: state.type,
        q: state.query,
      });
      const res = await fetch(`${baseUrl}/list?${params.toString()}`, { credentials: 'same-origin' });
      const data = await res.json();
      if (!res.ok || data.status === false) {
        throw new Error(data.message || 'Gagal memuat file');
      }
      updateCsrf(data);
      state.items = Array.isArray(data.items) ? data.items : [];
      setStatus('');
      renderGrid();
    } catch (err) {
      setStatus(err.message || 'Gagal memuat daftar file.', true);
    }
  }

  async function handleUpload(files) {
    if (!state.config.can_upload || !files || !files.length) return;
    setStatus(`Mengunggah ${files.length} file...`);
    try {
      for (const file of Array.from(files)) {
        const fd = buildFormData({ dir: state.dir });
        fd.append('file', file);
        const res = await fetch(`${baseUrl}/upload`, {
          method: 'POST',
          body: fd,
          credentials: 'same-origin',
        });
        const data = await res.json();
        updateCsrf(data);
        if (!res.ok || data.status === false) {
          throw new Error(data.message || `Gagal mengunggah ${file.name}`);
        }
      }
      setStatus('');
      await loadList();
    } catch (err) {
      setStatus(err.message || 'Upload gagal.', true);
    } finally {
      fileInput.value = '';
    }
  }

  // Event bindings
  btnInsert.addEventListener('click', insertSelected);
  btnUpload.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', () => handleUpload(fileInput.files));

  dropzone.addEventListener('dragover', (e) => {
    if (!state.config.can_upload) return;
    e.preventDefault();
    dropzone.classList.add('is-dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
  dropzone.addEventListener('drop', (e) => {
    if (!state.config.can_upload) return;
    e.preventDefault();
    dropzone.classList.remove('is-dragover');
    handleUpload(e.dataTransfer.files);
  });

  btnMkdir.addEventListener('click', async () => {
    const name = window.prompt('Nama folder baru (huruf, angka, - atau _):');
    if (!name || !name.trim()) return;
    setStatus('Membuat folder...');
    try {
      const fd = buildFormData({ dir: state.dir, name: name.trim() });
      const res = await fetch(`${baseUrl}/mkdir`, { method: 'POST', body: fd, credentials: 'same-origin' });
      const data = await res.json();
      updateCsrf(data);
      if (!res.ok || data.status === false) throw new Error(data.message || 'Gagal membuat folder');
      setStatus('');
      await loadList();
    } catch (err) {
      setStatus(err.message || 'Gagal membuat folder.', true);
    }
  });

  btnDelete.addEventListener('click', async () => {
    if (!state.selected || !state.config.can_delete) return;
    if (!window.confirm(`Hapus "${state.selected.name}"?`)) return;
    setStatus('Menghapus...');
    try {
      const fd = buildFormData({ path: state.selected.path });
      const res = await fetch(`${baseUrl}/delete`, { method: 'POST', body: fd, credentials: 'same-origin' });
      const data = await res.json();
      updateCsrf(data);
      if (!res.ok || data.status === false) throw new Error(data.message || 'Gagal menghapus');
      setStatus('');
      await loadList();
    } catch (err) {
      setStatus(err.message || 'Gagal menghapus.', true);
    }
  });

  let searchTimer = null;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = searchInput.value.trim();
      loadList();
    }, 250);
  });

  loadConfig();
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
