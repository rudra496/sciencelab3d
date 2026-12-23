export type FourierWaveform = "square" | "triangle" | "sawtooth" | "custom";

export function calculateMidpointIntegral(
  fn: (x: number) => number,
  end: number,
  steps = 100
): number {
  if (!Number.isFinite(end) || !Number.isInteger(steps) || steps <= 0) return 0;
  const width = end / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    sum += fn((i + 0.5) * width) * width;
  }
  return sum;
}

export function calculateFourierHarmonicAmplitude(waveform: FourierWaveform, harmonic: number): number {
  if (!Number.isInteger(harmonic) || harmonic < 1) return 0;

  switch (waveform) {
    case "square":
      return harmonic % 2 === 1 ? 4 / (Math.PI * harmonic) : 0;
    case "triangle":
      return harmonic % 2 === 1 ? 8 / (Math.PI ** 2 * harmonic ** 2) : 0;
    case "sawtooth":
      return 1 / (Math.PI * harmonic);
    case "custom":
      return 1 / harmonic;
  }
}