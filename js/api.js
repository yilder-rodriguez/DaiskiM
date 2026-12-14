/* DaiskiM – CAPA DE DATOS (js/api.js)
 * Aquí se conectará la API real de cada sitio de tus amigos.
 * Todas las funciones devuelven Promesas, igual que lo harán con fetch().
 * Cuando tengas la API real, solo reemplazas el cuerpo de estas funciones
 * y el resto de la app NO cambia.
 */
const delay = (ms) => new Promise(r => setTimeout(r, ms));

// Lista de mangas de todas las fuentes
async function fetchMangaList() {
  await delay(350);
  // TODO(API): recorre SOURCES y pide cada catálogo en paralelo:
  // const results = await Promise.all(SOURCES.map(async s => {
  //   const res = await fetch(`${s.baseUrl}/mangas`);   // GET /mangas
  //   const data = await res.json();
  //   return data.map(m => ({ ...m, source: s.id }));    // normaliza al formato interno
  // }));
  // return results.flat();
  return MANGAS;
}

// Capítulos de un manga
async function fetchChapters(manga) {
  await delay(250);
  // TODO(API): const res = await fetch(`${sourceUrl(manga.source)}/mangas/${manga.id}/chapters`);
  //            return await res.json();   // [{ id, number, title, date }]
  return Array.from({ length: manga.latest }, (_, i) => ({
    id: `${manga.id}-${i + 1}`,
    number: i + 1,
    title: `Capítulo ${i + 1}`,
    date: `hace ${Math.max(1, (manga.latest - i) * 2)} días`,
  }));
}

// Páginas (imágenes) de un capítulo
async function fetchPages(manga, chapterNumber) {
  await delay(200);
  // TODO(API): const res = await fetch(`${sourceUrl(manga.source)}/chapters/${chapterId}/pages`);
  //            const { pages } = await res.json(); // ["https://.../1.jpg", ...]
  //            return pages;
  const total = 8 + (chapterNumber % 5);
  return Array.from({ length: total }, (_, i) => pageImg(`m${manga.id}c${chapterNumber}`, i + 1));
}

// Progreso de lectura
function saveProgress(mangaId, chapter, page) {
  // TODO(API/Storage): guardar en localStorage / SQLite (Capacitor Preferences)
  // o sincronizar con tu backend: POST /users/me/progress { mangaId, chapter, page }
  const m = MANGAS.find(x => x.id === mangaId);
  if (m) { m.lastRead = chapter; m.progress = Math.round((chapter / m.latest) * 100); }
}
