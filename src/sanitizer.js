import DOMPurify from 'dompurify';

const YOUTUBE_EMBED_REGEX = /^https:\/\/(?:www\.)?(?:youtube\.com|youtube-nocookie\.com)\/embed\/[a-zA-Z0-9_-]+/;

let hookInstalled = false;
function ensureHooks() {
  if (hookInstalled) return;
  hookInstalled = true;
  DOMPurify.addHook('uponSanitizeElement', (node, data) => {
    if (data.tagName === 'iframe') {
      const src = node.getAttribute('src') || '';
      if (!YOUTUBE_EMBED_REGEX.test(src)) {
        node.parentNode && node.parentNode.removeChild(node);
      }
    }
  });
}

/**
 * Konfigurasi ketat DOMPurify untuk mencegah XSS pada input paste & output HTML.
 */
const DEFAULT_SANITIZE_CONFIG = {
  ALLOWED_TAGS: [
    'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'strike', 'del',
    'sub', 'sup', 'mark',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'ul', 'ol', 'li', 'blockquote', 'pre', 'code', 'hr',
    'a', 'img', 'iframe',
    'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
    'span', 'div'
  ],
  ALLOWED_ATTR: [
    'href', 'target', 'rel', 'title',
    'src', 'alt', 'width', 'height', 'frameborder', 'allowfullscreen', 'allow',
    'style', 'class', 'colspan', 'rowspan', 'align', 'data-youtube-video'
  ],
  ALLOW_DATA_ATTR: false,
  ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel):|\/(?!\/))/i,
  FORBID_TAGS: ['script', 'object', 'embed', 'form', 'input', 'button', 'svg', 'math'],
  FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur'],
};

/**
 * Membersihkan HTML menggunakan DOMPurify dengan kebijakan ketat DimasMCE.
 * @param {string} dirtyHtml
 * @returns {string}
 */
export function sanitizeHtml(dirtyHtml) {
  if (typeof dirtyHtml !== 'string') return '';
  ensureHooks();
  return DOMPurify.sanitize(dirtyHtml, DEFAULT_SANITIZE_CONFIG);
}
