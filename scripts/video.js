import { playback } from './config.js';
import { clamp, createFrameTimeline } from './timeline.js';

export function createVideoPlayer(video, { onReady, onFrame, onError, onStatus }) {
  let timeline = null;
  let requestedProgress = 0;
  let lastFrame = -1;
  let pendingSeek = 0;
  let failed = false;
  let loadingTimer;

  // Keep only the latest target while the decoder is busy. When the direction
  // changes, previously requested intermediate frames can be skipped.
  function seek(progress) {
    requestedProgress = clamp(progress);
    if (!timeline || failed || pendingSeek || video.seeking) return;
    if (timeline.frameAt(requestedProgress) === lastFrame) return;
    pendingSeek = requestAnimationFrame(flushSeek);
  }

  function flushSeek() {
    pendingSeek = 0;
    if (failed || video.seeking) return;

    const ranges = video.seekable;
    if (!ranges.length || ranges.end(ranges.length - 1) === 0) return;

    const frame = timeline.frameAt(requestedProgress);
    if (frame === lastFrame) return;

    const time = timeline.timeAt(frame);
    lastFrame = frame;
    if (Math.abs(video.currentTime - time) < 0.002) {
      onFrame(timeline.progressAt(time));
      return;
    }

    try {
      video.currentTime = time;
    } catch {
      // Retry on the next media event or input if seeking isn't available yet.
      lastFrame = -1;
    }
  }

  function retrySeek() {
    seek(requestedProgress);
  }

  function handleMetadata() {
    if (failed || !Number.isFinite(video.duration) || video.duration <= 0) return;
    timeline = createFrameTimeline(video.duration, playback.sourceFps);
    lastFrame = -1;
    video.pause();
    onReady();
  }

  function handleFirstFrame() {
    if (failed) return;
    clearTimeout(loadingTimer);
    video.classList.add('is-ready');
    onStatus('');
    retrySeek();
  }

  function handleError() {
    if (failed) return;
    failed = true;
    clearTimeout(loadingTimer);
    cancelAnimationFrame(pendingSeek);
    video.classList.remove('is-ready');
    onError();
  }

  async function load() {
    loadingTimer = setTimeout(() => {
      onStatus('O vídeo está carregando. Você já pode explorar a página.');
    }, 8000);

    // Choose once per visit to avoid a second download on rotation. A blob
    // also allows reverse seeks on servers that don't support HTTP ranges.
    const source = matchMedia('(max-width: 760px)').matches
      ? video.dataset.mobileSrc
      : video.dataset.src;
    try {
      const response = await fetch(source, { cache: 'force-cache' });
      if (!response.ok) throw new Error('Video unavailable');
      video.src = URL.createObjectURL(await response.blob());
      video.load();
    } catch {
      handleError();
    }
  }

  video.addEventListener('loadedmetadata', handleMetadata);
  video.addEventListener('loadeddata', handleFirstFrame);
  video.addEventListener('canplay', retrySeek);
  video.addEventListener('play', () => video.pause());
  video.addEventListener('error', handleError);
  video.addEventListener('seeked', () => {
    if (!timeline || failed) return;
    onFrame(timeline.progressAt(video.currentTime));
    retrySeek();
  });

  window.addEventListener('touchstart', retrySeek, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) retrySeek();
  });

  return { load, seek };
}
