// Métricas de complejidad. Requiere acorn (npm install acorn).
// Uso: node tools/medir.cjs js
const fs = require('fs');
const path = require('path');
const acorn = require(process.env.ACORN || 'acorn');

const dir = process.argv[2];
const archivos = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort();
const DECIDE = new Set(['IfStatement', 'ConditionalExpression', 'ForStatement', 'ForOfStatement',
  'ForInStatement', 'WhileStatement', 'DoWhileStatement', 'CatchClause']);
const funciones = [];
const lineasPorArchivo = {};

function recorrer(nodo, actual, archivo) {
  if (!nodo || typeof nodo.type !== 'string') return;
  if (/Function/.test(nodo.type)) {
    actual = { archivo, linea: nodo.loc.start.line, cc: 1 };
    funciones.push(actual);
  }
  if (DECIDE.has(nodo.type) || nodo.type === 'LogicalExpression' || (nodo.type === 'SwitchCase' && nodo.test)
      || (nodo.optional === true)) actual.cc += 1;
  for (const valor of Object.values(nodo)) {
    if (Array.isArray(valor)) valor.forEach((h) => recorrer(h, actual, archivo));
    else if (valor && typeof valor.type === 'string') recorrer(valor, actual, archivo);
  }
}

for (const archivo of archivos) {
  const codigo = fs.readFileSync(path.join(dir, archivo), 'utf8');
  const principal = { archivo, linea: 0, cc: 1 };
  funciones.push(principal);
  recorrer(acorn.parse(codigo, { ecmaVersion: 'latest', locations: true }), principal, archivo);
  lineasPorArchivo[archivo] = codigo.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('//'));
}

const veces = {};
Object.values(lineasPorArchivo).forEach((ls) => new Set(ls).forEach((l) => { veces[l] = (veces[l] || 0) + 1; }));
const duplicadas = Object.values(lineasPorArchivo).flat().filter((l) => l.length > 6 && veces[l] > 1).length;

console.log('Archivo          Líneas  Funciones  CC total  CC máxima');
for (const a of archivos) {
  const f = funciones.filter((x) => x.archivo === a);
  console.log(`${a.padEnd(16)} ${String(lineasPorArchivo[a].length).padStart(6)} ${String(f.length - 1).padStart(10)} ${String(f.reduce((s, x) => s + x.cc, 0)).padStart(9)} ${String(Math.max(...f.map((x) => x.cc))).padStart(10)}`);
}
console.log(`TOTAL: ${archivos.length} archivos, ${Object.values(lineasPorArchivo).flat().length} líneas, `
  + `CC total ${funciones.reduce((s, x) => s + x.cc, 0)}, CC máxima ${Math.max(...funciones.map((x) => x.cc))}, `
  + `líneas repetidas entre archivos ${duplicadas}`);
console.log(`Puntos de decisión ${funciones.reduce((s, x) => s + x.cc - 1, 0)}, unidades medidas ${funciones.length}, `
  + `CC media ${(funciones.reduce((s, x) => s + x.cc, 0) / funciones.length).toFixed(2)}`);

