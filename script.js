const raiz = document.documentElement;
const boton = document.getElementById('cambiar-turno');
const temaDelEquipo = matchMedia('(prefers-color-scheme: dark)');

function esDeNoche() {
  if (raiz.dataset.theme) return raiz.dataset.theme === 'dark';
  return temaDelEquipo.matches;
}

function actualizarBoton() {
  boton.textContent = esDeNoche() ? 'Turno de día' : 'Turno de noche';
}

boton.addEventListener('click', () => {
  raiz.dataset.theme = esDeNoche() ? 'light' : 'dark';
});

new MutationObserver(actualizarBoton).observe(raiz, { attributeFilter: ['data-theme'] });
temaDelEquipo.addEventListener('change', actualizarBoton);
actualizarBoton();
