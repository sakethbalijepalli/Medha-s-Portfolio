// The sound of many small brass bells, made in code: no recording to download.
let ctx: AudioContext | undefined;

export const ringBells = (stamps = 2) => {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  ctx ??= new Ctx();
  void ctx.resume();
  const now = ctx.currentTime + 0.01;
  const out = ctx.createGain();
  out.gain.value = 0.16;
  out.connect(ctx.destination);
  // Two stamps of the foot, each shaking a spray of bells
  for (const [at, count, level] of [[0, 22, 1], [0.24, 26, 0.85]].slice(0, stamps)) for (let i = 0; i < count; i++) {
    const t = now + at + Math.random() ** 2 * 0.2;
    const pitch = 2600 + Math.random() * 2300;
    for (const [ratio, loud, decay] of [[1, 1, 0.3], [1.52, 0.5, 0.18], [2.31, 0.32, 0.1]]) {
      const osc = ctx.createOscillator(), amp = ctx.createGain();
      osc.frequency.value = pitch * ratio;
      const peak = (level * loud * (0.3 + Math.random() * 0.7)) / 6;
      amp.gain.setValueAtTime(0, t);
      amp.gain.linearRampToValueAtTime(peak, t + 0.002);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + decay * (0.6 + Math.random() * 0.8));
      osc.connect(amp).connect(out);
      osc.start(t); osc.stop(t + 0.5);
    }
  }
};
