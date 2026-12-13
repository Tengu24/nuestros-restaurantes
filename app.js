(function () {
  'use strict';

  const API_URL = "https://nuestros-restaurantes-api.sumideco-8-8e6.workers.dev/";
  const K = { key: 'sitios_password', cache: 'sitios_cache', theme: 'sitios_theme', city: '' };
  const TIPOS = ['Restaurante', 'Bar', 'Cafetería', 'Heladería', 'Coctelería', 'Buffet'];
  const COCINAS = ['Española', 'Japonesa', 'Italiana', 'Hamburguesa', 'Pizza', 'India', 'Kebab', 'Mexicana', 'Otra'];
  const VOLS = ['Sí', 'Tal vez', 'No'];
  const MOMENTOS = ['Desayuno', 'Brunch', 'Comida', 'Merienda', 'Cena', 'Copas'];
  const SERVICIOS = ['En local', 'A domicilio', 'Para recoger'];
  const DIETAS = ['Vegano', 'Vegetariano', 'Sin gluten', 'Omnívoro'];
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
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>'
  };

  const state = {
    visits: [], view: 'resumen', city: 'Todas', q: '', sort: 'fecha',
    editId: null, form: null, loading: false, offline: false, gastoView: 'mes', visitasView: 'mes', dietFilter: [], mapCity: 'Todas', mapDiets: [], mapFocus: 'Barcelona'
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
  const nf2 = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: 2, useGrouping: 'always' });
  const nf1 = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const eur = (n) => nf2.format(n) + ' €';
  const dec = (n) => nf1.format(n);
  function fdate(iso) { const p = String(iso).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso; }
  function today() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function icon(n) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[n] + '</svg>';
  }
  function avg(arr) {
    const a = arr.filter((x) => typeof x === 'number' && isFinite(x));
    return a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
  }
  function sum(arr) { return arr.reduce((s, x) => s + (typeof x === 'number' && isFinite(x) ? x : 0), 0); }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : null; }
  function mapsQuery(url) {
    try {
      const u = new URL(url); const host = u.hostname; const s = u.pathname + u.search;
      if (/(goo\.gl|maps\.app\.goo\.gl)/.test(host)) return '';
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
      if (/(goo\.gl|maps\.app\.goo\.gl)/.test(u.hostname)) return '';
      if (/(google\.|maps\.)/.test(u.hostname)) return u.href + (u.href.includes('?') ? '&' : '?') + 'output=embed';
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
  function visitNota(v) {
    const c = v.comida || null, e = v.experiencia || null, q = v.calidad || null;
    if (v.servicio === 'A domicilio' || v.servicio === 'Para recoger') {
      if (c == null || q == null) return null;
      const a = [c, q]; if (e != null) a.push(e);
      return Math.round(avg(a) * 100) / 100;
    }
    if (c == null || e == null || q == null) return null;
    return Math.round(avg([c, e, q]) * 100) / 100;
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
      lat: num(r.lat), lng: num(r.lng)
    };
    v.nota = visitNota(v);
    return v;
  }
  function saveCache() { store(K.cache, JSON.stringify(state.visits)); }
  function readCache() { try { return JSON.parse(read(K.cache) || '[]'); } catch (e) { return []; } }

  function api(action, data) {
    data = data || {};
    const password = read(K.key) || '';
    const fail = (msg, code) => { const e = new Error(msg || 'server'); e.code = code || (msg && /contraseña/i.test(msg) ? 'auth' : 'server'); return Promise.reject(e); };
    if (!password) return fail('auth', 'auth');
    if (action === 'list') {
      const url = new URL(API_URL);
      url.searchParams.set('action', 'list');
      url.searchParams.set('password', password);
      return fetch(url.toString(), { cache: 'no-store' }).then((r) => r.json()).then((j) => {
        if (!j || !j.ok) return fail((j && j.error) || 'server');
        return { ok: true, rows: (j.visits || []).map(normalizeRow) };
      }).catch((e) => { if (e instanceof TypeError) throw e; return fail(e.message, e.code); });
    }
    const payload = { action: action, password: password };
    if (action === 'add' || action === 'update') payload.visit = data;
    else if (action === 'delete') payload.id = data.id;
    else if (action === 'resolveMaps') payload.url = data.url;
    return fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
      .then((r) => r.json()).then((j) => {
        if (!j || !j.ok) return fail((j && j.error) || 'server');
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
    const m = $('#metatheme'); if (m) m.content = t === 'dark' ? '#121212' : '#fbfaf7';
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
      state.visits = (j.rows || []).map(normalizeRow).filter((v) => v.restaurante);
      state.offline = false; lastLoad = Date.now(); saveCache(); renderAll();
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
  function logout() { store(K.key, null); state.visits = []; store(K.cache, null); renderAll(); }

  /* ---------- Navegación ---------- */
  function go(view) {
    if (state.view === 'anadir' && view !== 'anadir' && state.editId) { state.editId = null; state.form = formDefaults(); }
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
    const gastoPersona = conGasto.length ? gastoTotal / 2 : null;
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
      ? srows(rep.map((r) => ({ name: r.name, meta: [r.ciudad, r.cocina, r.last ? fdate(r.last.fecha) : ''].filter(Boolean).join(' · '), right: r.visits + (r.visits === 1 ? ' visita' : ' visitas') })))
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
    if (cities.indexOf(state.city) < 0) state.city = 'Todas';
    el.innerHTML = '<div class="tools">' +
      '<div><label class="lab" for="q">Buscar</label><input id="q" type="search" placeholder="Nombre, ciudad o cocina" value="' + esc(state.q) + '"></div>' +
      '<div><label class="lab" for="sort">Ordenar por</label><select id="sort"><option value="fecha">Fecha</option><option value="nota">Nota</option><option value="gasto">Gasto</option></select></div>' +
      '<div><label class="lab" for="city">Ciudad</label><select id="city">' + cities.map((c) => '<option value="' + esc(c) + '"' + (c === state.city ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></div>' +
      '<div><label class="lab" for="diet-dd">Tipo de comida</label><details class="dd" id="diet-dd"><summary><span id="diet-sum">Todos</span></summary><div class="dd-body">' + DIETAS.map((d) => '<label><input type="checkbox" value="' + esc(d) + '"' + ((state.dietFilter || []).indexOf(d) >= 0 ? ' checked' : '') + '>' + esc(d) + '</label>').join('') + '</div></details></div>' +
      '</div><p class="count" id="count"></p><div id="rows"></div>';
    $('#sort').value = state.sort;
    updateDietUI();
    renderRows();
  }
  function updateDietUI() {
    const sel = state.dietFilter || [];
    const sum = $('#diet-sum'); if (sum) sum.textContent = sel.length ? sel.join(' · ') : 'Todos';
    $$('#diet-dd input[type="checkbox"]').forEach((cb) => { cb.checked = sel.indexOf(cb.value) >= 0; });
  }
  function visitMeta(v) {
    return esc([fdate(v.fecha), v.ciudad, v.cocina, v.momento, v.servicio].filter(Boolean).join(' · ') + ((v.dietas && v.dietas.length) ? ' · Tipo de comida: ' + v.dietas.join(' · ') : ''));
  }
  function renderRows() {
    const q = norm(state.q);
    const dietSel = state.dietFilter || [];
    let list = state.visits.filter((v) => (state.city === 'Todas' || v.ciudad === state.city) &&
      dietSel.every((d) => (v.dietas || []).indexOf(d) >= 0) &&
      (!q || norm(v.restaurante + ' ' + v.ciudad + ' ' + v.cocina + ' ' + v.tipo + ' ' + (v.dietas || []).join(' ')).indexOf(q) >= 0));
    const by = state.sort;
    list = list.slice().sort((a, b) => by === 'nota' ? (b.nota || 0) - (a.nota || 0) : by === 'gasto' ? (b.gasto || 0) - (a.gasto || 0) : b.fecha.localeCompare(a.fecha));
    $('#count').textContent = list.length + (list.length === 1 ? ' visita' : ' visitas');
    $('#rows').innerHTML = list.length ? list.map((v) =>
      '<button type="button" class="vrow" data-id="' + esc(v.id) + '"><div class="v-main"><div class="nm">' + esc(v.restaurante) + '</div></div>' +
      '<div class="v-score"><span class="nt"><svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>' + (v.nota == null ? '—' : dec(v.nota)) + '</span><span class="nt-l">Nota</span></div>' +
      '<div class="v-meta"><div class="mt">' + visitMeta(v) +
      (v.notas ? ' <span class="mt-i">' + icon('note') + 'con nota</span>' : '') +
      (v.maps ? ' <span class="mt-i">' + icon('pin') + 'con ubicación</span>' : '') + '</div></div>' +
      '<div class="v-gasto"><span class="gs">' + (v.gasto == null ? '' : eur(v.gasto)) + '</span></div>' +
      (v.volveriamos ? '<span class="pill v-pill' + (v.volveriamos === 'Sí' ? ' si' : '') + '">Volveríamos: ' + esc(v.volveriamos) + '</span>' : '<span class="v-pill" hidden></span>') + '</button>'
    ).join('') : '<p class="note">Ninguna visita coincide con el filtro.</p>';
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
      if (!g) { g = { name: v.restaurante, ciudad: v.ciudad, cocina: v.cocina, diets: {}, notas: [], volveriamos: '', maps: '', lat: v.lat, lng: v.lng, last: '' }; m.set(k, g); }
      (v.dietas || []).forEach((d) => { g.diets[d] = 1; });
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
      name: g.name, ciudad: g.ciudad, cocina: g.cocina, dietas: Object.keys(g.diets),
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
    if (cities.indexOf(state.mapFocus) < 0) state.mapFocus = 'Todas';
    t.innerHTML = '<div class="map-focus"><label class="lab" for="mapa-focus">Centrar en</label><select id="mapa-focus">' +
      cities.map((c) => '<option value="' + esc(c) + '"' + (c === state.mapFocus ? ' selected' : '') + '>' + esc(c === 'Todas' ? 'Todos los sitios' : c) + '</option>').join('') +
      '</select></div><div class="tools">' +
      '<div><label class="lab" for="mapa-city">Ciudad</label><select id="mapa-city">' + cities.map((c) => '<option value="' + esc(c) + '"' + (c === state.mapCity ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></div>' +
      '<div><label class="lab" for="mapa-diet-dd">Tipo de comida</label><details class="dd" id="mapa-diet-dd"><summary><span id="mapa-diet-sum">Todos</span></summary><div class="dd-body">' + DIETAS.map((d) => '<label><input type="checkbox" value="' + esc(d) + '"' + ((state.mapDiets || []).indexOf(d) >= 0 ? ' checked' : '') + '>' + esc(d) + '</label>').join('') + '</div></details></div>' +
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
    const diets = (g.dietas && g.dietas.length) ? '<div class="mpop-diets">' + g.dietas.map((d) => '<span class="pill">' + esc(d) + '</span>').join('') + '</div>' : '';
    const vol = g.volveriamos ? ' · Volveríamos: ' + esc(g.volveriamos) : '';
    const link = g.maps ? '<a class="btn pri mpop-btn" href="' + esc(g.maps) + '" target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>' : '';
    return '<div class="mpop"><b class="mpop-name">' + esc(g.name) + '</b>' +
      (meta ? '<div class="mpop-meta">' + esc(meta) + '</div>' : '') + diets +
      '<div class="mpop-row">Nota media ' + (g.nota == null ? '—' : '<b>' + dec(g.nota) + '</b> / 5') + vol + '</div>' + link + '</div>';
  }
  function updateMapMarkers() {
    const c = $('#mapa-count');
    if (!mapObj || !mapLayer) return;
    mapLayer.clearLayers();
    const all = mapGroups();
    const dietSel = state.mapDiets || [];
    const groups = all.filter((g) => (state.mapCity === 'Todas' || g.ciudad === state.mapCity) && dietSel.every((d) => g.dietas.indexOf(d) >= 0));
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
    const foc = state.mapFocus;
    if (foc && foc !== 'Todas') {
      const fpts = groups.filter((g) => norm(g.ciudad) === norm(foc)).map((g) => [g.lat, g.lng]);
      if (fpts.length === 1) mapObj.setView(fpts[0], 14);
      else if (fpts.length > 1) mapObj.fitBounds(fpts, { padding: [36, 36] });
      else if (norm(foc) === 'barcelona') mapObj.setView([41.3874, 2.1686], 12);
      else if (pts.length === 1) mapObj.setView(pts[0], 15);
      else if (pts.length > 1) mapObj.fitBounds(pts, { padding: [36, 36] });
    } else if (pts.length === 1) mapObj.setView(pts[0], 15);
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

  /* ---------- Detalle ---------- */
  function openDetail(id) {
    const v = state.visits.find((x) => x.id === id); if (!v) return;
    const hasCoords = v.lat != null && v.lng != null && isFinite(v.lat) && isFinite(v.lng);
    const row = (a, b) => '<dt>' + a + '</dt><dd>' + b + '</dd>';
    const paint = (m, em) => {
      $('#dlg').innerHTML = '<div class="dl"><h2>' + esc(v.restaurante) + '</h2><p class="meta">' + esc([fdate(v.fecha), v.ciudad].filter(Boolean).join(' · ')) + '</p><dl>' +
        row('Momento', esc(v.momento || '—')) + row('Consumo', esc(v.servicio || '—')) + row('Tipo de comida', v.dietas && v.dietas.length ? esc(v.dietas.join(' · ')) : '—') + row('Tipo', esc(v.tipo || '—')) + row('Cocina', esc(v.cocina || '—')) + row('Gasto', v.gasto == null ? '—' : eur(v.gasto)) +
        row('Comida', (v.comida || '—') + ' de 5') + row('Experiencia', (v.experiencia || '—') + ' de 5') + row('Calidad/precio', (v.calidad || '—') + ' de 5') +
        row('Nota media', v.nota == null ? '—' : '<b>' + dec(v.nota) + '</b> / 5') + row('¿Volveríamos?', esc(v.volveriamos || '—')) +
        '</dl><div class="dl-mapbox">' + (hasCoords ? '<div class="dl-map"><div class="dl-leafmap" id="dl-leafmap"></div></div>' : (em ? '<div class="dl-map"><iframe src="' + esc(em) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa de ' + esc(v.restaurante) + '"></iframe></div>' : '')) + '</div>' +
        (m ? '<p class="dl-maplink"><a class="btn" href="' + esc(m) + '" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>Abrir en Google Maps</a></p>' : '') +
        (v.notas ? '<div class="tx">' + esc(v.notas) + '</div>' : '') +
        '<div class="btns"><button class="btn" type="button" data-a="close">Cerrar</button><button class="btn" type="button" data-a="edit" data-id="' + esc(v.id) + '">Editar</button>' +
        '<button class="btn dng" type="button" data-a="del" data-id="' + esc(v.id) + '">Borrar</button></div></div>';
      $('#dlg').showModal();
      return $('#dlg .dl-mapbox');
    };
    const maps = safeUrl(v.maps);
    const embed = maps ? mapsEmbed(maps) : '';
    const box = paint(maps, embed);
    initDetailMap(v);
    if (!hasCoords && maps && !embed && /(goo\.gl|maps\.app\.goo\.gl)/.test(maps)) {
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
    return { restaurante: '', fecha: today(), momento: '', servicio: 'En local', dietas: [], ciudad: '', tipo: 'Restaurante', cocina: 'Española', gasto: '', comida: 0, experiencia: 0, calidad: 0, volveriamos: '', maps: '', notas: '' };
  }
  function formFrom(v) {
    return { restaurante: v.restaurante, fecha: v.fecha, momento: v.momento || '', servicio: servicioValue(v.servicio) || 'En local', dietas: dietList(v.dietas), ciudad: v.ciudad, tipo: v.tipo || 'Restaurante', cocina: v.cocina || 'Otra', gasto: v.gasto == null ? '' : String(v.gasto), comida: v.comida || 0, experiencia: v.experiencia || 0, calidad: v.calidad || 0, volveriamos: v.volveriamos, maps: v.maps, notas: v.notas };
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
    const rate = (k, label) => '<div class="fld"><span class="lab" id="l-' + k + '">' + label + '</span><div class="seg" role="radiogroup" aria-labelledby="l-' + k + '" data-k="' + k + '">' +
      [1, 2, 3, 4, 5].map((n) => '<button type="button" role="radio" aria-checked="' + (f[k] === n) + '" data-n="' + n + '">' + n + '</button>').join('') +
      '</div><p class="err" id="e-' + k + '" hidden>Elige una puntuación</p></div>';
    const choice = (k, label, list, cur, multi, full) => '<div class="fld' + ((full || multi) ? ' full' : '') + '"><span class="lab" id="l-' + k + '">' + label + '</span><div class="seg seg-wrap" role="' + (multi ? 'group' : 'radiogroup') + '" aria-labelledby="l-' + k + '" data-k="' + k + '"' + (multi ? ' data-multi="1"' : '') + '>' +
      list.map((o) => multi
        ? '<button type="button" aria-pressed="' + ((cur || []).indexOf(o) >= 0) + '" data-v="' + esc(o) + '">' + esc(o) + '</button>'
        : '<button type="button" role="radio" aria-checked="' + (cur === o) + '" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('') +
      '</div>' + (multi ? '' : '<p class="err" id="e-' + k + '" hidden>Elige una opción</p>') + '</div>';
    $('#view-anadir').innerHTML = '<div class="formwrap"><h1 class="h">' + (edit ? 'Editar visita' : 'Nueva visita') + '</h1><form id="f" novalidate>' +
      '<div class="fgrid">' +
      '<div class="fld full"><label class="lab" for="f-restaurante">Restaurante</label><input id="f-restaurante" name="restaurante" list="dl-rest" autocomplete="off" placeholder="Casa Lola" value="' + esc(f.restaurante) + '"><p class="err" id="e-restaurante" hidden>Escribe el nombre del restaurante</p></div>' +
      '<div class="fld"><label class="lab" for="f-fecha">Fecha</label><input id="f-fecha" name="fecha" type="date" value="' + esc(f.fecha) + '"><p class="err" id="e-fecha" hidden>Elige una fecha</p></div>' +
      choice('servicio', 'Consumo', SERVICIOS, f.servicio, false, false) +
      choice('momento', 'Momento', MOMENTOS, f.momento, false, true) +
      '<div class="fld"><label class="lab" for="f-ciudad">Ciudad</label><input id="f-ciudad" name="ciudad" list="dl-city" autocomplete="off" placeholder="Barcelona" value="' + esc(f.ciudad) + '"><p class="err" id="e-ciudad" hidden>Escribe la ciudad</p></div>' +
      '<div class="fld"><label class="lab" for="f-tipo">Tipo</label><select id="f-tipo" name="tipo">' + opts(TIPOS, f.tipo) + '</select></div>' +
      '<div class="fld"><label class="lab" for="f-cocina">Cocina</label><select id="f-cocina" name="cocina">' + opts(COCINAS, f.cocina) + '</select></div>' +
      '<div class="fld"><label class="lab" for="f-gasto">Gasto total (€)</label><input id="f-gasto" name="gasto" type="number" inputmode="decimal" step="0.01" min="0" placeholder="64" value="' + esc(f.gasto) + '"><p class="err" id="e-gasto" hidden>Escribe un importe válido</p></div>' +
      choice('dietas', 'Tipo de comida (opcional)', DIETAS, f.dietas, true, true) +
      '</div>' +
      '<div class="rates">' + rate('comida', 'Comida') + rate('experiencia', 'Experiencia') + rate('calidad', 'Calidad/precio') + '</div>' +
      '<div class="notebox"><span>Nota</span><b id="nota">—</b></div>' +
      '<div class="fld"><span class="lab" id="l-vol">¿Volveríamos?</span><div class="seg" role="radiogroup" aria-labelledby="l-vol" data-k="volveriamos">' +
      VOLS.map((o) => '<button type="button" role="radio" aria-checked="' + (f.volveriamos === o) + '" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('') +
      '</div><p class="err" id="e-volveriamos" hidden>Elige una opción</p></div>' +
      '<div class="fld"><label class="lab" for="f-maps">Enlace de Google Maps (opcional)</label><input id="f-maps" name="maps" type="url" inputmode="url" placeholder="https://maps.app.goo.gl/…" value="' + esc(f.maps) + '"><p class="err" id="e-maps" hidden>El enlace debe empezar por http:// o https://</p></div>' +
      '<div class="fld"><label class="lab" for="f-notas">Notas o plato estrella</label><textarea id="f-notas" name="notas" placeholder="El arroz meloso, repetiríamos">' + esc(f.notas) + '</textarea></div>' +
      '<div class="btns"><button class="btn pri" id="f-go" type="submit">' + (edit ? 'Guardar cambios' : 'Guardar visita') + '</button>' + (edit ? '<button class="btn" type="button" id="f-cancel">Cancelar</button>' : '') + '</div>' +
      '</form></div><datalist id="dl-rest"></datalist><datalist id="dl-city"></datalist>';
    renderDatalists(); updateNota();
  }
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
    chk('fecha', /^\d{4}-\d{2}-\d{2}$/.test(f.fecha));
    chk('ciudad', f.ciudad.trim().length > 0);
    chk('momento', MOMENTOS.indexOf(f.momento) >= 0);
    chk('servicio', SERVICIOS.indexOf(f.servicio) >= 0);
    chk('gasto', f.gasto === '' || (num(f.gasto) != null && num(f.gasto) >= 0));
    ['comida', 'calidad'].forEach((k) => chk(k, f[k] >= 1 && f[k] <= 5));
    const expOptional = f.servicio === 'A domicilio' || f.servicio === 'Para recoger';
    chk('experiencia', expOptional ? (f.experiencia === 0 || (f.experiencia >= 1 && f.experiencia <= 5)) : (f.experiencia >= 1 && f.experiencia <= 5));
    chk('volveriamos', VOLS.indexOf(f.volveriamos) >= 0);
    chk('maps', !f.maps.trim() || !!safeUrl(f.maps.trim()));
    if (bad.length) {
      const t = $('#f-' + bad[0]) || $('.seg[data-k="' + bad[0] + '"] button');
      if (t) t.focus();
      return;
    }
    const rec = {
      id: state.editId || undefined, restaurante: f.restaurante.trim(), fecha: f.fecha, momento: f.momento, servicio: f.servicio, ciudad: f.ciudad.trim(),
      tipo: f.tipo, cocina: f.cocina, gasto: f.gasto === '' ? null : num(f.gasto),
      comida: f.comida, experiencia: f.experiencia || '', calidad: f.calidad, volveriamos: f.volveriamos,
      dietas: Array.isArray(f.dietas) ? f.dietas.slice() : dietList(f.dietas),
      maps: f.maps.trim(), notas: f.notas.trim()
    };
    const btn = $('#f-go'); btn.disabled = true; const label = btn.textContent; btn.textContent = 'Guardando…';
    api(state.editId ? 'update' : 'add', rec).then((j) => {
      const saved = normalizeRow(j.row || rec);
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
      const was = state.editId;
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
      nav.style.bottom = (window.innerHeight - vv.offsetTop - vv.height) + 'px';
    };
    if (window.visualViewport) { window.visualViewport.addEventListener('resize', fixNav); window.visualViewport.addEventListener('scroll', fixNav); }
    window.addEventListener('resize', fixNav); window.addEventListener('orientationchange', fixNav); fixNav();
    $('#btn-theme').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
    $('#btn-sync').addEventListener('click', () => load(true));
    $('#btn-logout').addEventListener('click', () => { logout(); showLogin(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && read(K.key) && Date.now() - lastLoad > 60000) load(); });

    $('#lg-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const p = $('#lg-pass').value; const er = $('#lg-err');
      if (!p) { er.textContent = 'Escribe la contraseña'; er.hidden = false; return; }
      const btn = $('#lg-go'); btn.disabled = true; er.hidden = true;
      store(K.key, p);
      api('list').then((j) => {
        state.visits = (j.rows || []).map(normalizeRow).filter((v) => v.restaurante);
        saveCache(); lastLoad = Date.now(); state.offline = false;
        $('#login').hidden = true; $('#lg-pass').value = ''; route(); renderAll();
      }).catch((err) => {
        store(K.key, null);
        er.textContent = err.code === 'auth' ? 'Contraseña incorrecta' : errMsg(err); er.hidden = false;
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
      const val = b.dataset.gastoView || b.dataset.visitasView;
      if (b.dataset.gastoView) state.gastoView = val; else state.visitasView = val;
      const cardEl = b.closest('.card'); if (!cardEl) return;
      const seg = cardEl.querySelector('.card-seg'); if (seg) seg.setAttribute('data-active', val);
      $$('button', cardEl).forEach((x) => x.setAttribute('aria-checked', String(x.dataset.gastoView === val || x.dataset.visitasView === val)));
      $$('[data-sub]', cardEl).forEach((x) => { x.hidden = x.dataset.sub !== val; });
      $$('[data-body]', cardEl).forEach((x) => { x.hidden = x.dataset.body !== val; });
    });
    const vis = $('#view-visitas');
    vis.addEventListener('input', (e) => { if (e.target.id === 'q') { state.q = e.target.value; renderRows(); } });
    vis.addEventListener('change', (e) => {
      const t = e.target;
      if (t.id === 'sort') { state.sort = t.value; renderRows(); return; }
      if (t.id === 'city') { state.city = t.value; renderRows(); return; }
      if (t.type === 'checkbox' && t.closest('#diet-dd')) {
        state.dietFilter = $$('#diet-dd input[type="checkbox"]:checked').map((x) => x.value);
        updateDietUI(); renderRows();
      }
    });
    vis.addEventListener('click', (e) => { const r = e.target.closest('.vrow'); if (r) openDetail(r.dataset.id); });

    const mapa = $('#view-mapa');
    if (mapa) mapa.addEventListener('change', (e) => {
      const t = e.target;
      if (t.id === 'mapa-city') { state.mapCity = t.value; updateMapMarkers(); return; }
      if (t.id === 'mapa-focus') { state.mapFocus = t.value; updateMapMarkers(); return; }
      if (t.type === 'checkbox' && t.closest('#mapa-diet-dd')) {
        state.mapDiets = $$('#mapa-diet-dd input[type="checkbox"]:checked').map((x) => x.value);
        mapDietUI(); updateMapMarkers();
      }
    });

    const dlg = $('#dlg');
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) { dlg.close(); return; }
      const b = e.target.closest('[data-a]'); if (!b) return;
      const a = b.dataset.a;
      if (a === 'close') dlg.close();
      if (a === 'edit') {
        const v = state.visits.find((x) => x.id === b.dataset.id); if (!v) return;
        dlg.close(); state.editId = v.id; state.form = formFrom(v);
        if (location.hash === '#anadir') go('anadir'); else location.hash = '#anadir';
      }
      if (a === 'del') {
        if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Confirmar borrado'; return; }
        b.disabled = true;
        api('delete', { id: b.dataset.id }).then(() => {
          state.visits = state.visits.filter((v) => v.id !== b.dataset.id); saveCache(); dlg.close(); renderAll(); toast('Visita borrada');
        }).catch((err) => { b.disabled = false; toast(errMsg(err)); });
      }
    });

    const form = $('#view-anadir');
    form.addEventListener('input', (e) => {
      const t = e.target; if (!t.name || !state.form) return;
      state.form[t.name] = t.value; fieldErr(t.name, false);
    });
    form.addEventListener('change', (e) => {
      if (e.target.name !== 'restaurante' || state.editId) return;
      const k = norm(e.target.value); if (!k) return;
      const m = state.visits.filter((v) => norm(v.restaurante) === k).sort((a, b) => b.fecha.localeCompare(a.fecha))[0];
      if (!m) return;
      state.form.restaurante = m.restaurante; Object.assign(state.form, { ciudad: m.ciudad, tipo: m.tipo || state.form.tipo, cocina: m.cocina || state.form.cocina, maps: m.maps });
      e.target.value = m.restaurante;
      ['ciudad', 'tipo', 'cocina', 'maps'].forEach((n) => { const i = $('#f-' + n); if (i && state.form[n]) i.value = state.form[n]; });
      ['restaurante', 'ciudad', 'maps'].forEach((n) => fieldErr(n, false));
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
          state.form[k] = b.dataset.n ? parseInt(b.dataset.n, 10) : b.dataset.v;
          $$('button', g).forEach((x) => x.setAttribute('aria-checked', String(x === b)));
        }
        fieldErr(k, false); updateNota(); return;
      }
      if (e.target.id === 'f-cancel') { state.editId = null; state.form = formDefaults(); location.hash = '#visitas'; }
    });
    form.addEventListener('submit', (e) => { e.preventDefault(); submitForm(); });
  }

  /* ---------- Arranque ---------- */
  function boot() {
    $$('[data-i]').forEach((el) => { el.innerHTML = icon(el.dataset.i); });
    setTheme(document.documentElement.dataset.theme || 'light');
    state.form = formDefaults();
    bind();
    state.visits = readCache().map(normalizeRow).filter((v) => v.restaurante);
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
    route();
    setTimeout(loadLeaflet, 1500);
    if (!read(K.key)) showLogin(); else load();
  }
  boot();
})();
