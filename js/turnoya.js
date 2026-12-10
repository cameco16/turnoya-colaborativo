// Datos de la reserva y catálogo. Se carga antes del script de cada página.
const TurnoYa = (() => {
  const leer = (campo) => localStorage.getItem(`turnoya.${campo}`);
  const guardar = (campo, valor) => localStorage.setItem(`turnoya.${campo}`, valor);

  // Un dato dañado en el navegador se trata como si no existiera
  const leerCliente = () => {
    try {
      return JSON.parse(leer('cliente'));
    } catch {
      return null;
    }
  };

  const servicios = {
    corte: { nombre: 'Corte clásico', precio: '$18.000' },
    barba: { nombre: 'Barba', precio: '$12.000' },
    combo: { nombre: 'Corte + barba', precio: '$28.000' },
    cejas: { nombre: 'Cejas', precio: '$6.000' },
  };

  const barberos = {
    cualquiera: 'Cualquier barbero disponible',
    camilo: 'Camilo Ríos',
    jhon: 'Jhon Mena',
    sebas: 'Sebastián Ortiz',
  };

  // La agenda de la maquetación es de noviembre de 2026
  const fecha = (dia) => {
    const texto = new Date(2026, 10, Number(dia))
      .toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })
      .replace(',', '');
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  };

  return { leer, guardar, leerCliente, servicios, barberos, fecha };
})();
