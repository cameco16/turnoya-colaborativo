# Historias de usuario

Cada historia se desarrolla en su propia rama y toca sus propios archivos para reducir conflictos. Los datos se comparten con `localStorage`.

| ID | Rama | Archivos | Responsable |
|----|------|----------|-------------|
| HU-01 | `hu01-servicio` | `servicios.html`, `js/servicios.js` | David Cárdenas |
| HU-02 | `hu02-barbero` | `barberos.html`, `js/barberos.js` | David Cárdenas |
| HU-03 | `hu03-agenda` | `agenda.html`, `js/agenda.js` | David Cárdenas |
| HU-04 | `hu04-datos` | `datos.html`, `js/datos.js` | David Cárdenas |
| HU-05 | `hu05-resumen` | `resumen.html`, `js/resumen.js` | David Cárdenas |

## HU-01 Recordar el servicio elegido

Como cliente quiero que se recuerde el servicio que elijo para no tener que seleccionarlo otra vez.

- Al enviar el formulario se guarda el servicio en `turnoya.servicio`.
- Al volver a la página aparece marcado el servicio guardado.

## HU-02 Recordar el barbero elegido

Como cliente quiero que se recuerde el barbero que elijo para que mi reserva quede con esa persona.

- Al enviar el formulario se guarda el barbero en `turnoya.barbero`.
- Al volver a la página aparece marcado el barbero guardado.

## HU-03 Recordar el día y la hora

Como cliente quiero que se recuerden el día y la hora que elijo para reservar en el horario que me sirve.

- Al enviar el formulario se guardan `turnoya.dia` y `turnoya.hora`.
- No se puede continuar sin elegir los dos.

## HU-04 Validar mis datos

Como cliente quiero que se revisen mis datos antes de continuar para que la barbería pueda contactarme.

- El nombre es obligatorio.
- El celular debe tener 10 dígitos.
- Los datos válidos se guardan en `turnoya.cliente`.

## HU-05 Ver el resumen de mi reserva

Como cliente quiero ver lo que elegí antes de confirmar para corregir cualquier error.

- El resumen muestra servicio, barbero, día, hora y nombre guardados.
- Si falta un dato, se indica cuál y se enlaza a la página donde se elige.
