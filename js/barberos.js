// HU-02: recuerda el barbero elegido
const formulario = document.querySelector('form');
const guardado = localStorage.getItem('turnoya.barbero');

if (guardado) {
  const opcion = formulario.querySelector(`input[name="barbero"][value="${guardado}"]`);
  if (opcion) opcion.checked = true;
}

formulario.addEventListener('submit', () => {
  localStorage.setItem('turnoya.barbero', formulario.elements.barbero.value);
});
