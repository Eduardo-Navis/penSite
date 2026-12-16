import { playback } from './config.js';
import { clamp } from './timeline.js';

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timeout = setTimeout(() => reject(new Error('CDN timeout')), 7000);
    script.src = src;
    script.async = true;
    script.onload = () => {
      clearTimeout(timeout);
      resolve();
    };
    script.onerror = () => {
      clearTimeout(timeout);
      reject(new Error('CDN unavailable'));
    };
    document.head.append(script);
  });
}

export async function loadScrollTrigger() {
  const base = `https://cdn.jsdelivr.net/npm/gsap@${playback.gsapVersion}/dist/`;
  try {
    await loadScript(base + 'gsap.min.js');
    await loadScript(base + 'ScrollTrigger.min.js');
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    return gsap;
  } catch {
    // The native scroll handler remains available when either script fails.
    return null;
  }
}

export function createScrollController(track, hero, onProgress) {
  let animation = null;
  let sceneScroll = null;
  let scrollRAF = 0;
  let gsap = null;

  track.style.setProperty('--scroll-height', `${(1 + playback.scrollViewports) * 100}svh`);

  function distance() {
    return Math.max(1, track.offsetHeight - hero.offsetHeight);
  }

  function updateNative() {
    scrollRAF = 0;
    onProgress(clamp((window.scrollY - track.offsetTop) / distance()));
  }

  function onNativeScroll() {
    if (!scrollRAF) scrollRAF = requestAnimationFrame(updateNative);
  }

  function cancelTravel() {
    sceneScroll?.kill();
    sceneScroll = null;
  }

  function refresh() {
    if (animation) animation.scrollTrigger.refresh();
    else updateNative();
  }

  function stop() {
    cancelTravel();
    animation?.scrollTrigger?.kill();
    animation?.kill();
    animation = null;
    gsap = null;
    cancelAnimationFrame(scrollRAF);
    scrollRAF = 0;
    window.removeEventListener('scroll', onNativeScroll);
    window.removeEventListener('resize', onNativeScroll);
    window.removeEventListener('pageshow', refresh);
    track.classList.remove('is-pinned');
  }

  function start(engine) {
    stop();
    gsap = engine;
    window.addEventListener('pageshow', refresh);
    if (!gsap) {
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      window.addEventListener('resize', onNativeScroll, { passive: true });
      updateNative();
      return;
    }

    track.classList.add('is-pinned');
    const playhead = { progress: clamp(window.scrollY / distance()) };
    animation = gsap.fromTo(
      playhead,
      { progress: 0 },
      {
        progress: 1,
        duration: 1,
        ease: 'none',
        onUpdate: () => onProgress(playhead.progress),
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: hero,
          pinSpacing: false,
          scrub: playback.scrubSeconds,
          invalidateOnRefresh: true,
          onRefresh: (trigger) => onProgress(trigger.progress),
        },
      },
    );
  }

  function goTo(progress) {
    const trigger = animation?.scrollTrigger;
    const start = trigger?.start ?? track.offsetTop;
    const end = trigger?.end ?? start + distance();
    const target = start + (end - start) * clamp(progress);
    if (!gsap) {
      window.scrollTo({ top: target, behavior: 'smooth' });
      return;
    }

    cancelTravel();
    const position = { y: window.scrollY };
    const travel = Math.abs(target - position.y) / (end - start);
    sceneScroll = gsap.to(position, {
      y: target,
      duration: 1.1 + 2.6 * travel,
      ease: 'sine.inOut',
      onUpdate: () => window.scrollTo(0, position.y),
      onComplete: () => {
        sceneScroll = null;
      },
    });
  }

  // Manual input takes precedence over a navigation tween.
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    window.addEventListener(event, cancelTravel, { passive: true });
  }

  return { start, stop, goTo };
}
