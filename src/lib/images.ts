import { asset } from "./site";

/** Dimensions réelles des captures (pour next/image et éviter les décalages de mise en page). */
export const IMAGE_SIZES: Record<string, [number, number]> = {
  'afterbudget/dashboard.webp': [1240, 780],
  'afterbudget/form.webp': [1240, 780],
  'afterbudget/settings.webp': [1240, 780],
  'afterbudget/statistics.webp': [1240, 780],
  'afterbudget/transactions.webp': [1240, 780],
  'candilog/analyses.webp': [1600, 940],
  'candilog/dashboard.webp': [1600, 940],
  'candilog/documents.webp': [1600, 940],
  'candilog/ia.webp': [1600, 940],
  'candilog/kanban.webp': [1600, 940],
  'emx/detailcontrole.webp': [1320, 2868],
  'emx/entretiens.webp': [1320, 2868],
  'emx/home.webp': [1320, 2868],
  'monoops/alerts.webp': [2400, 1500],
  'monoops/backups.webp': [2400, 1500],
  'monoops/containers.webp': [2400, 1500],
  'monoops/logs.webp': [2400, 1500],
  'monoops/metrics.webp': [2400, 1500],
  'monoops/overview.webp': [2400, 1500],
  'monoops/vulns.webp': [2400, 1500],
  'tiffeo/reservation.webp': [1290, 2796],
  'tiffeo/reservations.webp': [1290, 2796],
  'tiffeo/selection_creneau.webp': [1290, 2796],
};

export type Img = { src: string; width: number; height: number };

export const img = (key: string): Img => {
  const size = IMAGE_SIZES[key];
  if (!size) throw new Error(`Image inconnue : ${key}`);
  return { src: asset(`/images/projects/${key}`), width: size[0], height: size[1] };
};
