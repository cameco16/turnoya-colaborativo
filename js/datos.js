// HU-04: valida y guarda los datos del cliente
const formulario = document.querySelector('form');
const nombre = document.getElementById('nombre');
const celular = document.getElementById('celular');

const guardado = JSON.parse(localStorage.getItem('turnoya.cliente') || 'null');
if (guardado) {
  nombre.value = guardado.nombre;
  celular.value = guardado.celular;
}

function revisar() {
  nombre.setCustomValidity(
    nombre.value.trim().length >= 3 ? '' : 'Escribe tu nombre, con al menos 3 letras.');
  celular.setCustomValidity(
    /^[0-9]{10}$/.test(celular.value) ? '' : 'Escribe un celular de 10 dígitos.');
}

nombre.addEventListener('input', revisar);
celular.addEventListener('input', revisar);
revisar();

formulario.addEventListener('submit', (evento) => {
  revisar();
  if (!formulario.checkValidity()) {
    evento.preventDefault();
    formulario.reportValidity();
    return;
  }
  const cliente = { nombre: nombre.value.trim(), celular: celular.value };
  localStorage.setItem('turnoya.cliente', JSON.stringify(cliente));
});
