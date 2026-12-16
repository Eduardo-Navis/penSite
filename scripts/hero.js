import { sceneAt, copyVisibility, endThreshold } from './timeline.js';
import { enterWords, splitWords, reducedMotion, replaceText, revealText } from './typography.js';

export function createHeroView(hero) {
  const veil = document.querySelector('.veil');
  const lift = veil.getAnimations()[0];
  const introDelay = () => (lift ? Math.max(0, 1460 - lift.currentTime) : 0);
  const removeVeil = () => veil.remove();
  if (lift) lift.finished.then(removeVeil, removeVeil);
  else removeVeil();

  const status = hero.querySelector('#media-status');
  const copy = hero.querySelector('.copy');
  const closing = hero.querySelector('.closing');
  const sideTitle = hero.querySelector('.side-title');
  const sideWords = splitWords(sideTitle);
  const progressBar = hero.querySelector('.baseline');
  const baseline = progressBar.querySelector('span');
  const captionNumber = hero.querySelector('#caption-number');
  const sceneName = hero.querySelector('.scene-name');
  const cueText = hero.querySelector('#scroll-cue span');
  const cueIcon = hero.querySelector('#scroll-cue svg');
  const nav = [...hero.querySelectorAll('.nav [data-progress]')];

  let lastStage = -1;
  let lastPercent = -1;
  let lastCue = '';

  function layoutActions() {
    const top = copy.offsetTop + copy.offsetHeight + 32;
    hero.style.setProperty('--actions-top', `${top}px`);
  }
  new ResizeObserver(layoutActions).observe(copy);
  document.fonts.ready.then(layoutActions);
  window.addEventListener('resize', layoutActions, { passive: true });

  function revealCopy(delay = 0) {
    revealText(copy.querySelector('.eyebrow > span'), delay);
    revealText(copy.querySelector('.line [data-weight-to]'), delay + 160, 205, 1750);
    revealText(copy.querySelector('.text-stroke-outline'), delay + 570, 205, 1750);
    revealText(copy.querySelector('.description'), delay + 840, 80);
  }

  function revealIntro() {
    if (reducedMotion.matches) return;
    revealText(veil.querySelector('.mono'), 0, 100, 800);
    revealText(veil.querySelector('strong'), 140, 0, 850);
    const delay = introDelay();
    hero.querySelectorAll('.identity > span, .nav button').forEach((item, i) => {
      revealText(item, delay + 140 * i, 100);
    });
    revealCopy(delay);
    revealText(hero.querySelector('.buy-label'), delay + 1150);
    revealText(hero.querySelector('#explore > span'), delay + 1430);
    revealText(hero.querySelector('.edition'), delay + 1250);
    revealText(status, delay);
    // Let the non-text controls and rules settle along with their labels.
    for (const [selector, offset] of [
      ['.header-controls', 400],
      ['.actions .button-primary', 1040],
      ['#explore', 1320],
      ['.caption-rule', 950],
      ['#scroll-cue svg', 1150],
    ]) {
      hero.querySelector(selector).animate([{ opacity: 0 }, { opacity: 1 }], {
        id: 'intro-control',
        delay: delay + offset,
        duration: 1250,
        easing: 'ease-out',
        fill: 'backwards',
      });
    }
  }

  function syncSideTitle(stage, initial) {
    // Let CSS reverse a partial fade without restarting the word entrance.
    if (stage === 0 && (initial || getComputedStyle(sideTitle).visibility === 'hidden')) {
      enterWords(sideWords, initial ? introDelay() + 440 : 0, 420, 1800);
    }
    sideTitle.classList.toggle('is-hidden', stage !== 0);
  }

  function updateScene(stage, delay) {
    if (stage === lastStage) return;
    if (stage === 0 || lastStage <= 0) syncSideTitle(stage, lastStage === -1);

    replaceText(captionNumber, String(stage + 1).padStart(2, '0'), delay);
    replaceText(sceneName, nav[stage].dataset.caption, delay + 100);
    nav.forEach((button, index) => {
      if (index === stage) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    lastStage = stage;
  }

  function updateCopy(progress) {
    const { fade, endReveal } = copyVisibility(progress);
    if (fade < 1 && copy.style.visibility === 'hidden') revealCopy();
    if (endReveal > 0 && closing.style.visibility !== 'visible') {
      revealText(hero.querySelector('.closing p'));
      revealText(hero.querySelector('.closing h2'), 290, 205, 1750);
    }
    copy.style.opacity = 1 - fade;
    copy.style.visibility = fade === 1 ? 'hidden' : 'visible';
    copy.style.transform = reducedMotion.matches ? 'none' : `translateY(${-fade * 20}px)`;
    closing.style.opacity = endReveal;
    closing.style.visibility = endReveal > 0 ? 'visible' : 'hidden';
  }

  function updateProgress(progress) {
    const percent = Math.round(progress * 100);
    if (percent !== lastPercent) {
      progressBar.setAttribute('aria-valuenow', percent);
      lastPercent = percent;
    }
    baseline.style.transform = `scaleX(${progress})`;
  }

  function updateCue(progress, failed, delay) {
    const atEnd = progress > endThreshold;
    let label = atEnd ? 'Voltar ao início' : 'Role para descobrir';
    if (reducedMotion.matches) label = 'Explore no seu ritmo';
    if (failed) label = 'Vídeo indisponível';

    if (label === lastCue) return;
    replaceText(cueText, label, delay);
    cueIcon.style.rotate = atEnd ? '180deg' : '0deg';
    lastCue = label;
  }

  function render(progress, failed = false) {
    const delay = lastStage === -1 ? introDelay() + 950 : 0;
    updateProgress(progress);
    updateScene(sceneAt(progress), delay);
    updateCopy(progress);
    updateCue(progress, failed, delay);
  }

  function setStatus(message) {
    replaceText(status, message);
  }

  return { render, revealIntro, setStatus };
}
