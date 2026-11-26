/** Chaque mini tourne avec ses valeurs d'exemple, dans les deux langues, sans NaN ni undefined. */
import { describe, it, expect } from 'vitest';
import { MINIS } from './mini-specs';
describe('minis', () => {
  for (const [k, f] of Object.entries(MINIS)) for (const l of ['de', 'en'] as const) it(`${k} ${l}`, () => {
    const s = f(l);
    const v = Object.fromEntries(s.inputs.map((i) => [i.id, i.def]));
    const out = JSON.stringify(s.run(v, {}));
    expect(out).not.toMatch(/NaN|undefined|Infinity/);
    for (const i of s.inputs) if (i.options) for (const o of i.options) expect(JSON.stringify(s.run({ ...v, [i.id]: +o.value }, {}))).not.toMatch(/NaN|undefined/);
  });
});
