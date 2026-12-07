// Ajuste de altura para laboratórios incorporados em iframe de mesma origem.
// Também permite abrir o laboratório diretamente, sem modificar a página.
export function ajustarAltura(elemento = document.querySelector('main')) {
  if (!elemento) return;
  let frame;
  try { frame = window.frameElement; } catch { return; }
  if (!frame || frame.tagName !== 'IFRAME') return;
  let pendente = false;
  const atualizar = () => {
    if (pendente) return;
    pendente = true;
    requestAnimationFrame(() => {
      pendente = false;
      const css = frame.ownerDocument.defaultView.getComputedStyle(frame);
      const extra = css.boxSizing === 'border-box'
        ? (parseFloat(css.borderTopWidth) || 0) + (parseFloat(css.borderBottomWidth) || 0)
          + (parseFloat(css.paddingTop) || 0) + (parseFloat(css.paddingBottom) || 0)
        : 0;
      const altura = Math.ceil(elemento.getBoundingClientRect().height + extra + 2);
      if (altura > 0 && frame.style.height !== altura + 'px') {
        frame.style.height = altura + 'px';
      }
    });
  };
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(atualizar);
    observer.observe(elemento);
  }
  window.addEventListener('resize', atualizar);
  window.addEventListener('load', atualizar, { once: true });
  document.fonts?.ready.then(atualizar);
  atualizar();
}
