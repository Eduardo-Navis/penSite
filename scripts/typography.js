export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Keep whitespace and explicit line breaks in the original reading order.
export function splitWords(element) {
  for (const node of [...element.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE || !/\S/.test(node.data)) continue;
    const parts = node.data.split(/(\s+)/).map((part) => {
      if (!/\S/.test(part)) return part;
      const word = document.createElement('span');
      word.className = 'split-word';
      word.textContent = part;
      return word;
    });
    node.replaceWith(...parts);
  }
  return element.querySelectorAll(':scope > .split-word');
}

// One entrance per word. Backwards fill handles the stagger and releases
// the filter and transform completely as each animation finishes.
export function enterWords(words, delay = 0, step = 150, duration = 1550) {
  if (reducedMotion.matches) return;
  words.forEach((word, i) => {
    for (const effect of word.getAnimations()) {
      if (effect.id === 'text-entry') effect.cancel();
    }
    word.animate(
      [
        { opacity: 0, transform: 'translateY(.26em)', filter: 'blur(min(.18em, 9px))' },
        { opacity: 1, transform: 'translateY(0)', filter: 'blur(0px)' },
      ],
      {
        id: 'text-entry',
        duration,
        delay: delay + i * step,
        easing: 'cubic-bezier(.22,.78,.24,1)',
        fill: 'backwards',
      },
    );
  });
}

export function revealText(element, ...timing) {
  if (element && !reducedMotion.matches) enterWords(splitWords(element), ...timing);
}

export function replaceText(element, text, delay = 0) {
  element.textContent = text;
  revealText(element, delay, 95);
}

export function cancelEntrances() {
  for (const effect of document.getAnimations()) {
    if (effect.id === 'text-entry' || effect.id === 'intro-control') effect.cancel();
  }
}

export function bindVariableType(hero) {
  // Only solid display text participates. Keep the existing outline hover intact.
  const glyphs = [];
  const finePointer = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  let pointer = null;
  let weightRAF = 0;
  let lastWeightTime = 0;

  function prepareGlyphs() {
    if (glyphs.length || reducedMotion.matches || !finePointer.matches) return;
    for (const title of hero.querySelectorAll('[data-weight-to]')) {
      const base = Number(getComputedStyle(title).fontWeight);
      const words = splitWords(title);
      if (title.matches('h2')) {
        title.setAttribute('aria-label', Array.from(words, (word) => word.textContent).join(' '));
      }
      for (const word of words) {
        // The heading's accessible name already includes the whole phrase.
        word.setAttribute('aria-hidden', 'true');
        const fragment = document.createDocumentFragment();
        for (const letter of word.textContent) {
          const el = document.createElement('span');
          el.className = 'glyph';
          el.textContent = letter;
          fragment.append(el);
          glyphs.push({ el, base, weight: base, limit: Number(title.dataset.weightTo) });
        }
        word.replaceChildren(fragment);
      }
    }
  }

  function updateWeights(now) {
    weightRAF = 0;
    // Equal settling time on both 60 Hz and high-refresh displays.
    const elapsed = lastWeightTime ? Math.min(50, now - lastWeightTime) : 16;
    const blend = 1 - Math.exp(-elapsed / 260);
    let moving = false;
    // Read the geometry first, then write all weights together.
    for (const glyph of glyphs) {
      let target = glyph.base;
      if (pointer && !reducedMotion.matches) {
        const rect = glyph.el.getBoundingClientRect();
        const d = Math.hypot(
          pointer.x - rect.left - rect.width / 2,
          pointer.y - rect.top - rect.height / 2,
        );
        target += (glyph.limit - glyph.base) * Math.max(0, 1 - d / 340);
      }
      const delta = target - glyph.weight;
      const settling = !reducedMotion.matches && Math.abs(delta) > 0.5;
      glyph.weight = settling ? glyph.weight + delta * blend : target;
      moving ||= settling;
    }
    for (const glyph of glyphs) {
      const weight = Math.round(glyph.weight);
      if (weight === glyph.drawn) continue;
      glyph.el.style.fontVariationSettings = weight === glyph.base ? '' : `"wght" ${weight}`;
      glyph.drawn = weight;
    }
    lastWeightTime = moving ? now : 0;
    if (moving) weightRAF = requestAnimationFrame(updateWeights);
  }

  function resetWeights() {
    pointer = null;
    if (glyphs.length && !weightRAF) weightRAF = requestAnimationFrame(updateWeights);
  }

  prepareGlyphs();
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) resetWeights();
    else prepareGlyphs();
  });
  finePointer.addEventListener('change', () => {
    resetWeights();
    prepareGlyphs();
  });
  hero.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || !finePointer.matches || event.pointerType === 'touch') return;
    pointer = { x: event.clientX, y: event.clientY };
    if (!weightRAF) weightRAF = requestAnimationFrame(updateWeights);
  });
  hero.addEventListener('pointerleave', resetWeights);
  window.addEventListener('blur', resetWeights);
}
