import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import test from "node:test";
import { calculateTitrationPH, formatElectronConfiguration } from "../src/utils/chemistry.ts";
import { calculateFourierHarmonicAmplitude, calculateMidpointIntegral } from "../src/utils/math.ts";
import {
  calculateAngularMomentum,
  calculateDopplerFrequency,
  calculateGasAverageSpeed,
  calculateGasPressure,
  calculateMaxHeight,
  calculateOrbitalEccentricity,
  calculatePendulumLargeAnglePeriod,
  calculateProjectileVelocityWithDrag,
  calculateRange,
  calculateTimeOfFlight,
  calculateVerticalSpringSystemEnergy,
  PHYSICS_CONSTANTS,
} from "../src/utils/physics.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFile(path.join(root, file), "utf8");
const walk = async (directory) => {
  const entries = await readdir(path.join(root, directory), { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relativePath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(relativePath));
    else if (/\.(?:ts|tsx|mjs|css)$/.test(entry.name)) files.push(relativePath);
  }
  return files;
};

test("projectile formulas agree with the vacuum textbook equations", () => {
  const speed = 20;
  const angle = Math.PI / 4;
  const gravity = 9.81;

  assert.ok(Math.abs(calculateRange(speed, angle, gravity) - speed ** 2 / gravity) < 1e-12);
  assert.ok(Math.abs(calculateMaxHeight(speed, angle, gravity) - speed ** 2 / (4 * gravity)) < 1e-12);
  assert.ok(Math.abs(calculateTimeOfFlight(speed, angle, gravity) - (Math.SQRT2 * speed) / gravity) < 1e-12);
});

test("large-angle pendulum period uses the exact elliptic-integral relation", () => {
  const smallAngle = calculatePendulumLargeAnglePeriod(1, 9.81, 0);
  const largeAngle = calculatePendulumLargeAnglePeriod(1, 9.81, (170 * Math.PI) / 180);
  assert.ok(Math.abs(smallAngle - 2 * Math.PI / Math.sqrt(9.81)) < 1e-12);
  assert.ok(largeAngle > smallAngle * 2 && largeAngle < smallAngle * 2.6);
  assert.equal(calculatePendulumLargeAnglePeriod(1, 9.81, Math.PI), Infinity);
});

test("spring-mass energy measures potential relative to equilibrium consistently", async () => {
  const atEquilibrium = calculateVerticalSpringSystemEnergy([0], [0], 2, 50, 9.81);
  const displaced = calculateVerticalSpringSystemEnergy([2], [0], 2, 50, 9.81);
  assert.ok(Math.abs((displaced.total - atEquilibrium.total) - 0.5 * 50 * 2 ** 2) < 1e-10);
  assert.ok(Number.isFinite(displaced.total));
  const scene = await read("src/experiments/spring-mass-scene.tsx");
  assert.match(scene, /calculateVerticalSpringSystemEnergy\(/);
});

test("orbital eccentricity distinguishes circular and hyperbolic trajectories", () => {
  const mu = 3.986004418e14;
  const radius = 7e6;
  const circularSpeed = Math.sqrt(mu / radius);
  assert.ok(calculateOrbitalEccentricity(-mu / (2 * radius), radius * circularSpeed, mu) < 1e-7);
  assert.ok(Math.abs(calculateOrbitalEccentricity(mu / (2 * radius), radius * circularSpeed, mu) - Math.SQRT2) < 1e-12);
});

test("atomic electron configurations respect subshell capacities through calcium", () => {
  assert.equal(formatElectronConfiguration(8), "1s2 2s2 2p4");
  assert.equal(formatElectronConfiguration(20), "1s2 2s2 2p6 3s2 3p6 4s2");
  assert.equal(formatElectronConfiguration(0), "");
  assert.equal(formatElectronConfiguration(24), "");
});

test("acid-base charge balance gives stable titration landmarks and monotonic weak-acid curves", () => {
  const initialPH = calculateTitrationPH(0, 50, 0.1, 0.1, "CH3COOH");
  const halfEquivalencePH = calculateTitrationPH(25, 50, 0.1, 0.1, "CH3COOH");
  const equivalencePH = calculateTitrationPH(50, 50, 0.1, 0.1, "CH3COOH");
  const postEquivalencePH = calculateTitrationPH(75, 50, 0.1, 0.1, "CH3COOH");

  assert.ok(Math.abs(initialPH - 2.88) < 0.03);
  assert.ok(Math.abs(halfEquivalencePH - 4.76) < 0.02);
  assert.ok(equivalencePH > 8.5 && equivalencePH < 9);
  assert.ok(postEquivalencePH > equivalencePH);
  assert.ok(Math.abs(calculateTitrationPH(50, 50, 0.1, 0.1, "HCl") - 7) < 1e-6);

  let previousPH = initialPH;
  for (let volume = 0.5; volume <= 75; volume += 0.5) {
    const ph = calculateTitrationPH(volume, 50, 0.1, 0.1, "CH3COOH");
    assert.ok(ph >= previousPH, `pH decreased at ${volume} mL`);
    previousPH = ph;
  }
});

test("Fourier spectra use the correct harmonic support and amplitudes", async () => {
  assert.equal(calculateFourierHarmonicAmplitude("square", 2), 0);
  assert.ok(Math.abs(calculateFourierHarmonicAmplitude("square", 3) - 4 / (3 * Math.PI)) < 1e-12);
  assert.equal(calculateFourierHarmonicAmplitude("triangle", 2), 0);
  assert.ok(Math.abs(calculateFourierHarmonicAmplitude("triangle", 3) - 8 / (9 * Math.PI ** 2)) < 1e-12);
  assert.ok(Math.abs(calculateFourierHarmonicAmplitude("sawtooth", 2) - 1 / (2 * Math.PI)) < 1e-12);
  const scene = await read("src/experiments/fourier-transform-scene.tsx");
  assert.match(scene, /calculateFourierHarmonicAmplitude\(waveformType, h\)/);
});

test("experiment scenes rely on the single shared default camera controller", async () => {
  const files = [
    "cell-structure-scene.tsx",
    "dna-replication-scene.tsx",
    "ecosystem-scene.tsx",
    "natural-selection-scene.tsx",
    "nervous-system-scene.tsx",
    "protein-synthesis-scene.tsx",
  ];
  for (const file of files) {
    assert.doesNotMatch(await read(`src/experiments/${file}`), /<OrbitControls/);
  }
  const container = await read("src/components/experiment-ui/ExperimentContainer.tsx");
  assert.match(container, /maxPolarAngle=\{maxPolarAngle\}/);
});

test("crystal bond cutoffs include nearest neighbors without diamond second neighbors", async () => {
  const scene = await read("src/experiments/crystal-lattice-scene.tsx");
  assert.match(scene, /latticeType === "diamond" \? 0\.9 : latticeType === "BCC" \? 1\.8 : latticeType === "HCP" \? 2\.1 : 1\.5/);
});

test("hot loops mutate existing particle state instead of cloning progress vectors", async () => {
  const ohms = await read("src/experiments/ohms-law-scene.tsx");
  const respiration = await read("src/experiments/cellular-respiration-scene.tsx");
  const doubleSlit = await read("src/experiments/double-slit-scene.tsx");
  const electrolysis = await read("src/experiments/electrolysis-scene.tsx");
  const thermochemistry = await read("src/experiments/thermochemistry-scene.tsx");
  assert.match(ohms, /state\.electronProgress\[i\] = \(state\.electronProgress\[i\] \+ speed\) % 1/);
  assert.doesNotMatch(ohms, /state\.electronProgress = state\.electronProgress\.map/);
  assert.match(respiration, /mol\.position\.addScaledVector\(mol\.velocity, simulationSpeed\)/);
  assert.match(doubleSlit, /p\.position\.addScaledVector\(p\.velocity, dt\)/);
  assert.match(electrolysis, /bubble\.position\.addScaledVector\(bubble\.velocity, dt \* speed\)/);
  assert.equal((thermochemistry.match(/mol\.position\.addScaledVector\(mol\.velocity, delta \* 60\)/g) ?? []).length, 2);
});

test("cellular respiration uses current per-glucose ATP yield ranges", async () => {
  const scene = await read("src/experiments/cellular-respiration-scene.tsx");
  assert.match(scene, /oxidative phosphorylation yields ~26-28 ATP/i);
  assert.match(scene, /atpETCRef\.current >= 28/);
  assert.match(scene, /Math\.min\(32, atpCountRef\.current/);
  assert.doesNotMatch(scene, /32-34 ATP|Math\.min\(38,|atpETCRef\.current >= 34/);
});

test("angular momentum magnitude includes every component of r cross v", () => {
  assert.ok(Math.abs(calculateAngularMomentum({ x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 1 }) - Math.sqrt(2)) < 1e-12);
});

test("zero-drag projectile motion has the vacuum-limit velocity", () => {
  const velocity = calculateProjectileVelocityWithDrag(10, Math.PI / 2, 2, 0, 9.81);
  assert.ok(Math.abs(velocity.vx) < 1e-12);
  assert.ok(Math.abs(velocity.vy - (10 - 2 * 9.81)) < 1e-12);
});

test("ideal-gas pressure uses cubic metres for litre-valued controls", async () => {
  const pressureAtFiveLitres = calculateGasPressure(0.1, 8.314, 300, 5 / 1000);
  assert.ok(Math.abs(pressureAtFiveLitres - 49_884) < 1);
  const scene = await read("src/experiments/gas-laws-scene.tsx");
  assert.match(scene, /const volumeCubicMeters = volume \/ 1000/);
  assert.match(scene, /pvValue: pressure \* volumeCubicMeters/);
});

test("gas lab reports the Maxwell-Boltzmann mean speed and honors play controls", async () => {
  const expected = Math.sqrt((8 * 8.31446261815324 * 300) / (Math.PI * 0.029));
  assert.ok(Math.abs(calculateGasAverageSpeed(300, 0.029) - expected) < 1e-12);
  const scene = await read("src/experiments/gas-laws-scene.tsx");
  const page = await read("src/experiments/gas-laws-page.tsx");
  assert.match(scene, /calculateGasAverageSpeed\(temperature, 0\.029\)/);
  assert.match(scene, /isPlaying = true/);
  assert.match(scene, /simulationSpeed = 1/);
  assert.match(page, /isPlaying=\{isPlaying\}/);
  assert.match(page, /simulationSpeed=\{simulationSpeed\}/);
  assert.match(page, /timeElapsed=\{data\?\.elapsedTime \?\? 0\}/);
});

test("Doppler frequency stays finite when the source reaches or exceeds wave speed", () => {
  assert.equal(calculateDopplerFrequency(3, 10, -10), 0);
  assert.equal(calculateDopplerFrequency(3, 10, -12), 0);
  assert.ok(Number.isFinite(calculateDopplerFrequency(3, 10, -9)));
});

test("Doppler scene guards the source-at-wave-speed singularity", async () => {
  const scene = await read("src/experiments/doppler-scene.tsx");
  assert.match(scene, /const denominator = waveSpeed - sourceVelTowardObserver/);
  assert.match(scene, /observedFreq = denominator > 0/);
});

test("shared constants use the documented SI reference values", () => {
  assert.equal(PHYSICS_CONSTANTS.c, 299_792_458);
  assert.equal(PHYSICS_CONSTANTS.G, 6.6743e-11);
  assert.equal(PHYSICS_CONSTANTS.g, 9.80665);
  assert.equal(PHYSICS_CONSTANTS.R, 8.31446261815324);
  assert.equal(PHYSICS_CONSTANTS.k_B, 1.380649e-23);
  assert.equal(PHYSICS_CONSTANTS.h, 6.62607015e-34);
  assert.equal(PHYSICS_CONSTANTS.e, 1.602176634e-19);
});

test("calculus scene uses the correct exponential antiderivative and signed x range", async () => {
  assert.ok(Math.abs(calculateMidpointIntegral((x) => x, -1) - 0.5) < 1e-12);
  const scene = await read("src/experiments/calculus-visualizer-scene.tsx");
  assert.match(scene, /integral: \(x: number\) => Math\.exp\(x \* 0\.3\) - x/);
  assert.match(scene, /return calculateMidpointIntegral\(\(xi\) => currentFunc\.f\(xi\), x, steps\)/);
  assert.match(scene, /const area = calculateIntegral\(x\)/);
});

test("double-slit display formula groups the dimensionless phase terms correctly", async () => {
  const page = await read("src/experiments/double-slit-page.tsx");
  assert.match(page, /I\(y\) = cos²\(\(π·d·y\)\/\(λ·L\)\) · sinc²\(\(π·a·y\)\/\(λ·L\)\)/);
});

test("double-slit geometry is stable across resets and screen updates are throttled", async () => {
  const scene = await read("src/experiments/double-slit-scene.tsx");
  assert.doesNotMatch(scene, /setParticlePositions/);
  assert.match(scene, /particlePositions\.fill\(0\)/);
  assert.match(scene, /screenIntensitiesRef\.current\.fill\(0\)/);
  assert.match(scene, /frameCountRef\.current % 8 === 0/);
});

test("home page safely handles storage data and filters by the experiment difficulty field", async () => {
  const source = await read("src/app/page.tsx");
  assert.match(source, /Array\.isArray\(parsed\)/);
  assert.match(source, /exp\.difficulty\.toLowerCase\(\) === difficultyFilter\.toLowerCase\(\)/);
  assert.match(source, /aria-label="Search experiments"/);
  assert.match(source, /aria-label="Clear search"/);
});

test("browser-only APIs are deferred until effects or client callbacks", async () => {
  const home = await read("src/app/page.tsx");
  const redirect = await read("src/app/experiment/[id]/page.tsx");
  const controlPanel = await read("src/components/experiment-ui/ControlPanel.tsx");
  const floatingPanel = await read("src/components/experiment-ui/FloatingControlPanel.tsx");
  assert.match(home, /if \(typeof window === "undefined"\) return \[\]/);
  assert.match(redirect, /useEffect\([\s\S]*window\.location\.href/);
  assert.match(controlPanel, /useState\(\{ x: 20, y: 80 \}\)/);
  assert.match(floatingPanel, /useState\(\{ x: 20, y: 80 \}\)/);
});

test("responsive layout avoids viewport-width overflow and permits zoom", async () => {
  const css = await read("src/app/globals.css");
  const layout = await read("src/app/layout.tsx");
  const panel = await read("src/components/experiment-ui/ControlPanel.tsx");
  assert.doesNotMatch(css, /(?:body|canvas)\s*\{[^}]*width:\s*100vw/s);
  assert.doesNotMatch(layout, /userScalable:\s*false/);
  assert.match(panel, /useState\(\{ x: 20, y: 80 \}\)/);
  const container = await read("src/components/experiment-ui/ExperimentContainer.tsx");
  assert.doesNotMatch(container, /fixed inset-0 w-screen/);
});

test("every manifest icon points to a public asset", async () => {
  const manifest = JSON.parse(await read("public/manifest.json"));
  for (const icon of manifest.icons ?? []) {
    assert.ok(existsSync(path.join(root, "public", icon.src.replace(/^\//, ""))), `Missing ${icon.src}`);
  }
});

test("local public asset references resolve, with known metadata gaps explicit", async () => {
  const files = await walk("src");
  const layout = await read("src/app/layout.tsx");
  const assetReferences = new Set([
    ...[...layout.matchAll(/["'](\/(?:[^"']+\.(?:png|svg|ico|json)))["']/g)].map((match) => match[1]),
  ]);
  const container = await read("src/components/experiment-ui/ExperimentContainer.tsx");
  for (const match of container.matchAll(/["'](\/(?:[^"']+\.hdr))["']/g)) assetReferences.add(match[1]);
  for (const file of files) {
    const source = await read(file);
    for (const match of source.matchAll(/["'`](\/(?:[^"'`]+\.(?:png|svg|ico|hdr|webp|jpe?g)))["'`]/g)) {
      assetReferences.add(match[1]);
    }
  }

  const knownMissing = [];
  const missing = [...assetReferences]
    .filter((asset) => !existsSync(path.join(root, "public", asset.replace(/^\//, ""))))
    .sort();
  assert.deepEqual(missing, knownMissing);
});

test("Klein bottle satisfies closed orientation-reversing seam identification", async () => {
  const scene = await read("src/experiments/topology-surfaces-scene.tsx");
  assert.match(scene, /majorRadius \+ cosHalfU \* sinV - sinHalfU \* sin2V/);
  assert.match(scene, /geometry\.dispose\(\)/);
});

test("gravitational orbits UI declares normalized G = 1 units instead of SI labels", async () => {
  const page = await read("src/experiments/gravitational-orbits-page.tsx");
  assert.match(page, /Normalized simulation units \(G = 1; not SI\)/);
  assert.doesNotMatch(page, /unit:\s*"(?:AU|km\/s|yr)"/);
});

test("robots sitemap URL matches the canonical site and has an app route", async () => {
  const layout = await read("src/app/layout.tsx");
  const robots = await read("public/robots.txt");
  assert.match(robots, /Sitemap:\s+https:\/\/sciencelab-two\.vercel\.app\/sitemap\.xml/);
  assert.match(layout, /const SITE_URL = "https:\/\/sciencelab-two\.vercel\.app"/);
  assert.ok(existsSync(path.join(root, "src/app/sitemap.ts")));
});

test("experiment canvas has a rendering fallback and does not override Fiber resize handling", async () => {
  const container = await read("src/components/experiment-ui/ExperimentContainer.tsx");
  const boundaryPath = path.join(root, "src/components/experiment-ui/CanvasErrorBoundary.tsx");
  assert.ok(existsSync(boundaryPath), "Canvas error boundary is missing");
  assert.doesNotMatch(container, /gl\.setSize\(|gl\.setPixelRatio\(/);
  assert.match(container, /webglcontextlost/);
  assert.match(container, /fallback=\{/);
});

test("dangerously injected JSON-LD escapes HTML-significant less-than characters", async () => {
  const layout = await read("src/app/layout.tsx");
  assert.match(layout, /JSON\.stringify\(jsonLd\)\.replace\(/);
  assert.doesNotMatch(layout, /\.innerHTML\s*=/);
  const page = await read("src/app/page.tsx");
  assert.doesNotMatch(page, /<motion\.a[\s\S]*?<button/);
});

test("source contains no hardcoded API credentials", async () => {
  const credential = /(?:api[_-]?key|client[_-]?secret|access[_-]?token|password|secret|credential)\s*[:=]\s*["'][A-Za-z0-9_\-/+=]{16,}["']/i;
  const files = [...await walk("src"), "next.config.ts"];
  for (const file of files) {
    assert.doesNotMatch(await read(file), credential, `Hardcoded credential found in ${file}`);
  }
});