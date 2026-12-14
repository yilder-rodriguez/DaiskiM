/* DaiskiM – CONFIG + MOCK DATA (js/data.js) */

// TODO(API): cada amigo tendrá su propia URL base. Ejemplo:
// const SOURCES = [
//   { id: 'ana',  name: 'Manga de Ana',  baseUrl: 'https://sitio-de-ana.com/api' },
//   { id: 'luis', name: 'Luis Scans',    baseUrl: 'https://luis-scans.com/api'  },
// ];
// Guárdalas en un archivo de config o permite añadirlas desde Ajustes.
const SOURCES = [
  { id: 'ana',  name: 'Manga de Ana',  url: 'sitio-de-ana.com' },
  { id: 'luis', name: 'Luis Scans',    url: 'luis-scans.com'   },
  { id: 'sofi', name: 'Sofi Reader',   url: 'sofireader.net'   },
];

const cover = (seed) => `https://picsum.photos/seed/${seed}/300/450`;
const pageImg = (seed, n) => `https://picsum.photos/seed/${seed}-p${n}/800/1200`;

const MANGAS = [
  { id: 1,  title: 'Sombras de Kyoto',      author: 'H. Tanaka',  source: 'ana',  genres: ['Acción', 'Misterio'],   latest: 48, isNew: true,  progress: 62, lastRead: 29, status: 'En emisión',
    synopsis: 'En un Kioto donde los espíritus caminan entre los vivos, una joven espadachina descubre que su sombra guarda un secreto capaz de cambiar el destino de la ciudad.' },
  { id: 2,  title: 'Academia Estelar',      author: 'M. Sato',    source: 'luis', genres: ['Ciencia ficción', 'Comedia'], latest: 32, isNew: true,  progress: 35, lastRead: 11, status: 'En emisión',
    synopsis: 'Una academia espacial acepta a su primer estudiante humano… que además es un desastre. Amistad, rivalidades y mucho caos intergaláctico.' },
  { id: 3,  title: 'El Último Ramen',       author: 'K. Mori',    source: 'sofi', genres: ['Slice of life', 'Comedia'], latest: 21, isNew: false, progress: 88, lastRead: 18, status: 'Finalizado',
    synopsis: 'Un viejo cocinero busca al heredero perfecto para su receta secreta mientras la ciudad cambia a su alrededor.' },
  { id: 4,  title: 'Dragón de Cristal',     author: 'R. Ito',     source: 'ana',  genres: ['Fantasía', 'Acción'],   latest: 76, isNew: false, progress: 0,  lastRead: 0,  status: 'En emisión',
    synopsis: 'Cuando el último dragón de cristal despierta, cuatro huérfanos deberán reunir los fragmentos de su corazón antes del eclipse.' },
  { id: 5,  title: 'Noche en Neo-Tokio',    author: 'Y. Nakamura',source: 'luis', genres: ['Ciencia ficción', 'Misterio'], latest: 14, isNew: true,  progress: 0,  lastRead: 0,  status: 'En emisión',
    synopsis: 'Una detective cibernética investiga desapariciones en una ciudad que nunca duerme y que parece recordar más de lo que debería.' },
  { id: 6,  title: 'Corazón de Papel',      author: 'A. Hoshino', source: 'sofi', genres: ['Romance', 'Drama'],     latest: 40, isNew: false, progress: 0,  lastRead: 0,  status: 'Finalizado',
    synopsis: 'Dos escritores rivales intercambian cartas anónimas sin saber que viven en el mismo edificio.' },
  { id: 7,  title: 'Cazadores de Viento',   author: 'T. Kuroda',  source: 'ana',  genres: ['Aventura', 'Fantasía'], latest: 59, isNew: false, progress: 0,  lastRead: 0,  status: 'En emisión',
    synopsis: 'La tripulación de un dirigible pirata persigue tormentas legendarias para vender su energía al mejor postor.' },
  { id: 8,  title: 'Club de Fantasmas',     author: 'S. Ogawa',   source: 'luis', genres: ['Comedia', 'Sobrenatural'], latest: 27, isNew: true,  progress: 0,  lastRead: 0,  status: 'En emisión',
    synopsis: 'Un club escolar al borde de la clausura recluta fantasmas para completar el número mínimo de miembros.' },
  { id: 9,  title: 'Kaiju & Café',          author: 'E. Fujita',  source: 'sofi', genres: ['Slice of life', 'Acción'], latest: 18, isNew: false, progress: 0,  lastRead: 0,  status: 'En emisión',
    synopsis: 'Entre ataques de monstruos gigantes, una cafetería familiar se convierte en el refugio favorito de héroes cansados.' },
];
const GENRES = ['Todos', ...new Set(MANGAS.flatMap(m => m.genres))];
