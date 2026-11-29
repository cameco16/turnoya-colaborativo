// HU-03: recuerda el día y la hora
const formulario = document.querySelector('form');

['dia', 'hora'].forEach((campo) => {
  const guardado = localStorage.getItem(`turnoya.${campo}`);
  if (!guardado) return;
  const opcion = formulario.querySelector(`input[name="${campo}"][value="${guardado}"]:not(:disabled)`);
  if (opcion) opcion.checked = true;
});

formulario.addEventListener('submit', (evento) => {
  const dia = formulario.elements.dia.value;
  const hora = formulario.elements.hora.value;
  if (!dia || !hora) {
    evento.preventDefault();
    return;
  }
  localStorage.setItem('turnoya.dia', dia);
  localStorage.setItem('turnoya.hora', hora);
});
