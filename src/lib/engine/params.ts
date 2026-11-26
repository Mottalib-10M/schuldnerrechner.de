/** Werte 2026 (und 2027, soweit veröffentlicht), einmal aus `data/params-2026.json` gelesen (RECETTE §4). */
import raw from '../../data/params-2026.json';
export const P = raw;
export type Params = typeof raw;
export type SourceKey = keyof typeof raw.sources;
