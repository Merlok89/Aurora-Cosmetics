(() => {
const button = document.querySelector('.menu-toggle');
const menu = document.getElementById('principal');
const mobile = matchMedia('(max-width: 760px)');
function setMenu(open) {
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    button.focus();
  }
});
document.addEventListener('click', event => {
  if (!button.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && !button.contains(event.target)) setMenu(false);
});
mobile.addEventListener('change', () => setMenu(false));
button.hidden = false;

})();
