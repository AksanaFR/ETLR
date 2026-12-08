// Adaptador público R01 — preserva os scripts históricos sem alterá-los.
// A única alteração executada em cópia temporária reduz a auditoria de
// preservação ao arquivo de entrada efetivamente distribuído.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const root = __dirname;
const sat = 'AETLR-SAT-01.3-CLOSE';
const input = 'AETLR-SAT-01.3/registros/combinatoria.json';
const orig = path.join(root, sat);
const ref = path.join(orig, 'registros-r01');
const hash = p => createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const manifest = read(path.join(ref, 'Manifesto.json'));
assert.deepEqual(manifest.antes, manifest.depois);
assert.equal(Object.keys(manifest.antes).length, 83);
assert.equal(hash(path.join(root, input)), manifest.antes[input], 'fonte combinatória');
assert.equal(hash(path.join(orig, 'fechamento.cjs')), manifest.fonteImplementacao, 'construtor histórico');
assert.equal(hash(path.join(orig, 'verificar.cjs')), '46e69250596ed77e57830b8922d442c1b70e12defe4bee373fa5f5c99abc53f1', 'verificador histórico');
const expected = ['Conclusoes.json', 'I1-constitutivo.json', 'Intervencoes.json', 'Testemunha.json'];
assert.deepEqual(Object.keys(manifest.arquivos).sort(), expected);
for (const f of expected) assert.equal(hash(path.join(ref, f)), manifest.arquivos[f], f);
const dest = process.argv[2] ? path.resolve(process.argv[2]) : fs.mkdtempSync(path.join(os.tmpdir(), 'aetlr-r01-'));
if (process.argv[2]) fs.mkdirSync(dest, { recursive: false });
const work = path.join(dest, sat);
fs.mkdirSync(work);
fs.mkdirSync(path.dirname(path.join(dest, input)), { recursive: true });
fs.copyFileSync(path.join(root, input), path.join(dest, input));
const originalCode = fs.readFileSync(path.join(orig, 'fechamento.cjs'), 'utf8');
const a = originalCode.indexOf('function selos() {');
const b = originalCode.indexOf('\nfunction contexto(', a);
assert.ok(a >= 0 && b > a, 'localização da auditoria histórica');
const adapted = originalCode.slice(0, a) +
  "function selos() {\n  const fonte = 'AETLR-SAT-01.3/registros/combinatoria.json';\n  return { [fonte]: hash(fs.readFileSync(path.join(raiz, fonte))) };\n}\n" +
  originalCode.slice(b);
const constructor = path.join(work, 'fechamento.cjs');
const verifier = path.join(work, 'verificar.cjs');
fs.writeFileSync(constructor, adapted, { flag: 'wx' });
fs.copyFileSync(path.join(orig, 'verificar.cjs'), verifier);
const out = path.join(work, 'reconstrucao');
execFileSync(process.execPath, [constructor, out], { stdio: 'inherit' });
const result = path.join(work, 'Verificacao-publica.json');
execFileSync(process.execPath, [verifier, out, result], { stdio: 'inherit' });
const v = read(result);
assert.equal(v.verificacao, 'aprovada');
assert.equal(v.casosVerificados, 10);
assert.equal(v.planosMinimosReconstrutivosConferidos, 16);
assert.equal(v.arquivosPreservados, 1);
for (const f of expected) assert.equal(hash(path.join(out, f)), manifest.arquivos[f], f + ': reprodução');
assert.equal(hash(path.join(dest, input)), manifest.antes[input]);
assert.equal(hash(path.join(root, input)), manifest.antes[input]);
console.table(read(path.join(out, 'Intervencoes.json')).map(c => ({
  caso: c.nome, cobertura: c.avaliacao.cobertura.map(x => x.distintas).join(','),
  contextos: c.avaliacao.contextos, incidencias: c.avaliacao.incidencias,
  componentes: c.avaliacao.componentes.length, fechado: c.avaliacao.fechado
})));
console.log('Reprodução aprovada: quatro registros R01 idênticos (SHA-256).');
console.log('Escopo: um arquivo de entrada auditado; os outros 82 arquivos históricos não são distribuídos nem reavaliados.');
console.log('Saída: ' + dest);
