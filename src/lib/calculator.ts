export const TILE_SKU = {
  id: "pale-calcite-zellige-hex",
  name: "Pale Calcite Zellige Hex",
  collection: "Zellige",
  dimensions: "4×4",
  pricePerSqFt: 41.74,
  sqFtPerBox: 2.3,
  tilesPerBox: 10,
  pricePerBox: 96.0,
  samplePrice: 8.0,
  defaultAreaSqFt: 24,
  defaultOveragePercent: 15,
} as const;

export const OVERAGE_PRESETS = [0, 10, 15, 20] as const;
export type OveragePreset = (typeof OVERAGE_PRESETS)[number];

export interface TileCalculationResult {
  requestedAreaSqFt: number;
  overagePercent: number;
  effectiveAreaWithOverage: number;
  boxes: number;
  coveredSqFt: number;
  tileCount: number;
  tilesCount: number;
  totalPrice: number;
  totalUsd: number;
  summaryText: string;
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Computes required tile boxes, exact covered area, tile count, and total USD price.
 */
export function calculateTileFromArea(
  areaSqFt: number,
  overagePercent: number = TILE_SKU.defaultOveragePercent
): TileCalculationResult {
  const safeArea = Number.isFinite(areaSqFt) && areaSqFt > 0 ? areaSqFt : 1;
  const safeOverage = Number.isFinite(overagePercent) && overagePercent >= 0 ? overagePercent : 0;
  const effectiveAreaWithOverage = Number((safeArea * (1 + safeOverage / 100)).toFixed(2));
  const boxes = Math.max(1, Math.ceil((safeArea * (1 + safeOverage / 100)) / TILE_SKU.sqFtPerBox));
  return buildTileResultFromBoxes(boxes, safeArea, safeOverage, effectiveAreaWithOverage);
}

/**
 * Reverse calculation when a buyer edits box quantity directly.
 */
export function calculateTileFromBoxes(
  boxes: number,
  overagePercent: number = TILE_SKU.defaultOveragePercent
): TileCalculationResult {
  const safeBoxes = Number.isFinite(boxes) && boxes >= 1 ? Math.floor(boxes) : 1;
  const safeOverage = Number.isFinite(overagePercent) && overagePercent >= 0 ? overagePercent : 0;
  const coveredSqFt = Number((safeBoxes * TILE_SKU.sqFtPerBox).toFixed(2));
  const requestedAreaSqFt = Number((coveredSqFt / (1 + safeOverage / 100)).toFixed(1));
  return buildTileResultFromBoxes(safeBoxes, requestedAreaSqFt, safeOverage, coveredSqFt);
}

function buildTileResultFromBoxes(
  boxes: number,
  requestedAreaSqFt: number,
  overagePercent: number,
  effectiveAreaWithOverage: number
): TileCalculationResult {
  const coveredSqFt = Number((boxes * TILE_SKU.sqFtPerBox).toFixed(1));
  const tileCount = boxes * TILE_SKU.tilesPerBox;
  const totalPrice = Number((boxes * TILE_SKU.pricePerBox).toFixed(2));
  const boxLabel = boxes === 1 ? "box" : "boxes";
  const summaryText = `${boxes} ${boxLabel} will cover ${coveredSqFt} sq ft (${tileCount} tiles) · Total ${formatUsd(totalPrice)}`;

  return {
    requestedAreaSqFt,
    overagePercent,
    effectiveAreaWithOverage,
    boxes,
    coveredSqFt,
    tileCount,
    tilesCount: tileCount,
    totalPrice,
    totalUsd: totalPrice,
    summaryText,
  };
}

export interface PaintContainerSpec {
  id: "quart" | "gallon" | "fiveGallon";
  label: string;
  coverageSqFt: number;
  price: number;
}

export const PAINT_SKU = {
  id: "portola-eggshell-chalk",
  name: "Interior Eggshell · Architectural Paint",
  collection: "Portola Paints",
  finish: "Interior Eggshell",
  colorName: "Chalk",
  coverageNote: "Coverage estimates include two coats.",
  samplePrice: 6.0,
  containers: [
    { id: "quart", label: "1 Quart", coverageSqFt: 44, price: 24.0 },
    { id: "gallon", label: "1 Gallon", coverageSqFt: 175, price: 74.0 },
    { id: "fiveGallon", label: "5 Gallon", coverageSqFt: 875, price: 340.0 },
  ] as readonly PaintContainerSpec[],
} as const;

export interface PaintQuantities {
  quart: number;
  gallon: number;
  fiveGallon: number;
}

export interface PaintCalculationResult {
  totalCoverageSqFt: number;
  totalPrice: number;
  totalUsd: number;
  totalContainers: number;
  summaryText: string;
}

/**
 * Computes total paint coverage in ft² and subtotal across Quart, Gallon, and 5-Gallon containers.
 */
export function calculatePaintOrder(quantities: PaintQuantities): PaintCalculationResult {
  const q = Math.max(0, Math.floor(quantities.quart || 0));
  const g = Math.max(0, Math.floor(quantities.gallon || 0));
  const f = Math.max(0, Math.floor(quantities.fiveGallon || 0));

  const quartSpec = PAINT_SKU.containers[0];
  const gallonSpec = PAINT_SKU.containers[1];
  const fiveSpec = PAINT_SKU.containers[2];

  const totalCoverageSqFt =
    q * quartSpec.coverageSqFt + g * gallonSpec.coverageSqFt + f * fiveSpec.coverageSqFt;
  const totalPrice = Number(
    (q * quartSpec.price + g * gallonSpec.price + f * fiveSpec.price).toFixed(2)
  );
  const totalContainers = q + g + f;

  const parts: string[] = [];
  if (q > 0) parts.push(`${q} ${q === 1 ? "Quart" : "Quarts"}`);
  if (g > 0) parts.push(`${g} ${g === 1 ? "Gallon" : "Gallons"}`);
  if (f > 0) parts.push(`${f} × 5 Gallon`);

  const label = parts.length > 0 ? parts.join(" + ") : "0 Containers";
  const summaryText = `${label} = ${totalCoverageSqFt.toLocaleString("en-US")} ft² · ${formatUsd(totalPrice)}`;

  return {
    totalCoverageSqFt,
    totalPrice,
    totalUsd: totalPrice,
    totalContainers,
    summaryText,
  };
}
