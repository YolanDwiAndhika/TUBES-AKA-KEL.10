// Jalankan: node test.js
const assert = require("assert");
const b = require("./binary-search.js");
let total = 0;
for (let n = 0; n <= 200; n++) {
  const a = Array.from({ length: n }, () => Math.floor(Math.random() * 40)).sort((x, y) => x - y);
  for (let t = -2; t <= 42; t += 0.5) {
    const i = b.searchIterative(a, t);
    assert.strictEqual(i, b.searchRecursive(a, t));
    assert.ok(i === -1 ? !a.includes(t) : a[i] === t);
    const hi = t + (n % 7);
    const r = b.rangeIterative(a, t, hi);
    assert.deepStrictEqual(r, b.rangeRecursive(a, t, hi));
    assert.strictEqual(r.count, a.filter(v => v >= t && v <= hi).length); // cocokkan dgn linear
    total++;
  }
}
console.log(`LULUS: ${total} kasus, iteratif = rekursif = pencarian linear`);
