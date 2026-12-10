(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = document.querySelector('.mobile-menu');
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  const clients = document.querySelector('.clients');
  const windowEl = clients.querySelector('.marquee-window');
  const track = clients.querySelector('.marquee-track');
  const original = clients.querySelector('.logo-set');
  const logoControl = clients.querySelector('.marquee-control');
  let logosPaused = false;

  function sizeMarquee() {
    for (const copy of track.querySelectorAll('[aria-hidden]')) copy.remove();
    if (reducedMotion.matches) {
      windowEl.classList.remove('enhanced');
      logoControl.hidden = true;
      return;
    }
    const groupWidth = original.getBoundingClientRect().width;
    if (!groupWidth) return;
    track.style.setProperty('--group-width', groupWidth + 'px');
    const copies = Math.ceil(windowEl.clientWidth / groupWidth);
    for (let i = 0; i < copies; i++) {
      const copy = original.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.append(copy);
    }
    windowEl.classList.add('enhanced');
    logoControl.hidden = false;
  }
  logoControl.addEventListener('click', () => {
    logosPaused = !logosPaused;
    clients.classList.toggle('is-paused', logosPaused);
    logoControl.dataset.paused = String(logosPaused);
    logoControl.setAttribute('aria-label', logosPaused ? 'Resume client logos' : 'Pause client logos');
  });
  new ResizeObserver(sizeMarquee).observe(windowEl);
  reducedMotion.addEventListener('change', sizeMarquee);
  sizeMarquee();

  const films = [
    {name: 'portrait-camera', title: 'Live portrait capture',
      alt: 'A guest faces a portrait kiosk displaying her illustrated likeness.'},
    {name: 'portrait-print', title: 'The finished print',
      alt: 'A hand collects a glossy portrait from the booth’s print slot.'}
  ];
  const consoleEl = document.querySelector('.film-console');
  const video = consoleEl.querySelector('video');
  const poster = consoleEl.querySelector('.film-poster');
  const title = consoleEl.querySelector('.shot-title');
  const transport = consoleEl.querySelector('.transport');
  const choices = [...consoleEl.querySelectorAll('.shot-choice')];
  let index = 0;
  let visible = false;
  let wantsPlayback = !reducedMotion.matches && !navigator.connection?.saveData;
  function syncButton() {
    const playing = !video.paused && !video.ended;
    transport.dataset.playing = String(playing);
    transport.setAttribute('aria-label', playing ? 'Pause studio films' : 'Play studio films');
  }
  function playWhenVisible() {
    if (!wantsPlayback || !visible || document.hidden) {
      video.pause();
      return;
    }
    if (!video.getAttribute('src')) video.src = '/studio/field/' + films[index].name + '.mp4';
    video.play().catch(syncButton);
  }
  function chooseFilm(next) {
    index = next;
    const film = films[index];
    video.pause();
    video.classList.remove('is-ready');
    video.removeAttribute('src');
    video.load();
    poster.src = '/studio/field/' + film.name + '.webp';
    poster.alt = film.alt;
    title.textContent = film.title;
    choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    playWhenVisible();
  }
  choices.forEach((button, i) => button.addEventListener('click', () => chooseFilm(i)));
  transport.addEventListener('click', () => {
    wantsPlayback = video.paused;
    playWhenVisible();
  });
  video.addEventListener('playing', () => {
    video.classList.add('is-ready');
    syncButton();
  });
  video.addEventListener('pause', syncButton);
  video.addEventListener('error', () => {
    video.classList.remove('is-ready');
    syncButton();
  });
  video.addEventListener('ended', () => {
    if (wantsPlayback) chooseFilm((index + 1) % films.length);
  });
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    playWhenVisible();
  }, {threshold: 0.05}).observe(consoleEl);
  document.addEventListener('visibilitychange', playWhenVisible);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      wantsPlayback = false;
      playWhenVisible();
    }
  });
  consoleEl.querySelector('.clip-controls').hidden = false;
})();
