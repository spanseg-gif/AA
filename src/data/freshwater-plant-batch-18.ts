import type { PlantCatalogueRecord } from './plant-catalogue';

/**
 * Batch 18 intake audit: all four proposed taxa were already present in earlier
 * freshwater plant batches. Keep this exported batch empty so the canonical
 * catalogue cannot duplicate those existing plant records.
 *
 * Existing records retained in their original batches:
 * - Bacopa australis — Batch 10
 * - Limnophila aquatica — Batch 15
 * - Pogostemon stellatus — Batch 10
 * - Aponogeton boivinianus — Batch 09
 */
export const FRESHWATER_PLANT_BATCH_18: PlantCatalogueRecord[] = [];
