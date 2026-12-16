import assert from 'node:assert/strict';
import { test } from 'node:test';
import { copyVisibility, createFrameTimeline, nextStop, sceneAt } from '../scripts/timeline.js';

test('as legendas mudam nos mesmos pontos ao avançar e retroceder', () => {
  const positions = [0, 0.359, 0.36, 0.619, 0.62, 1, 0.62, 0.61, 0.35, 0];
  assert.deepEqual(positions.map(sceneAt), [0, 0, 1, 1, 2, 2, 2, 1, 0, 0]);
});

test('Explorar percorre os destinos, chega ao fim e volta ao início', () => {
  const stops = [0, 0.4, 0.82];
  const positions = [0, 0.35, 0.4, 0.8, 0.82, 0.98, 0.985, 1];
  assert.deepEqual(
    positions.map((p) => nextStop(p, stops)),
    [0.4, 0.82, 0.82, 1, 1, 1, 0, 0],
  );
});

test('a abertura desaparece antes do texto de encerramento', () => {
  assert.deepEqual(copyVisibility(0), { fade: 0, endReveal: 0 });
  assert.deepEqual(copyVisibility(0.57), { fade: 1, endReveal: 0 });
  assert.deepEqual(copyVisibility(1), { fade: 1, endReveal: 1 });
  for (let i = 0; i <= 100; i++) {
    const { fade, endReveal } = copyVisibility(i / 100);
    assert.ok(fade === 1 || endReveal === 0);
  }
});

test('o tempo é calculado a partir da duração e dos quadros por segundo', () => {
  for (const [duration, fps] of [
    [10, 24],
    [4.5, 30],
    [7.25, 24],
  ]) {
    const timeline = createFrameTimeline(duration, fps);
    const last = duration * fps - 1;
    assert.equal(timeline.frameAt(-0.1), 0);
    assert.equal(timeline.frameAt(1.1), last);
    assert.equal(timeline.timeAt(0), 0);
    assert.ok(timeline.timeAt(last) < duration);
    assert.ok(timeline.timeAt(last) >= last / fps);
    assert.equal(timeline.progressAt(timeline.timeAt(last)), 1);
    for (let frame = 0; frame <= last; frame++) {
      const progress = timeline.progressAt(timeline.timeAt(frame));
      assert.equal(timeline.frameAt(progress), frame);
    }
  }
});

test('oscilações dentro de um quadro mantêm o mesmo alvo', () => {
  const timeline = createFrameTimeline(10, 24);
  assert.deepEqual(
    [0.4, 0.4001, 0.3999, 1, 0.4, 0].map(timeline.frameAt),
    [96, 96, 96, 239, 96, 0],
  );
});
