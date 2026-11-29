// HU-01: recuerda el servicio elegido
const formulario = document.querySelector('form');
const guardado = localStorage.getItem('turnoya.servicio');

if (guardado) {
  const opcion = formulario.querySelector(`input[name="servicio"][value="${guardado}"]`);
  if (opcion) opcion.checked = true;
}

formulario.addEventListener('submit', () => {
  localStorage.setItem('turnoya.servicio', formulario.elements.servicio.value);
});
