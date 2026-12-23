// The page works without this file. It adds motion, image zoom and reference numbers.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Show the short name in the menu bar once the nameplate has scrolled away.
const nav = document.querySelector('.nav');
new IntersectionObserver(([e]) => nav.classList.toggle('stuck', !e.isIntersecting))
  .observe(document.querySelector('.nameplate-row'));

// Reading progress and current heading, on articles only.
const bar = document.querySelector('.progress');
const article = document.querySelector('.article');
if (bar && article) {
  const links = [...document.querySelectorAll('.toc a')];
  const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  let queued = false;
  const update = () => {
    queued = false;
    const box = article.getBoundingClientRect();
    const span = box.height - innerHeight;
    const done = span > 0 ? Math.min(1, Math.max(0, -box.top / span)) : 0;
    bar.style.transform = `scaleX(${done})`;
    const now = heads.findLastIndex((h) => h && h.getBoundingClientRect().top < 140);
    links.forEach((a, i) => a.classList.toggle('here', i === now));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

// Pipeline graphic: plays while visible, stops when the reader picks a step.
document.querySelectorAll('[data-pipeline]').forEach((root) => {
  const steps = [...root.querySelectorAll('li')];
  const toggle = root.querySelector('.pipeline-toggle');
  const beat = 3400;
  let at = 0, timer = null, playing = !calm, visible = false;
  root.style.setProperty('--beat', beat + 'ms');
  const show = (i) => {
    at = i;
    steps.forEach((s, n) => { s.classList.toggle('on', n === i); s.classList.toggle('done', n < i); });
  };
  const sync = () => {
    clearInterval(timer);
    timer = playing && visible ? setInterval(() => show((at + 1) % steps.length), beat) : null;
    toggle.textContent = playing ? 'Pause' : 'Play';
  };
  steps.forEach((s, i) => s.querySelector('button').addEventListener('click', () => { playing = false; show(i); sync(); }));
  toggle.addEventListener('click', () => { playing = !playing; if (playing) show((at + 1) % steps.length); sync(); });
  toggle.hidden = false;
  root.classList.add('live');
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !steps.some((s) => s.classList.contains('on'))) show(0);
    visible = e.isIntersecting;
    sync();
  }, { threshold: .35 }).observe(root);
});

// Click an article image to enlarge it.
const zooms = document.querySelectorAll('.zoom img');
if (zooms.length) {
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Enlarged image');
  document.body.append(box);
  box.addEventListener('click', () => box.close());
  zooms.forEach((img) => {
    const open = () => {
      const big = new Image();
      big.src = img.src; big.alt = img.alt;
      box.replaceChildren(big);
      box.showModal();
    };
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', open);
    img.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
  });
}

// Number the references and their citations.
const numbers = {};
document.querySelectorAll('.ref-item').forEach((el, i) => {
  numbers[el.dataset.refId] = i + 1;
  el.querySelector('.ref-num').textContent = `[${i + 1}]`;
});
document.querySelectorAll('.cite-link').forEach((el) => {
  if (numbers[el.dataset.ref]) el.textContent = `[${numbers[el.dataset.ref]}]`;
});

// Load Disqus when the reader asks for it, or follows a link to a comment.
const comments = document.querySelector('.comments');
if (comments) {
  const { disqus, url, id, title } = comments.dataset;
  const button = comments.querySelector('button');
  const note = comments.querySelector('.where');
  const load = () => {
    button.disabled = true;
    button.textContent = 'Loading comments…';
    window.disqus_config = function () {
      this.page.url = url;
      this.page.identifier = id;
      this.page.title = title;
    };
    const script = document.createElement('script');
    script.src = `https://${disqus}.disqus.com/embed.js`;
    script.dataset.timestamp = Date.now();
    script.onload = () => { button.remove(); note.remove(); };
    script.onerror = () => {
      script.remove();
      button.disabled = false;
      button.textContent = 'Try again';
      note.textContent = 'Comments did not load. A content blocker may have stopped Disqus.';
    };
    document.body.append(script);
  };
  button.addEventListener('click', load);
  if (/^#comment(s$|-\d+)/.test(location.hash)) load();
}

// Report clicks on the CV, the LocalSend buttons and GitHub links to Umami. Each click counts once.
const report = (e) => {
  const a = e.target.closest?.('a[href]');
  if (!a || e.button > 1) return;
  const url = new URL(a.href);
  if (url.origin === location.origin && url.pathname === '/cv.pdf') window.umami?.track('CV opened');
  else if (a.matches('.actions a[href="#install"]')) window.umami?.track('LocalSend Install');
  else if (url.hostname !== 'github.com') return;
  else if (url.pathname.endsWith('/kde-applet-localsend/releases/latest')) window.umami?.track('LocalSend Download');
  else window.umami?.track('GitHub click', { url: a.href });
};
document.addEventListener('click', report);
document.addEventListener('auxclick', report);
