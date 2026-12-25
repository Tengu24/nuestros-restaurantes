try {
  var t = localStorage.getItem('sitios_theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = t;
  var mc = document.getElementById('metatheme'); if (mc) mc.content = t === 'dark' ? '#1f1c18' : '#f1ede6';
} catch (e) {}
