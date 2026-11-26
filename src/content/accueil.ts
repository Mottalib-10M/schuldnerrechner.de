import type { PageText } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';
import inkasso from './inkasso';
export const HOME: { de: PageText; en: PageText; sources: SourceKey[] } = { de: inkasso.de, en: inkasso.en, sources: [] };
