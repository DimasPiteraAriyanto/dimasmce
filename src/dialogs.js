import { isSafeUrl } from './toolbar.js';

const SAFE_YOUTUBE_REGEX = /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)/i;

function createModal({ title, bodyHtml, footerHtml, maxWidth = '460px' }) {
  const overlay = document.createElement('div');
  overlay.className = 'dimasfm-overlay';
  overlay.innerHTML = `
    <div class="dimasfm-modal dimasmce-dialog" style="max-width:${maxWidth};height:auto;max-height:90vh;" role="dialog" aria-modal="true">
      <div class="dimasfm-header">
        <div class="dimasfm-title"><strong>${title}</strong></div>
        <button type="button" class="dimasfm-close" data-el="close" title="Tutup">&times;</button>
      </div>
      <div class="dimasfm-body">${bodyHtml}</div>
      <div class="dimasfm-footer">${footerHtml}</div>
    </div>
  `;
  document.body.appendChild(overlay);

  const close = () => {
    document.removeEventListener('keydown', onKey);
    overlay.remove();
  };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
  };
  document.addEventListener('keydown', onKey);
  overlay.querySelector('[data-el="close"]').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  return { overlay, close, q: (name) => overlay.querySelector(`[data-el="${name}"]`) };
}

export function openLinkDialog(instance) {
  const { editor } = instance;
  const attrs = editor.getAttributes('link') || {};
  const isEditing = editor.isActive('link');
  const { from, to } = editor.state.selection;
  const selectedText = editor.state.doc.textBetween(from, to, ' ');

  const { close, q } = createModal({
    title: isEditing ? 'Ubah Link' : 'Sisipkan Link',
    bodyHtml: `
      <div class="dimasmce-field">
        <label>URL Tujuan</label>
        <input type="url" class="dimasmce-input" data-el="url" placeholder="https://contoh.go.id atau /halaman/profil" value="${escapeAttr(attrs.href || '')}">
        <div class="dimasmce-err" data-el="err"></div>
      </div>
      <div class="dimasmce-field">
        <label>Teks Tampilan</label>
        <input type="text" class="dimasmce-input" data-el="text" placeholder="Teks yang dapat diklik (opsional)" value="${escapeAttr(selectedText)}">
      </div>
      <label class="dimasmce-check">
        <input type="checkbox" data-el="blank" ${attrs.target === '_blank' ? 'checked' : ''}>
        <span>Buka di tab baru (<code>target="_blank"</code>)</span>
      </label>
    `,
    footerHtml: `
      <div>
        ${isEditing ? '<button type="button" class="dimasfm-btn dimasfm-btn-danger" data-el="remove">Hapus Link</button>' : ''}
      </div>
      <div class="dimasfm-footer-actions">
        <button type="button" class="dimasfm-btn" data-el="cancel">Batal</button>
        <button type="button" class="dimasfm-btn dimasfm-btn-primary" data-el="save">Simpan Link</button>
      </div>
    `,
  });

  const urlInput = q('url');
  const textInput = q('text');
  const blankCheck = q('blank');
  const errEl = q('err');

  q('cancel').addEventListener('click', close);
  const removeBtn = q('remove');
  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      close();
    });
  }

  const submit = () => {
    const url = urlInput.value.trim();
    if (!url) {
      errEl.textContent = 'URL tidak boleh kosong.';
      urlInput.focus();
      return;
    }
    if (!isSafeUrl(url)) {
      errEl.textContent = 'URL ditolak demi keamanan. Gunakan https://, http://, mailto:, tel:, atau /path.';
      urlInput.focus();
      return;
    }

    const linkAttrs = {
      href: url,
      target: blankCheck.checked ? '_blank' : null,
      rel: blankCheck.checked ? 'noopener noreferrer' : null,
    };

    const displayText = textInput.value.trim();
    if (!selectedText && displayText) {
      editor.chain().focus().insertContent({
        type: 'text',
        text: displayText,
        marks: [{ type: 'link', attrs: linkAttrs }],
      }).run();
    } else if (displayText && displayText !== selectedText) {
      editor.chain().focus().deleteSelection().insertContent({
        type: 'text',
        text: displayText,
        marks: [{ type: 'link', attrs: linkAttrs }],
      }).run();
    } else {
      editor.chain().focus().extendMarkRange('link').setLink(linkAttrs).run();
    }
    instance.sync();
    close();
  };

  q('save').addEventListener('click', submit);
  urlInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
  textInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
  setTimeout(() => urlInput.focus(), 20);
}

export function openYoutubeDialog(instance) {
  const { editor } = instance;

  const { close, q } = createModal({
    title: 'Embed Video YouTube',
    bodyHtml: `
      <div class="dimasmce-field">
        <label>URL Video YouTube</label>
        <input type="url" class="dimasmce-input" data-el="url" placeholder="https://www.youtube.com/watch?v=... atau https://youtu.be/...">
        <div class="dimasmce-err" data-el="err"></div>
      </div>
      <div class="dimasmce-field">
        <label>Ukuran Pemutar</label>
        <select class="dimasmce-input" data-el="size">
          <option value="640x360" selected>Standar (640 &times; 360)</option>
          <option value="800x450">Besar (800 &times; 450)</option>
          <option value="480x270">Ringkas (480 &times; 270)</option>
        </select>
      </div>
    `,
    footerHtml: `
      <div></div>
      <div class="dimasfm-footer-actions">
        <button type="button" class="dimasfm-btn" data-el="cancel">Batal</button>
        <button type="button" class="dimasfm-btn dimasfm-btn-primary" data-el="save">Sisipkan Video</button>
      </div>
    `,
  });

  const urlInput = q('url');
  const sizeSel = q('size');
  const errEl = q('err');
  q('cancel').addEventListener('click', close);

  const submit = () => {
    const url = urlInput.value.trim();
    if (!SAFE_YOUTUBE_REGEX.test(url)) {
      errEl.textContent = 'Masukkan URL YouTube resmi (youtube.com/watch?v=... atau youtu.be/...).';
      urlInput.focus();
      return;
    }
    const [w, h] = sizeSel.value.split('x').map((n) => parseInt(n, 10));
    editor.commands.setYoutubeVideo({ src: url, width: w, height: h });
    instance.sync();
    close();
  };

  q('save').addEventListener('click', submit);
  urlInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
  setTimeout(() => urlInput.focus(), 20);
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
