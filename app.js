(function () {
  'use strict';

  const API_BASE = (typeof API_URL !== 'undefined' && API_URL) ? API_URL : '';
  const K = { token: 'sitios_token', cache: 'sitios_cache', theme: 'sitios_theme', city: '', cocinas: 'sitios_cocinas', favs: 'sitios_favs' };
  const TIPOS = ['Restaurante', 'Bar', 'Cafetería', 'Heladería', 'Coctelería', 'Buffet'];
  const COCINAS = ['Española', 'Italiana', 'Japonesa', 'Mexicana', 'China', 'India', 'Tailandesa', 'Coreana', 'Vietnamita', 'Griega', 'Libanesa/Árabe', 'Francesa', 'Mediterránea', 'Peruana', 'Hamburguesa', 'Pizza', 'Kebab', 'Tapas'];
  const VOLS = ['Sí', 'Tal vez', 'No'];
  const MOMENTOS = ['Desayuno', 'Brunch', 'Comida', 'Merienda', 'Cena', 'Copas'];
  const SERVICIOS = ['En local', 'A domicilio', 'Para recoger'];
  const DIETAS = ['Vegano', 'Vegetariano', 'Sin gluten', 'Omnívoro'];
  const MAPA_DIETAS = DIETAS.slice();
  const PERSONAS = (typeof PERSONAS_NOMBRES !== 'undefined' && Array.isArray(PERSONAS_NOMBRES) && PERSONAS_NOMBRES.length) ? PERSONAS_NOMBRES : ['Ana', 'Paola'];
  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const VIEWS = ['resumen', 'visitas', 'anadir', 'mapa'];

  const ICONS = {
    chart: '<path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V7"/><path d="M17 16v-3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.9-3M4 5v4h4"/><path d="M4 13a8 8 0 0 0 14.9 3M20 19v-4h-4"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1 0 1.9-.2 2.7-.5"/>',
    note: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    cam: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bag: '<path d="M5.5 8h13l-1.1 12.2a1.5 1.5 0 0 1-1.5 1.3H8.1a1.5 1.5 0 0 1-1.5-1.3L5.5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    tag: '<path d="M12.6 2.6 21 11a2 2 0 0 1 0 2.8l-7.2 7.2a2 2 0 0 1-2.8 0L2.6 12.6A2 2 0 0 1 2 11.2V4a2 2 0 0 1 2-2h7.2a2 2 0 0 1 1.4.6z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15.5 9.7c-.8-1-2-1.5-3.5-1.5-2 0-3.5 1-3.5 2.3 0 3 7 1.6 7 4.5 0 1.4-1.6 2.5-3.5 2.5-1.5 0-2.7-.5-3.5-1.5"/>',
    heart: '<path d="M19.5 13.6C21 12.2 22 10.6 22 8.9A5.4 5.4 0 0 0 16.6 3.5c-1.7 0-3.3.9-4.6 2.6-1.3-1.7-2.9-2.6-4.6-2.6A5.4 5.4 0 0 0 2 8.9c0 1.7 1 3.3 2.5 4.7l7 6.6 7-6.6z"/>',
    leaf: '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19c3-5 7-9 11-11"/>',
    flame: '<path d="M12 22c4.4 0 7-2.8 7-6.7 0-2.8-1.6-5-3.2-7C14.3 6.2 13 4.3 13 2c-3.5 2-5.5 5-5.5 8.3 0 0-1.8-1-1.8-3.3C4.2 8.6 3 11 3 13.3 3 19.2 7.6 22 12 22z"/>',
    plate: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    store: '<path d="M4 10v10h16V10"/><path d="M3.5 6.5 5 10h14l1.5-3.5"/><path d="M3.5 6.5a2.8 2.8 0 0 1 5.5 0 2.8 2.8 0 0 1 6 0 2.8 2.8 0 0 1 5.5 0"/><path d="M9.5 20v-5h5v5"/>'
  };

  const state = {
    visits: [], view: 'resumen', q: '', sort: 'fecha',
    editId: null, form: null, loading: false, offline: false, gastoView: 'mes', visitasView: 'mes',
    listTab: 'visitas', fCity: 'Todas', fCocina: 'Todas', fDietas: [], favOnly: false, favs: {}, mapCity: 'Barcelona', mapDiets: []
  };

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function norm(s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  }
  function capWords(s) { s = String(s || ''); return s.replace(/(^|\s)\S/g, (m) => m.toLocaleUpperCase('es')); }
  function cap1(s) { s = String(s == null ? '' : s); const i = s.search(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/); return i < 0 ? s : s.slice(0, i) + s[i].toUpperCase() + s.slice(i + 1); }
  const nf2 = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: 2, useGrouping: 'always' });
  const nf1 = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const eur = (n) => nf2.format(n) + ' €';
  const dec = (n) => nf1.format(n);
  function fdate(iso) { const p = String(iso).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso; }
  function df(iso) { return fdate(iso) || 'Fecha desconocida'; }
  function md(t) { return esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }
  function mdBold(t) {
    const s = t.selectionStart, en = t.selectionEnd, v = t.value, sel = v.slice(s, en);
    t.value = v.slice(0, s) + '**' + sel + '**' + v.slice(en);
    t.selectionStart = s + 2; t.selectionEnd = s + 2 + sel.length;
    t.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function today() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function icon(n) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[n] + '</svg>';
  }
  function lic(t, ic) { return '<i class="dt-ic">' + icon(ic) + '</i>' + t; }
  function avg(arr) {
    const a = arr.filter((x) => typeof x === 'number' && isFinite(x));
    return a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
  }
  function sum(arr) { return arr.reduce((s, x) => s + (typeof x === 'number' && isFinite(x) ? x : 0), 0); }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : null; }
  function isGmapsUrl(u) {
    try {
      const x = new URL(u), h = x.hostname.toLowerCase();
      if (h === 'maps.app.goo.gl') return true;
      if (h !== 'goo.gl' && h !== 'google.com' && h !== 'www.google.com' && h !== 'maps.google.com') return false;
      return x.pathname.indexOf('/maps') === 0;
    } catch (e) { return false; }
  }
  function isGmapsShort(u) {
    try {
      const x = new URL(u), h = x.hostname.toLowerCase();
      return h === 'maps.app.goo.gl' || (h === 'goo.gl' && x.pathname.indexOf('/maps') === 0);
    } catch (e) { return false; }
  }
  function mapsQuery(url) {
    try {
      const u = new URL(url); const host = u.hostname; const s = u.pathname + u.search;
      if (isGmapsShort(url)) return '';
      const at = s.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
      const d3 = s.match(/!3d(-?\d+(?:\.\d+)?)/); const d4 = s.match(/!4d(-?\d+(?:\.\d+)?)/);
      if (d3 && d4) return d3[1] + ',' + d4[1];
      if (at) return at[1] + ',' + at[2];
      const q = u.searchParams.get('q') || u.searchParams.get('query') || u.searchParams.get('destination') || u.searchParams.get('daddr') || u.searchParams.get('center') || u.searchParams.get('ll');
      if (q) return q;
      const place = s.match(/\/maps\/place\/([^/?#]+)/);
      return place ? decodeURIComponent(place[1].replace(/\+/g, ' ')) : '';
    } catch (e) { return String(url || ''); }
  }
  function mapsEmbed(url) {
    if (!url) return '';
    if (/\/maps\/embed|output=embed/i.test(url)) return url;
    const q = mapsQuery(url);
    if (q) return 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&t=&z=15&ie=UTF8&iwloc=&hl=es&output=embed';
    try {
      const u = new URL(url);
      if (isGmapsShort(url)) return '';
      if (/(^|\.)google\.com$/i.test(u.hostname)) return u.href + (u.href.includes('?') ? '&' : '?') + 'output=embed';
    } catch (e) {}
    const plain = String(url || '');
    return plain ? 'https://maps.google.com/maps?q=' + encodeURIComponent(plain) + '&t=&z=15&ie=UTF8&iwloc=&hl=es&output=embed' : '';
  }

  /* ---------- Datos ---------- */
  function num(x) {
    if (x === '' || x == null) return null;
    const n = Number(String(x).replace(',', '.'));
    return isFinite(n) ? n : null;
  }
  function servicioValue(s) {
    const x = norm(s);
    if (x === 'en el local') return 'En local';
    return SERVICIOS.find((o) => norm(o) === x) || '';
  }
  function dietList(x) {
    const arr = Array.isArray(x) ? x : String(x || '').split(/[·,;]/);
    const out = [];
    arr.forEach((s) => { const hit = DIETAS.find((d) => norm(d) === norm(s)); if (hit && out.indexOf(hit) < 0) out.push(hit); });
    return out;
  }
  function customCocinas() { try { return JSON.parse(read(K.cocinas) || '[]'); } catch (e) { return []; } }
  function cocinaOptions() {
    const counts = {};
    state.visits.forEach((v) => { const c = String(v.cocina || '').trim(); if (c && c !== 'Otra') counts[c] = (counts[c] || 0) + 1; });
    const seen = {};
    COCINAS.forEach((c) => { seen[c] = 1; });
    const extra = {};
    customCocinas().concat(state.visits.map((v) => v.cocina)).forEach((c) => {
      c = String(c || '').trim();
      if (c && c !== 'Otra' && !seen[c] && COCINAS.indexOf(c) < 0) extra[c] = 1;
    });
    return COCINAS.concat(Object.keys(extra).sort((a, b) => a.localeCompare(b)))
      .map((c, i) => ({ c: c, i: i }))
      .sort((a, b) => {
        const d = (counts[b.c] || 0) - (counts[a.c] || 0);
        if (d) return d;
        const ai = COCINAS.indexOf(a.c), bi = COCINAS.indexOf(b.c);
        if (ai >= 0 && bi >= 0) return ai - bi;
        if (ai >= 0) return -1;
        if (bi >= 0) return 1;
        return a.c.localeCompare(b.c);
      }).map((x) => x.c);
  }
  function saveCustomCocina(c) {
    c = String(c || '').trim();
    if (!c || COCINAS.indexOf(c) >= 0) return;
    const l = customCocinas();
    if (l.indexOf(c) < 0) { l.push(c); store(K.cocinas, JSON.stringify(l)); }
  }
  function visitNota(v) {
    const a = [v.comida, v.experiencia, v.calidad].filter((x) => typeof x === 'number' && isFinite(x) && x > 0);
    return a.length ? Math.round(avg(a) * 10) / 10 : null;
  }
  function normalizeRow(r) {
    const v = {
      id: String(r.id || ''),
      restaurante: capWords(String(r.restaurante || '').trim()),
      fecha: String(r.fecha || '').slice(0, 10),
      momento: capWords(String(r.momento || '').trim()),
      servicio: servicioValue(r.servicio),
      dietas: dietList(r.dietas),
      ciudad: capWords(String(r.ciudad || '').trim()),
      tipo: String(r.tipo || '').trim(),
      cocina: String(r.cocina || '').trim(),
      gasto: num(r.gasto),
      comida: num(r.comida), experiencia: num(r.experiencia), calidad: num(r.calidad),
      volveriamos: String(r.volveriamos || '').trim(),
      maps: String(r.maps || '').trim(),
      notas: String(r.notas || '').trim(),
      platoAna: String(r.platoAna || '').trim(), platoPaola: String(r.platoPaola || '').trim(),
      fotos: (Array.isArray(r.fotos) ? r.fotos : []).map((p) => ({ id: String((p && p.id) || ''), pie: String((p && p.pie) || ''), orden: num((p && p.orden) || 0) })).filter((p) => p.id),
      lat: num(r.lat), lng: num(r.lng)
    };
    v.nota = visitNota(v);
    return v;
  }
  function saveCache() { store(K.cache, JSON.stringify(state.visits)); }
  function readCache() { try { return JSON.parse(read(K.cache) || '[]'); } catch (e) { return []; } }
  function readFavs() { try { return JSON.parse(read(K.favs) || '{}'); } catch (e) { return {}; } }
  function saveFavs() { store(K.favs, JSON.stringify(state.favs)); }
  function favKey(name, ciudad) { return norm(name) + '|' + norm(ciudad); }
  function applyList(j) {
    state.visits = (j.rows || []).map(normalizeRow).filter((v) => v.restaurante);
    state.favs = {};
    (j.favs || []).forEach((k) => { state.favs[k] = 1; });
    saveFavs();
  }
  function toggleFav(key, nombre, ciudad) {
    const on = !state.favs[key];
    if (on) state.favs[key] = 1; else delete state.favs[key];
    saveFavs(); renderAll();
    api('fav', { key: key, nombre: nombre, ciudad: ciudad, on: on }).catch((err) => {
      if (on) delete state.favs[key]; else state.favs[key] = 1;
      saveFavs(); renderAll(); toast(errMsg(err));
    });
  }

  function api(action, data) {
    data = data || {};
    const fail = (msg, code) => { const e = new Error(msg || 'server'); e.code = code || 'server'; return Promise.reject(e); };
    const payload = { action: action };
    if (action === 'login') payload.password = data.password;
    else if (action === 'logout') payload.token = read(K.token) || '';
    else {
      const token = read(K.token) || '';
      if (!token) return fail('auth', 'auth');
      payload.token = token;
    }
    if (action === 'add' || action === 'update') payload.visit = data;
    else if (action === 'delete') payload.id = data.id;
    else if (action === 'resolveMaps') payload.url = data.url;
    else if (action === 'uploadPhoto') { payload.visitId = data.visitId; payload.pie = data.pie || ''; payload.orden = data.orden; payload.file = data.file; payload.thumb = data.thumb; }
    else if (action === 'updatePhoto') { payload.id = data.id; payload.pie = data.pie; payload.orden = data.orden; }
    else if (action === 'deletePhoto') payload.id = data.id;
    else if (action === 'photo') { payload.id = data.id; payload.size = data.size; }
    else if (action === 'fav') { payload.key = data.key; payload.nombre = data.nombre; payload.ciudad = data.ciudad; payload.on = data.on; }
    return fetch(API_BASE, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
      .then((r) => r.json()).then((j) => {
        if (!j || !j.ok) {
          const code = j && (j.code === 'auth' || j.code === 'config') ? j.code : (j && j.code === 'wait' ? 'wait' : 'server');
          return fail((j && j.error) || 'server', code);
        }
        if (action === 'login') return { ok: true, token: j.token };
        if (action === 'list') return { ok: true, rows: (j.visits || []).map(normalizeRow), favs: j.favs || [] };
        if (action === 'resolveMaps') return { ok: true, url: j.url || data.url };
        if (action === 'add' || action === 'update') { const row = Object.assign({}, data, { id: j.id || data.id }); return { ok: true, row: normalizeRow(row) }; }
        return j;
      }).catch((e) => { if (e instanceof TypeError) throw e; return fail(e.message, e.code); });
  }
  function errMsg(e) {
    if (e instanceof TypeError) return 'Sin conexión. Mostrando los últimos datos guardados.';
    const m = e && e.message ? String(e.message) : '';
    if (m && m !== 'server' && m !== 'config' && m !== 'auth') return m;
    return 'No se pudo conectar. Inténtalo de nuevo.';
  }

  /* ---------- Avisos y tema ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
  }
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    store(K.theme, t);
    const m = $('#metatheme'); if (m) m.content = t === 'dark' ? '#1f1c18' : '#f1ede6';
    const b = $('#btn-theme');
    b.firstElementChild.innerHTML = icon(t === 'dark' ? 'sun' : 'moon');
    b.setAttribute('aria-label', t === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    const li = $('#lg-theme-icon'); if (li) li.innerHTML = icon(t === 'dark' ? 'sun' : 'moon');
    applyMapTiles();
  }
  function setSync(on) {
    $('#btn-sync').classList.toggle('spin', on);
    $('#status').hidden = !state.offline;
  }

  /* ---------- Carga ---------- */
  let lastLoad = 0;
  function load(manual) {
    if (state.loading) return Promise.resolve();
    state.loading = true; setSync(true);
    return api('list').then((j) => {
      applyList(j);
      saveCache(); state.offline = false; lastLoad = Date.now(); renderAll();
      if (manual) toast('Datos actualizados');
    }).catch((e) => {
      if (e.code === 'auth') { logout(); showLogin('Contraseña incorrecta. Vuelve a escribirla.'); return; }
      if (e.code === 'config') { showLogin(errMsg(e)); return; }
      state.offline = e instanceof TypeError;
      toast(errMsg(e));
    }).then(() => { state.loading = false; setSync(false); });
  }
  function showLogin(msg) {
    $('#login').hidden = false;
    const er = $('#lg-err');
    if (msg) { er.textContent = msg; er.hidden = false; } else { er.hidden = true; }
    setTimeout(() => $('#lg-pass').focus(), 30);
  }
  function login(password) {
    return api('login', { password: password }).then((j) => {
      if (j && j.token) store(K.token, j.token);
      return j;
    });
  }
  function logout() {
    api('logout', {}).catch(() => {});
    clearPhotoCache();
    store(K.token, null); state.visits = []; state.favs = {}; store(K.cache, null); store(K.favs, null); renderAll();
  }

  /* ---------- Navegación ---------- */
  function go(view) {
    if (state.view === 'anadir' && view !== 'anadir' && state.editId) { state.editId = null; clearFormPreviews(); state.form = formDefaults(); }
    state.view = view;
    VIEWS.forEach((v) => { const s = $('#view-' + v); if (s) s.hidden = v !== view; });
    $$('.nav a').forEach((a) => { if (a.dataset.view === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (view === 'resumen') renderResumen();
    if (view === 'visitas') renderVisitas();
    if (view === 'anadir') renderForm();
    if (view === 'mapa') renderMapa();
    window.scrollTo(0, 0);
  }
  function route() {
    const h = (location.hash || '#resumen').slice(1);
    go(VIEWS.indexOf(h) >= 0 ? h : 'resumen');
  }
  function renderAll() {
    if (state.view === 'resumen') renderResumen();
    if (state.view === 'visitas') renderVisitas();
    if (state.view === 'mapa') renderMapa();
    renderDatalists();
  }

  /* ---------- Estadísticas ---------- */
  function groupRestaurants(V) {
    const m = new Map();
    V.forEach((v) => { const k = norm(v.restaurante); if (!m.has(k)) m.set(k, []); m.get(k).push(v); });
    return Array.from(m.values()).map((list) => {
      list.sort((a, b) => b.fecha.localeCompare(a.fecha));
      return {
        name: list[0].restaurante, ciudad: list[0].ciudad, cocina: list[0].cocina, visits: list.length,
        nota: avg(list.map((x) => x.nota)), calidad: avg(list.map((x) => x.calidad)), last: list[0]
      };
    });
  }
  function groupAvg(V, field, valueFn) {
    const m = new Map();
    V.forEach((v) => {
      const k = v[field]; if (!k) return;
      const x = valueFn(v); if (x == null) return;
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(x);
    });
    return Array.from(m.entries()).map(([k, a]) => ({ label: k, value: avg(a), n: a.length })).sort((a, b) => b.value - a.value);
  }
  function hbars(items, max) {
    const mx = max || Math.max.apply(null, items.map((i) => i.value).concat([1]));
    return items.map((i) =>
      '<div class="hb"><span class="hb-l" title="' + esc(i.label) + '">' + esc(i.label) + '</span><span class="hb-t"><span class="hb-f" style="width:' +
      Math.max(2, Math.round(i.value / mx * 100)) + '%"></span></span><span class="hb-v">' + esc(i.text) + '</span></div>'
    ).join('');
  }
  function columns(items, fmt) {
    const mx = Math.max.apply(null, items.map((i) => i.value).concat([1]));
    return '<div class="cols">' + items.map((i) => {
      const h = i.value > 0 ? Math.max(3, Math.round(i.value / mx * 84)) : 2;
      return '<div class="col' + (i.old ? ' m-old' : '') + '" title="' + esc(i.label + ': ' + fmt(i.value)) + '"><div class="cplot"><span class="cv">' +
        (i.value > 0 ? esc(fmt(i.value)) : '') + '</span><span class="cbar' + (i.value > 0 ? '' : ' z') + '" style="height:' + h + 'px"></span></div><span class="cl">' + esc(i.label) + '</span></div>';
    }).join('') + '</div>';
  }
  function card(title, sub, body) {
    return '<section class="card"><h3>' + esc(title) + '</h3>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '<div style="height:10px"></div>') + '<div class="cbody">' + body + '</div></section>';
  }
  function periodCard(aria, active, options, subs, bodies, dataName) {
    return '<section class="card"><div class="seg card-seg" data-active="' + active + '" role="radiogroup" aria-label="' + esc(aria) + '">' +
      options.map((o) => '<button type="button" role="radio" aria-checked="' + (active === o[0]) + '" data-' + dataName + '="' + o[0] + '">' + esc(o[1]) + '</button>').join('') +
      '</div><p class="sub"><span data-sub="mes"' + (active === 'mes' ? '' : ' hidden') + '>' + esc(subs.mes) + '</span><span data-sub="anio"' + (active === 'anio' ? '' : ' hidden') + '>' + esc(subs.anio) + '</span></p>' +
      '<div class="cbody"><div data-body="mes"' + (active === 'mes' ? '' : ' hidden') + '>' + bodies.mes + '</div><div data-body="anio"' + (active === 'anio' ? '' : ' hidden') + '>' + bodies.anio + '</div></div></section>';
  }
  function srows(items) {
    if (!items.length) return '<p class="note">Todavía no hay datos para esto.</p>';
    return items.map((i) => '<div class="srow"><div><b>' + esc(i.name) + '</b><small>' + esc(i.meta) + '</small></div><div class="r">' + esc(i.right) + '</div></div>').join('');
  }
  function avgTable(groups, fmt) {
    if (!groups.length) return '<p class="note">Todavía no hay datos para esto.</p>';
    return groups.map((g) => '<div class="trow"><span class="tl" title="' + esc(g.label) + '">' + esc(g.label) + '</span><span class="tv">' + g.n + (g.n === 1 ? ' visita' : ' visitas') + '</span><span class="tr">' + esc(fmt(g.value)) + '</span></div>').join('');
  }

  function renderResumen() {
    const el = $('#view-resumen'); if (!el) return;
    const V = state.visits;
    if (!V.length) {
      el.innerHTML = '<div class="empty"><h2>Empieza vuestro registro</h2><p>Todavía no hay visitas. Apunta la primera y aquí aparecerán las estadísticas.</p><a class="btn pri" href="#anadir" style="display:inline-flex;align-items:center;text-decoration:none">Añadir visita</a></div>';
      return;
    }
    const rest = groupRestaurants(V);
    const notaMedia = avg(V.map((v) => v.nota));
    const gastoTotal = sum(V.map((v) => v.gasto));
    const conGasto = V.filter((v) => v.gasto != null);
    const gastoPersona = conGasto.length ? gastoTotal / PERSONAS.length : null;
    const gastoComida = conGasto.length ? gastoTotal / conGasto.length : null;
    const resp = V.filter((v) => VOLS.indexOf(v.volveriamos) >= 0);
    const si = resp.filter((v) => v.volveriamos === 'Sí').length;
    const kpis = [
      ['Visitas', String(V.length)], ['Sitios distintos', String(rest.length)],
      ['Nota media', notaMedia == null ? '—' : dec(notaMedia)], ['Gasto total', eur(gastoTotal)],
      ['Gasto por persona', gastoPersona == null ? '—' : eur(gastoPersona)],
      ['Gasto medio x comida', gastoComida == null ? '—' : eur(gastoComida)]
    ];

    const now = new Date(); const mesVis = []; const mesGasto = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const p = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
      const del = V.filter((v) => v.fecha.slice(0, 7) === p);
      mesVis.push({ label: MESES[d.getMonth()], value: del.length, old: i >= 6 });
      mesGasto.push({ label: MESES[d.getMonth()], value: sum(del.map((v) => v.gasto)), old: i >= 6 });
    }
    const mesesConGasto = mesGasto.filter((m) => m.value > 0);
    const gastoMes = mesesConGasto.length ? sum(mesesConGasto.map((m) => m.value)) / mesesConGasto.length : null;

    const years = {};
    V.forEach((v) => { const y = v.fecha.slice(0, 4); if (y) years[y] = (years[y] || 0) + 1; });
    const yearItems = Object.keys(years).sort().reverse().map((y) => ({ label: y, value: years[y], text: String(years[y]) }));
    const gastoYear = {};
    V.forEach((v) => { const y = v.fecha.slice(0, 4); if (y && v.gasto != null) gastoYear[y] = (gastoYear[y] || 0) + v.gasto; });
    const gastoYearItems = Object.keys(gastoYear).sort().reverse().map((y) => ({ label: y, value: gastoYear[y], text: eur(gastoYear[y]) }));
    const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const diaCount = [0, 0, 0, 0, 0, 0, 0];
    V.forEach((v) => { const d = new Date(v.fecha + 'T12:00:00'); if (!isNaN(d.getTime())) diaCount[d.getDay()]++; });
    const diaItems = diaCount.map((n, i) => ({ label: DIAS[i], value: n, text: String(n) })).filter((x) => x.value > 0).sort((a, b) => b.value - a.value);
    const momentoItems = MOMENTOS.map((m) => { const n = V.filter((v) => v.momento === m).length; return { label: m, value: n, text: String(n) }; });
    const servicioItems = SERVICIOS.map((s) => {
      const list = V.filter((v) => v.servicio === s);
      const g = sum(list.map((v) => v.gasto));
      return { label: s, value: list.length, text: String(list.length) + (g > 0 ? ' · ' + eur(g) : '') };
    });

    const rep = rest.filter((r) => r.visits >= 2).sort((a, b) => b.visits - a.visits || a.name.localeCompare(b.name)).slice(0, 5);
    const top = rest.slice().sort((a, b) => b.visits - a.visits)[0];
    const repBody = rep.length
      ? srows(rep.map((r) => ({ name: r.name, meta: [r.ciudad, r.cocina, r.last ? df(r.last.fecha) : ''].filter(Boolean).join(' · '), right: r.visits + (r.visits === 1 ? ' visita' : ' visitas') })))
      : '<p class="note">Todavía no hay ningún sitio repetido.</p>';
    const masVisitado = top && top.visits >= 2 ? '<p class="note">Más visitado de todos los tiempos: <b>' + esc(top.name) + '</b> (' + top.visits + ' visitas)</p>' : '';

    const mejores = rest.filter((r) => r.nota != null).sort((a, b) => b.nota - a.nota).slice(0, 5);
    const calPrecio = rest.filter((r) => r.calidad != null).sort((a, b) => b.calidad - a.calidad || (b.nota || 0) - (a.nota || 0)).slice(0, 3);
    const evitar = rest.filter((r) => (r.nota != null && r.nota < 3) || r.last.volveriamos === 'No')
      .sort((a, b) => (a.nota || 0) - (b.nota || 0)).slice(0, 5);

    const porCocina = groupAvg(V, 'cocina', (v) => v.nota);
    const porTipo = groupAvg(V, 'tipo', (v) => v.nota);
    const porCiudad = groupAvg(V, 'ciudad', (v) => v.nota);
    const gastoCiudad = groupAvg(V, 'ciudad', (v) => v.gasto);

    const vc = { 'Sí': 0, 'Tal vez': 0, 'No': 0 };
    resp.forEach((v) => { vc[v.volveriamos]++; });
    const seg = (n, cls) => n ? '<span class="' + cls + '" style="flex:' + n + '"></span>' : '';
    const volBody = resp.length
      ? '<div class="meter" role="img" aria-label="Sí ' + vc['Sí'] + ', tal vez ' + vc['Tal vez'] + ', no ' + vc['No'] + '">' + seg(vc['Sí'], 'sw-si') + seg(vc['Tal vez'], 'sw-tal') + seg(vc['No'], 'sw-no') + '</div>' +
        '<div class="legend"><span><i class="sw-si"></i>Sí ' + vc['Sí'] + '</span><span><i class="sw-tal"></i>Tal vez ' + vc['Tal vez'] + '</span><span><i class="sw-no"></i>No ' + vc['No'] + '</span></div>'
      : '<p class="note">Todavía no hay respuestas.</p>';

    const visitasCard = periodCard('Periodo de visitas', state.visitasView,
      [['mes', 'Visitas por mes'], ['anio', 'Visitas por año']],
      { mes: 'Últimos 12 meses', anio: 'Visitas totales por año' },
      { mes: columns(mesVis, String), anio: yearItems.length ? hbars(yearItems) : '<p class="note">Sin visitas por año.</p>' },
      'visitas-view');
    const actividad = [
      visitasCard,
      card('Día de la semana', 'Días con más visitas', diaItems.length ? hbars(diaItems) : '<p class="note">Sin fechas válidas.</p>'),
      card('Momento del día', 'Desayuno, comida, merienda o cena', hbars(momentoItems))
    ];
    const favoritos = [
      card('Los que más repetimos', 'Sitios con más de una visita', repBody + masVisitado),
      card('Mejor valorados', 'Nota media por sitio', mejores.length ? hbars(mejores.map((r) => ({ label: r.name, value: r.nota, text: dec(r.nota) })), 5) : '<p class="note">Sin notas todavía.</p>'),
      card('Mejor calidad/precio', null, srows(calPrecio.map((r) => ({ name: r.name, meta: [r.ciudad, r.cocina].filter(Boolean).join(' · '), right: dec(r.calidad) + ' de 5' }))))
    ];
    const valoraciones = [
      card('Nota por cocina', 'Media por visita', avgTable(porCocina, dec)),
      card('Nota por tipo de sitio', null, avgTable(porTipo, dec)),
      card('Nota por ciudad', null, avgTable(porCiudad, dec))
    ];
    const gastoCard = periodCard('Periodo de gasto', state.gastoView,
      [['mes', 'Gasto por mes'], ['anio', 'Gasto por año']],
      { mes: gastoMes == null ? 'Últimos 12 meses' : 'Media mensual: ' + eur(gastoMes), anio: 'Gasto total por año' },
      { mes: columns(mesGasto, (n) => nf2.format(n)), anio: gastoYearItems.length ? hbars(gastoYearItems) : '<p class="note">Sin gastos por año.</p>' },
      'gasto-view');
    const gasto = [
      gastoCard,
      card('Gasto medio por ciudad', 'Por comida', conGasto.length ? avgTable(gastoCiudad, eur) : '<p class="note">Sin gastos apuntados.</p>'),
      card('Consumo', 'En local o a domicilio', hbars(servicioItems))
    ];
    const decisiones = [
      card('¿Volveríamos?', resp.length + ' respuestas', volBody),
      card('Mejor no repetir', 'Nota baja o última visita con «No»', evitar.length ? srows(evitar.map((r) => ({ name: r.name, meta: [r.ciudad, r.cocina].filter(Boolean).join(' · '), right: r.nota == null ? '—' : dec(r.nota) }))) : '<p class="note">Ninguno por ahora.</p>')
    ];
    const section = (t, cs, natural) => '<h2 class="grouptitle">' + esc(t) + '</h2><div class="grid' + (natural ? ' grid-natural' : '') + '">' + cs.join('') + '</div>';
    el.innerHTML = '<div class="kpis">' + kpis.map((k) => '<div class="kpi"><small>' + esc(k[0]) + '</small><b>' + esc(k[1]) + '</b></div>').join('') + '</div>' +
      section('Actividad', actividad) + section('Favoritos', favoritos) + section('Valoraciones', valoraciones) + section('Gasto', gasto) + section('Decisiones', decisiones, true);
  }

  /* ---------- Lista de visitas ---------- */
  function renderVisitas() {
    const el = $('#view-visitas'); if (!el) return;
    const V = state.visits;
    if (!V.length) {
      el.innerHTML = '<div class="empty"><h2>No hay visitas</h2><p>Cuando apuntéis la primera, aparecerá aquí.</p><a class="btn pri" href="#anadir" style="display:inline-flex;align-items:center;text-decoration:none">Añadir visita</a></div>';
      return;
    }
    const cities = ['Todas'].concat(Array.from(new Set(V.map((v) => v.ciudad).filter(Boolean))).sort((a, b) => a.localeCompare(b)));
    const cocinas = ['Todas'].concat(Array.from(new Set(V.map((v) => v.cocina).filter(Boolean))).sort((a, b) => a.localeCompare(b)));
    if (cities.indexOf(state.fCity) < 0) state.fCity = 'Todas';
    if (cocinas.indexOf(state.fCocina) < 0) state.fCocina = 'Todas';
    const nFilt = (state.fCity !== 'Todas' ? 1 : 0) + (state.fCocina !== 'Todas' ? 1 : 0) + state.fDietas.length + (state.favOnly ? 1 : 0);
    const chip = (f, v, on, label) => '<button type="button" class="fchip' + (on ? ' on' : '') + '" data-f="' + f + '" data-v="' + esc(v) + '">' + esc(label) + '</button>';
    el.innerHTML = '<div class="vtop">' +
      '<div class="seg card-seg ltabs" data-active="' + state.listTab + '">' +
      '<button type="button" role="radio" aria-checked="' + (state.listTab === 'visitas') + '" data-ltab="visitas">Visitas</button>' +
      '<button type="button" role="radio" aria-checked="' + (state.listTab === 'lugares') + '" data-ltab="lugares">Lugares</button></div>' +
      '<input id="q" type="search" placeholder="Buscar por nombre" value="' + esc(state.q) + '">' +
      '<select id="sort" aria-label="Ordenar por">' +
        '<option value="fecha">Más reciente</option><option value="nota">Mejor nota</option><option value="gasto">Gasto</option><option value="fav">Favoritos</option></select>' +
      '<button type="button" class="btn flt-toggle" id="flt-toggle" aria-expanded="false">Filtros<span class="flt-n" id="flt-n"' + (nFilt ? '' : ' hidden') + '>' + nFilt + '</span></button>' +
      '</div>' +
      '<div class="flt-panel" id="flt-panel" hidden>' +
      '<div class="fgroup"><div class="flabel">Favoritos</div><div class="fchips">' +
        chip('fav', '1', state.favOnly, 'Solo favoritos') + '</div></div>' +
      '<div class="fgroup"><div class="flabel">Ciudad</div><div class="fchips">' +
        chip('city', 'Todas', state.fCity === 'Todas', 'Todas') + cities.slice(1).map((c) => chip('city', c, state.fCity === c, c)).join('') + '</div></div>' +
      '<div class="fgroup"><div class="flabel">Cocina</div><div class="fchips">' +
        chip('cocina', 'Todas', state.fCocina === 'Todas', 'Todas') + cocinas.slice(1).map((c) => chip('cocina', c, state.fCocina === c, c)).join('') + '</div></div>' +
      '<div class="fgroup flt-last"><div class="flabel">Tipo de comida</div><div class="fchips">' +
        DIETAS.map((d) => chip('diet', d, state.fDietas.indexOf(d) >= 0, d)).join('') + '</div></div>' +
      '</div>' +
      '<p class="count"><span id="count"></span>' + (nFilt ? '<button type="button" class="fclear" id="flt-clear">Limpiar</button>' : '') + '</p>' +
      '<div id="rows"></div>';
    $('#sort').value = state.sort;
    if (state.listTab === 'lugares') renderLugares(); else renderRows();
  }
  function visitPasses(v) {
    return (state.fCity === 'Todas' || v.ciudad === state.fCity) &&
      (state.fCocina === 'Todas' || v.cocina === state.fCocina) &&
      (!state.favOnly || state.favs[favKey(v.restaurante, v.ciudad)]) &&
      state.fDietas.every((d) => (v.dietas || []).indexOf(d) >= 0);
  }
  function syncFilters() {
    $$('.fchip[data-f="city"]').forEach((b) => b.classList.toggle('on', b.dataset.v === state.fCity));
    $$('.fchip[data-f="cocina"]').forEach((b) => b.classList.toggle('on', b.dataset.v === state.fCocina));
    $$('.fchip[data-f="diet"]').forEach((b) => b.classList.toggle('on', state.fDietas.indexOf(b.dataset.v) >= 0));
    $$('.fchip[data-f="fav"]').forEach((b) => b.classList.toggle('on', state.favOnly));
    const n = (state.fCity !== 'Todas' ? 1 : 0) + (state.fCocina !== 'Todas' ? 1 : 0) + state.fDietas.length + (state.favOnly ? 1 : 0);
    const nb = $('#flt-n'); if (nb) { nb.hidden = !n; nb.textContent = n; }
    let cl = $('#flt-clear');
    if (n && !cl) { cl = document.createElement('button'); cl.type = 'button'; cl.className = 'fclear'; cl.id = 'flt-clear'; cl.textContent = 'Limpiar'; const c = $('#count'); if (c && c.parentElement) c.parentElement.appendChild(cl); }
    if (cl) cl.hidden = !n;
    if (state.listTab === 'lugares') renderLugares(); else renderRows();
  }
  function loadThumbs() {
    $$('#rows img[data-pt]').forEach((img) => {
      photoObjectUrl(img.dataset.pt, 'thumb').then((u) => { img.src = u; }).catch(() => { img.removeAttribute('src'); });
    });
  }
  function visitCard(v) {
    const nf = (v.fotos || []).length;
    const ics = [];
    if (state.favs[favKey(v.restaurante, v.ciudad)]) ics.push('<i class="fav-ic" title="Favorito">' + icon('heart') + '</i>');
    if (v.nota != null) ics.push('<i title="Nota ' + esc(dec(v.nota)) + '">' + icon('star') + '</i>');
    if (v.momento) ics.push('<i title="' + esc(v.momento) + '">' + icon('clock') + '</i>');
    if (v.servicio) ics.push('<i title="' + esc(v.servicio) + '">' + icon('bag') + '</i>');
    if (nf) ics.push('<i title="' + nf + (nf === 1 ? ' foto' : ' fotos') + '">' + icon('cam') + '<b>' + nf + '</b></i>');
    if (v.maps || (v.lat != null && v.lng != null)) ics.push('<i title="' + esc(v.ciudad || 'Ubicación') + '">' + icon('pin') + '</i>');
    if (v.notas) ics.push('<i title="Notas">' + icon('note') + '</i>');
    return '<button type="button" class="vrow" data-id="' + esc(v.id) + '">' +
      '<span class="v-main">' +
      '<span class="v-name">' + esc(v.restaurante) + '</span>' +
      '<span class="v-sub">' + esc([df(v.fecha), v.ciudad, v.cocina].filter(Boolean).join(' · ')) +
      (ics.length ? ' <span class="v-ics">' + ics.join('') + '</span>' : '') + '</span>' +
      '</span>' +
      '<span class="v-side"><b class="v-nota">' + (v.nota == null ? '—' : dec(v.nota)) + '</b>' +
      '<span class="v-sub2">' + (v.gasto == null ? '' : eur(v.gasto)) + '</span></span></button>';
  }
  function renderRows() {
    const q = norm(state.q);
    let list = state.visits.filter((v) => visitPasses(v) &&
      (!q || norm(v.restaurante + ' ' + v.ciudad + ' ' + v.cocina + ' ' + v.tipo).indexOf(q) >= 0));
    const by = state.sort;
    list = list.slice().sort((a, b) => {
      if (by === 'fav') {
        const fa = state.favs[favKey(a.restaurante, a.ciudad)] ? 1 : 0, fb = state.favs[favKey(b.restaurante, b.ciudad)] ? 1 : 0;
        return fb - fa || b.fecha.localeCompare(a.fecha);
      }
      return by === 'nota' ? (b.nota || 0) - (a.nota || 0) : by === 'gasto' ? (b.gasto || 0) - (a.gasto || 0) : b.fecha.localeCompare(a.fecha);
    });
    $('#count').textContent = list.length + (list.length === 1 ? ' visita' : ' visitas');
    $('#rows').innerHTML = list.length ? list.map((v) => visitCard(v)).join('') : '<p class="note">Ninguna visita coincide con el filtro.</p>';
    loadThumbs();
  }

  /* ---------- Lugares ---------- */
  function placeGroups() {
    const m = new Map();
    state.visits.filter(visitPasses).forEach((v) => {
      const k = norm(v.restaurante) + '|' + norm(v.ciudad);
      let g = m.get(k);
      if (!g) { g = { key: k, visits: [], dietas: {}, notas: [], gastos: [] }; m.set(k, g); }
      g.visits.push(v);
      (v.dietas || []).forEach((d) => { g.dietas[d] = 1; });
      if (v.nota != null) g.notas.push(v.nota);
      if (v.gasto != null) g.gastos.push(v.gasto);
    });
    const out = [];
    m.forEach((g) => {
      g.visits.sort((a, b) => b.fecha.localeCompare(a.fecha));
      const last = g.visits[0];
      let thumb = null;
      for (const v of g.visits) { const f = sortedFotos(v)[0]; if (f) { thumb = f.id; break; } }
      out.push({
        key: g.key, name: last.restaurante, ciudad: last.ciudad, cocina: last.cocina, tipo: last.tipo,
        dietas: Object.keys(g.dietas), nota: avg(g.notas), n: g.visits.length, lastFecha: last.fecha,
        gastoMedio: g.gastos.length ? sum(g.gastos) / g.gastos.length : null,
        volveriamos: last.volveriamos, visits: g.visits, thumb: thumb
      });
    });
    return out;
  }
  function placeCard(g) {
    const thumb = g.thumb ? '<img data-pt="' + esc(g.thumb) + '" alt="">' : '<span class="v-thumb-ph">' + icon('map') + '</span>';
    const tags = g.dietas.map((d) => '<span class="pill v-tag">' + esc(d) + '</span>').join('');
    return '<button type="button" class="vrow prow" data-place="' + esc(g.key) + '">' +
      '<span class="v-thumb">' + thumb + '</span>' +
      '<span class="v-main">' +
      '<span class="v-name">' + esc(g.name) + (state.favs[g.key] ? ' <i class="fav-ic" title="Favorito">' + icon('heart') + '</i>' : '') + '</span>' +
      '<span class="v-sub">' + esc([g.ciudad, g.cocina].filter(Boolean).join(' · ')) + '</span>' +
      (tags ? '<span class="v-tags">' + tags + '</span>' : '') +
      '</span>' +
      '<span class="v-side"><b class="v-nota">' + (g.nota == null ? '—' : dec(g.nota)) + '</b>' +
      '<span class="v-sub2">' + g.n + (g.n === 1 ? ' visita' : ' visitas') + '</span>' +
      '<span class="v-sub2">última ' + esc(df(g.lastFecha)) + '</span></span></button>';
  }
  function renderLugares() {
    const q = norm(state.q);
    let list = placeGroups().filter((g) => !q || norm(g.name + ' ' + g.ciudad + ' ' + g.cocina + ' ' + g.dietas.join(' ')).indexOf(q) >= 0);
    const by = state.sort;
    list = list.slice().sort((a, b) => {
      if (by === 'fav') {
        const fa = state.favs[a.key] ? 1 : 0, fb = state.favs[b.key] ? 1 : 0;
        return fb - fa || b.lastFecha.localeCompare(a.lastFecha);
      }
      return by === 'nota' ? (b.nota || 0) - (a.nota || 0) : by === 'gasto' ? (b.gastoMedio || 0) - (a.gastoMedio || 0) : b.lastFecha.localeCompare(a.lastFecha);
    });
    $('#count').textContent = list.length + (list.length === 1 ? ' lugar' : ' lugares');
    $('#rows').innerHTML = list.length ? list.map((g) => placeCard(g)).join('') : '<p class="note">Ningún lugar coincide con el filtro.</p>';
    loadThumbs();
  }
  let placeCtx = null;
  function placeForm(g) {
    const lv = g.visits[0], f = formDefaults();
    f.restaurante = lv.restaurante; f.ciudad = lv.ciudad || ''; f.tipo = lv.tipo || 'Restaurante';
    f.cocina = lv.cocina || 'Española'; f.maps = lv.maps || '';
    f.momento = lv.momento || ''; f.servicio = servicioValue(lv.servicio) || 'En local';
    f.dietas = Object.keys(g.dietas).filter((d) => DIETAS.indexOf(d) >= 0);
    return f;
  }
  function histVisit(v) {
    const plats = [];
    if (v.platoAna) plats.push('<b>' + esc(PERSONAS[0] || 'Ana') + ':</b> ' + esc(v.platoAna));
    if (v.platoPaola) plats.push('<b>' + esc(PERSONAS[1] || 'Paola') + ':</b> ' + esc(v.platoPaola));
    let body = '';
    if (plats.length) body += plats.join('<br>');
    if (v.notas) body += (plats.length ? '<br>' : '') + md(v.notas);
    const head = [df(v.fecha), v.momento, v.servicio, v.nota == null ? '' : dec(v.nota), v.gasto == null ? '' : eur(v.gasto)].filter(Boolean).join(' · ');
    const fotos = sortedFotos(v);
    return '<div class="vt">' +
      '<div class="vt-head"><h4>' + esc(head) + '</h4><button class="btn vt-edit" type="button" data-a="edit" data-id="' + esc(v.id) + '">Editar</button></div>' +
      (v.volveriamos ? '<p class="vt-vw">Volveríamos: ' + esc(v.volveriamos) + '</p>' : '') +
      (body ? '<p>' + body + '</p>' : '') +
      (fotos.length ? '<div class="ph-grid vt-photos">' + fotos.map((p) => histPhoto(v, p)).join('') + '</div>' : '') +
      '</div>';
  }
  function histPhoto(v, p) {
    const cap = p.pie ? '<div class="ph-cap">' + md(p.pie) + '</div>' : '';
    return '<div class="ph hist-ph" data-hv="' + esc(v.id) + '" data-hpid="' + esc(p.id) + '">' +
      '<div class="ph-img"><img data-hp="' + esc(p.id) + '" alt="' + esc(p.pie || 'Foto') + '"></div>' + cap + '</div>';
  }
  function openPlace(key) {
    const g = placeGroups().find((x) => x.key === key); if (!g) return;
    placeCtx = { visits: g.visits, key: g.key, nombre: g.name, ciudad: g.ciudad };
    detailVisit = null; pieEditId = null;
    const tags = g.dietas.map((d) => '<span class="pill v-tag">' + esc(d) + '</span>').join('');
    const allFotos = [];
    g.visits.forEach((v) => sortedFotos(v).forEach((p) => allFotos.push({ v: v, p: p })));
    const strip = allFotos.slice(0, 8).map((it) => histPhoto(it.v, it.p)).join('');
    $('#dlg').innerHTML = '<div class="dl"><h2>' + esc(g.name) + '</h2>' +
      '<p class="meta">' + esc([g.ciudad, g.cocina, g.tipo].filter(Boolean).join(' · ')) + '</p>' +
      (tags ? '<div class="v-tags dlg-tags">' + tags + '</div>' : '') +
      '<div class="kp"><div><small>Visitas</small><b>' + g.n + '</b></div>' +
      '<div><small>Nota media</small><b>' + (g.nota == null ? '—' : dec(g.nota)) + '</b></div>' +
      '<div><small>Gasto por visita</small><b>' + (g.gastoMedio == null ? '—' : eur(g.gastoMedio)) + '</b></div></div>' +
      (g.volveriamos ? '<p class="place-vw">Última respuesta: <b>' + esc(g.volveriamos) + '</b></p>' : '') +
      (allFotos.length ? '<div class="flabel">Fotos</div><div class="ph-grid place-photos">' + strip + '</div>' : '') +
      '<div class="flabel hist-label">Historial de visitas</div><div class="hist">' + g.visits.map((v) => histVisit(v)).join('') + '</div>' +
      '<div class="btns"><button class="btn" type="button" data-a="close">Cerrar</button>' +
      '<button class="btn' + (state.favs[g.key] ? ' fav-on' : '') + '" type="button" data-a="fav-toggle" data-dlg="place" data-key="' + esc(g.key) + '" data-nombre="' + esc(g.name) + '" data-ciudad="' + esc(g.ciudad || '') + '"><i class="dt-ic">' + icon('heart') + '</i>Favorito</button>' +
      '<button class="btn pri" type="button" data-a="place-add" data-key="' + esc(g.key) + '">Añadir visita</button></div></div>';
    $('#dlg').showModal();
    $$('#dlg img[data-hp]').forEach((img) => {
      photoObjectUrl(img.dataset.hp, 'thumb').then((u) => { img.src = u; }).catch(() => { img.removeAttribute('src'); });
    });
  }

  /* ---------- Visor de fotos ---------- */
  let vwEl = null, vwItems = [], vwIdx = 0;
  function ensureViewer() {
    if (vwEl) return vwEl;
    vwEl = document.createElement('dialog');
    vwEl.id = 'ph-viewer';
    vwEl.innerHTML = '<div class="pv-box"><button type="button" class="pv-x" data-pv="close" aria-label="Cerrar">✕</button>' +
      '<button type="button" class="pv-nav pv-prev" data-pv="prev" aria-label="Anterior">‹</button>' +
      '<img class="pv-img" alt="">' +
      '<button type="button" class="pv-nav pv-next" data-pv="next" aria-label="Siguiente">›</button>' +
      '<div class="pv-cap" hidden></div></div>';
    document.body.appendChild(vwEl);
    vwEl.addEventListener('click', (e) => {
      if (e.target === vwEl) { closeViewer(); return; }
      const b = e.target.closest('[data-pv]'); if (!b) return;
      if (b.dataset.pv === 'close') closeViewer();
      else if (b.dataset.pv === 'prev') showViewer(vwIdx - 1);
      else if (b.dataset.pv === 'next') showViewer(vwIdx + 1);
    });
    let sx = 0;
    vwEl.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    vwEl.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) showViewer(vwIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });
    return vwEl;
  }
  function openViewer(items, idx) {
    vwItems = items || []; vwIdx = idx || 0;
    const d = ensureViewer();
    if (!d.open) { try { d.showModal(); } catch (e) { /* ya abierto */ } }
    showViewer(vwIdx);
  }
  function showViewer(i) {
    if (!vwItems.length) return;
    if (i < 0) i = vwItems.length - 1;
    if (i >= vwItems.length) i = 0;
    vwIdx = i;
    const it = vwItems[i];
    photoObjectUrl(it.id, 'full').then((u) => {
      const img = vwEl && vwEl.querySelector('.pv-img'); if (img) img.src = u;
    }).catch(() => toast('No se pudo cargar la foto'));
    const cap = vwEl.querySelector('.pv-cap');
    if (cap) { cap.innerHTML = it.pie ? md(it.pie) : ''; cap.hidden = !it.pie; }
  }
  function closeViewer() { if (vwEl && vwEl.open) vwEl.close(); }
  function openHistViewer(vid, pid) {
    if (!placeCtx) return;
    const v = placeCtx.visits.find((x) => x.id === vid); if (!v) return;
    const fotos = sortedFotos(v);
    const idx = fotos.findIndex((p) => p.id === pid);
    openViewer(fotos.map((p) => ({ id: p.id, pie: p.pie || '' })), Math.max(0, idx));
  }

  /* ---------- Mapa ---------- */
  let mapObj = null, mapLayer = null, mapTiles = null, mapLoading = false; const mapWaiters = [];
  const TILE_ATTR = '&copy; Esri &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
  function mapTileUrl() {
    return document.documentElement.dataset.theme === 'dark'
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
  }
  function applyMapTiles() {
    if (!mapObj || typeof L === 'undefined') return;
    if (mapTiles) mapObj.removeLayer(mapTiles);
    mapTiles = L.tileLayer(mapTileUrl(), { maxZoom: 19, attribution: TILE_ATTR }).addTo(mapObj);
  }
  function loadLeaflet() {
    if (typeof L !== 'undefined') return Promise.resolve(true);
    if (mapLoading) return new Promise((res) => mapWaiters.push(res));
    mapLoading = true;
    if (!document.querySelector('link[href="leaflet.css"]')) {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'leaflet.css'; document.head.appendChild(l);
    }
    const s = document.createElement('script'); s.src = 'leaflet.js';
    s.onload = () => { mapLoading = false; mapWaiters.splice(0).forEach((f) => f(true)); };
    s.onerror = () => { mapLoading = false; mapWaiters.splice(0).forEach((f) => f(false)); };
    document.body.appendChild(s);
    return new Promise((res) => mapWaiters.push(res));
  }
  function mapGroups() {
    const m = new Map();
    state.visits.forEach((v) => {
      if (v.lat == null || v.lng == null || !isFinite(v.lat) || !isFinite(v.lng)) return;
      const k = norm(v.restaurante); if (!k) return;
      let g = m.get(k);
      if (!g) { g = { name: v.restaurante, ciudad: v.ciudad, cocina: v.cocina, diets: {}, omni: false, notas: [], volveriamos: '', maps: '', lat: v.lat, lng: v.lng, last: '' }; m.set(k, g); }
      (v.dietas || []).forEach((d) => { g.diets[d] = 1; });
      if (!(v.dietas || []).length || v.dietas.indexOf('Omnívoro') >= 0) g.omni = true;
      if (v.nota != null) g.notas.push(v.nota);
      if (v.fecha >= g.last) {
        g.last = v.fecha;
        if (v.volveriamos) g.volveriamos = v.volveriamos;
        if (v.maps) g.maps = v.maps;
        g.lat = v.lat; g.lng = v.lng;
        if (v.ciudad) g.ciudad = v.ciudad;
        if (v.cocina) g.cocina = v.cocina;
      }
    });
    return Array.from(m.values()).map((g) => ({
      name: g.name, ciudad: g.ciudad, cocina: g.cocina, dietas: Object.keys(g.diets), omni: g.omni,
      nota: avg(g.notas), volveriamos: g.volveriamos, maps: g.maps, lat: g.lat, lng: g.lng
    })).sort((a, b) => a.name.localeCompare(b.name));
  }
  function renderMapa() {
    const el = $('#view-mapa'); if (!el) return;
    if (!$('#mapa-map')) {
      el.innerHTML = '<div id="mapa-tools"></div><p class="count" id="mapa-count"></p><div id="mapa-map" class="mapa-map"></div>';
    }
    paintMapaTools(mapGroups());
    const cnt = $('#mapa-count');
    if (typeof L === 'undefined') {
      if (cnt) cnt.textContent = 'Cargando mapa…';
      loadLeaflet().then((ok) => {
        if (state.view !== 'mapa') return;
        if (!ok) { if (cnt) cnt.textContent = 'El mapa no está disponible sin conexión.'; return; }
        renderMapa();
      });
      return;
    }
    if (!ensureMap()) { if (cnt) cnt.textContent = 'El mapa no está disponible sin conexión.'; return; }
    updateMapMarkers();
  }
  function paintMapaTools(groups) {
    const t = $('#mapa-tools'); if (!t) return;
    const cities = ['Todas'].concat(Array.from(new Set(groups.map((g) => g.ciudad).filter(Boolean))).sort((a, b) => a.localeCompare(b)));
    if (cities.indexOf(state.mapCity) < 0) state.mapCity = 'Todas';
    t.innerHTML = '<div class="tools">' +
      '<div><label class="lab" for="mapa-city">Ciudad</label><select id="mapa-city">' + cities.map((c) => '<option value="' + esc(c) + '"' + (c === state.mapCity ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></div>' +
      '<div><label class="lab" for="mapa-diet-dd">Tipo de comida</label><details class="dd" id="mapa-diet-dd"><summary><span id="mapa-diet-sum">Todos</span></summary><div class="dd-body">' + MAPA_DIETAS.map((d) => '<label><input type="checkbox" value="' + esc(d) + '"' + ((state.mapDiets || []).indexOf(d) >= 0 ? ' checked' : '') + '>' + esc(d) + '</label>').join('') + '</div></details></div>' +
      '</div>';
    mapDietUI();
  }
  function mapDietUI() {
    const sel = state.mapDiets || [];
    const sum = $('#mapa-diet-sum'); if (sum) sum.textContent = sel.length ? sel.join(' · ') : 'Todos';
    $$('#mapa-diet-dd input[type="checkbox"]').forEach((cb) => { cb.checked = sel.indexOf(cb.value) >= 0; });
  }
  function ensureMap() {
    if (typeof L === 'undefined') return false;
    if (!mapObj) {
      mapObj = L.map('mapa-map', { scrollWheelZoom: false });
      applyMapTiles();
      mapLayer = L.layerGroup().addTo(mapObj);
    }
    setTimeout(() => { if (mapObj) mapObj.invalidateSize(); }, 60);
    return true;
  }
  function mapPin(nota) {
    const inner = nota == null
      ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'
      : '<b>' + esc(dec(nota)) + '</b>';
    return L.divIcon({ className: 'map-pin-wrap', html: '<div class="map-dot">' + inner + '</div>', iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -18] });
  }
  function mapPopup(g) {
    const meta = [g.ciudad, g.cocina].filter(Boolean).join(' · ');
    const dietPills = (g.dietas || []).slice();
    if (g.omni && dietPills.indexOf('Omnívoro') < 0) dietPills.push('Omnívoro');
    const diets = dietPills.length ? '<div class="mpop-diets">' + dietPills.map((d) => '<span class="pill">' + esc(d) + '</span>').join('') + '</div>' : '';
    const vol = g.volveriamos ? ' · Volveríamos: ' + esc(g.volveriamos) : '';
    const link = g.maps ? '<a class="btn pri mpop-btn" href="' + esc(g.maps) + '" target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>' : '';
    const nk = norm(g.name) + '|';
    const fav = state.favs[favKey(g.name, g.ciudad)] || Object.keys(state.favs).some((k) => k.indexOf(nk) === 0)
      ? ' <i class="fav-ic" title="Favorito">' + icon('heart') + '</i>' : '';
    return '<div class="mpop"><b class="mpop-name">' + esc(g.name) + fav + '</b>' +
      (meta ? '<div class="mpop-meta">' + esc(meta) + '</div>' : '') + diets +
      '<div class="mpop-row">Nota media ' + (g.nota == null ? '—' : '<b>' + dec(g.nota) + '</b> / 5') + vol + '</div>' + link + '</div>';
  }
  function updateMapMarkers() {
    const c = $('#mapa-count');
    if (!mapObj || !mapLayer) return;
    mapLayer.clearLayers();
    const all = mapGroups();
    const dietSel = state.mapDiets || [];
    const groups = all.filter((g) => (state.mapCity === 'Todas' || g.ciudad === state.mapCity) &&
      dietSel.every((d) => d === 'Omnívoro' ? (g.omni || g.dietas.indexOf('Omnívoro') >= 0) : g.dietas.indexOf(d) >= 0));
    const pts = [];
    groups.forEach((g) => {
      const mk = L.marker([g.lat, g.lng], { icon: mapPin(g.nota) });
      mk.bindPopup(mapPopup(g));
      mapLayer.addLayer(mk);
      pts.push([g.lat, g.lng]);
    });
    if (c) c.textContent = !all.length
      ? 'Todavía no hay visitas con ubicación. Guarda el enlace de Google Maps al añadir la visita.'
      : groups.length ? groups.length + (groups.length === 1 ? ' sitio en el mapa' : ' sitios en el mapa')
      : 'Ningún sitio con ubicación coincide con el filtro.';
    if (pts.length === 1) mapObj.setView(pts[0], 15);
    else if (pts.length > 1) mapObj.fitBounds(pts, { padding: [36, 36] });
  }
  function initDetailMap(v) {
    const el = $('#dl-leafmap'); if (!el || !v) return;
    const go = () => {
      if (typeof L === 'undefined') { loadLeaflet().then((ok) => { if (ok && $('#dl-leafmap')) go(); }); return; }
      if (el._leaflet_id) return;
      const m = L.map(el, { scrollWheelZoom: false, zoomControl: false, attributionControl: false }).setView([v.lat, v.lng], 15);
      L.tileLayer(mapTileUrl(), { maxZoom: 19, attribution: TILE_ATTR }).addTo(m);
      L.marker([v.lat, v.lng], { icon: mapPin(v.nota) }).addTo(m);
      setTimeout(() => m.invalidateSize(), 60);
    };
    go();
  }

  /* ---------- Fotos ---------- */
  let detailVisit = null, photoTarget = null, pieEditId = null;
  const photoCache = {};
  function revokeUrl(u) { try { URL.revokeObjectURL(u); } catch (e) { /* noop */ } }
  function gcPhotoCache(keep) {
    keep = keep || {};
    Object.keys(photoCache).forEach((k) => {
      if (!keep[k]) { revokeUrl(photoCache[k]); delete photoCache[k]; }
    });
  }
  function clearPhotoCache() {
    Object.keys(photoCache).forEach((k) => revokeUrl(photoCache[k]));
    Object.keys(photoCache).forEach((k) => delete photoCache[k]);
  }
  function clearFormPreviews() {
    const f = state.form;
    ((f && f.fotos) || []).forEach((it) => { if (it && it.preview) revokeUrl(it.preview); });
  }
  function b64ToBlob(b64, mime) {
    const bin = atob(b64); const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime || 'image/jpeg' });
  }
  function photoObjectUrl(id, size) {
    const key = id + ':' + size;
    if (photoCache[key]) return Promise.resolve(photoCache[key]);
    return api('photo', { id: id, size: size }).then((j) => {
      const u = URL.createObjectURL(b64ToBlob(j.data, j.mime));
      photoCache[key] = u; return u;
    });
  }
  function loadImageFile(file) {
    const viaBitmap = () => {
      if (!window.createImageBitmap) return Promise.reject(new Error('sin bitmap'));
      return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => createImageBitmap(file));
    };
    return viaBitmap().catch(() => new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = () => rej(new Error('formato no compatible'));
      im.src = URL.createObjectURL(file);
    }));
  }
  function canvasJpeg(img, maxSide, q) {
    const w = img.width || img.naturalWidth, h = img.height || img.naturalHeight;
    const s = Math.min(1, maxSide / Math.max(w, h));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', q).split(',')[1];
  }
  async function uploadPhotos(fileList, visitId) {
    const v = detailVisit; if (!v) return;
    for (const file of Array.from(fileList)) {
      if (!isImageFile(file)) { toast('Solo se admiten imágenes'); continue; }
      if (file.size > 20 * 1024 * 1024) { toast('La imagen es demasiado grande'); continue; }
      try {
        const p = await processPhotoFile(file);
        const r = await api('uploadPhoto', { visitId: visitId, pie: '', file: { mime: 'image/jpeg', data: p.full }, thumb: { mime: 'image/jpeg', data: p.thumb } });
        v.fotos = (v.fotos || []).concat([{ id: r.id, pie: '', orden: r.orden || 0 }]);
        saveCache(); paintPhotos(v); toast('Foto subida');
      } catch (e) { toast(e && e.message === 'formato no compatible' ? 'No se pudo leer la imagen (usa JPG o PNG)' : errMsg(e)); }
    }
  }
  function sortedFotos(v) { return (v.fotos || []).slice().sort((a, b) => (a.orden || 0) - (b.orden || 0)); }

  /* Fotos dentro del formulario */
  function isImageFile(file) {
    if (/^image\//i.test(file.type || '')) return true;
    return /\.(jpe?g|png|gif|webp|avif|heic|heif|bmp)$/i.test(file.name || '');
  }
  let libheifScriptPromise = null;
  function ensureLibheifScript() {
    if (window.libheif) return Promise.resolve();
    if (!libheifScriptPromise) {
      libheifScriptPromise = new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = 'libheif-bundle.js';
        s.onload = res;
        s.onerror = () => rej(new Error('no se pudo cargar libheif-bundle.js'));
        document.head.appendChild(s);
      });
    }
    return libheifScriptPromise;
  }
  async function resolveCandidate(v) {
    let x = await Promise.resolve(v);
    for (let i = 0; i < 4; i++) {
      if (x && x.HeifDecoder) return x;
      if (x && typeof x.then === 'function') { x = await x; continue; }
      if (typeof x === 'function') { try { x = await Promise.resolve(x()); } catch (e) { return x; } continue; }
      if (x && x.default) { x = x.default; continue; }
      return x;
    }
    return x;
  }
  async function getHeifModule() {
    await ensureLibheifScript();
    const raw = [window.libheif, window.libheif && window.libheif.default, window.libheif && window.libheif.HeifDecoder];
    let mod = null;
    for (const c of raw) {
      try {
        const x = await resolveCandidate(c);
        if (x && x.HeifDecoder) { mod = x; break; }
        if (x && !mod) mod = x;
      } catch (e) { /* probar siguiente */ }
    }
    for (let i = 0; i < 100 && !(mod && mod.HeifDecoder); i++) await new Promise((r) => setTimeout(r, 100));
    if (mod && mod.HeifDecoder) return mod;
    throw new Error('libheif no expone HeifDecoder');
  }
  function decodeHeicLibheif(lh, file) {
    return file.arrayBuffer().then((buf) => new Promise((res, rej) => {
      try {
        const images = new lh.HeifDecoder().decode(buf);
        const img = (images || []).find((x) => { try { x.get_height(); return true; } catch (e) { return false; } });
        if (!img) return rej(new Error('sin imágenes válidas'));
        const w = img.get_width(), h = img.get_height();
        const id = new ImageData(w, h);
        for (let i = 0; i < w * h; i++) id.data[i * 4 + 3] = 255;
        img.display(id, (d) => {
          if (!d) return rej(new Error('display falló'));
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          c.getContext('2d').putImageData(d, 0, 0);
          res(c);
        });
      } catch (e) { rej(e); }
    }));
  }
  async function decodeImage(file) {
    try { return await loadImageFile(file); }
    catch (e) {
      try {
        const lh = await getHeifModule();
        return await decodeHeicLibheif(lh, file);
      } catch (e2) { console.warn('Conversión HEIC falló:', e2); }
      throw new Error('formato no compatible');
    }
  }
  async function processPhotoFile(file) {
    const img = await decodeImage(file).catch(() => { throw new Error('formato no compatible'); });
    const full = canvasJpeg(img, 1600, 0.8);
    const thumb = canvasJpeg(img, 400, 0.8);
    return { full: full, thumb: thumb, preview: URL.createObjectURL(b64ToBlob(thumb, 'image/jpeg')) };
  }
  function addFormPhotos(fileList) {
    const f = state.form; if (!f) return;
    f.fotos = f.fotos || [];
    const files = Array.from(fileList);
    const room = 12 - f.fotos.length;
    if (files.length > room) { toast(room > 0 ? 'Máximo 12 fotos por visita' : 'Máximo 12 fotos por visita'); if (room <= 0) return; files.length = room; }
    files.forEach((file) => {
      if (!isImageFile(file)) { toast('Solo se admiten imágenes'); return; }
      if (file.size > 20 * 1024 * 1024) { toast('La imagen es demasiado grande'); return; }
      processPhotoFile(file).then((p) => {
        f.fotos.push(Object.assign({ type: 'new', pie: '', status: 'pending' }, p));
        paintFormPhotos();
      }).catch(() => toast('No se pudo leer la imagen (prueba con JPG o PNG)'));
    });
  }
  function formPhotoItem(it, i) {
    const img = it.type === 'existing'
      ? '<img data-fpimg="' + i + '" alt="Foto">'
      : '<img src="' + it.preview + '" alt="Foto">';
    const err = it.status === 'error' ? '<div class="ph-errbox"><span class="ph-err">' + esc(it.error || 'Error') + '</span></div>' : '';
    const up = it.status === 'uploading' ? '<span class="ph-err">Subiendo…</span>' : '';
    const pie = it.type === 'existing'
      ? '<textarea class="ph-input" rows="1" data-fpi="' + i + '" data-fpie="' + esc(it.id) + '" maxlength="120" placeholder="Pie de la foto (opcional)">' + esc(it.pie || '') + '</textarea>'
      : '<textarea class="ph-input" rows="1" data-fpi="' + i + '" maxlength="120" placeholder="Pie de la foto (opcional)">' + esc(it.pie || '') + '</textarea>';
    return '<div class="ph ph-form"><div class="ph-img ph-static">' + img + '</div><div class="ph-cap">' + pie + '</div>' + err + up +
      '<div class="ph-acts' + (it.status === 'error' ? ' col' : '') + '">' + (it.status === 'error' ? '<button type="button" class="btn" data-fpretry="' + i + '">Reintentar</button>' : '') + '<button type="button" class="dng" data-fprm="' + i + '">Quitar</button></div></div>';
  }
  function paintFormPhotos() {
    const box = $('#f-photos'); if (!box || !state.form) return;
    const items = state.form.fotos || [];
    box.innerHTML = items.length
      ? '<div class="ph-grid">' + items.map((it, i) => formPhotoItem(it, i)).join('') + '</div>'
      : '<p class="note">Sin fotos.</p>';
    items.forEach((it, i) => {
      if (it.type !== 'existing') return;
      const img = box.querySelector('img[data-fpimg="' + i + '"]');
      if (img) photoObjectUrl(it.id, 'thumb').then((u) => { img.src = u; }).catch(() => {});
    });
    const keep = {};
    items.forEach((it) => { if (it.type === 'existing') { keep[it.id + '|thumb'] = 1; keep[it.id + '|full'] = 1; } });
    gcPhotoCache(keep);
  }
  async function uploadFormPhotoItem(item, visitId) {
    item.status = 'uploading'; paintFormPhotos();
    try {
      const r = await api('uploadPhoto', { visitId: visitId, pie: cap1(item.pie || ''), file: { mime: 'image/jpeg', data: item.full }, thumb: { mime: 'image/jpeg', data: item.thumb } });
      item.status = 'done'; item.serverId = r.id; item.orden = r.orden || 0;
    } catch (e) { item.status = 'error'; item.error = errMsg(e); }
    paintFormPhotos();
  }
  function removeFormPhoto(i) {
    const f = state.form; if (!f || !f.fotos) return;
    const it = f.fotos[i]; if (!it) return;
    if (!confirm('¿Quitar esta foto?')) return;
    if (it.type === 'existing' && state.editId) api('deletePhoto', { id: it.id }).catch((e) => toast(errMsg(e)));
    if (it.preview) revokeUrl(it.preview);
    f.fotos.splice(i, 1);
    paintFormPhotos();
  }

  function photoItem(p, i, n) {
    const editing = pieEditId === p.id;
    const cap = editing
      ? '<textarea class="ph-input" rows="1" data-pie="' + esc(p.id) + '" maxlength="120" placeholder="Pie de la foto">' + esc(p.pie) + '</textarea>'
      : (p.pie ? md(p.pie) : '<span class="ph-nopie">Sin pie</span>');
    return '<div class="ph" data-ph-id="' + esc(p.id) + '"><button type="button" class="ph-img" data-a="ph-view" data-id="' + esc(p.id) + '"><img data-ph="' + esc(p.id + '|thumb') + '" alt="' + esc(p.pie || 'Foto') + '"></button>' +
      '<div class="ph-cap">' + cap + '</div>' +
      '<div class="ph-acts"><button type="button" data-a="ph-pie" data-id="' + esc(p.id) + '">' + (editing ? 'Listo' : 'Pie') + '</button>' +
      '<button type="button" data-a="ph-mv" data-id="' + esc(p.id) + '" data-d="-1"' + (i === 0 ? ' disabled' : '') + '>‹</button>' +
      '<button type="button" data-a="ph-mv" data-id="' + esc(p.id) + '" data-d="1"' + (i === n - 1 ? ' disabled' : '') + '>›</button>' +
      '<button type="button" class="dng" data-a="ph-del" data-id="' + esc(p.id) + '">✕</button></div></div>';
  }
  function paintPhotos(v) {
    const box = $('#dl-photos'); if (!box || !v) return;
    const fotos = sortedFotos(v);
    box.innerHTML = '<div class="ph-head"><span class="lab"><i class="dt-ic">' + icon('cam') + '</i>Fotos' + (fotos.length ? ' (' + fotos.length + ')' : '') + '</span><button class="btn" type="button" data-a="ph-add" data-id="' + esc(v.id) + '">Añadir foto</button></div>' +
      (fotos.length ? '<div class="ph-grid">' + fotos.map((p, i) => photoItem(p, i, fotos.length)).join('') + '</div>' : '<p class="note">Sin fotos todavía.</p>');
    $$('#dl-photos img[data-ph]').forEach((img) => {
      const parts = img.dataset.ph.split('|');
      photoObjectUrl(parts[0], parts[1] || 'thumb').then((u) => { img.src = u; }).catch(() => { img.removeAttribute('src'); });
    });
    const keep = {};
    fotos.forEach((p) => { keep[p.id + '|thumb'] = 1; keep[p.id + '|full'] = 1; });
    gcPhotoCache(keep);
  }

  /* ---------- Detalle ---------- */
  function openDetail(id) {
    const v = state.visits.find((x) => x.id === id); if (!v) return;
    detailVisit = v; pieEditId = null;
    const hasCoords = v.lat != null && v.lng != null && isFinite(v.lat) && isFinite(v.lng);
    const fk = favKey(v.restaurante, v.ciudad);
    const favBtn = '<button class="btn' + (state.favs[fk] ? ' fav-on' : '') + '" type="button" data-a="fav-toggle" data-dlg="visit" data-key="' + esc(fk) + '" data-nombre="' + esc(v.restaurante) + '" data-ciudad="' + esc(v.ciudad || '') + '"><i class="dt-ic">' + icon('heart') + '</i>Favorito</button>';
    const row = (a, b, ic) => '<dt>' + (ic ? '<i class="dt-ic">' + icon(ic) + '</i>' : '') + a + '</dt><dd>' + b + '</dd>';
    const paint = (m, em) => {
      $('#dlg').innerHTML = '<div class="dl"><h2>' + esc(v.restaurante) + '</h2><p class="meta">' + esc([df(v.fecha), v.ciudad].filter(Boolean).join(' · ')) + '</p><dl>' +
        row('Momento', esc(v.momento || '—'), 'clock') + row('Consumo', esc(v.servicio || '—'), 'bag') + row('Tipo de comida', v.dietas && v.dietas.length ? esc(v.dietas.join(' · ')) : '—', 'leaf') + row('Tipo', esc(v.tipo || '—'), 'tag') + row('Cocina', esc(v.cocina || '—'), 'flame') + row('Gasto', v.gasto == null ? '—' : eur(v.gasto), 'coin') +
        row('Comida', (v.comida || '—') + ' de 5', 'star') + row('Experiencia', (v.experiencia || '—') + ' de 5', 'star') + row('Calidad/precio', (v.calidad || '—') + ' de 5', 'star') +
        row('Nota media', v.nota == null ? '—' : '<b>' + dec(v.nota) + '</b> / 5', 'star') + row('¿Volveríamos?', esc(v.volveriamos || '—'), 'heart') +
        row('Plato favorito de ' + esc(PERSONAS[0] || 'Ana'), esc(v.platoAna || '—'), 'plate') + row('Plato favorito de ' + esc(PERSONAS[1] || 'Paola'), esc(v.platoPaola || '—'), 'plate') +
        '</dl><div class="dl-mapbox">' + (hasCoords ? '<div class="dl-map"><div class="dl-leafmap" id="dl-leafmap"></div></div>' : (em ? '<div class="dl-map"><iframe src="' + esc(em) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa de ' + esc(v.restaurante) + '"></iframe></div>' : '')) + '</div>' +
        (m ? '<p class="dl-maplink"><a class="btn" href="' + esc(m) + '" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>Abrir en Google Maps</a></p>' : '') +
        (v.notas ? '<div class="ph-head"><span class="lab"><i class="dt-ic">' + icon('note') + '</i>Notas</span></div><div class="tx">' + md(v.notas) + '</div>' : '') +
        '<div class="dl-photos" id="dl-photos"></div>' +
        '<div class="btns">' + favBtn + '<button class="btn" type="button" data-a="close">Cerrar</button><button class="btn" type="button" data-a="edit" data-id="' + esc(v.id) + '">Editar</button>' +
        '<button class="btn dng" type="button" data-a="del" data-id="' + esc(v.id) + '">Borrar</button></div></div>';
      $('#dlg').showModal();
      paintPhotos(v);
      return $('#dlg .dl-mapbox');
    };
    const maps = safeUrl(v.maps);
    const embed = maps ? mapsEmbed(maps) : '';
    const box = paint(maps, embed);
    initDetailMap(v);
    if (!hasCoords && maps && !embed && isGmapsShort(maps)) {
      if (box) box.innerHTML = '<p class="note">Resolviendo mapa…</p>';
      let done = false;
      const finish = (html) => { if (done || !box) return; done = true; box.innerHTML = html || ''; };
      const failBox = '<p class="note">No se pudo cargar el mapa</p>';
      api('resolveMaps', { url: maps }).then((r) => {
        const nu = safeUrl((r && r.url) || '');
        if (!nu || nu === maps) { finish(failBox); return; }
        v.maps = nu; saveCache();
        const em2 = mapsEmbed(nu);
        const a = $('#dlg .dl-maplink a'); if (a) a.setAttribute('href', nu);
        finish(em2 ? '<div class="dl-map"><iframe src="' + esc(em2) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa de ' + esc(v.restaurante) + '"></iframe></div>' : failBox);
      }).catch(() => finish(failBox));
      setTimeout(() => finish(failBox), 15000);
    }
  }

  /* ---------- Formulario ---------- */
  function formDefaults() {
    return { restaurante: '', fecha: today(), momento: '', servicio: 'En local', dietas: [], ciudad: '', tipo: 'Restaurante', cocina: 'Española', gasto: '', comida: 0, experiencia: 0, calidad: 0, volveriamos: '', maps: '', notas: '', platoAna: '', platoPaola: '', cocinaCustom: '', fotos: [] };
  }
  function formFrom(v) {
    return { restaurante: v.restaurante, fecha: v.fecha, momento: v.momento || '', servicio: servicioValue(v.servicio) || 'En local', dietas: dietList(v.dietas), ciudad: v.ciudad, tipo: v.tipo || 'Restaurante', cocina: v.cocina || '', gasto: v.gasto == null ? '' : String(v.gasto), comida: v.comida || 0, experiencia: v.experiencia || 0, calidad: v.calidad || 0, volveriamos: v.volveriamos, maps: v.maps, notas: v.notas, platoAna: v.platoAna || '', platoPaola: v.platoPaola || '', cocinaCustom: '', fotos: sortedFotos(v).map((p) => ({ type: 'existing', id: p.id, pie: p.pie || '', orden: p.orden || 0 })) };
  }
  function opts(list, cur) {
    const l = list.indexOf(cur) < 0 && cur ? list.concat([cur]) : list;
    return l.map((o) => '<option' + (o === cur ? ' selected' : '') + '>' + esc(o) + '</option>').join('');
  }
  function renderDatalists() {
    const names = Array.from(new Set(state.visits.map((v) => v.restaurante)));
    const cities = Array.from(new Set(state.visits.map((v) => v.ciudad).filter(Boolean)));
    const a = $('#dl-rest'), b = $('#dl-city');
    if (a) a.innerHTML = names.map((n) => '<option value="' + esc(n) + '">').join('');
    if (b) b.innerHTML = cities.map((n) => '<option value="' + esc(n) + '">').join('');
  }
  function renderForm() {
    const fv = $('#view-anadir'); if (!fv) return;
    if (!state.form) state.form = formDefaults();
    const f = state.form, edit = !!state.editId;
    const rate = (k, label) => '<div class="fld"><span class="lab" id="l-' + k + '">' + lic(label, 'star') + '</span><div class="seg" role="radiogroup" aria-labelledby="l-' + k + '" data-k="' + k + '">' +
      [1, 2, 3, 4, 5].map((n) => '<button type="button" role="radio" aria-checked="' + (f[k] === n) + '" data-n="' + n + '">' + n + '</button>').join('') +
      '</div><p class="err" id="e-' + k + '" hidden>Elige una puntuación</p></div>';
    const choiceIc = { servicio: 'bag', momento: 'clock', dietas: 'leaf' };
    const choice = (k, label, list, cur, multi, full) => '<div class="fld' + (full ? ' full' : '') + '"><span class="lab" id="l-' + k + '">' + lic(label, choiceIc[k] || 'tag') + '</span><div class="seg seg-wrap" role="' + (multi ? 'group' : 'radiogroup') + '" aria-labelledby="l-' + k + '" data-k="' + k + '"' + (multi ? ' data-multi="1"' : '') + '>' +
      list.map((o) => multi
        ? '<button type="button" aria-pressed="' + ((cur || []).indexOf(o) >= 0) + '" data-v="' + esc(o) + '">' + esc(o) + '</button>'
        : '<button type="button" role="radio" aria-checked="' + (cur === o) + '" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('') +
      '</div>' + (multi ? '' : '<p class="err" id="e-' + k + '" hidden>Elige una opción</p>') + '</div>';
    const knownC = cocinaOptions();
    let cocinaSel = f.cocina || '', cocinaCustom = f.cocinaCustom || '';
    if (cocinaSel && cocinaSel !== 'Otra' && knownC.indexOf(cocinaSel) < 0) { cocinaCustom = cocinaSel; cocinaSel = 'Otra'; }
    if (!cocinaSel) cocinaSel = 'Española';
    const cocinaFld = '<div class="fld"><label class="lab" for="f-cocina">' + lic('Cocina', 'flame') + '</label><select id="f-cocina" name="cocina">' + opts(knownC.concat(['Otra']), cocinaSel) + '</select>' +
      (cocinaSel === 'Otra' ? '<input id="f-cocina-otra" name="cocinaCustom" autocomplete="off" placeholder="Escribe la cocina" value="' + esc(cocinaCustom) + '">' : '') +
      '<p class="err" id="e-cocina" hidden>Elige o escribe una cocina</p></div>';
    $('#view-anadir').innerHTML = '<div class="formwrap"><h1 class="h">' + (edit ? 'Editar visita' : 'Nueva visita') + '</h1><form id="f" novalidate>' +
      '<div class="fgrid">' +
      '<div class="fld full"><label class="lab" for="f-restaurante">' + lic('Restaurante', 'store') + '</label><input id="f-restaurante" name="restaurante" list="dl-rest" autocomplete="off" placeholder="Casa Lola" value="' + esc(f.restaurante) + '"><p class="err" id="e-restaurante" hidden>Escribe el nombre del restaurante</p></div>' +
      '<div class="fld"><label class="lab" for="f-fecha">' + lic('Fecha', 'cal') + '</label><div class="fdate-row"><input id="f-fecha" name="fecha" type="date" value="' + esc(f.fecha) + '"' + (f.fecha ? '' : ' hidden') + '><span class="fdate-unk" id="f-fecha-unk"' + (f.fecha ? ' hidden' : '') + '>-- / -- / ----</span><button class="btn' + (f.fecha ? '' : ' tgl-on') + '" type="button" id="f-fdesc" aria-pressed="' + (f.fecha ? 'false' : 'true') + '">Fecha desconocida</button></div><p class="err" id="e-fecha" hidden>Elige una fecha</p></div>' +
      choice('servicio', 'Consumo', SERVICIOS, f.servicio, false, false) +
      choice('momento', 'Momento', MOMENTOS, f.momento, false, true) +
      '<div class="fld"><label class="lab" for="f-ciudad">' + lic('Ciudad', 'pin') + '</label><input id="f-ciudad" name="ciudad" list="dl-city" autocomplete="off" placeholder="Barcelona" value="' + esc(f.ciudad) + '"><p class="err" id="e-ciudad" hidden>Escribe la ciudad</p></div>' +
      '<div class="fld"><label class="lab" for="f-tipo">' + lic('Tipo', 'tag') + '</label><select id="f-tipo" name="tipo">' + opts(TIPOS, f.tipo) + '</select></div>' +
      cocinaFld +
      '<div class="fld"><label class="lab" for="f-gasto">' + lic('Gasto total (€)', 'coin') + '</label><input id="f-gasto" name="gasto" type="number" inputmode="decimal" step="0.01" min="0" placeholder="64" value="' + esc(f.gasto) + '"><p class="err" id="e-gasto" hidden>Escribe un importe válido</p></div>' +
      choice('dietas', 'Tipo de comida', DIETAS, f.dietas, true, true) +
      '</div>' +
      '<div class="rates">' + rate('comida', 'Comida <span class="req">*</span>') + rate('experiencia', 'Experiencia' + (f.servicio === 'En local' ? ' <span class="req">*</span>' : '')) + rate('calidad', 'Calidad/precio <span class="req">*</span>') + '</div>' +
      '<p class="err" id="e-nota" hidden>Valora al menos un criterio</p>' +
      '<div class="notebox"><span>Nota</span><b id="nota">—</b></div>' +
      '<div class="fld"><span class="lab" id="l-vol">' + lic('¿Volveríamos?', 'heart') + '</span><div class="seg" role="radiogroup" aria-labelledby="l-vol" data-k="volveriamos">' +
      VOLS.map((o) => '<button type="button" role="radio" aria-checked="' + (f.volveriamos === o) + '" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('') +
      '</div><p class="err" id="e-volveriamos" hidden>Elige una opción</p></div>' +
      '<div class="fld"><label class="lab" for="f-maps">' + lic('Enlace de Google Maps (opcional)', 'map') + '</label><input id="f-maps" name="maps" type="url" inputmode="url" placeholder="https://maps.app.goo.gl/…" value="' + esc(f.maps) + '"><p class="err" id="e-maps" hidden>El enlace debe empezar por http:// o https://</p></div>' +
      '<div class="fld"><label class="lab" for="f-plato0">' + lic('Plato favorito de ' + esc(PERSONAS[0] || 'Ana'), 'plate') + '</label><input id="f-plato0" name="platoAna" autocomplete="off" placeholder="Arroz meloso" value="' + esc(f.platoAna) + '"></div>' +
      '<div class="fld"><label class="lab" for="f-plato1">' + lic('Plato favorito de ' + esc(PERSONAS[1] || 'Paola'), 'plate') + '</label><input id="f-plato1" name="platoPaola" autocomplete="off" placeholder="Tarta de queso" value="' + esc(f.platoPaola) + '"></div>' +
      '<div class="fld"><label class="lab" for="f-notas">' + lic('Notas / observaciones', 'note') + '</label><textarea id="f-notas" name="notas" placeholder="El arroz meloso, repetiríamos">' + esc(f.notas) + '</textarea></div>' +
      '<div class="fld full"><span class="lab">' + lic('Fotos (opcional, máx. 12)', 'cam') + '</span><div id="f-photos"></div><p class="note" id="f-fotos-progress" hidden></p><button class="btn" type="button" id="f-addphotos">Añadir fotos</button></div>' +
      '<div class="btns"><button class="btn pri" id="f-go" type="submit">' + (edit ? 'Guardar cambios' : 'Guardar visita') + '</button>' + (edit ? '<button class="btn" type="button" id="f-cancel">Cancelar</button>' : '') + '</div>' +
      '</form></div><datalist id="dl-rest"></datalist><datalist id="dl-city"></datalist>';
    renderDatalists(); updateNota(); paintFormPhotos();
    $$('#view-anadir textarea').forEach((ta) => autosize(ta));
  }
  function autosize(ta) { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 400) + 'px'; }
  function updateNota() {
    const f = state.form, el = $('#nota'); if (!el) return;
    const n = visitNota({ servicio: f.servicio, comida: f.comida, experiencia: f.experiencia, calidad: f.calidad });
    el.textContent = n == null ? '—' : dec(n);
  }
  function fieldErr(k, on) { const e = $('#e-' + k); if (e) e.hidden = !on; }

  async function submitForm() {
    const f = state.form;
    const bad = [];
    const chk = (k, ok) => { fieldErr(k, !ok); if (!ok) bad.push(k); };
    chk('restaurante', f.restaurante.trim().length > 0);
    chk('fecha', f.fecha === '' || /^\d{4}-\d{2}-\d{2}$/.test(f.fecha));
    chk('ciudad', f.ciudad.trim().length > 0);
    const cocinaEff = f.cocina === 'Otra' ? String(f.cocinaCustom || '').trim() : String(f.cocina || '').trim();
    chk('cocina', cocinaEff.length > 0);
    chk('momento', MOMENTOS.indexOf(f.momento) >= 0);
    chk('servicio', SERVICIOS.indexOf(f.servicio) >= 0);
    chk('gasto', f.gasto === '' || (num(f.gasto) != null && num(f.gasto) >= 0));
    const enLocal = f.servicio === 'En local';
    ['comida', 'calidad'].forEach((k) => chk(k, f[k] >= 1 && f[k] <= 5));
    chk('experiencia', enLocal ? (f.experiencia >= 1 && f.experiencia <= 5) : (f.experiencia === 0 || (f.experiencia >= 1 && f.experiencia <= 5)));
    chk('nota', [f.comida, f.experiencia, f.calidad].some((x) => x >= 1 && x <= 5));
    chk('volveriamos', VOLS.indexOf(f.volveriamos) >= 0);
    chk('maps', !f.maps.trim() || !!safeUrl(f.maps.trim()));
    if (bad.length) {
      const t = $('#f-' + bad[0]) || $('.seg[data-k="' + bad[0] + '"] button');
      if (t) t.focus();
      return;
    }
    const rec = {
      id: state.editId || undefined, restaurante: f.restaurante.trim(), fecha: f.fecha, momento: f.momento, servicio: f.servicio, ciudad: f.ciudad.trim(),
      tipo: f.tipo, cocina: cocinaEff, gasto: f.gasto === '' ? null : num(f.gasto),
      comida: f.comida || '', experiencia: f.experiencia || '', calidad: f.calidad || '', volveriamos: f.volveriamos,
      dietas: Array.isArray(f.dietas) ? f.dietas.slice() : dietList(f.dietas),
      maps: f.maps.trim(), notas: cap1(f.notas.trim()), platoAna: cap1((f.platoAna || '').trim()), platoPaola: cap1((f.platoPaola || '').trim())
    };
    saveCustomCocina(cocinaEff);
    const btn = $('#f-go'); btn.disabled = true; const label = btn.textContent; btn.textContent = 'Guardando…';
    api(state.editId ? 'update' : 'add', rec).then(async (j) => {
      const saved = normalizeRow(j.row || rec);
      const prev = state.visits.find((x) => x.id === saved.id);
      if (prev && prev.fotos && prev.fotos.length) saved.fotos = prev.fotos;
      if (state.editId) state.visits = state.visits.map((v) => v.id === saved.id ? saved : v);
      else state.visits.push(saved);
      saveCache();
      if (/(goo\.gl|maps\.app\.goo\.gl)/.test(rec.maps || '')) {
        api('resolveMaps', { url: rec.maps }).then((r) => {
          const nu = safeUrl((r && r.url) || '');
          const v = nu && nu !== rec.maps ? state.visits.find((x) => x.id === saved.id) : null;
          if (v) { v.maps = nu; saveCache(); }
        }).catch(() => {});
      }
      const formPhotos = state.form && state.form.fotos ? state.form.fotos.slice() : [];
      const pend = formPhotos.filter((it) => it.type === 'new' && it.status !== 'done');
      const visitId = saved.id;
      let failed = false;
      if (pend.length) {
        const prog = $('#f-fotos-progress'); if (prog) prog.hidden = false;
        for (let i = 0; i < pend.length; i++) {
          if (prog) prog.textContent = 'Subiendo fotos… ' + (i + 1) + '/' + pend.length;
          await uploadFormPhotoItem(pend[i], visitId);
          if (pend[i].status !== 'done') failed = true;
        }
        if (prog) prog.hidden = true;
      }
      const vv = state.visits.find((x) => x.id === visitId);
      if (vv) {
        vv.fotos = formPhotos.filter((it) => it.type === 'existing').map((it) => ({ id: it.id, pie: it.pie || '', orden: it.orden || 0 }))
          .concat(pend.filter((it) => it.status === 'done').map((it) => ({ id: it.serverId, pie: it.pie || '', orden: it.orden || 0 })));
        saveCache();
      }
      if (failed) {
        state.editId = visitId;
        state.form.fotos = formPhotos.filter((it) => it.type === 'existing')
          .concat(pend.filter((it) => it.status === 'done').map((it) => ({ type: 'existing', id: it.serverId, pie: it.pie || '', orden: it.orden || 0 })))
          .concat(pend.filter((it) => it.status !== 'done'));
        btn.disabled = false; btn.textContent = 'Guardar cambios';
        toast('Visita guardada. Alguna foto no se pudo subir.');
        return;
      }
      const was = state.editId;
      clearFormPreviews();
      state.editId = null; state.form = formDefaults();
      toast(was ? 'Cambios guardados' : 'Visita guardada');
      if (location.hash === '#visitas') go('visitas'); else location.hash = '#visitas';
    }).catch((e) => {
      if (e.code === 'auth') { logout(); showLogin('Contraseña incorrecta. Vuelve a escribirla.'); return; }
      toast(errMsg(e));
      btn.disabled = false; btn.textContent = label;
    });
  }

  /* ---------- Eventos ---------- */
  function bind() {
    window.addEventListener('hashchange', route);
    document.addEventListener('click', (e) => { $$('details.dd[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; }); });
    const fixNav = () => {
      const nav = $('.nav'); const vv = window.visualViewport;
      if (!nav || !vv) return;
      const kb = (window.innerHeight - vv.offsetTop - vv.height) > 120;
      nav.style.display = kb ? 'none' : '';
      nav.style.bottom = kb ? '' : (window.innerHeight - vv.offsetTop - vv.height) + 'px';
    };
    if (window.visualViewport) { window.visualViewport.addEventListener('resize', fixNav); window.visualViewport.addEventListener('scroll', fixNav); }
    window.addEventListener('resize', fixNav); window.addEventListener('orientationchange', fixNav); fixNav();
    $('#btn-theme').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
    $('#btn-sync').addEventListener('click', () => load(true));
    $('#btn-logout').addEventListener('click', () => { logout(); showLogin(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && read(K.token) && Date.now() - lastLoad > 60000) load(); });

    $('#lg-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const p = $('#lg-pass').value; const er = $('#lg-err');
      if (!p) { er.textContent = 'Escribe la contraseña'; er.hidden = false; return; }
      const btn = $('#lg-go'); btn.disabled = true; er.hidden = true;
      login(p).then(() => api('list')).then((j) => {
        applyList(j);
        saveCache(); lastLoad = Date.now(); state.offline = false;
        $('#login').hidden = true; $('#lg-pass').value = ''; route(); renderAll();
      }).catch((err) => {
        const m = err && err.message;
        er.textContent = (m && m !== 'server') ? m : 'No se pudo conectar. Inténtalo de nuevo.';
        er.hidden = false;
      }).then(() => { btn.disabled = false; });
    });

    const eye = $('#lg-eye');
    if (eye) eye.addEventListener('click', () => {
      const i = $('#lg-pass'); const show = i.type === 'password';
      i.type = show ? 'text' : 'password';
      eye.innerHTML = icon(show ? 'eyeOff' : 'eye');
      eye.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
      eye.setAttribute('aria-pressed', String(show));
    });
    const lgt = $('#lg-theme');
    if (lgt) lgt.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

    const res = $('#view-resumen');
    res.addEventListener('click', (e) => {
      const b = e.target.closest('[data-gasto-view],[data-visitas-view]');
      if (!b) return;
      const cardEl = b.closest('.card'); if (!cardEl) return;
      let val = b.dataset.gastoView || b.dataset.visitasView;
      const cur = b.dataset.gastoView ? state.gastoView : state.visitasView;
      if (val === cur) {
        const other = $$('.card-seg button', cardEl).find((x) => (x.dataset.gastoView || x.dataset.visitasView) !== val);
        if (!other) return;
        val = other.dataset.gastoView || other.dataset.visitasView;
      }
      if (b.dataset.gastoView) state.gastoView = val; else state.visitasView = val;
      const seg = cardEl.querySelector('.card-seg'); if (seg) seg.setAttribute('data-active', val);
      $$('button', cardEl).forEach((x) => x.setAttribute('aria-checked', String(x.dataset.gastoView === val || x.dataset.visitasView === val)));
      $$('[data-sub]', cardEl).forEach((x) => { x.hidden = x.dataset.sub !== val; });
      $$('[data-body]', cardEl).forEach((x) => { x.hidden = x.dataset.body !== val; });
    });
    const vis = $('#view-visitas');
    vis.addEventListener('input', (e) => { if (e.target.id === 'q') { state.q = e.target.value; if (state.listTab === 'lugares') renderLugares(); else renderRows(); } });
    vis.addEventListener('change', (e) => {
      const t = e.target;
      if (t.id === 'sort') { state.sort = t.value; if (state.listTab === 'lugares') renderLugares(); else renderRows(); }
    });
    vis.addEventListener('click', (e) => {
      const lt = e.target.closest('[data-ltab]');
      if (lt) {
        let tab = lt.dataset.ltab;
        if (tab === state.listTab) tab = tab === 'visitas' ? 'lugares' : 'visitas';
        state.listTab = tab;
        const seg = lt.closest('.card-seg');
        if (seg) {
          seg.setAttribute('data-active', state.listTab);
          $$('button', seg).forEach((x) => x.setAttribute('aria-checked', String(x.dataset.ltab === state.listTab)));
        }
        if (state.listTab === 'lugares') renderLugares(); else renderRows();
        return;
      }
      const fc = e.target.closest('.fchip[data-f]');
      if (fc) {
        const f = fc.dataset.f, v = fc.dataset.v;
        if (f === 'city') state.fCity = v;
        else if (f === 'cocina') state.fCocina = v;
        else if (f === 'diet') {
          const i = state.fDietas.indexOf(v);
          if (i >= 0) state.fDietas.splice(i, 1); else state.fDietas.push(v);
        }
        else if (f === 'fav') state.favOnly = !state.favOnly;
        syncFilters(); return;
      }
      if (e.target.id === 'flt-toggle') {
        const p = $('#flt-panel'); if (!p) return;
        p.hidden = !p.hidden;
        e.target.setAttribute('aria-expanded', String(!p.hidden));
        return;
      }
      if (e.target.id === 'flt-clear') { state.fCity = 'Todas'; state.fCocina = 'Todas'; state.fDietas = []; state.favOnly = false; renderVisitas(); return; }
      const r = e.target.closest('.vrow');
      if (r) { if (r.dataset.place) openPlace(r.dataset.place); else openDetail(r.dataset.id); }
    });
    document.addEventListener('click', (e) => {
      const p = $('#flt-panel');
      if (p && !p.hidden && !e.target.closest('#flt-panel') && !e.target.closest('#flt-toggle')) {
        p.hidden = true;
        const t = $('#flt-toggle'); if (t) t.setAttribute('aria-expanded', 'false');
      }
    });

    const mapa = $('#view-mapa');
    if (mapa) mapa.addEventListener('change', (e) => {
      const t = e.target;
      if (t.id === 'mapa-city') { state.mapCity = t.value; updateMapMarkers(); return; }
      if (t.type === 'checkbox' && t.closest('#mapa-diet-dd')) {
        state.mapDiets = $$('#mapa-diet-dd input[type="checkbox"]:checked').map((x) => x.value);
        mapDietUI(); updateMapMarkers();
      }
    });

    const dlg = $('#dlg');
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) { dlg.close(); return; }
      const hp = e.target.closest('[data-hpid]');
      if (hp) { openHistViewer(hp.dataset.hv, hp.dataset.hpid); return; }
      const b = e.target.closest('[data-a]'); if (!b) return;
      const a = b.dataset.a;
      if (a === 'close') dlg.close();
      if (a === 'edit') {
        const v = state.visits.find((x) => x.id === b.dataset.id); if (!v) return;
        dlg.close(); state.editId = v.id; clearFormPreviews(); state.form = formFrom(v);
        if (location.hash === '#anadir') go('anadir'); else location.hash = '#anadir';
      }
      if (a === 'del') {
        if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Confirmar borrado'; return; }
        b.disabled = true;
        api('delete', { id: b.dataset.id }).then(() => {
          state.visits = state.visits.filter((v) => v.id !== b.dataset.id); saveCache(); dlg.close(); renderAll(); toast('Visita borrada');
        }).catch((err) => { b.disabled = false; toast(errMsg(err)); });
        return;
      }
      if (a === 'ph-add') { photoTarget = b.dataset.id; const fi = $('#ph-file'); if (fi) fi.click(); return; }
      if (a === 'ph-view') {
        const v = detailVisit; if (!v) return;
        const fotos = sortedFotos(v);
        const idx = fotos.findIndex((p) => p.id === b.dataset.id);
        openViewer(fotos.map((p) => ({ id: p.id, pie: p.pie || '' })), Math.max(0, idx));
        return;
      }
      if (a === 'fav-toggle') {
        toggleFav(b.dataset.key, b.dataset.nombre, b.dataset.ciudad);
        if (b.dataset.dlg === 'place' && placeCtx) openPlace(b.dataset.key);
        else if (detailVisit) openDetail(detailVisit.id);
        return;
      }
      if (a === 'place-add') {
        const g = placeGroups().find((x) => x.key === b.dataset.key); if (!g) return;
        dlg.close(); placeCtx = null;
        state.editId = null; state.form = placeForm(g);
        if (location.hash === '#anadir') go('anadir'); else location.hash = '#anadir';
        return;
      }
      if (a === 'ph-pie') { pieEditId = pieEditId === b.dataset.id ? null : b.dataset.id; paintPhotos(detailVisit); return; }
      if (a === 'ph-del') {
        if (b.dataset.phsure !== '1') { b.dataset.phsure = '1'; b.textContent = '¿Borrar?'; return; }
        b.disabled = true;
        api('deletePhoto', { id: b.dataset.id }).then(() => {
          if (detailVisit) { detailVisit.fotos = (detailVisit.fotos || []).filter((p) => p.id !== b.dataset.id); saveCache(); paintPhotos(detailVisit); }
          toast('Foto borrada');
        }).catch((err) => { b.disabled = false; toast(errMsg(err)); });
        return;
      }
      if (a === 'ph-mv') {
        const v = detailVisit; if (!v) return;
        const fotos = sortedFotos(v);
        const i = fotos.findIndex((p) => p.id === b.dataset.id);
        const j = i + parseInt(b.dataset.d, 10);
        if (i < 0 || j < 0 || j >= fotos.length) return;
        const tmp = fotos[i].orden || 0; fotos[i].orden = fotos[j].orden || 0; fotos[j].orden = tmp;
        api('updatePhoto', { id: fotos[i].id, orden: fotos[i].orden }).then(() => api('updatePhoto', { id: fotos[j].id, orden: fotos[j].orden }))
          .then(() => { v.fotos = fotos; saveCache(); paintPhotos(v); })
          .catch((err) => toast(errMsg(err)));
        return;
      }
    });
    dlg.addEventListener('keydown', (e) => {
      const t = e.target;
      if (!t || !t.classList || !t.classList.contains('ph-input')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') { e.preventDefault(); mdBold(t); return; }
      if (e.key === 'Escape') { t.dataset.cancelPie = '1'; pieEditId = null; paintPhotos(detailVisit); }
    });
    dlg.addEventListener('focusout', (e) => {
      const t = e.target;
      if (!t || !t.classList || !t.classList.contains('ph-input') || !t.dataset.pie || t.dataset.cancelPie) return;
      const id = t.dataset.pie, val = cap1(t.value.slice(0, 120));
      api('updatePhoto', { id: id, pie: val }).then(() => {
        if (detailVisit) { const p = (detailVisit.fotos || []).find((x) => x.id === id); if (p) p.pie = val; saveCache(); }
        if (pieEditId === id) { pieEditId = null; paintPhotos(detailVisit); }
        toast('Pie guardado');
      }).catch((err) => toast(errMsg(err)));
    });
    dlg.addEventListener('input', (e) => {
      const t = e.target;
      if (t && t.classList && t.classList.contains('ph-input')) autosize(t);
    });

    const phFile = document.createElement('input');
    phFile.type = 'file'; phFile.id = 'ph-file'; phFile.accept = 'image/*,.heic,.heif,.webp,.avif'; phFile.multiple = true;
    phFile.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
    document.body.appendChild(phFile);
    phFile.addEventListener('change', () => {
      const fs = phFile.files, tgt = photoTarget; phFile.value = ''; photoTarget = null;
      if (!fs || !fs.length) return;
      if (tgt) uploadPhotos(fs, tgt);
      else if (state.view === 'anadir' && state.form) addFormPhotos(fs);
    });

    const form = $('#view-anadir');
    form.addEventListener('input', (e) => {
      const t = e.target;
      if (t.dataset && t.dataset.fpi !== undefined) {
        const it = state.form && state.form.fotos ? state.form.fotos[parseInt(t.dataset.fpi, 10)] : null;
        if (it) it.pie = t.value.slice(0, 120);
        return;
      }
      if (t.tagName === 'TEXTAREA') autosize(t);
      if (!t.name || !state.form) return;
      state.form[t.name] = t.value; fieldErr(t.name, false);
    });
    form.addEventListener('change', (e) => {
      const t = e.target;
      if (t.dataset && t.dataset.fpie) {
        api('updatePhoto', { id: t.dataset.fpie, pie: cap1(t.value.slice(0, 120)) }).catch((err) => toast(errMsg(err)));
        return;
      }
      if (t.id === 'f-cocina') { if (state.form) state.form.cocina = t.value; renderForm(); return; }
      if (t.name !== 'restaurante' || state.editId) return;
      const k = norm(e.target.value); if (!k) return;
      const m = state.visits.filter((v) => norm(v.restaurante) === k).sort((a, b) => b.fecha.localeCompare(a.fecha))[0];
      if (!m) return;
      state.form.restaurante = m.restaurante;
      Object.assign(state.form, { ciudad: m.ciudad || '', tipo: m.tipo || state.form.tipo, cocina: m.cocina || state.form.cocina, dietas: dietList(m.dietas), maps: m.maps || '' });
      renderForm();
      ['restaurante', 'ciudad', 'cocina', 'maps'].forEach((n) => fieldErr(n, false));
    });
    form.addEventListener('click', (e) => {
      const b = e.target.closest('.seg button');
      if (b) {
        const g = b.parentElement, k = g.dataset.k;
        if (g.dataset.multi === '1') {
          const arr = Array.isArray(state.form[k]) ? state.form[k].slice() : [];
          const i = arr.indexOf(b.dataset.v);
          if (i >= 0) arr.splice(i, 1); else arr.push(b.dataset.v);
          state.form[k] = arr;
          $$('button', g).forEach((x) => x.setAttribute('aria-pressed', String(arr.indexOf(x.dataset.v) >= 0)));
        } else {
          const nv = b.dataset.n ? parseInt(b.dataset.n, 10) : b.dataset.v;
          state.form[k] = (b.dataset.n && state.form[k] === nv) ? 0 : nv;
          $$('button', g).forEach((x) => x.setAttribute('aria-checked', String(x === b && state.form[k] !== 0)));
          if (k === 'servicio') {
            const reqE = state.form.servicio === 'En local' ? ' <span class="req">*</span>' : '';
            [['comida', 'Comida <span class="req">*</span>'], ['experiencia', 'Experiencia' + reqE], ['calidad', 'Calidad/precio <span class="req">*</span>']].forEach((r) => { const l = $('#l-' + r[0]); if (l) l.innerHTML = r[1]; });
          }
        }
        fieldErr(k, false); updateNota(); return;
      }
      if (e.target.id === 'f-fdesc') {
        const d = $('#f-fecha'), u = $('#f-fecha-unk'), b = e.target;
        const wasUnknown = state.form && state.form.fecha === '';
        if (wasUnknown) {
          const v = d && d.value ? d.value : today();
          state.form.fecha = v;
          if (d) { d.value = v; d.hidden = false; }
          if (u) u.hidden = true;
          b.classList.remove('tgl-on'); b.setAttribute('aria-pressed', 'false');
        } else {
          if (d) d.hidden = true;
          if (u) u.hidden = false;
          if (state.form) state.form.fecha = '';
          b.classList.add('tgl-on'); b.setAttribute('aria-pressed', 'true');
        }
        fieldErr('fecha', false);
        return;
      }
      if (e.target.id === 'f-cancel') { clearFormPreviews(); state.editId = null; state.form = formDefaults(); location.hash = '#visitas'; }
      if (e.target.id === 'f-addphotos') { photoTarget = null; const fi = $('#ph-file'); if (fi) fi.click(); return; }
      const rm = e.target.closest('[data-fprm]');
      if (rm) { removeFormPhoto(parseInt(rm.dataset.fprm, 10)); return; }
      const rt = e.target.closest('[data-fpretry]');
      if (rt && state.editId) { uploadFormPhotoItem(state.form.fotos[parseInt(rt.dataset.fpretry, 10)], state.editId); return; }
    });
    form.addEventListener('keydown', (e) => {
      const t = e.target;
      if (!t || !t.tagName) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b' && (t.tagName === 'TEXTAREA' || t.classList.contains('ph-input'))) { e.preventDefault(); mdBold(t); return; }
      if (e.key === 'Enter' && t.tagName === 'INPUT' && !/^(checkbox|radio|file|hidden|button|submit|range|color)$/.test(t.type || 'text')) {
        e.preventDefault();
        const flds = $$('input,select,textarea', form).filter((el) => el.offsetParent !== null && !el.disabled && el.type !== 'hidden');
        const i = flds.indexOf(t);
        if (i >= 0 && i < flds.length - 1) flds[i + 1].focus();
      }
    });
    form.addEventListener('submit', (e) => { e.preventDefault(); submitForm(); });
  }

  /* ---------- Arranque ---------- */
  function boot() {
    $$('[data-i]').forEach((el) => { el.innerHTML = icon(el.dataset.i); });
    const pie = $('#pie');
    if (pie) pie.textContent = (typeof FRASE_PIE !== 'undefined' && FRASE_PIE) ? FRASE_PIE : 'Siempre mesa para dos ❤';
    setTheme(document.documentElement.dataset.theme || 'light');
    state.form = formDefaults();
    bind();
    state.visits = readCache().map(normalizeRow).filter((v) => v.restaurante);
    state.favs = readFavs();
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
    route();
    setTimeout(loadLeaflet, 1500);
    store('sitios_password', null);
    if (!read(K.token)) showLogin(); else load();
  }
  boot();
})();
