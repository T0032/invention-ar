const assert = require('assert');
const { createAssembly } = require(process.argv[2] || require('path').join(__dirname, '..', 'js', 'logic.js'));
const P = ['filament', 'glass', 'battery'];
let a;
const fresh = () => (a = createAssembly(P));

// 1) correct order
fresh(); a.found('inventor'); a.found('filament'); assert.equal(a.assembled, 1);
a.found('glass'); assert.equal(a.assembled, 2); a.found('battery'); assert.ok(a.complete);

// 2) battery before glass -> warning, not assembled, stays flagged even after glass
fresh(); a.found('inventor'); a.found('filament'); a.found('battery');
assert.equal(a.assembled, 1); assert.deepEqual(a.wrongParts, ['battery']);
a.found('glass'); assert.equal(a.assembled, 2); assert.ok(!a.complete);
// remove battery and place again -> completes
a.lost('battery'); assert.deepEqual(a.wrongParts, []); a.found('battery'); assert.ok(a.complete);

// 3) glass first -> wrong
fresh(); a.found('inventor'); a.found('glass'); assert.deepEqual(a.wrongParts, ['glass']); assert.equal(a.assembled, 0);

// 4) removing a middle part drops it and everything after; putting it back restores
fresh(); ['inventor','filament','glass','battery'].forEach(a.found); assert.ok(a.complete);
a.lost('glass'); assert.equal(a.assembled, 1);
a.found('glass'); assert.ok(a.complete, 'battery still on table should reattach');

// 5) no inventor -> nothing assembles; inventor arrives -> parts on table assemble in order
fresh(); a.found('filament'); a.found('glass'); assert.equal(a.assembled, 0); assert.deepEqual(a.wrongParts, []);
a.found('inventor'); assert.equal(a.assembled, 2);

// 6) inventor lost (tracking flicker) -> reset, comes back -> restored
fresh(); ['inventor','filament','glass','battery'].forEach(a.found); a.lost('inventor'); assert.equal(a.assembled, 0);
a.found('inventor'); assert.ok(a.complete);

// 7) next hint
fresh(); a.found('inventor'); assert.equal(a.next, 'filament'); a.found('filament'); assert.equal(a.next, 'glass');
console.log('all 7 logic tests passed');
