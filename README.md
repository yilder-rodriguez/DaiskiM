# DaiskiM – Manga Reader (mockup frontend)

Mockup funcional de una app móvil para leer mangas alojados en los sitios de tus amigos.
Solo frontend: HTML + CSS + JavaScript + Bootstrap 5 (por CDN). Sin backend ni scraping.

## Estructura

```
DaiskiM/
├── index.html          # Estructura de las pantallas
├── css/
│   └── styles.css      # Estilos (tema oscuro, animaciones, marco de teléfono)
├── js/
│   ├── data.js         # Config de fuentes (SOURCES) + datos de ejemplo (MANGAS)
│   ├── api.js          # CAPA DE DATOS: aquí se conecta la API real (fetch)
│   └── app.js          # Estado, render, navegación, lector e inicio
└── assets/
    ├── logo-full.jpg   # Logo completo (se usa en el splash)
    ├── icon-512.png    # Icono de la app (también para Capacitor)
    ├── icon-192.png    # Icono del header
    └── favicon.png
```

El orden de carga de los scripts importa: `data.js` → `api.js` → `app.js`.

## Cómo probarlo

1. Descomprime el zip.
2. Abre `index.html` en Chrome o Edge (necesita internet para Bootstrap y las imágenes de ejemplo).
3. Para ver el modo móvil: F12 → modo dispositivo (Ctrl+Shift+M).
4. Opcional: usa la extensión Live Server de VS Code para verlo desde tu celular en la misma red Wi-Fi.

## Dónde conectar las APIs reales

Busca los comentarios `TODO(API)` en `js/api.js`:

- `fetchMangaList()`  → GET `/mangas`
- `fetchChapters()`   → GET `/mangas/:id/chapters`
- `fetchPages()`      → GET `/chapters/:id/pages`
- `saveProgress()`    → localStorage / Capacitor Preferences / tu backend

Mientras mantengas el formato de datos, el resto de la app no cambia.

## Empaquetar como app (Capacitor)

```bash
npm init -y
npm i @capacitor/core @capacitor/cli
npx cap init DaiskiM com.codefusion.daiskim --web-dir=www
npm i @capacitor/android @capacitor/ios
# copia index.html, css/, js/ y assets/ dentro de www/
npx cap add android && npx cap add ios
npx cap sync && npx cap open android
```

Antes de empaquetar, descarga Bootstrap y Bootstrap Icons en local para que funcione sin internet.
