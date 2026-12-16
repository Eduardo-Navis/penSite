import { createHeroView } from './hero.js';
import { bindPurchase } from './purchase.js';
import { createScrollController, loadScrollTrigger } from './scroll.js';
import { nextStop } from './timeline.js';
import { bindVariableType, cancelEntrances, reducedMotion, revealText } from './typography.js';
import { createVideoPlayer } from './video.js';

const root = document.documentElement;
const hero = document.querySelector('#hero');
const track = document.querySelector('#experience');
const destinations = Array.from(hero.querySelectorAll('.nav [data-progress]'), (button) =>
  Number(button.dataset.progress),
);

let presentedProgress = 0;
let mediaReady = false;
let failed = false;
let gsap = null;

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo({ top: 0, behavior: 'instant' });

const view = createHeroView(hero);
const player = createVideoPlayer(hero.querySelector('#product-film'), {
  onReady() {
    mediaReady = true;
    syncPlayback();
  },
  onFrame(progress) {
    // Captions follow the decoded frame, even when the scroll is far ahead.
    presentedProgress = progress;
    view.render(progress);
  },
  onStatus: view.setStatus,
  onError() {
    failed = true;
    scroll.stop();
    root.classList.add('no-video');
    view.setStatus('O vídeo não está disponível. A imagem do produto foi preservada.');
    view.render(0, true);
  },
});
const scroll = createScrollController(track, hero, player.seek);

function syncPlayback() {
  if (!mediaReady || failed) return;
  if (reducedMotion.matches) {
    scroll.stop();
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  scroll.start(gsap);
}

function goTo(progress) {
  if (failed) {
    view.setStatus('O vídeo não pôde ser carregado. Recarregue a página para tentar novamente.');
    return;
  }

  if (reducedMotion.matches) player.seek(progress);
  else scroll.goTo(progress);
}

function nextScene() {
  goTo(nextStop(presentedProgress, destinations));
}

for (const button of hero.querySelectorAll('[data-progress]')) {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    goTo(Number(button.dataset.progress));
  });
}

hero.querySelector('#explore').addEventListener('click', nextScene);
hero.querySelector('#scroll-cue').addEventListener('click', nextScene);
document.querySelector('.skip-link').addEventListener('focus', (event) => {
  revealText(event.target, 0, 60, 750);
});

reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) cancelEntrances();
  view.render(failed ? 0 : presentedProgress, failed);
  syncPlayback();
});

bindPurchase(nextScene);
bindVariableType(hero);
view.render(0);
view.revealIntro();
player.load();

// Media and CDN load independently. Use native scrolling until GSAP is ready.
loadScrollTrigger().then((engine) => {
  if (!engine) return;
  gsap = engine;
  syncPlayback();
});
