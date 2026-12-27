// Binary Search iteratif & rekursif. Data HARUS sudah terurut menaik.
// Parameter stats (opsional) = { steps: 0 } untuk menghitung iterasi/pemanggilan.

// 1) Exact match klasik: indeks salah satu elemen == target, atau -1.
//    Best case O(1), worst case O(log n).
function searchIterative(a, target, stats) {
  let low = 0, high = a.length - 1;
  while (low <= high) {
    if (stats) stats.steps++;
    const mid = (low + high) >> 1;
    if (a[mid] === target) return mid;
    if (a[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

function searchRecursive(a, target, stats, low = 0, high = a.length - 1) {
  if (low > high) return -1;                       // basis: tidak ditemukan
  if (stats) stats.steps++;
  const mid = (low + high) >> 1;
  if (a[mid] === target) return mid;               // basis: ditemukan
  if (a[mid] < target) return searchRecursive(a, target, stats, mid + 1, high);
  return searchRecursive(a, target, stats, low, mid - 1);
}

// 2) Batas rentang. strict=false: indeks pertama a[i] >= x (lower bound).
//    strict=true: indeks pertama a[i] > x (upper bound). Selalu O(log n).
function boundIterative(a, x, strict, stats) {
  let low = 0, high = a.length;
  while (low < high) {
    if (stats) stats.steps++;
    const mid = (low + high) >> 1;
    if (a[mid] < x || (strict && a[mid] === x)) low = mid + 1;
    else high = mid;
  }
  return low;
}

function boundRecursive(a, x, strict, stats, low = 0, high = a.length) {
  if (low >= high) return low;
  if (stats) stats.steps++;
  const mid = (low + high) >> 1;
  if (a[mid] < x || (strict && a[mid] === x))
    return boundRecursive(a, x, strict, stats, mid + 1, high);
  return boundRecursive(a, x, strict, stats, low, mid);
}

// Semua data dengan min <= nilai <= max berada di indeks [start, end).
// Untuk exact match semua kemunculan, isi min = max.
function rangeIterative(a, min, max, stats) {
  const start = boundIterative(a, min, false, stats);
  const end = boundIterative(a, max, true, stats);
  return { start, end, count: Math.max(0, end - start) };
}

function rangeRecursive(a, min, max, stats) {
  const start = boundRecursive(a, min, false, stats);
  const end = boundRecursive(a, max, true, stats);
  return { start, end, count: Math.max(0, end - start) };
}

if (typeof module !== "undefined") {
  module.exports = { searchIterative, searchRecursive, rangeIterative, rangeRecursive };
}
