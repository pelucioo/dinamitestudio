// Discourages saving the artwork: no right-click / long-press menu, no dragging, no Ctrl+S.
// Form fields, selected text and plain text links keep their normal menu.
(() => {
  const style = document.createElement('style');
  style.textContent =
    'img,svg,video,picture,a:has(img){-webkit-touch-callout:none}' +
    'img,svg,video,picture{-webkit-user-drag:none;-webkit-user-select:none;user-select:none}';
  document.head.append(style);

  const keepsMenu = (target) => {
    if (!(target instanceof Element)) return false;
    if (target.closest('input,textarea,select,[contenteditable]')) return true;
    if (target.closest('img,svg,video,picture,canvas')) return false;
    if (String(getSelection()).trim()) return true;
    const link = target.closest('a[href]');
    return Boolean(link && !link.querySelector('img,svg,video,picture'));
  };

  document.addEventListener('contextmenu', (event) => {
    if (!keepsMenu(event.target)) event.preventDefault();
  }, true);

  document.addEventListener('dragstart', (event) => {
    const el = event.target;
    if (el instanceof Element && (el.matches('img,svg,video,picture') || el.querySelector('img,svg,video,picture'))) {
      event.preventDefault();
    }
  }, true);

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') event.preventDefault();
  }, true);
})();
