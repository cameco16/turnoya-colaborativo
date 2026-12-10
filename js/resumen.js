// HU-05: muestra el resumen con lo que eligió el cliente
const servicio = TurnoYa.servicios[TurnoYa.leer('servicio')];
const dia = TurnoYa.leer('dia');

// Cada fila: valor guardado y página donde se elige
const filas = {
  servicio: [servicio?.nombre, 'servicios.html'],
  barbero: [TurnoYa.barberos[TurnoYa.leer('barbero')], 'barberos.html'],
  fecha: [dia && TurnoYa.fecha(dia), 'agenda.html'],
  hora: [TurnoYa.leer('hora'), 'agenda.html'],
  precio: [servicio?.precio, 'servicios.html'],
  nombre: [TurnoYa.leerCliente()?.nombre, 'datos.html'],
};

function enlaceFaltante(campo, pagina) {
  const enlace = document.createElement('a');
  enlace.href = pagina;
  enlace.textContent = `Falta elegir: ${campo}`;
  return enlace;
}

// Escribe la fila y responde si tenía valor
function pintar([campo, [valor, pagina]]) {
  document.querySelector(`[data-campo="${campo}"]`)
    .replaceChildren(valor || enlaceFaltante(campo, pagina));
  return Boolean(valor);
}

const completo = Object.entries(filas).map(pintar).every(Boolean);

if (!completo) {
  const confirmar = document.querySelector('a[href="confirmacion.html"]');
  confirmar.removeAttribute('href');
  confirmar.setAttribute('aria-disabled', 'true');
}
