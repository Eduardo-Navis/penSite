// All scene positions are fractions of the actual duration, from 0 to 1.
export const endThreshold = 0.985;

export function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

function smoothStep(start, end, progress) {
  const t = clamp((progress - start) / (end - start));
  return t * t * (3 - 2 * t);
}

export function sceneAt(progress) {
  if (progress < 0.36) return 0;
  if (progress < 0.62) return 1;
  return 2;
}

// Advance slightly before the stop so a partially completed scroll won't
// require a second click to move on.
export function nextStop(progress, destinations) {
  if (progress < 0.35) return destinations[1];
  if (progress < 0.8) return destinations[2];
  if (progress < endThreshold) return 1;
  return 0;
}

export function copyVisibility(progress) {
  // Clear the opening before the notebook enters the frame.
  return {
    fade: smoothStep(0.22, 0.56, progress),
    endReveal: smoothStep(0.59, 0.83, progress),
  };
}

// Stay just inside the last frame so the video never enters the ended state.
export function createFrameTimeline(duration, fps) {
  const end = Math.max(0, duration - 0.001);
  const lastFrame = Math.max(0, Math.round(duration * fps) - 1);

  return {
    frameAt(progress) {
      return Math.min(lastFrame, Math.round(clamp(progress) * end * fps));
    },
    timeAt(frame) {
      return frame === lastFrame ? end : frame / fps;
    },
    progressAt(time) {
      return end > 0 ? clamp(time / end) : 0;
    },
  };
}
