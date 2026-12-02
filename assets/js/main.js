// Student Notebook — small, dependency-free enhancements.
(function () {
  // ---------- Dark mode toggle ----------
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.dataset.theme ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // ---------- Tag / course filter on the Notes page ----------
  var filters = document.getElementById('filters');
  var list = document.getElementById('filterable');
  if (filters && list) {
    var apply = function (value) {
      filters.querySelectorAll('.chip').forEach(function (c) {
        c.classList.toggle('is-on', c.dataset.filter === value);
      });
      list.querySelectorAll('.card').forEach(function (card) {
        var tags = (card.dataset.tags || '').split(/\s+/);
        card.hidden = value !== '' && tags.indexOf(value) === -1;
      });
      if (history.replaceState) {
        history.replaceState(null, '', value ? '#' + encodeURIComponent(value) : location.pathname);
      }
    };
    filters.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (chip) apply(chip.dataset.filter);
    });
    if (location.hash) apply(decodeURIComponent(location.hash.slice(1)));
  }

  // ---------- Search ----------
  var dialog = document.getElementById('search-dialog');
  var openBtn = document.getElementById('search-open');
  var input = document.getElementById('search-input');
  var results = document.getElementById('search-results');
  var index = null;

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function loadIndex() {
    if (index) return Promise.resolve(index);
    return fetch(dialog.dataset.index)
      .then(function (r) { return r.json(); })
      .then(function (data) { index = data; return data; })
      .catch(function () { index = []; return index; });
  }

  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) { results.innerHTML = ''; return; }
    var words = q.split(/\s+/);
    var hits = index.map(function (d) {
      var title = (d.title || '').toLowerCase();
      var hay = [title, (d.tags || []).join(' '), d.course || '', d.text || ''].join(' ').toLowerCase();
      var score = 0;
      for (var i = 0; i < words.length; i++) {
        if (hay.indexOf(words[i]) === -1) return null;
        if (title.indexOf(words[i]) !== -1) score += 3;
        score += 1;
      }
      return { d: d, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 12);

    results.innerHTML = hits.length
      ? hits.map(function (h) {
          return '<li><a href="' + escapeHtml(h.d.url) + '">' + escapeHtml(h.d.title) +
            '<span class="kind">' + escapeHtml(h.d.type) + '</span></a></li>';
        }).join('')
      : '<li class="muted small">No matches.</li>';
  }

  function openSearch() {
    if (!dialog || !dialog.showModal) return;
    dialog.showModal();
    input.value = '';
    results.innerHTML = '';
    input.focus();
    loadIndex();
  }

  if (openBtn) openBtn.addEventListener('click', openSearch);
  if (input) input.addEventListener('input', function () { loadIndex().then(function () { search(input.value); }); });
  if (dialog) dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  document.addEventListener('keydown', function (e) {
    var typing = /input|textarea|select/i.test(document.activeElement.tagName);
    if (e.key === '/' && !typing) { e.preventDefault(); openSearch(); }
  });
})();
