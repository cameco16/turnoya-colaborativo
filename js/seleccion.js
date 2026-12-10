// Recuerda las opciones marcadas en un formulario (HU-01, HU-02 y HU-03).
// El formulario indica qué campos guardar con data-recordar="campo1 campo2".
const formulario = document.querySelector('form[data-recordar]');
const campos = formulario.dataset.recordar.split(' ');

function marcarGuardada(campo) {
  const guardado = TurnoYa.leer(campo);
  const opcion = [...formulario.elements].find(
    (e) => e.name === campo && e.value === guardado && !e.disabled);
  if (opcion) opcion.checked = true;
}

campos.forEach(marcarGuardada);

formulario.addEventListener('submit', (evento) => {
  const valores = campos.map((campo) => [campo, formulario.elements[campo].value]);
  if (valores.some(([, valor]) => !valor)) {
    evento.preventDefault();
    return;
  }
  valores.forEach(([campo, valor]) => TurnoYa.guardar(campo, valor));
});
