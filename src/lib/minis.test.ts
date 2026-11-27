/** Chaque mini tourne avec ses valeurs d'exemple, dans les deux langues, sans NaN ni undefined. */
import { describe, it, expect } from 'vitest';
import { MINIS } from './mini-specs';
describe('minis', () => {
  for (const [k, f] of Object.entries(MINIS)) for (const l of ['de', 'en'] as const) it(`${k} ${l}`, () => {
    const s = f(l);
    const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.def]));
    const out = JSON.stringify(s.run(v, {}));
    expect(out).not.toMatch(/NaN|undefined|Infinity/);
    for (const i of s.inputs) if (i.options) for (const o of i.options) {
      const r = s.run({ ...v, [i.id]: +o.value }, {});
      expect(JSON.stringify(r)).not.toMatch(/NaN|undefined/);
      // trame D : chaque réponse chiffrée porte une étape suivante (la spec ou la réponse)
      if (!r.vide) expect(r.ensuite?.texte ?? s.ensuite?.texte, `${k} ${l} ${i.id}=${o.value}`).toBeTruthy();
    }
    expect(s.run(v, {}).ensuite?.texte ?? s.ensuite?.texte, `${k} ${l}`).toBeTruthy();
  });
});
