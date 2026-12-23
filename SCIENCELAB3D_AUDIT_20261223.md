# ScienceLab 3D Audit — 2026-12-23

## Scope and execution

- Work is on local branch `junie/hardening-20261223`; no push, commit, file/asset deletion, or dependency installation was performed.
- Reviewed `src/`, `public/`, `next.config.ts`, and `tsconfig.json` for Three.js/R3F lifecycle, browser-global, security, accessibility, mobile, and scientific-model issues. Static checks and pure helpers support the findings below; visual and GPU behavior still require a browser.
- `node_modules` is absent (`Test-Path node_modules` returned `False`), so Next build and `tsc` were not run. No WebGL/browser viewport validation was available.

## Severity-ranked findings

### High — fixed

1. **Scientific calculation errors and edge cases.** `src/utils/physics.ts:10-22,35-101,331-350,373-380` now uses reference SI constants, the complete `r × v` magnitude, a zero-drag vacuum limit, finite Doppler guards, Maxwell–Boltzmann mean speed, exact large-angle pendulum period via AGM, robust orbital eccentricity, and equilibrium-referenced multi-mass spring energy. Regression cases cover these formulas and edge inputs.
2. **Pendulum measurement/force issues.** `src/experiments/pendulum-scene.tsx` counts zero crossings inside RK4 substeps, computes net force from tangential/radial components, and calls the exact period helper instead of applying the short-angle series at large amplitudes.
3. **Gas-law lab unit and controller defects.** `src/experiments/gas-laws-scene.tsx:156-180` converts control litres to cubic metres before applying `PV=nRT`; it reports ideal-gas mean speed rather than arbitrary animation velocity. The scene now honors pause/speed and emits elapsed simulation time; `src/experiments/gas-laws-page.tsx` wires those props and time into the controls.
4. **Titration/electron configurations.** `src/utils/chemistry.ts:23-59,62-74` solves charge balance for strong/weak acid curves and bounds Aufbau configurations to the scene-supported `Z=1–20`. `src/experiments/titration-scene.tsx` and `atomic-structure-scene.tsx` use those helpers.
5. **Other confirmed STEM formula/display defects.** `src/experiments/projectile-motion-scene.tsx` measures launch angle from horizontal and interpolates impact; `fourier-transform-scene.tsx` uses waveform-specific harmonic coefficients; `calculus-visualizer-scene.tsx` fixes the exponential antiderivative and signed negative-bound integral; `crystal-lattice-scene.tsx` uses lattice-specific bond cutoffs; `trigonometry-scene.tsx` restores cosine amplitude; `double-slit-page.tsx:142` groups phase terms correctly; `electromagnetic-page.tsx:314-320` labels field, potential, and force as `kN/C`, `kV`, and `mN` to match microcoulomb scaling.
6. **Respiration yield.** `src/experiments/cellular-respiration-scene.tsx:88-93,385-405,454-463,999-1007` now describes oxidative phosphorylation as `26–28 ATP` and caps total yield/display at `32 ATP` rather than `38`.

### Medium — fixed

1. **Canvas fallback and resize lifecycle.** `src/components/experiment-ui/ExperimentContainer.tsx:12-31,122-205` adds an error boundary, R3F WebGL-unavailable fallback, context-loss/restored handling, and listener cleanup. It no longer overrides Fiber resize/pixel-ratio handling. Duplicate scene OrbitControls were removed while two scene-specific polar limits were preserved as container props.
2. **Storage, filtering, and home-card semantics.** `src/app/page.tsx:12-27,322-342` validates favorites JSON, tolerates disabled storage, and handles theme state safely. Difficulty/favorite filtering now updates reactively; search, favorite, and theme controls have accessible names; favorite action is no longer nested inside the experiment link.
3. **SSR/accessibility/mobile.** `src/components/experiment-ui/ControlPanel.tsx` and `FloatingControlPanel.tsx` defer viewport reads until effects and clamp initial/resized positions. `ExperimentControls.tsx` guards zero/non-finite energy bars and labels range inputs. `src/app/layout.tsx` allows zoom; `globals.css` and `ExperimentContainer.tsx` no longer force canvas/wrapper `100vw` sizing.
4. **GPU/allocation hot paths.** `spring-mass-scene.tsx` reuses imperative spring-line geometry and disposes created line resources on unmount; `projectile-motion-scene.tsx` memoizes ghost geometry/material and reuses a trail buffer; `double-slit-scene.tsx` reuses its particle buffer and throttles screen-intensity React updates. Electron/particle loops in `ohms-law-scene.tsx`, `cellular-respiration-scene.tsx`, `electrolysis-scene.tsx`, and `thermochemistry-scene.tsx` mutate existing arrays/vectors instead of cloning on each frame.
5. **Metadata/security.** `src/app/layout.tsx:186-197` moves font preconnects before the stylesheet and escapes `<` in JSON-LD. Static source scanning found no hardcoded credential assignment or raw `innerHTML` assignment. Added `public/favicon.svg` for metadata/manifest references.

### Medium — open / runtime verification needed

1. **Klein bottle parameterization does not close as a Klein bottle.** `src/experiments/topology-surfaces-scene.tsx:151-183` uses the comment-labeled figure-eight tube parameterization and connects a rectangular grid; the `u=0` and `u=2π` edge is not a valid Klein-bottle identification. Replace it with a documented closed immersion and verify seam normals.
2. **Normalized orbit model is not SI.** `src/experiments/gravitational-orbits-scene.tsx:55,195-214` deliberately sets `G=1` while output fields have no normalized-unit declaration. Eccentricity and vector scaling were corrected, but outputs should be labeled normalized or parameters converted to a physical unit system before interpreting them as SI.
3. **Double-slit model mixes simulation and physical units.** `src/experiments/double-slit-scene.tsx:94-114,144-161` scales wavelength from nanometres into arbitrary scene units, uses the paraxial `sin θ ≈ y/L` approximation, then labels a scene-space fringe spacing multiplied by `1000` as millimetres. Pattern behavior is illustrative; quantitative `mm` claims need explicit length scales and a non-paraxial model for large angles.
4. **Some per-frame allocations remain.** `src/experiments/gravitational-orbits-scene.tsx:141-178,203-282` creates/clones vectors in integration and arrow updates. `src/experiments/double-slit-scene.tsx:196-200` still clones the source position when spawning particles. Profile before a broader allocation rewrite.
5. **Responsive/interaction behavior is not browser-verified.** Static fixes cover viewport sizing and panel clamping, but draggable panels still rely on pointer/touch gestures without a keyboard drag alternative. Verify focus order, `aria-expanded`, and 360–720px overflow in a browser.

### Low — known gaps / external dependency

1. **Missing social/touch images.** `src/app/layout.tsx:89,97` references `/og-image.png` and `/apple-touch-icon.png`, absent from `public/`. The asset test lists exactly these as known exceptions; no image files were fabricated.
2. **External font availability.** `src/app/layout.tsx:187-192` loads Inter from Google Fonts. A system-font fallback exists, but font styling depends on an external origin.
3. **Geometry disposal confidence.** Geometry generated with `useMemo` in `src/experiments/3d-geometry-scene.tsx` and `topology-surfaces-scene.tsx` has no explicit replacement-disposal path visible in the static review. R3F disposes attached objects on unmount; prompt release of replaced memoized geometries during parameter changes needs a GPU-memory check before calling this a confirmed leak.

## Formula verification table

| Area | Reference/check | Result |
|---|---|---|
| SI constants | Exact `c`, `k_B`, `h`, `e`; standard gravity `9.80665`; `G=6.67430e-11`; `R=8.31446261815324` | Values updated; tests assert primary constants. |
| Vacuum projectile | `R=v₀² sin(2θ)/g`, `H=v₀² sin²θ/(2g)`, `t=2v₀ sinθ/g` | Shared helpers agree at `v₀=20 m/s`, `θ=45°`, `g=9.81 m/s²`; zero-drag limit tested. |
| Pendulum | `T₀=2π√(L/g)`; exact `T=4√(L/g) K(sin(θ₀/2))`, AGM evaluation | Small-angle limit and finite-amplitude/near-separatrix cases tested. |
| Angular momentum/orbit | `|r×v|`; `e=√(1+2εh²/μ²)` | 3-D cross-product magnitude, circular and hyperbolic cases tested. |
| Spring system | `K + Σ[½k(extension)²] + Σ[mgΔy]`, with equilibrium extensions | One-mass energy difference tested; helper sums all springs/masses. |
| Ideal gas | `P=nRT/V`; `v̄=√(8RT/(πM))` | At `0.1 mol`, `300 K`, `5 L`, `P=49,884 Pa` with `R=8.314`; mean speed tested. |
| Acid/base titration | Charge balance; acetic acid `pKa≈4.76`, equivalence is basic | Initial, half-equivalence, equivalence, post-equivalence, HCl equivalence, and weak-acid monotonicity tested. |
| Fourier | Square/triangle odd harmonics only; `4/(πn)` and `8/(π²n²)`; sawtooth `1/(πn)` | Coefficients and even-harmonic suppression tested. |
| Electron configurations | Aufbau capacities through `Z=20` | Oxygen and calcium configurations tested; unsupported atomic numbers return empty. |
| Respiration | Per glucose: glycolysis `2 ATP` net, pyruvate oxidation `0`, Krebs `2`, oxidative phosphorylation about `26–28`; total about `30–32` | Narration and caps corrected/source-guarded; stochastic visual reaction dynamics are not a stoichiometric solver. |

## Patch list

- Added `tests/sciencelab-audit.test.mjs`, `src/utils/chemistry.ts`, `src/utils/math.ts`, `src/app/error.tsx`, `src/components/experiment-ui/CanvasErrorBoundary.tsx`, and `public/favicon.svg`.
- Updated shared physics helpers and corrected confirmed formula, unit, edge-case, accessibility, SSR, responsive, and R3F issues above.
- No changes to `next.config.ts` or `tsconfig.json`: strict typing, bundler module resolution, `reactStrictMode`, and `transpilePackages: ["three"]` showed no obvious audit defect. `package.json` declares React 19 with R3F 9; runtime compatibility remains unverified without dependencies.

## Verification

- `node --test tests/sciencelab-audit.test.mjs`: **30 tests, 30 passed, 0 failed, 0 skipped, 0 cancelled**.
- `git diff --check`: **passed** (exit code `0`; no whitespace errors).
- The Node run emits `[MODULE_TYPELESS_PACKAGE_JSON]` when importing TypeScript helpers because `package.json` does not declare `"type": "module"`; it is a warning, not a test failure.
- Next build and `tsc`: **not run**, because `node_modules` is absent; no install was attempted per task constraints.

## Post-audit TypeScript & build verification (2026-12-23)

- Preview deploy of `ed0937d` failed remote type-checking on Vercel while `main` (`383e7bc`) remained green.
- Fixed two compile-time defects on `junie/hardening-20261223`:
  - `9c82950` — `src/experiments/titration-scene.tsx:57`: narrowed `generateTitrationCurve` `acidType` parameter from `string` to `"HCl" | "CH3COOH"`.
  - `src/experiments/projectile-motion-scene.tsx:138-156,538`: replaced JSX `<line>` (resolved as `SVGLineElement`) with a memoized `THREE.Line` via `<primitive>` and StrictMode-safe geometry/material `.dispose()` cleanup.
- Verified after clean `npm ci` (`169` packages): `tsc --noEmit` **exit `0`**, `npm run build` (`next build`, Next.js `16.4.5` Turbopack) **exit `0`**, `node --test tests/sciencelab-audit.test.mjs` **30/30 passed**, `git diff --check` **exit `0`**.