# Hotel Las Gaviotas

Aplicación web para consultar la información de un hotel, solicitar reservas y gestionarlas desde un panel de administración.

**[Ver el sitio](https://nyah-r.github.io/HotelLasGaviotas/)** · **[Ver la documentación](docs/Documentacion_LasGaviotas.pdf)**

Acceso de demostración al panel: usuario `admin`, contraseña `demo1234`.

## Capturas

![Página de inicio](screenshots/hero.png)

| Habitaciones | Servicios |
|---|---|
| ![Habitaciones](screenshots/habitaciones.png) | ![Servicios](screenshots/servicios.png) |

| Panel de administración | Contacto |
|---|---|
| ![Panel de administración](screenshots/admin.png) | ![Contacto](screenshots/contacto.png) |

## Funcionalidades

- Solicitud de reservas con validación de datos, capacidad y fechas.
- Servicios opcionales y solicitudes especiales.
- Opiniones de huéspedes con calificación.
- Panel para filtrar, aceptar y cancelar reservas.

## Tecnologías

HTML, CSS, JavaScript, Bootstrap 5, `localStorage` y Jest.

## Cómo ejecutarlo

Requiere Node.js 18.14 o superior.

```bash
npm ci
npm test
npx http-server
```

## Sobre el proyecto

Proyecto académico realizado por un equipo de tres estudiantes de Analista en Tecnologías de la Información, Universidad ORT Uruguay, 2026. La documentación incluye el relevamiento con la clienta, las historias de usuario, la planificación y las pruebas.

Mejoras individuales posteriores a la entrega:

- Los servicios opcionales, el contacto y las solicitudes del huésped llegan al panel.
- Protección contra inyección de código (XSS) en reservas y opiniones.
- Corrección de enlaces, dependencias vulnerables y peso de imágenes.

Se usó IA generativa como apoyo en el código, la documentación y los mockups.

## Limitaciones

Los datos se guardan en el navegador, el login es solo de demostración y no se controla la disponibilidad por fecha.
