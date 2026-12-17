// dtc ortak davranışlar
(() => {
  const D = window.DTC, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page || '';
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('dtc:' + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem('dtc:' + k, JSON.stringify(v)) };
  const fmt = n => n.toLocaleString('tr-TR');
  const pad = n => String(n).padStart(2, '0');
  window.$dtc = { $, $$, store, fmt };

  // tema
  const theme = store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (!document.documentElement.dataset.theme) document.documentElement.dataset.theme = theme;
  const toggleTheme = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; store.set('theme', t); toast(t === 'dark' ? 'Karanlık tema açık' : 'Aydınlık tema açık', '◐'); };

  // nav + footer
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const SRCH = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  const links = [['Etkinlikler', 'index.html#takvim', 'takvim'], ['Hackathon', 'hackathon.html', 'hackathon'], ['Projeler', 'projeler.html', 'projeler'], ['Duvar', 'duvar.html', 'duvar'], ['Bülten', 'bulten.html', 'bulten'], ['Sponsorluk', 'index.html#sponsor', 'sponsor']];
  const navEl = $('#nav');
  if (navEl) {
    navEl.outerHTML = `<header class="nav"><div class="wrap">
      <a href="index.html" class="logo" aria-label="dtc ana sayfa"><b>{</b>dtc<b>}</b></a>
      <nav class="nav-links">${links.map(([t, h, k]) => `<a href="${h}" class="${k === page ? 'active' : ''}">${t}${k === 'hackathon' ? '<span class="kayit">KAYIT</span>' : ''}</a>`).join('')}</nav>
      <div class="nav-right">
        <button class="search-btn" data-palette>${SRCH}<span class="txt">Etkinlik, repo ara</span><span class="kbd">Ctrl K</span></button>
        <button class="icon-btn" data-theme-toggle aria-label="Tema">${SUN}</button>
        <a href="panel.html" class="btn btn-line btn-sm hide-m">Giriş</a>
        <button class="btn btn-dark btn-sm" data-join>Üye ol</button>
        <button class="icon-btn burger" aria-label="Menü" data-burger>☰</button>
      </div></div></header>
      <nav class="mnav">${links.map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}<a href="panel.html">Panelim</a></nav>`;
  }
  const footEl = $('#foot');
  if (footEl) {
    footEl.outerHTML = `<footer class="foot"><div class="wrap">
      <div class="foot-grid">
        <div><a href="index.html" class="logo" style="font-size:30px"><b>{</b>dtc<b>}</b></a>
          <p style="color:var(--muted);max-width:340px">Developer Tech Community. Kampüsün yapay zekâ ve yazılım topluluğu. 2022'den beri açık kaynak.</p>
          <form class="join mt16" data-sub><input class="inp" type="email" placeholder="ad@ogr.edu.tr" required aria-label="E-posta"><button class="btn btn-teal">Abone ol</button></form></div>
        <div><h4>Topluluk</h4><ul><li><a href="index.html#takvim">Etkinlikler</a></li><li><a href="hackathon.html">Hackathon_25</a></li><li><a href="duvar.html">Duvar</a></li><li><a href="panel.html">Panelim</a></li></ul></div>
        <div><h4>Kaynaklar</h4><ul><li><a href="bulten.html">Bülten</a></li><li><a href="projeler.html">Projeler</a></li><li><a href="etkinlik.html">RAG atölyesi</a></li><li><a href="https://github.com/developertechcommunity/dtc-web">Kaynak kod ↗</a></li></ul></div>
        <div><h4>Bağlan</h4><ul><li><a href="#">Discord</a></li><li><a href="#">Instagram</a></li><li><a href="#">LinkedIn</a></li><li><a href="#">YouTube</a></li></ul></div>
      </div>
      <div class="big-mark"><b>{</b>dtc<b>}</b></div>
      <div class="foot-bot"><span>© 2026 Developer Tech Community · MIT</span><span class="mono">build <span id="build">${Date.now().toString(36).slice(-6)}</span> · <a href="#" data-palette>⌘K</a> · ↑↑↓↓←→←→BA</span></div>
    </div></footer>`;
  }

  // ortak katmanlar
  document.body.insertAdjacentHTML('beforeend', `
    <div class="progress-top"></div>
    <button class="to-top" aria-label="Yukarı">↑</button>
    <div class="toasts"></div><div class="tip" hidden></div>
    <div class="overlay" id="pal"><div class="palette" role="dialog" aria-label="Komut paleti"><input placeholder="Sayfa, etkinlik, repo ya da komut ara…" aria-label="Ara"><ul></ul>
      <div class="foot-p"><span>↑↓ gez</span><span>↵ aç</span><span>esc kapat</span></div></div></div>
    <div class="overlay" id="joinM"><form class="modal" style="position:relative" novalidate>
      <button type="button" class="x" data-close>×</button><span class="eyebrow">$ dtc join --kampus</span>
      <h3 id="joinT">Topluluğa katıl</h3><p style="color:var(--muted);margin:0" id="joinS">30 saniye sürer. İlk etkinliğinde +50 XP.</p>
      <div class="field"><label for="jn">Ad soyad</label><input id="jn" class="inp" required placeholder="Ayşe Yılmaz"></div>
      <div class="field"><label for="je">Okul e-postası</label><input id="je" class="inp" type="email" required placeholder="ad@ogr.edu.tr"></div>
      <div class="field"><label for="jr">İlgi alanı</label><select id="jr" class="inp"><option>Yapay zekâ / ML</option><option>Web / mobil</option><option>Veri / Kaggle</option><option>Tasarım</option></select></div>
      <div class="err" id="jerr"></div><button class="btn btn-dark btn-lg" style="width:100%;justify-content:center">Kaydı tamamla →</button></form></div>`);

  // toast
  function toast(msg, ic = '✓') {
    const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<span class="ti">${ic}</span>${msg}`;
    $('.toasts').append(t); setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2800);
  }
  window.toast = toast;

  // konfeti
  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('canvas'); c.className = 'confetti'; document.body.append(c);
    const x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const cols = ['#13806f', '#2ec4b6', '#f6d58a', '#161616', '#e9e4d8'];
    const ps = Array.from({ length: 160 }, () => ({ x: innerWidth / 2, y: innerHeight / 2.4, vx: (Math.random() - .5) * 16, vy: Math.random() * -15 - 4, s: Math.random() * 7 + 4, r: Math.random() * 6, c: cols[Math.random() * 5 | 0] }));
    let f = 0; (function loop() {
      x.clearRect(0, 0, c.width, c.height);
      ps.forEach(p => { p.vy += .42; p.x += p.vx; p.y += p.vy; p.r += .1; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
      if (++f < 150) requestAnimationFrame(loop); else c.remove();
    })();
  }
  window.confetti = confetti;

  // overlay aç/kapat
  const open = el => { el.classList.add('on'); const i = $('input', el); i && setTimeout(() => i.focus(), 30); };
  const close = el => el.classList.remove('on');
  $$('.overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-close]')) close(o); }));

  // üyelik modalı
  let joinCtx = null;
  window.openJoin = (title, sub, cb) => { joinCtx = cb || null; $('#joinT').textContent = title || 'Topluluğa katıl'; $('#joinS').textContent = sub || '30 saniye sürer. İlk etkinliğinde +50 XP.'; $('#jerr').textContent = ''; open($('#joinM')); };
  $('#joinM form').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#jn').value.trim(), m = $('#je').value.trim();
    if (n.length < 3) return $('#jerr').textContent = 'Adını yazar mısın?';
    if (!/^[^@\s]+@[^@\s]+\.edu(\.tr)?$/i.test(m)) return $('#jerr').textContent = 'Okul e-postası lazım (.edu.tr).';
    store.set('user', { n, m }); close($('#joinM')); confetti();
    if (joinCtx) joinCtx(n); else toast(`Hoş geldin ${n.split(' ')[0]}! +50 XP seni bekliyor`, '★');
  });

  // komut paleti
  const items = [
    ...D.pages.map(([t, h, i]) => ({ t, h, i, k: 'sayfa' })),
    ...D.events.map(e => ({ t: e.t, h: e.href, i: e.d.slice(0, 2), k: e.d })),
    ...D.projects.map(p => ({ t: p.r, h: 'projeler.html#' + p.r.split('/')[1], i: '★', k: p.s + '★' })),
    { t: 'Temayı değiştir', run: toggleTheme, i: '◐', k: 'komut' },
    { t: 'Üye ol', run: () => openJoin(), i: '+', k: 'komut' },
    { t: 'Bağlantıyı kopyala', run: () => { navigator.clipboard?.writeText(location.href); toast('Bağlantı kopyalandı'); }, i: '⧉', k: 'komut' }
  ];
  const pal = $('#pal'), pin = $('input', pal), pul = $('ul', pal); let sel = 0, shown = [];
  const norm = s => s.toLocaleLowerCase('tr-TR');
  function renderPal() {
    const q = norm(pin.value.trim());
    shown = items.filter(i => !q || norm(i.t).includes(q) || norm(i.k).includes(q)).slice(0, 12);
    sel = Math.min(sel, Math.max(shown.length - 1, 0));
    pul.innerHTML = shown.length ? shown.map((i, n) => `<li class="${n === sel ? 'sel' : ''}"><a href="${i.h || '#'}" data-n="${n}"><span class="ic">${i.i}</span>${i.t}<span class="k">${i.k}</span></a></li>`).join('') : '<li class="empty">Sonuç yok. <span class="mono">dtc help</span> dene.</li>';
  }
  const runPal = n => { const i = shown[n]; if (!i) return; close(pal); if (i.run) i.run(); else location.href = i.h; };
  pin.addEventListener('input', () => { sel = 0; renderPal(); });
  pin.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { sel = (sel + 1) % shown.length; renderPal(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = (sel - 1 + shown.length) % shown.length; renderPal(); e.preventDefault(); }
    if (e.key === 'Enter') { runPal(sel); e.preventDefault(); }
  });
  pul.addEventListener('click', e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); runPal(+a.dataset.n); } });
  const openPal = () => { pin.value = ''; sel = 0; renderPal(); open(pal); };

  // klavye
  const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']; let kp = 0;
  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPal(); }
    else if (e.key === '/' && !typing) { e.preventDefault(); openPal(); }
    else if (e.key === 'Escape') $$('.overlay.on').forEach(close);
    kp = e.key === konami[kp] ? kp + 1 : (e.key === konami[0] ? 1 : 0);
    if (kp === konami.length) { kp = 0; confetti(); toast('Gizli rozet açıldı: <b>&nbsp;konami</b> +99 XP', '🎮'); document.body.style.transition = 'filter .6s'; document.body.style.filter = 'hue-rotate(160deg)'; setTimeout(() => document.body.style.filter = '', 2500); }
  });

  // tıklama yönlendirme
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-palette],[data-theme-toggle],[data-join],[data-burger],[data-copy],[data-toast],[data-ics],[data-share]');
    if (!t) return;
    if (t.matches('[data-palette]')) { e.preventDefault(); openPal(); }
    else if (t.matches('[data-theme-toggle]')) toggleTheme();
    else if (t.matches('[data-join]')) { e.preventDefault(); openJoin(t.dataset.join || '', t.dataset.sub || ''); }
    else if (t.matches('[data-burger]')) { $('.mnav').classList.toggle('on'); t.textContent = $('.mnav').classList.contains('on') ? '×' : '☰'; }
    else if (t.matches('[data-copy]')) { const src = t.dataset.copy ? $(t.dataset.copy) : t.parentElement.querySelector('pre'); navigator.clipboard?.writeText((src?.innerText || '').replace(/^\$ /gm, '')); const o = t.textContent; t.textContent = 'kopyalandı ✓'; setTimeout(() => t.textContent = o, 1400); }
    else if (t.matches('[data-toast]')) { e.preventDefault(); toast(t.dataset.toast, t.dataset.ic || '✓'); }
    else if (t.matches('[data-ics]')) { e.preventDefault(); ics(D.events.find(x => x.id === t.dataset.ics)); }
    else if (t.matches('[data-share]')) { e.preventDefault(); const d = { title: document.title, url: location.href }; navigator.share ? navigator.share(d).catch(() => { }) : (navigator.clipboard?.writeText(location.href), toast('Bağlantı kopyalandı')); }
  });
  $$('.mnav a').forEach(a => a.addEventListener('click', () => { $('.mnav').classList.remove('on'); }));

  // abone formları
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-sub]'); if (!f) return; e.preventDefault();
    const i = $('input', f); if (!i.checkValidity()) return toast('Geçerli bir e-posta yaz', '!');
    i.value = ''; toast('Abone oldun. Bülten her Salı 09:00\'da gelir', '✉');
  });

  // .ics
  function ics(ev) {
    if (!ev) return;
    const z = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const s = new Date(ev.start), e = new Date(s.getTime() + ev.dur * 36e5);
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//dtc//TR', 'BEGIN:VEVENT', `UID:${ev.id}@dtc`, `DTSTAMP:${z(new Date())}`, `DTSTART:${z(s)}`, `DTEND:${z(e)}`, `SUMMARY:dtc · ${ev.t}`, `LOCATION:${ev.w}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = `dtc-${ev.id}.ics`; a.click();
    toast('Takvim dosyası indirildi', '◷');
  }
  window.gcal = ev => { const z = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); const s = new Date(ev.start); return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('dtc · ' + ev.t)}&dates=${z(s)}/${z(new Date(s.getTime() + ev.dur * 36e5))}&location=${encodeURIComponent(ev.w)}`; };

  // geri sayımlar: <div data-cd="iso" data-fmt="box|clock|days">
  const cds = $$('[data-cd]');
  function tick() {
    const now = Date.now();
    cds.forEach(el => {
      let ms = Math.max(0, new Date(el.dataset.cd) - now);
      const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      const f = el.dataset.fmt;
      if (f === 'days') el.textContent = d;
      else if (f === 'clock') el.textContent = `${pad(d)}:${pad(h)}:${pad(m)}`;
      else if (f === 'text') el.textContent = `${d} gün ${pad(h)}:${pad(m)}:${pad(s)}`;
      else {
        const v = [d, h, m, s]; $$('b', el).forEach((b, i) => { const nv = pad(v[i]); if (b.textContent !== nv) { b.textContent = nv; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); } });
      }
    });
  }
  if (cds.length) { tick(); setInterval(tick, 1000); }

  // sayaçlar
  const countUp = el => {
    const to = +el.dataset.count, suf = el.dataset.suf || '', dur = 1400, t0 = performance.now();
    (function step(t) { const p = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.textContent = fmt(v) + suf; if (p < 1) requestAnimationFrame(step); })(t0);
  };

  // reveal + sayaç gözlemcisi
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
    if (el.dataset.count) countUp(el); else el.classList.add('in');
  }), { threshold: .12, rootMargin: '0px 0px -40px' });
  const watch = () => $$('.rv:not(.in),[data-count]').forEach(el => io.observe(el));
  window.$dtc.watch = watch;

  // kaydırma
  const prog = $('.progress-top'), top = $('.to-top'), nav = $('.nav');
  addEventListener('scroll', () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    top.classList.toggle('on', y > 700); nav && nav.classList.toggle('scrolled', y > 10);
  }, { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // spotlight
  document.addEventListener('pointermove', e => { const s = e.target.closest?.('.spot'); if (!s) return; const r = s.getBoundingClientRect(); s.style.setProperty('--mx', e.clientX - r.left + 'px'); s.style.setProperty('--my', e.clientY - r.top + 'px'); });

  // ipucu balonu
  const tip = $('.tip');
  document.addEventListener('pointerover', e => { const t = e.target.closest('[data-tip]'); if (!t) return; tip.textContent = t.dataset.tip; tip.hidden = false; });
  document.addEventListener('pointermove', e => { if (!tip.hidden) { tip.style.left = e.clientX + "px"; tip.style.top = e.clientY + "px"; } });
  document.addEventListener('pointerout', e => { if (e.target.closest('[data-tip]')) tip.hidden = true; });

  // sekmeler: .tabs[data-tabs] button[data-t] -> .tab-pane#t-x
  $$('[data-tabs]').forEach(tb => tb.addEventListener('click', e => {
    const b = e.target.closest('button[data-t]'); if (!b) return;
    $$('button', tb).forEach(x => x.classList.toggle('on', x === b));
    $$('.tab-pane', tb.parentElement).forEach(p => p.classList.toggle('on', p.id === 't-' + b.dataset.t));
  }));

  // kontrol listeleri
  $$('[data-checks]').forEach(box => {
    const key = 'chk:' + box.dataset.checks, st = store.get(key, []), out = $(box.dataset.out || '#none');
    const upd = () => { const on = $$('.check.on', box).length; out && (out.textContent = `${on}/${$$('.check', box).length}`); };
    $$('.check', box).forEach((c, i) => { if (st.includes(i)) c.classList.add('on'); c.addEventListener('click', () => { c.classList.toggle('on'); store.set(key, $$('.check', box).map((x, j) => x.classList.contains('on') ? j : -1).filter(j => j >= 0)); upd(); }); });
    upd();
  });

  // takvim: #cal + .chips[data-filter]
  const cal = $('#cal');
  if (cal) {
    const lim = +cal.dataset.limit || 99;
    cal.innerHTML = D.events.slice(0, lim).map(e => `<a class="cal-row rv" data-type="${e.type}" href="${e.href}">
      <div class="d">${e.d}</div><div><div class="t">${e.t}</div><div class="s">${e.day} · ${e.type}</div></div>
      <div class="w">${e.w}</div><div class="st ${e.full ? 'full' : ''}">${e.st.toUpperCase()}</div></a>`).join('');
  }
  $$('[data-filter]').forEach(ch => ch.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return; $$('.chip', ch).forEach(x => x.classList.toggle('on', x === b));
    const f = b.dataset.f; $$(ch.dataset.filter).forEach(r => r.classList.toggle('out', f !== 'all' && r.dataset.type !== f));
  }));

  // yazan terminal: <pre data-type-lines='[["$ komut","c sınıf"],...]'>
  $$('[data-typing]').forEach(pre => {
    const lines = JSON.parse(pre.dataset.typing); pre.innerHTML = '';
    let li = 0;
    const next = () => {
      if (li >= lines.length) { pre.insertAdjacentHTML('beforeend', '<span class="cursor"></span>'); return; }
      const [txt, cls = ''] = lines[li++], span = document.createElement('span'); span.className = cls; pre.append(span);
      if (txt.startsWith('$')) { let i = 0; const ty = () => { span.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(ty, 28 + Math.random() * 40); else { pre.append('\n'); setTimeout(next, 350); } }; ty(); }
      else { span.innerHTML = txt; pre.append('\n'); setTimeout(next, 160); }
    };
    const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { o.disconnect(); next(); } }); o.observe(pre);
  });

  // etkileşimli terminal
  $$('.iterm').forEach(box => {
    const out = $('.out', box), inp = $('input', box), hist = []; let hi = 0;
    if (!out || !inp) return;
    const say = (h, c = '') => out.insertAdjacentHTML('beforeend', `<div class="line ${c}">${h}</div>`);
    const cmds = {
      help: () => say('komutlar: <span class="y">join</span> · <span class="y">events</span> · <span class="y">hackathon</span> · <span class="y">projects</span> · <span class="y">sponsors</span> · <span class="y">whoami</span> · <span class="y">theme</span> · <span class="y">clear</span>'),
      events: () => D.events.slice(0, 5).forEach(e => say(`<span class="p">${e.d}</span>  ${e.t.padEnd(38).slice(0, 38)} <span class="c">${e.st}</span>`)),
      hackathon: () => { const ms = new Date(D.hackStart) - Date.now(); say(`Hackathon_25 → <span class="y">${Math.floor(ms / 864e5)} gün ${Math.floor(ms / 36e5) % 24} saat</span> kaldı · ₺30K ödül · 6 takım yeri`); say('<a href="hackathon.html" class="p">→ hackathon.html</a>'); },
      projects: () => D.projects.slice(0, 5).forEach(p => say(`<span class="g">★${String(p.s).padStart(3)}</span>  ${p.r}`)),
      sponsors: () => say('Sponsor olmak için: <span class="p">sponsor@dtc.dev</span> · paketler: Destekçi / Partner / Ana sponsor'),
      whoami: () => { const u = store.get('user'); say(u ? `${u.n} · üye · lv.1` : 'misafir · <span class="y">dtc join</span> yaz'); },
      theme: () => { toggleTheme(); say('tema değişti'); },
      join: () => { say('<span class="g">✓</span> kayıt formu açılıyor…'); setTimeout(() => openJoin(), 300); },
      sudo: () => say('<span class="y">nice try.</span> burada herkes eşit 🙂'),
      clear: () => out.innerHTML = ''
    };
    box.addEventListener('click', () => inp.focus());
    inp.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp' && hist.length) { hi = Math.max(0, hi - 1); inp.value = hist[hi]; e.preventDefault(); return; }
      if (e.key === 'ArrowDown' && hist.length) { hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ''; e.preventDefault(); return; }
      if (e.key === 'Tab') { e.preventDefault(); const v = inp.value.replace(/^dtc\s*/, ''); const m = Object.keys(cmds).find(k => k.startsWith(v)); if (m) inp.value = 'dtc ' + m; return; }
      if (e.key !== 'Enter') return;
      const raw = inp.value.trim(); inp.value = ''; if (!raw) return; hist.push(raw); hi = hist.length;
      say(`<span class="p">$</span> ${raw.replace(/</g, '&lt;')}`);
      const c = raw.replace(/^dtc\s+/, '').split(/\s+/)[0];
      (cmds[c] || (() => say(`komut bulunamadı: ${c.replace(/</g, '&lt;')} · <span class="y">dtc help</span>`, 'c')))();
      box.scrollTop = box.scrollHeight;
    });
  });

  // ısı haritası: <div class="heat" data-heat="26">
  $$('[data-heat]').forEach(h => {
    const w = +h.dataset.heat || 26, seed = +h.dataset.seed || 7; let s = seed;
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const end = new Date('2026-12-15'); let html = '';
    for (let i = w * 7 - 1; i >= 0; i--) {
      const d = new Date(end - i * 864e5), wk = d.getDay() % 6 === 0 ? .45 : 1, v = Math.floor(rnd() * 14 * wk * (1 - i / (w * 7) * .4));
      const l = v === 0 ? '' : v < 3 ? 'l1' : v < 6 ? 'l2' : v < 9 ? 'l3' : 'l4';
      html += `<i class="${l}" data-tip="${v} katkı · ${d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}"></i>`;
    }
    h.innerHTML = html;
  });

  // lider tablosu
  $$('[data-leaders]').forEach(b => {
    const n = +b.dataset.leaders || 7, key = b.dataset.key || 'xp';
    b.innerHTML = D.leaders.slice(0, n).map((u, i) => `<div class="lb-row ${u.me ? 'me' : ''}"><span class="r">${u.r || i + 1}</span><span class="av sm" style="background:hsl(${i * 47 + 160} 45% 42%)">${u.n[0]}</span><span><b>${u.u}</b> <span style="color:var(--muted);font-size:13px">${u.n}</span></span><span class="xp">${key === 'pr' ? u.pr + ' PR' : fmt(u.xp)}</span></div>`).join('');
  });

  // beğeni
  $$('[data-like]').forEach(b => {
    const k = 'like:' + b.dataset.like, base = +b.dataset.base || 0, cnt = $(b.dataset.cnt || '#none');
    const set = on => { b.classList.toggle('on', on); cnt && (cnt.textContent = base + (on ? 1 : 0)); };
    set(store.get(k, false));
    b.addEventListener('click', () => { const on = !store.get(k, false); store.set(k, on); set(on); if (on) toast('Beğendin', '♥'); });
  });

  // anket: <div data-poll="id" data-votes='[58,42]'> .poll-opt
  $$('[data-poll]').forEach(p => {
    const k = 'poll:' + p.dataset.poll, base = JSON.parse(p.dataset.votes), opts = $$('.poll-opt', p), info = $('.poll-info', p);
    const show = mine => {
      const v = base.map((x, i) => x + (i === mine ? 1 : 0)), tot = v.reduce((a, b) => a + b, 0);
      opts.forEach((o, i) => { $('.fill', o).style.width = v[i] / tot * 100 + '%'; $('.pct', o).textContent = Math.round(v[i] / tot * 100) + '%'; o.classList.toggle('mine', i === mine); });
      info && (info.textContent = `${tot} oy · ${mine == null ? 'oy ver, sonucu gör' : 'oyun kaydedildi'}`);
    };
    const m = store.get(k, null); if (m != null) show(m); else opts.forEach(o => $('.pct', o).textContent = '');
    opts.forEach((o, i) => o.addEventListener('click', () => { store.set(k, i); show(i); toast('Oyun alındı', '✓'); }));
  });

  // koltuk ayırma: [data-reserve="rag"] → #seatN, #seatBar
  $$('[data-reserve]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); const id = b.dataset.reserve, k = 'res:' + id;
    if (store.get(k)) return toast('Yerin zaten ayrıldı. QR kartın panelde', '✓');
    openJoin('Yerimi ayır', 'RAG atölyesi · 18.12 Cuma 19:00 · B blok Lab 3', n => {
      store.set(k, 1); updSeats(); toast(`${n.split(' ')[0]}, yerin ayrıldı! Takvime eklemeyi unutma`, '◆');
    });
  }));
  function updSeats() {
    const r = store.get('res:rag') ? 1 : 0, taken = 42 + r;
    $$('[data-seat]').forEach(el => el.textContent = el.dataset.seat === 'left' ? 60 - taken : taken);
    $$('[data-seatbar]').forEach(el => el.style.width = taken / 60 * 100 + '%');
    $$('[data-reserve]').forEach(b => { if (r) b.innerHTML = 'Yerin ayrıldı ✓'; });
  }
  updSeats();

  // kayıt kapanış metni
  $$('[data-close-days]').forEach(el => { const d = Math.ceil((new Date(D.hackClose) - Date.now()) / 864e5); el.textContent = d > 0 ? `${d} gün sonra` : 'bugün'; });

  // hafta numarası vb. için tarih
  $$('[data-today]').forEach(el => el.textContent = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).toLocaleUpperCase('tr-TR'));

  watch();
  console.log('%c{dtc}%c  Kaynağa bakan geliştirici: seni topluluğa bekliyoruz → dtc join', 'font:800 22px monospace;color:#13806f', 'font:14px monospace');
})();
