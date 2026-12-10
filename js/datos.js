// HU-04: valida y guarda los datos del cliente
const formulario = document.querySelector('form');

const reglas = {
  nombre: { valido: (v) => v.trim().length >= 3, mensaje: 'Escribe tu nombre, con al menos 3 letras.' },
  celular: { valido: (v) => /^[0-9]{10}$/.test(v), mensaje: 'Escribe un celular de 10 dígitos.' },
};
const campos = Object.keys(reglas).map((id) => document.getElementById(id));

const revisar = () => campos.forEach((campo) => {
  const { valido, mensaje } = reglas[campo.id];
  campo.setCustomValidity(valido(campo.value) ? '' : mensaje);
});

const guardado = TurnoYa.leerCliente();
campos.forEach((campo) => {
  campo.value = guardado?.[campo.id] ?? '';
  campo.addEventListener('input', revisar);
});
revisar();

formulario.addEventListener('submit', (evento) => {
  revisar();
  if (!formulario.checkValidity()) {
    evento.preventDefault();
    formulario.reportValidity();
    return;
  }
  const [nombre, celular] = campos.map((campo) => campo.value.trim());
  TurnoYa.guardar('cliente', JSON.stringify({ nombre, celular }));
});
