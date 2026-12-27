import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parts } from './parts.js';
import { lightIndex, loadData, style } from './mesh.js';

const model = process.argv[2] && new Blob([await readFile(process.argv[2])]);
if (model) assert.equal(model.size, 24522444);
for (const [tag, list] of Object.entries(parts)) {
  const meshes = model && (await loadData(tag, model)).children;
  if (meshes) assert.equal(meshes.length, list.length);
  let full = 0, moving = 0, vertices = 0;
  for (const [i, p] of list.entries()) {
    const reduced = lightIndex(p);
    if (reduced) {
      assert.equal(reduced.count % 3, 0);
      assert.ok(reduced.count / 3 < p.f);
      assert.ok(reduced.array.every(v => v < p.v));
    }
    moving += reduced ? reduced.count / 3 : p.f;
    full += p.f;
    vertices += p.v;
    if (!model) continue;
    const m = meshes[i], g = m.geometry;
    assert.equal(g.index.count, p.f * 3);
    assert.ok(g.index.array.every(v => v < p.v));
    assert.equal(g.attributes.position.count, p.v);
    assert.ok(Number.isFinite(g.boundingSphere.radius));
    style(m, false, true, true);
    assert.equal(m.visible, ![4, 5].includes(p.g));
    assert.equal(g.index.count, reduced?.count ?? p.f * 3);
    assert.equal(g.attributes.color, m.userData.color);
    style(m, true, false, false);
    assert.ok(m.visible);
    assert.equal(g.index, m.userData.hi);
    assert.equal(g.attributes.color, m.userData.gray);
  }
  assert.deepEqual([list.length,vertices,full], tag === 'prev'
    ? [250,1505993,3011102] : [258,1668487,3336058]);
  console.log(tag, {parts:list.length, vertices, full, moving, decoded:!!model});
}
