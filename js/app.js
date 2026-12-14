/* DaiskiM – ESTADO, RENDER, NAVEGACIÓN, LECTOR E INIT (js/app.js) */
/* ---------- 3) ESTADO ---------- */
const state = {
  view: 'home',
  source: 'all',
  genre: 'Todos',
  query: '',
  library: new Set([1, 3]),       // TODO: persistir (localStorage / Capacitor Preferences)
  current: null,                   // manga abierto en detalle
  chapters: [],
  sortDesc: true,
  reader: { manga: null, chapter: 1, pages: [], index: 0, uiVisible: true },
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const sourceName = (id) => (SOURCES.find(s => s.id === id) || {}).name || id;

/* ---------- 4) RENDER ---------- */
function mangaCard(m, i = 0) {
  return `
    <div class="manga-card" data-id="${m.id}" style="animation-delay:${i * 40}ms">
      <div class="cover">
        <img loading="lazy" src="${cover('manga' + m.id)}" alt="${m.title}" />
        ${m.isNew ? '<span class="badge-new">NUEVO</span>' : ''}
      </div>
      <h4>${m.title}</h4>
      <small>Cap. ${m.latest}</small>
    </div>`;
}

function skeletonGrid(n = 6) {
  return Array.from({ length: n }, () => '<div><div class="skeleton" style="aspect-ratio:2/3"></div><div class="skeleton mt-2" style="height:12px;width:80%"></div></div>').join('');
}

function renderContinue() {
  const items = MANGAS.filter(m => m.progress > 0 && m.progress < 100);
  $('#continueList').innerHTML = items.map(m => `
    <div class="continue-card" data-id="${m.id}" data-continue="1">
      <img src="${cover('manga' + m.id)}" alt="${m.title}" />
      <div class="info">
        <div><h3>${m.title}</h3><small>Cap. ${m.lastRead} · ${sourceName(m.source)}</small></div>
        <div>
          <div class="progress"><div class="progress-bar" style="width:${m.progress}%"></div></div>
          <small>${m.progress}% leído</small>
        </div>
      </div>
    </div>`).join('') || '<div class="empty w-100">Aún no has empezado ninguna lectura</div>';
}

function renderSourceChips() {
  const all = [{ id: 'all', name: 'Todas' }, ...SOURCES];
  $('#sourceChips').innerHTML = all.map(s =>
    `<button class="chip ${state.source === s.id ? 'active' : ''}" data-source="${s.id}">${s.name}</button>`).join('');
}

function filtered(extra = () => true) {
  const q = state.query.trim().toLowerCase();
  return MANGAS.filter(m => extra(m) && (!q || m.title.toLowerCase().includes(q) || m.author.toLowerCase().includes(q)));
}

function renderGrid(selector, list) {
  $(selector).innerHTML = list.length
    ? list.map(mangaCard).join('')
    : '<div class="empty" style="grid-column:1/-1"><i class="bi bi-emoji-frown"></i>Sin resultados</div>';
}

function renderHome() {
  renderSourceChips();
  renderGrid('#homeGrid', filtered(m => state.source === 'all' || m.source === state.source));
}
function renderExplore() {
  $('#genreChips').innerHTML = GENRES.map(g =>
    `<button class="chip ${state.genre === g ? 'active' : ''}" data-genre="${g}">${g}</button>`).join('');
  renderGrid('#exploreGrid', filtered(m => state.genre === 'Todos' || m.genres.includes(state.genre)));
}
function renderLibrary() {
  renderGrid('#libraryGrid', filtered(m => state.library.has(m.id)));
}
function renderSettings() {
  $('#sourceList').innerHTML = SOURCES.map(s => `
    <div class="source-item">
      <span class="source-dot"></span>
      <div class="flex-grow-1"><div class="fw-semibold">${s.name}</div><small class="text-secondary">${s.url}</small></div>
      <i class="bi bi-chevron-right text-secondary"></i>
    </div>`).join('');
}
function renderAll() { renderContinue(); renderHome(); renderExplore(); renderLibrary(); renderSettings(); }

/* ---------- 5) NAVEGACIÓN ---------- */
function showView(name) {
  state.view = name;
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'view-' + name));
  $$('.nav-btn').forEach(b => {
    const on = b.dataset.view === name;
    b.classList.toggle('active', on);
    const ic = b.querySelector('i');
    ic.className = ic.className.replace(/-fill/, '');            // quita relleno
    if (on) ic.className = ic.className.replace(/(bi-[a-z-]+)$/, '$1-fill');
  });
  closeDetail(); // si había un detalle abierto, lo cerramos
}

async function openDetail(id) {
  const m = MANGAS.find(x => x.id === id);
  state.current = m;
  const img = cover('manga' + m.id);
  $('#detailCover').src = img;
  $('#detailBg').style.backgroundImage = `url(${img})`;
  $('#detailTitle').textContent = m.title;
  $('#detailMeta').textContent = `${m.author} · ${sourceName(m.source)} · ${m.status}`;
  $('#detailTags').innerHTML = m.genres.map(g => `<span class="tag">${g}</span>`).join('');
  $('#detailSynopsis').textContent = m.synopsis;
  $('#readNowLabel').textContent = m.lastRead ? `Continuar · Cap. ${m.lastRead}` : 'Empezar a leer';
  updateFavIcon();
  $('#chapterList').innerHTML = '<div class="skeleton" style="height:52px;margin-bottom:8px"></div>'.repeat(4);
  $('#screen-detail').scrollTop = 0;
  $('#screen-detail').classList.add('open');
  state.chapters = await fetchChapters(m);
  renderChapters();
}
function renderChapters() {
  const m = state.current;
  const list = [...state.chapters].sort((a, b) => state.sortDesc ? b.number - a.number : a.number - b.number);
  $('#chapterCount').textContent = `${list.length} capítulos`;
  $('#chapterList').innerHTML = list.map(c => `
    <div class="chapter-item ${c.number <= m.lastRead ? 'read' : ''}" data-ch="${c.number}">
      <div><div class="fw-semibold">${c.title}</div><small class="text-secondary">${c.date}</small></div>
      <i class="bi ${c.number <= m.lastRead ? 'bi-check2-circle text-success' : 'bi-chevron-right text-secondary'}"></i>
    </div>`).join('');
}
function closeDetail() { $('#screen-detail').classList.remove('open'); }
function updateFavIcon() {
  const on = state.library.has(state.current?.id);
  $('#favBtn').innerHTML = `<i class="bi ${on ? 'bi-bookmark-fill text-danger' : 'bi-bookmark'}"></i>`;
}

/* ---------- 6) LECTOR ---------- */
async function openReader(manga, chapter) {
  const r = state.reader;
  r.manga = manga; r.chapter = chapter; r.index = 0; r.uiVisible = true;
  $('#readerTitle').textContent = manga.title;
  $('#readerChapter').textContent = `Capítulo ${chapter}`;
  $('#readerImg').removeAttribute('src');
  setUI(true);
  $('#screen-reader').classList.add('open');
  r.pages = await fetchPages(manga, chapter);
  $('#pageRange').max = r.pages.length;
  showPage(0);
  saveProgress(manga.id, chapter, 0);
}
function showPage(i) {
  const r = state.reader;
  r.index = Math.min(Math.max(i, 0), r.pages.length - 1);
  const img = $('#readerImg');
  img.style.animation = 'none'; img.offsetHeight; img.style.animation = ''; // reinicia animación
  img.src = r.pages[r.index];
  $('#pageRange').value = r.index + 1;
  $('#pageLabel').textContent = `${r.index + 1} / ${r.pages.length}`;
  $('#prevPage').disabled = r.index === 0 && r.chapter === 1;
  $('#prevChapter').disabled = r.chapter <= 1;
  $('#nextChapter').disabled = r.chapter >= r.manga.latest;
  // precarga la siguiente página
  if (r.pages[r.index + 1]) new Image().src = r.pages[r.index + 1];
}
function nextPage() {
  const r = state.reader;
  if (r.index < r.pages.length - 1) showPage(r.index + 1);
  else if (r.chapter < r.manga.latest) openReader(r.manga, r.chapter + 1);   // pasa al siguiente capítulo
}
function prevPage() {
  const r = state.reader;
  if (r.index > 0) showPage(r.index - 1);
  else if (r.chapter > 1) openReader(r.manga, r.chapter - 1);
}
function setUI(visible) {
  state.reader.uiVisible = visible;
  $('#readerTop').classList.toggle('hidden-ui', !visible);
  $('#readerBottom').classList.toggle('hidden-ui', !visible);
}
function closeReader() {
  $('#screen-reader').classList.remove('open');
  renderAll();
  if (state.current) { $('#readNowLabel').textContent = `Continuar · Cap. ${state.current.lastRead}`; renderChapters(); }
}

/* ---------- 7) EVENTOS + INIT ---------- */
document.addEventListener('click', (e) => {
  const card = e.target.closest('.manga-card, .continue-card');
  if (card) {
    const id = +card.dataset.id;
    if (card.dataset.continue) {                    // "continuar leyendo" abre el lector directo
      const m = MANGAS.find(x => x.id === id);
      state.current = m;
      fetchChapters(m).then(c => state.chapters = c);
      return openReader(m, m.lastRead || 1);
    }
    return openDetail(id);
  }
  const chip = e.target.closest('.chip');
  if (chip) {
    if (chip.dataset.source) { state.source = chip.dataset.source; renderHome(); }
    if (chip.dataset.genre)  { state.genre = chip.dataset.genre;   renderExplore(); }
    return;
  }
  const nav = e.target.closest('.nav-btn');
  if (nav) return showView(nav.dataset.view);

  const ch = e.target.closest('.chapter-item');
  if (ch) return openReader(state.current, +ch.dataset.ch);
});

$('#detailBack').onclick = closeDetail;
$('#readNowBtn').onclick = () => openReader(state.current, state.current.lastRead || 1);
$('#sortBtn').onclick = () => { state.sortDesc = !state.sortDesc; renderChapters(); };
$('#favBtn').onclick = () => {
  const id = state.current.id;
  state.library.has(id) ? state.library.delete(id) : state.library.add(id);
  updateFavIcon(); renderLibrary();
};
$('#seeAll').onclick = (e) => { e.preventDefault(); showView('explore'); };
$('#avatarBtn').onclick = () => showView('settings');

// Buscador: filtra en vivo en las pantallas con grid
// TODO(API): si el servidor soporta búsqueda -> fetch(`${baseUrl}/search?q=${query}`) con debounce de ~300 ms
$('#searchInput').addEventListener('input', (e) => {
  state.query = e.target.value;
  if (state.view === 'settings') showView('home');
  renderHome(); renderExplore(); renderLibrary();
});

// Lector
$('#readerBack').onclick = closeReader;
$('#tapRight').onclick = nextPage;
$('#tapLeft').onclick = prevPage;
$('#tapCenter').onclick = () => setUI(!state.reader.uiVisible);
$('#nextPage').onclick = nextPage;
$('#prevPage').onclick = prevPage;
$('#nextChapter').onclick = () => openReader(state.reader.manga, state.reader.chapter + 1);
$('#prevChapter').onclick = () => openReader(state.reader.manga, state.reader.chapter - 1);
$('#pageRange').oninput = (e) => showPage(+e.target.value - 1);
document.addEventListener('keydown', (e) => {
  if (!$('#screen-reader').classList.contains('open')) return;
  if (e.key === 'ArrowRight') nextPage();
  if (e.key === 'ArrowLeft') prevPage();
  if (e.key === 'Escape') closeReader();
});

// Gesto de deslizar (swipe) en el lector
let touchX = null;
$('#screen-reader').addEventListener('touchstart', (e) => touchX = e.touches[0].clientX, { passive: true });
$('#screen-reader').addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 60) dx < 0 ? nextPage() : prevPage();
  touchX = null;
});

// Arranque: muestra skeletons y luego carga datos
(async function init() {
  $('#homeGrid').innerHTML = skeletonGrid(6);
  await fetchMangaList();   // TODO(API): aquí llenarías MANGAS con la respuesta real
  renderAll();
  setTimeout(() => $('#splash').classList.add('hide'), 900);
})();
