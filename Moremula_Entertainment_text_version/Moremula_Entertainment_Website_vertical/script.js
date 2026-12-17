
// Moremula opening: logo and both welcome lines appear together for 5 seconds,
// then leave together as the muted full-screen background video begins.
(() => {
  const hero = document.querySelector('.hero-video');
  const video = hero?.querySelector('.hero-bg-video');
  const intro = document.querySelector('#mme-brand-intro');
  if (!hero || !video || !intro) return;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.loop = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('autoplay', '');
  video.load();
  window.setTimeout(async () => {
    intro.classList.add('is-leaving');
    window.setTimeout(() => {
      intro.remove();
      hero.classList.add('show-video');
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Keep the poster image visible if the phone/browser blocks autoplay.
          hero.classList.remove('show-video');
        });
      }
    }, 650);
  }, 5000);
})();

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
const box = document.querySelector('.lightbox');
if (box) {
  const img = box.querySelector('img');
  document.querySelectorAll('.tile').forEach((tile) => tile.addEventListener('click', () => {
    if (!img) return;
    img.src = tile.dataset.src;
    img.alt = tile.querySelector('img')?.alt || 'Studio photo';
    box.classList.add('open');
    box.setAttribute('aria-hidden', 'false');
  }));
  const closeButton = box.querySelector('.close');
  const closeLightbox = () => { box.classList.remove('open'); box.setAttribute('aria-hidden', 'true'); if (img) img.src = ''; };
  if (closeButton) closeButton.addEventListener('click', closeLightbox);
  box.addEventListener('click', (event) => { if (event.target === box) closeLightbox(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLightbox(); });
}


// WhatsApp studio photo slideshow: auto-advances and supports arrows, dots and swipe.
(() => {
  const showcase = document.querySelector('.gallery-showcase');
  if (!showcase) return;
  const photos = [
    { src: 'images/whatsapp-gallery/mme-studio-01.jpg', alt: 'Moremula Entertainment studio photo 1' },
    { src: 'images/whatsapp-gallery/mme-studio-02.jpg', alt: 'Moremula Entertainment studio photo 2' },
    { src: 'images/whatsapp-gallery/mme-studio-03.jpg', alt: 'Moremula Entertainment studio photo 3' },
    { src: 'images/whatsapp-gallery/mme-studio-04.jpg', alt: 'Moremula Entertainment studio photo 4' },
    { src: 'images/whatsapp-gallery/mme-studio-05.jpg', alt: 'Moremula Entertainment studio photo 5' },
    { src: 'images/whatsapp-gallery/mme-studio-06.jpg', alt: 'Moremula Entertainment studio photo 6' },
    { src: 'images/whatsapp-gallery/mme-studio-07.jpg', alt: 'Moremula Entertainment studio photo 7' },
    { src: 'images/whatsapp-gallery/mme-studio-08.jpg', alt: 'Moremula Entertainment studio photo 8' },
    { src: 'images/whatsapp-gallery/mme-studio-09.jpg', alt: 'Moremula Entertainment studio photo 9' },
    { src: 'images/whatsapp-gallery/mme-studio-10.jpg', alt: 'Moremula Entertainment studio photo 10' },
  ];
  const slide = showcase.querySelector('.gallery-slide');
  const image = slide.querySelector('img');
  const caption = slide.querySelector('span');
  const dots = [...document.querySelectorAll('.gallery-dot')];
  const progress = document.querySelector('.gallery-progress-fill');
  const previous = showcase.querySelector('.gallery-prev');
  const next = showcase.querySelector('.gallery-next');
  let current = 0;
  let timer;
  let touchStartX = null;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.style.opacity = '0.25';
    const preload = new Image();
    preload.onload = () => {
      image.src = photo.src;
      image.alt = photo.alt;
      slide.dataset.src = photo.src;
      caption.textContent = `Moremula Studio · ${current + 1} / ${photos.length}`;
      image.style.opacity = '1';
    };
    preload.onerror = () => { image.style.opacity = '1'; };
    preload.src = photo.src;
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle('active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (progress) {
      progress.style.animation = 'none';
      progress.style.width = '0';
      void progress.offsetWidth;
      progress.style.animation = 'mmeGalleryProgress 3s linear forwards';
    }
  }
  const stop = () => window.clearInterval(timer);
  const start = () => {
    stop();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = window.setInterval(() => showPhoto(current + 1), 3000);
    }
  };
  previous.addEventListener('click', () => { showPhoto(current - 1); start(); });
  next.addEventListener('click', () => { showPhoto(current + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showPhoto(i); start(); }));
  showcase.addEventListener('mouseenter', stop);
  showcase.addEventListener('mouseleave', start);
  showcase.addEventListener('focusin', stop);
  showcase.addEventListener('focusout', start);
  showcase.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  showcase.addEventListener('touchend', e => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) showPhoto(current + (delta < 0 ? 1 : -1));
    touchStartX = null;
    start();
  }, { passive: true });
  showPhoto(0);
  start();
})();
