const ORBITALS: ReadonlyArray<readonly [number, string, number]> = [
  [1, "s", 2],
  [2, "s", 2],
  [2, "p", 6],
  [3, "s", 2],
  [3, "p", 6],
  [4, "s", 2],
  [3, "d", 10],
  [4, "p", 6],
  [5, "s", 2],
  [4, "d", 10],
  [5, "p", 6],
  [6, "s", 2],
  [4, "f", 14],
  [5, "d", 10],
  [6, "p", 6],
  [7, "s", 2],
  [5, "f", 14],
  [6, "d", 10],
  [7, "p", 6],
];

export function calculateTitrationPH(
  volumeAddedMl: number,
  acidVolumeMl: number,
  acidConcentration: number,
  baseConcentration: number,
  acidType: "HCl" | "CH3COOH"
): number {
  if (![volumeAddedMl, acidVolumeMl, acidConcentration, baseConcentration].every(Number.isFinite)) return 7;

  const volumeAdded = Math.max(0, volumeAddedMl);
  const acidVolume = Math.max(0, acidVolumeMl);
  const totalVolumeLiters = (volumeAdded + acidVolume) / 1000;
  if (totalVolumeLiters === 0) return 7;

  const acidMoles = (acidVolume * Math.max(0, acidConcentration)) / 1000;
  const baseMoles = (volumeAdded * Math.max(0, baseConcentration)) / 1000;
  const totalAcidConcentration = acidMoles / totalVolumeLiters;
  const conjugateBaseConcentration = baseMoles / totalVolumeLiters;
  const ka = 1.8e-5;
  const kw = 1e-14;

  const chargeBalance = (hydrogenConcentration: number) => {
    const acidAnionConcentration = acidType === "HCl"
      ? totalAcidConcentration
      : totalAcidConcentration * ka / (ka + hydrogenConcentration);
    return hydrogenConcentration + conjugateBaseConcentration - kw / hydrogenConcentration - acidAnionConcentration;
  };

  let low = 1e-14;
  let high = Math.max(1, totalAcidConcentration + conjugateBaseConcentration + 1);
  for (let iteration = 0; iteration < 100; iteration++) {
    const midpoint = (low + high) / 2;
    if (chargeBalance(midpoint) > 0) high = midpoint;
    else low = midpoint;
  }

  return -Math.log10((low + high) / 2);
}

export function formatElectronConfiguration(atomicNumber: number): string {
  if (!Number.isInteger(atomicNumber) || atomicNumber < 1 || atomicNumber > 20) return "";

  let remaining = atomicNumber;
  const occupied: string[] = [];
  for (const [shell, subshell, capacity] of ORBITALS) {
    if (remaining === 0) break;
    const electrons = Math.min(remaining, capacity);
    occupied.push(`${shell}${subshell}${electrons}`);
    remaining -= electrons;
  }
  return occupied.join(" ");
}