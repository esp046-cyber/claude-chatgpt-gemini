/* 2026 AI Updates — app logic. No dependencies. */
(function () {
  'use strict';

  var CATS = ['Models', 'Claude Code', 'Cowork & Agents', 'Desktop & Mobile', 'MCP & API', 'Policy & Security'];
  var CAT_META = {
    'Models': { color: 'var(--cat-models)', mark: '◆' },
    'Claude Code': { color: 'var(--cat-code)', mark: '❯' },
    'Cowork & Agents': { color: 'var(--cat-cowork)', mark: '✦' },
    'Desktop & Mobile': { color: 'var(--cat-desktop)', mark: '▣' },
    'MCP & API': { color: 'var(--cat-api)', mark: '⟨⟩' },
    'Policy & Security': { color: 'var(--cat-policy)', mark: '⛨' },
    'Imported': { color: 'var(--text-muted)', mark: '↧' }
  };
  var MAX_CUSTOM = 500;

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function parseDate(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtDate(e) {
    var d = parseDate(e.date);
    if (e.approx) return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) + ' (day not confirmed)';
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  }
  function monthKey(e) { return e.date.slice(0, 7); }
  function monthLabel(k) { var p = k.split('-'); return new Date(+p[0], +p[1] - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); }
  function safeUrl(u) { try { var x = new URL(u); return (x.protocol === 'https:' || x.protocol === 'http:') ? x.href : ''; } catch (e) { return ''; } }
  function hash32(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

  /* ---------- state ---------- */
  var base = (window.CLAUDE_UPDATES || []).map(function (e) { return Object.assign({}, e, { custom: false }); });
  var state = {
    q: '', cat: 'All', month: 'All',
    saved: new Set(store.get('saved', [])),
    notes: store.get('notes', {}),
    custom: store.get('custom', []),
    lastChecked: store.get('lastChecked', null)
  };
  var lastView = 'feed';
  var entryPushed = false;
  var busy = false;

  function all() {
    return base.concat(state.custom).sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : (a.id < b.id ? 1 : -1);
    });
  }
  function byId(id) { return all().filter(function (e) { return e.id === id; })[0]; }
  function haystack(e) {
    return [e.headline, e.summary, (e.bullets || []).join(' '), e.category, e.date, fmtDate(e), monthLabel(monthKey(e))].join(' ').toLowerCase();
  }

  /* ---------- toast ---------- */
  function toast(msg, action, ms) {
    var region = $('toast-region');
    var el = document.createElement('div');
    el.className = 'toast';
    var span = document.createElement('span'); span.textContent = msg; el.appendChild(span);
    if (action) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = action.label;
      b.addEventListener('click', function () { action.run(); el.remove(); });
      el.appendChild(b);
    }
    region.appendChild(el);
    if (ms !== 0) setTimeout(function () { el.remove(); }, ms || 4500);
    return el;
  }

  /* ---------- rendering ---------- */
  function badge(cat) {
    var m = CAT_META[cat] || CAT_META.Imported;
    return '<span class="badge" style="--badge:' + m.color + '" data-mark="' + esc(m.mark) + '">' + esc(cat) + '</span>';
  }
  function entryHtml(e, i) {
    var saved = state.saved.has(e.id);
    var hasNote = !!(state.notes[e.id] && state.notes[e.id].trim());
    return '<article class="card entry" style="animation-delay:' + Math.min(i, 8) * 30 + 'ms" data-id="' + esc(e.id) + '">' +
      '<div class="entry-top">' + badge(e.category) + '<span class="entry-date">' + esc(fmtDate(e)) + '</span></div>' +
      '<h3><button type="button" data-open="' + esc(e.id) + '">' + esc(e.headline) + '</button></h3>' +
      '<p>' + esc(e.summary) + '</p>' +
      '<div class="entry-actions">' +
      '<button type="button" class="btn btn-ghost star" data-star="' + esc(e.id) + '" aria-pressed="' + saved + '" aria-label="' + (saved ? 'Remove from saved: ' : 'Save: ') + esc(e.headline) + '">' + (saved ? '★ Saved' : '☆ Save') + '</button>' +
      '<button type="button" class="btn btn-ghost" data-open="' + esc(e.id) + '">Details</button>' +
      (hasNote ? '<span class="has-note">✎ Note added</span>' : '') +
      '</div></article>';
  }
  function emptyHtml(title, text) { return '<div class="empty"><strong>' + esc(title) + '</strong>' + esc(text) + '</div>'; }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    return all().filter(function (e) {
      if (state.cat !== 'All' && e.category !== state.cat) return false;
      if (state.month !== 'All' && monthKey(e) !== state.month) return false;
      if (q && haystack(e).indexOf(q) === -1) return false;
      return true;
    });
  }

  function renderFeed() {
    var list = filtered(), total = all().length, html = '', lastM = '';
    list.forEach(function (e, i) {
      var m = monthKey(e);
      if (m !== lastM) { html += '<h3 class="month-head">' + esc(monthLabel(m)) + '</h3>'; lastM = m; }
      html += entryHtml(e, i);
    });
    $('feed-list').innerHTML = html || emptyHtml('No updates match', 'Try a different keyword, or clear the category and month filters.');
    $('feed-list').setAttribute('aria-busy', 'false');
    $('result-count').textContent = 'Showing ' + list.length + ' of ' + total + ' updates';
  }
  function renderSaved() {
    var list = all().filter(function (e) { return state.saved.has(e.id); });
    $('saved-list').innerHTML = list.length ? list.map(entryHtml).join('') :
      emptyHtml('Nothing saved yet', 'Tap ☆ Save on any update and it will show up here, even offline.');
  }
  function renderPills() {
    var cats = CATS.slice(); if (state.custom.length) cats.push('Imported');
    var h = '<button type="button" class="pill" data-cat="All" aria-pressed="' + (state.cat === 'All') + '">All</button>';
    cats.forEach(function (c) { h += '<button type="button" class="pill" data-cat="' + esc(c) + '" aria-pressed="' + (state.cat === c) + '">' + esc(c) + '</button>'; });
    $('cat-pills').innerHTML = h;
  }
  function renderMonths() {
    var seen = {}, keys = [];
    all().forEach(function (e) { var k = monthKey(e); if (!seen[k]) { seen[k] = 1; keys.push(k); } });
    var sel = $('month-select');
    sel.innerHTML = '<option value="All">All months</option>' + keys.map(function (k) { return '<option value="' + k + '">' + esc(monthLabel(k)) + '</option>'; }).join('');
    sel.value = keys.indexOf(state.month) > -1 ? state.month : 'All';
    state.month = sel.value;
  }
  function renderMeta() {
    var n = all().length;
    $('saved-count-side').textContent = state.saved.size;
    $('saved-count-bottom').textContent = state.saved.size;
    $('entry-count').textContent = n;
    $('feed-generated').textContent = (window.UPDATES_META && window.UPDATES_META.generated) || '–';
    var lc = state.lastChecked;
    $('last-checked').textContent = (lc ? 'Last checked ' + new Date(lc).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Not checked yet') + ' · ' + n + ' updates';
  }
  function renderAll() { renderPills(); renderMonths(); renderFeed(); renderSaved(); renderMeta(); }
  function showSkeleton() {
    $('feed-list').setAttribute('aria-busy', 'true');
    $('feed-list').innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
  }

  /* ---------- bookmarks / notes ---------- */
  function toggleSave(id) {
    if (state.saved.has(id)) state.saved.delete(id); else state.saved.add(id);
    store.set('saved', Array.from(state.saved));
    renderFeed(); renderSaved(); renderMeta();
    syncDialogSave();
  }

  /* ---------- dialog ---------- */
  var dlg = $('entry-dialog'), currentId = null, noteTimer = null;
  function openEntry(id) {
    var e = byId(id); if (!e) return false;
    currentId = id;
    var m = CAT_META[e.category] || CAT_META.Imported;
    var b = $('dlg-badge'); b.textContent = e.category; b.style.setProperty('--badge', m.color); b.setAttribute('data-mark', m.mark);
    $('dlg-date').textContent = fmtDate(e);
    $('dlg-title').textContent = e.headline;
    $('dlg-summary').textContent = e.summary;
    $('dlg-bullets').innerHTML = (e.bullets || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    $('dlg-bullets').hidden = !(e.bullets && e.bullets.length);
    $('dlg-note').value = state.notes[id] || '';
    var src = $('dlg-source'), u = safeUrl(e.url);
    src.hidden = !u; if (u) src.href = u;
    syncDialogSave();
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    return true;
  }
  function syncDialogSave() {
    if (!currentId) return;
    var s = state.saved.has(currentId), b = $('dlg-save');
    b.textContent = s ? '★ Saved' : '☆ Save'; b.setAttribute('aria-pressed', String(s));
  }
  function saveNote() {
    if (!currentId) return;
    var v = $('dlg-note').value;
    if (v.trim()) state.notes[currentId] = v; else delete state.notes[currentId];
    store.set('notes', state.notes);
  }
  $('dlg-note').addEventListener('input', function () { clearTimeout(noteTimer); noteTimer = setTimeout(saveNote, 300); });
  $('dlg-close').addEventListener('click', function () { dlg.close(); });
  $('dlg-save').addEventListener('click', function () { if (currentId) toggleSave(currentId); });
  $('dlg-share').addEventListener('click', function () { if (currentId) share(currentId); });
  dlg.addEventListener('click', function (ev) { if (ev.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () {
    clearTimeout(noteTimer); saveNote(); currentId = null; renderFeed(); renderSaved();
    if (parseHash().route === 'entry') {
      if (entryPushed) { entryPushed = false; history.back(); }
      else { history.replaceState(null, '', '#/' + lastView); route(); }
    }
  });

  function entryUrl(id) { return location.origin + location.pathname + '#/entry/' + id; }
  function share(id) {
    var e = byId(id); if (!e) return;
    var data = { title: e.headline, text: e.headline + ' — ' + e.summary, url: entryUrl(id) };
    if (navigator.share) {
      navigator.share(data).catch(function (err) { if (err && err.name !== 'AbortError') copyLink(data.url); });
    } else copyLink(data.url);
  }
  function copyLink(url) {
    var done = function () { toast('Link copied'); };
    var fail = function () { toast('Copy failed. Link: ' + url, null, 8000); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fail); else fail();
  }

  /* ---------- routing ---------- */
  function parseHash() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    return { route: parts[0] || 'feed', id: parts.slice(1).join('/') };
  }
  function showView(name) {
    ['feed', 'saved', 'sources'].forEach(function (v) { $('view-' + v).hidden = v !== name; });
    document.querySelectorAll('[data-route]').forEach(function (a) {
      if (a.getAttribute('data-route') === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var titles = { feed: 'Updates', saved: 'Saved', sources: 'Feed & about' };
    document.title = titles[name] + ' · 2026 AI Updates';
  }
  function route() {
    var r = parseHash();
    if (r.route === 'entry') {
      showView('feed'); lastView = 'feed';
      var id = decodeURIComponent(r.id);
      if (!openEntry(id)) { toast('That update was not found.'); history.replaceState(null, '', '#/feed'); route(); }
      return;
    }
    entryPushed = false;
    if (dlg.open) dlg.close();
    var name = ['feed', 'saved', 'sources'].indexOf(r.route) > -1 ? r.route : 'feed';
    lastView = name; showView(name);
    if (name === 'saved') renderSaved();
    if (!location.hash || (r.route !== name)) history.replaceState(null, '', '#/' + name);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ---------- events (delegated) ---------- */
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-open],[data-star],[data-cat],[data-action]');
    if (!t) return;
    if (t.hasAttribute('data-open')) { entryPushed = true; location.hash = '#/entry/' + encodeURIComponent(t.getAttribute('data-open')); }
    else if (t.hasAttribute('data-star')) toggleSave(t.getAttribute('data-star'));
    else if (t.hasAttribute('data-cat')) { state.cat = t.getAttribute('data-cat'); renderPills(); renderFeed(); }
    else if (t.getAttribute('data-action') === 'theme') toggleTheme();
  });
  var searchTimer;
  $('search-input').addEventListener('input', function (e) { clearTimeout(searchTimer); searchTimer = setTimeout(function () { state.q = e.target.value; renderFeed(); }, 80); });
  $('month-select').addEventListener('change', function (e) { state.month = e.target.value; renderFeed(); });

  /* ---------- theme ---------- */
  function effectiveTheme() {
    var a = document.documentElement.getAttribute('data-theme');
    return a || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function toggleTheme() {
    var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store.del('theme'); try { localStorage.setItem('theme', next); } catch (e) {}
    var c = next === 'dark' ? '#1E1C19' : '#F6F1E9';
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.removeAttribute('media'); m.setAttribute('content', c); });
    toast(next === 'dark' ? 'Dark theme' : 'Light theme', null, 1500);
  }

  /* ---------- check for updates ---------- */
  function normalize(item) {
    if (!item || typeof item !== 'object') return null;
    var date = String(item.date || '').trim(), headline = String(item.headline || '').trim(), summary = String(item.summary || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(parseDate(date).getTime()) || !headline || !summary) return null;
    var cat = CATS.indexOf(item.category) > -1 ? item.category : 'Imported';
    var bullets = Array.isArray(item.bullets) ? item.bullets.slice(0, 8).map(function (b) { return String(b).slice(0, 200); }) : [];
    return {
      id: 'c-' + date + '-' + hash32(headline), date: date, category: cat,
      headline: headline.slice(0, 160), summary: summary.slice(0, 600), bullets: bullets,
      url: safeUrl(item.url || ''), custom: true
    };
  }
  function mergeCustom(items) {
    var map = {}; state.custom.forEach(function (e) { map[e.id] = e; });
    var added = 0, skipped = 0;
    items.slice(0, MAX_CUSTOM).forEach(function (it) {
      var n = normalize(it); if (!n) { skipped++; return; }
      if (!map[n.id]) added++;
      map[n.id] = n;
    });
    state.custom = Object.keys(map).map(function (k) { return map[k]; }).slice(0, MAX_CUSTOM);
    store.set('custom', state.custom);
    return { added: added, skipped: skipped };
  }
  function setFeedStatus(msg) { $('feed-status').textContent = msg; }

  async function pullFeed(url) {
    var res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) throw new Error('Feed returned HTTP ' + res.status);
    var data = await res.json();
    if (!Array.isArray(data)) throw new Error('Feed must be a JSON array');
    return mergeCustom(data);
  }

  async function checkUpdates(opts) {
    if (busy) return; busy = true;
    var btn = $('refresh-btn'); btn.classList.add('is-loading'); btn.disabled = true;
    var onFeed = lastView === 'feed' && !dlg.open && !(opts && opts.silent);
    if (onFeed) showSkeleton();
    var t0 = Date.now(), message = '', newer = false, failed = false;
    try {
      if (!navigator.onLine) throw new Error('offline');
      var parts = [];
      var feedUrl = store.get('feedUrl', '');
      if (feedUrl) {
        try { var r = await pullFeed(feedUrl); parts.push(r.added ? r.added + ' new from your feed' : 'your feed is current'); }
        catch (e) { parts.push('your feed could not be read'); failed = true; }
      }
      var res = await fetch('./js/updates-data.js?check=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        var m = (await res.text()).match(/generated:\s*'(\d{4}-\d{2}-\d{2})'/);
        var have = (window.UPDATES_META && window.UPDATES_META.generated) || '';
        if (m && m[1] > have) newer = true;
      }
      message = newer ? 'A newer built-in feed is available.' : 'Built-in feed is up to date.';
      if (parts.length) message += ' ' + parts.join('; ') + '.';
      state.lastChecked = Date.now(); store.set('lastChecked', state.lastChecked);
    } catch (e) {
      failed = true;
      message = navigator.onLine ? 'Could not check right now. Showing saved updates.' : "You're offline. Showing saved updates.";
    }
    await wait(Math.max(0, 650 - (Date.now() - t0)));
    renderAll();
    btn.classList.remove('is-loading'); btn.disabled = false; busy = false;
    if (newer) toast(message, { label: 'Reload', run: function () { location.reload(); } }, 9000);
    else if (!(opts && opts.silent) || failed) toast(message, null, 5000);
  }
  $('refresh-btn').addEventListener('click', function () { checkUpdates(); });

  /* ---------- import / feed settings ---------- */
  $('feed-url').value = store.get('feedUrl', '');
  $('feed-import').addEventListener('click', async function () {
    var url = $('feed-url').value.trim(), txt = $('feed-json').value.trim();
    if (!url && !txt) { setFeedStatus('Enter a feed URL or paste JSON first.'); return; }
    try {
      var res;
      if (txt) {
        var data = JSON.parse(txt);
        if (!Array.isArray(data)) throw new Error('JSON must be an array of updates');
        res = mergeCustom(data);
        $('feed-json').value = '';
      }
      if (url) {
        if (!safeUrl(url)) throw new Error('That does not look like a valid URL');
        res = await pullFeed(url); store.set('feedUrl', url);
      }
      renderAll();
      setFeedStatus('Imported ' + res.added + ' new update' + (res.added === 1 ? '' : 's') + (res.skipped ? ' (' + res.skipped + ' skipped: missing date, headline or summary)' : '') + '.');
    } catch (e) {
      setFeedStatus('Import failed: ' + (e && e.message ? e.message : 'unknown error') + (url && /Failed to fetch|NetworkError/i.test(String(e)) ? ' The server may not allow cross-origin requests.' : ''));
    }
  });
  $('feed-file').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var data = JSON.parse(rd.result);
        if (!Array.isArray(data)) throw new Error('JSON must be an array of updates');
        var r = mergeCustom(data); renderAll();
        setFeedStatus('Imported ' + r.added + ' new update' + (r.added === 1 ? '' : 's') + (r.skipped ? ' (' + r.skipped + ' skipped)' : '') + ' from ' + f.name + '.');
      } catch (err) { setFeedStatus('Import failed: ' + err.message); }
    };
    rd.onerror = function () { setFeedStatus('Could not read that file.'); };
    rd.readAsText(f); e.target.value = '';
  });
  $('feed-clear').addEventListener('click', function () {
    state.custom = []; store.del('custom'); store.del('feedUrl'); $('feed-url').value = '';
    if (state.cat === 'Imported') state.cat = 'All';
    renderAll(); setFeedStatus('Imported updates and feed URL removed.');
  });

  /* ---------- install ---------- */
  var deferredPrompt = null;
  var isStandalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function installDismissed() { var t = store.get('installDismissed', 0); return t && Date.now() - t < 14 * 864e5; }
  function showInstall(label) {
    if (isStandalone) return;
    $('install-btn').textContent = label;
    $('install-btn-side').textContent = label === 'Install' ? 'Install app' : 'Add to Home Screen';
    $('install-btn-side').hidden = false;
    if (!installDismissed()) $('install-banner').hidden = false;
  }
  function hideInstall() { $('install-banner').hidden = true; $('install-btn-side').hidden = true; }
  function doInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (c) { deferredPrompt = null; if (c.outcome === 'accepted') hideInstall(); });
    } else if (isIOS) { $('ios-dialog').showModal(); }
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; showInstall('Install'); });
  window.addEventListener('appinstalled', function () { hideInstall(); toast('Installed. Find it on your home screen.'); });
  $('install-btn').addEventListener('click', doInstall);
  $('install-btn-side').addEventListener('click', doInstall);
  $('install-dismiss').addEventListener('click', function () { store.set('installDismissed', Date.now()); $('install-banner').hidden = true; });
  $('ios-close').addEventListener('click', function () { $('ios-dialog').close(); });
  if (isIOS && !isStandalone) showInstall('How to install');

  /* ---------- onboarding ---------- */
  if (!store.get('onboarded', false)) $('onboarding').hidden = false;
  $('onboarding-dismiss').addEventListener('click', function () { store.set('onboarded', true); $('onboarding').hidden = true; });

  /* ---------- offline indicator ---------- */
  function syncOnline() { $('offline-banner').hidden = navigator.onLine; }
  window.addEventListener('online', function () { syncOnline(); toast('Back online'); });
  window.addEventListener('offline', syncOnline);
  syncOnline();

  /* ---------- service worker ---------- */
  if ('serviceWorker' in navigator) {
    var reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (reloading) return; reloading = true; location.reload(); });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).then(function (reg) {
        function prompt(worker) {
          toast('Update available.', { label: 'Reload', run: function () { worker.postMessage({ type: 'SKIP_WAITING' }); } }, 0);
        }
        if (reg.waiting && navigator.serviceWorker.controller) prompt(reg.waiting);
        reg.addEventListener('updatefound', function () {
          var w = reg.installing; if (!w) return;
          w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) prompt(w); });
        });
        setInterval(function () { reg.update().catch(function () {}); }, 6 * 36e5);
      }).catch(function () { /* app still works without the service worker */ });
    });
  }

  /* ---------- init ---------- */
  renderAll();
  route();
  // Quietly refresh the "last checked" time once a day when the app opens online.
  if (navigator.onLine && (!state.lastChecked || Date.now() - state.lastChecked > 864e5)) {
    setTimeout(function () { checkUpdates({ silent: true }); }, 1200);
  }
})();
