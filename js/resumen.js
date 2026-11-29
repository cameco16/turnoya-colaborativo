// HU-05: muestra el resumen con lo que eligió el cliente
const servicios = {
  corte: ['Corte clásico', '$18.000'],
  barba: ['Barba', '$12.000'],
  combo: ['Corte + barba', '$28.000'],
  cejas: ['Cejas', '$6.000'],
};
const barberos = {
  cualquiera: 'Cualquier barbero disponible',
  camilo: 'Camilo Ríos',
  jhon: 'Jhon Mena',
  sebas: 'Sebastián Ortiz',
};

const leer = (campo) => localStorage.getItem(`turnoya.${campo}`);
const servicio = servicios[leer('servicio')];
const cliente = JSON.parse(leer('cliente') || 'null');

function fecha(dia) {
  const texto = new Date(2026, 10, Number(dia))
    .toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })
    .replace(',', '');
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Cada fila: valor guardado y página donde se elige
const filas = {
  servicio: [servicio && servicio[0], 'servicios.html'],
  barbero: [barberos[leer('barbero')], 'barberos.html'],
  fecha: [leer('dia') && fecha(leer('dia')), 'agenda.html'],
  hora: [leer('hora'), 'agenda.html'],
  precio: [servicio && servicio[1], 'servicios.html'],
  nombre: [cliente && cliente.nombre, 'datos.html'],
};

let completo = true;
Object.entries(filas).forEach(([campo, [valor, pagina]]) => {
  const celda = document.querySelector(`[data-campo="${campo}"]`);
  if (valor) {
    celda.textContent = valor;
    return;
  }
  completo = false;
  const enlace = document.createElement('a');
  enlace.href = pagina;
  enlace.textContent = `Falta elegir: ${campo}`;
  celda.replaceChildren(enlace);
});

const confirmar = document.querySelector('a[href="confirmacion.html"]');
if (!completo) {
  confirmar.removeAttribute('href');
  confirmar.setAttribute('aria-disabled', 'true');
}
