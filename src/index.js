import { Editor, Extension } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import Placeholder from '@tiptap/extension-placeholder';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import FontFamily from '@tiptap/extension-font-family';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import Youtube from '@tiptap/extension-youtube';
import CharacterCount from '@tiptap/extension-character-count';
import { sanitizeHtml } from './sanitizer.js';
import { buildToolbar, isSafeUrl } from './toolbar.js';
import { openDimasFM } from './filemanager.js';
import './styles/dimasmce.css';

const FontSize = Extension.create({
  name: 'fontSize',
  addOptions() {
    return { types: ['textStyle'] };
  },
  addGlobalAttributes() {
    return [{
      types: this.options.types,
      attributes: {
        fontSize: {
          default: null,
          parseHTML: (el) => el.style.fontSize || null,
          renderHTML: (attrs) => (attrs.fontSize ? { style: `font-size: ${attrs.fontSize}` } : {}),
        },
      },
    }];
  },
  addCommands() {
    return {
      setFontSize: (fontSize) => ({ chain }) => chain().setMark('textStyle', { fontSize }).run(),
      unsetFontSize: () => ({ chain }) => chain().setMark('textStyle', { fontSize: null }).removeEmptyTextStyle().run(),
    };
  },
});

const instances = new Map();

class DimasMCEInstance {
  constructor(textarea, options = {}) {
    this.textarea = textarea;
    this.isSourceMode = false;
    this.isFullscreen = false;
    this.options = {
      height: 380,
      placeholder: 'Tulis konten di sini...',
      sanitize: true,
      readonly: false,
      fileManagerUrl: null,
      csrfName: '',
      csrfHash: '',
      onOpenFileManager: null,
      ...options,
    };

    this._buildDom();
    this._initEditor();
    this._bindFormSync();
  }

  _buildDom() {
    this.wrapper = document.createElement('div');
    this.wrapper.className = 'dimasmce-wrapper';

    this.toolbarEl = document.createElement('div');
    this.toolbarEl.className = 'dimasmce-toolbar';
    this.toolbarEl.setAttribute('role', 'toolbar');

    this.contentEl = document.createElement('div');
    this.contentEl.className = 'dimasmce-content';
    this.contentEl.style.minHeight = `${this.options.height}px`;
    this.contentEl.addEventListener('click', (e) => {
      if (e.target === this.contentEl && this.editor) {
        this.editor.commands.focus('end');
      }
    });

    this.sourceEl = document.createElement('textarea');
    this.sourceEl.className = 'dimasmce-source';
    this.sourceEl.style.minHeight = `${this.options.height}px`;
    this.sourceEl.style.display = 'none';

    this.statusEl = document.createElement('div');
    this.statusEl.className = 'dimasmce-statusbar';
    this.statusEl.innerHTML = '<span>DimasMCE v1.1</span><span class="dimasmce-counter">0 kata · 0 karakter</span><span class="dimasmce-badge">XSS Protection: ON</span>';
    this.counterEl = this.statusEl.querySelector('.dimasmce-counter');

    this.wrapper.appendChild(this.toolbarEl);
    this.wrapper.appendChild(this.contentEl);
    this.wrapper.appendChild(this.sourceEl);
    this.wrapper.appendChild(this.statusEl);

    this.textarea.style.display = 'none';
    this.textarea.parentNode.insertBefore(this.wrapper, this.textarea.nextSibling);
  }

  _initEditor() {
    if (typeof window !== 'undefined' && window.CKEDITOR) {
      window.CKEDITOR.disableAutoInline = true;
    }

    const initialContent = this.options.sanitize
      ? sanitizeHtml(this.textarea.value || '')
      : (this.textarea.value || '');

    this.editor = new Editor({
      element: this.contentEl,
      editable: !this.options.readonly,
      content: initialContent,
      editorProps: {
        transformPastedHTML: (html) => (this.options.sanitize ? sanitizeHtml(html) : html),
      },
      extensions: [
        StarterKit,
        Underline,
        TextStyle,
        Color,
        Highlight.configure({ multicolor: true }),
        FontFamily,
        FontSize,
        Subscript,
        Superscript,
        Link.configure({
          openOnClick: false,
          HTMLAttributes: { rel: 'noopener noreferrer' },
        }),
        Image.configure({ allowBase64: false }),
        Youtube.configure({ nocookie: true, modestBranding: true }),
        TextAlign.configure({ types: ['heading', 'paragraph'] }),
        Placeholder.configure({ placeholder: this.options.placeholder }),
        Table.configure({ resizable: false }),
        TableRow,
        TableHeader,
        TableCell,
        CharacterCount,
      ],
      onUpdate: () => {
        this.sync();
        this._updateCounter();
        if (this._updateToolbar) this._updateToolbar();
      },
      onSelectionUpdate: () => {
        if (this._updateToolbar) this._updateToolbar();
      },
    });

    this._updateToolbar = buildToolbar(this);
    this._updateToolbar();
    this._updateCounter();
  }

  _updateCounter() {
    if (!this.counterEl || !this.editor.storage.characterCount) return;
    const words = this.editor.storage.characterCount.words();
    const chars = this.editor.storage.characterCount.characters();
    this.counterEl.textContent = `${words} kata · ${chars} karakter`;
  }

  _bindFormSync() {
    const form = this.textarea.closest('form');
    if (form) {
      this._onSubmit = () => {
        if (this.isSourceMode) {
          this.setContent(this.sourceEl.value);
        } else {
          this.sync();
        }
      };
      form.addEventListener('submit', this._onSubmit);
    }
  }

  openPreview() {
    const overlay = document.createElement('div');
    overlay.className = 'dimasfm-overlay';
    overlay.innerHTML = `
      <div class="dimasfm-modal" style="max-width:780px;height:78vh;">
        <div class="dimasfm-header">
          <div class="dimasfm-title"><strong>Pratinjau Konten (Tersanitasi)</strong></div>
          <button type="button" class="dimasfm-close" title="Tutup">&times;</button>
        </div>
        <div class="dimasfm-body dimasmce-content"></div>
      </div>
    `;
    overlay.querySelector('.dimasfm-body').innerHTML = this.getContent();
    const close = () => overlay.remove();
    overlay.querySelector('.dimasfm-close').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.body.appendChild(overlay);
  }

  toggleSourceView() {
    this.isSourceMode = !this.isSourceMode;
    if (this.isSourceMode) {
      this.sourceEl.value = this.getContent();
      this.contentEl.style.display = 'none';
      this.sourceEl.style.display = 'block';
    } else {
      this.setContent(this.sourceEl.value);
      this.sourceEl.style.display = 'none';
      this.contentEl.style.display = 'block';
    }
  }

  toggleFullscreen() {
    this.isFullscreen = !this.isFullscreen;
    this.wrapper.classList.toggle('dimasmce-fullscreen', this.isFullscreen);
    document.body.classList.toggle('dimasmce-no-scroll', this.isFullscreen);
  }

  insertImage(url, alt = '') {
    if (!isSafeUrl(url)) return false;
    this.editor.chain().focus().setImage({ src: url, alt }).run();
    this.sync();
    return true;
  }

  openFileManager(type = 'image') {
    if (typeof this.options.onOpenFileManager === 'function') {
      this.options.onOpenFileManager(this, type);
      return;
    }
    if (this.options.fileManagerUrl) {
      openDimasFM(this, type);
    }
  }

  sync() {
    this.textarea.value = this.getContent();
  }

  getContent() {
    const raw = this.isSourceMode ? this.sourceEl.value : this.editor.getHTML();
    return this.options.sanitize ? sanitizeHtml(raw) : raw;
  }

  setContent(html) {
    const clean = this.options.sanitize ? sanitizeHtml(html) : html;
    this.editor.commands.setContent(clean, false);
    this.sync();
    this._updateCounter();
  }

  destroy() {
    if (this.isFullscreen) this.toggleFullscreen();
    const form = this.textarea.closest('form');
    if (form && this._onSubmit) {
      form.removeEventListener('submit', this._onSubmit);
    }
    this.editor.destroy();
    this.wrapper.remove();
    this.textarea.style.display = '';
    instances.delete(this.textarea);
  }
}

const DimasMCE = {
  version: '1.1.0',

  init(options = {}) {
    const selector = options.selector || '.textarea';
    const elements = typeof selector === 'string'
      ? Array.from(document.querySelectorAll(selector))
      : [selector];

    return elements.map((el) => {
      if (instances.has(el)) {
        return instances.get(el);
      }
      const instance = new DimasMCEInstance(el, options);
      instances.set(el, instance);
      return instance;
    });
  },

  get(selector) {
    const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
    return el ? instances.get(el) || null : null;
  },

  sanitize: sanitizeHtml,
};

export default DimasMCE;
