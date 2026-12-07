# RutaFácil — Panel de Administración (HTML + CSS + JS + PHP)

Sistema de monitoreo en vivo, gestión de rutas, control de unidades, reportes operativos y alertas para el transporte urbano de **Tuxpan, Veracruz**.

## Estructura del proyecto

- `index.html` / `index.php` — Interfaz principal HTML5 y punto de entrada PHP.
- `styles/app.css` — Hoja de estilos CSS pura con tokens de diseño Material 3.
- `js/app.js` — Lógica interactiva en JavaScript puro (Vanilla JS) sin frameworks.
- `api/fleet.php` — API REST en PHP para leer y guardar cambios en `data/fleet.json`.
- `api/export_csv.php` — Generador de reportes CSV desde PHP.
- `data/fleet.json` — Base de datos JSON local para la flota, rutas, alertas y reportes.
- `assets/images/` — Logotipo y mapa de Tuxpan, Veracruz.

## Cómo ejecutarlo

### Opción 1: Con servidor PHP (local o hosting)
```bash
php -S localhost:8000
```
Abre `http://localhost:8000/index.php` (o `http://localhost:8000/`). Todos los cambios (nuevas rutas, unidades, despachos, alertas resueltas) se guardan en `data/fleet.json`.

### Opción 2: GitHub Pages (HTML + CSS + JS estático)
Sube este repositorio a GitHub y activa **GitHub Pages** desde la rama principal (`main`). Si no hay servidor PHP disponible, `js/app.js` carga `data/fleet.json` automáticamente y guarda cambios en `localStorage`.
