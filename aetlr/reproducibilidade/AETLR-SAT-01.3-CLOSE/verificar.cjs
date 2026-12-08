const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');

const dir = path.resolve(process.argv[2] ?? path.join(__dirname, 'registros-r01'));
const raiz = path.join(__dirname, '..');
const ler = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const hash = x => createHash('sha256').update(x).digest('hex');
const manifesto = ler('Manifesto.json');
assert.deepEqual(manifesto.antes, manifesto.depois);
for (const [arquivo, esperado] of Object.entries(manifesto.antes)) {
  assert.equal(hash(fs.readFileSync(path.join(raiz, arquivo))), esperado, arquivo);
}
for (const [arquivo, esperado] of Object.entries(manifesto.arquivos)) {
  assert.equal(hash(fs.readFileSync(path.join(dir, arquivo))), esperado, arquivo);
}
assert.equal(hash(fs.readFileSync(path.join(__dirname, 'fechamento.cjs'))), manifesto.fonteImplementacao);
const original = ler('Testemunha.json');
const I1 = ler('I1-constitutivo.json');
const intervencoes = ler('Intervencoes.json');
const fonte = JSON.parse(fs.readFileSync(path.join(raiz, 'AETLR-SAT-01.3/registros/combinatoria.json'), 'utf8'));
const individuos = original.acervo.individuos;
const ids = individuos.map(i => i.id);
assert.deepEqual(ids, ['A', 'B', 'C', 'D']);
assert.equal(individuos.flatMap(i => i.direcionais).length, 12);
const derivadas = individuos.flatMap(i => i.derivadas);
assert.equal(derivadas.length, 36);
assert.equal(new Set(derivadas.map(r => r.id)).size, 36);
assert.equal(original.contextos.length, 18);
const mapaOrigem = new Map(derivadas.map(r => [r.id, r]));
for (const i of individuos) {
  assert.equal(i.grau, 0);
  assert.equal(i.derivadas.length, 9);
  for (const r of i.derivadas) {
    assert.ok(i.direcionais.some(d => d.id === r.fundamento));
    assert.ok(i.direcionais.some(d => d.id === r.indiceDirecional));
    assert.equal(r.individuo, i.id);
  }
}

function conferir(o) {
  const referencias = Object.fromEntries(o.ativos.map(id => [id, []]));
  const adj = Object.fromEntries(o.ativos.map(id => [id, new Set()]));
  const parcerias = new Map();
  let reciproca = true, genealogia = true;
  for (const c of o.contextos) {
    reciproca &&= c.incidencias.length === 2 &&
      c.parceria.every(id => c.incidencias.filter(i => i.individuo === id).length === 1);
    const chave = c.parceria.join('');
    if (!parcerias.has(chave)) parcerias.set(chave, []);
    parcerias.get(chave).push(c.rotulo);
    for (const i of c.incidencias) {
      const r = mapaOrigem.get(i.referencia);
      genealogia &&= Boolean(r && r.individuo === i.individuo &&
        r.rotulo === c.rotulo && r.fundamento === i.origemDirecional &&
        c.parceria.includes(i.individuo) && o.ativos.includes(i.individuo));
      if (referencias[i.individuo]) referencias[i.individuo].push(i.referencia);
    }
    for (const a of c.parceria) for (const b of c.parceria) {
      if (a !== b && adj[a] && adj[b]) adj[a].add(b);
    }
  }
  const grupos = Object.fromEntries(o.ativos.map(id => [id, id]));
  for (const a of o.ativos) for (const b of adj[a]) {
    const antigo = grupos[b], novo = grupos[a];
    for (const id of o.ativos) if (grupos[id] === antigo) grupos[id] = novo;
  }
  const cobertura = o.ativos.map(id => new Set(referencias[id]).size);
  const unica = o.ativos.every(id => referencias[id].length === new Set(referencias[id]).size);
  const triadas = [...parcerias.values()].every(labels => labels.length === 3 &&
    new Set(labels).size === 3 && new Set(labels.map(r => r[0])).size === 3 &&
    new Set(labels.map(r => r[1])).size === 3);
  const classe = o.ativos.length === 4 && unica && triadas &&
    new Set(o.contextos.map(c => c.id)).size === o.contextos.length;
  const componentes = new Set(Object.values(grupos)).size;
  const simultanea = o.contextos.length > 0 && o.contextos.every(c => c.estadoConstitutivo === o.estado);
  return {
    cobertura, componentes, fechado: classe && cobertura.every(n => n === 9) &&
      componentes === 1 && simultanea && reciproca && genealogia
  };
}

assert.equal(conferir(original).fechado, true);
assert.notEqual(I1.id, 'E1/K4');
assert.ok(!ids.includes(I1.id));
assert.equal(I1.grau, 1);
assert.deepEqual(I1.acervoPreservado, original.acervo);
assert.deepEqual(I1.E1.contextos, original.contextos);
assert.deepEqual(I1.E1.suportesI0, ids);
assert.deepEqual(I1.constituicao.I0, ids);
assert.deepEqual(I1.constituicao.E0, individuos.map(i => i.espacialidade));
assert.equal(I1.incorporacao.length, 18);
assert.equal(new Set(original.contextos.flatMap(c => c.incidencias.map(i => i.id))).size, 36);
for (const rel of I1.incorporacao) {
  const c = original.contextos.find(c => c.id === rel.contexto);
  assert.deepEqual(rel.incidenciasPreservadas, c.incidencias.map(i => i.id));
  assert.equal(rel.papelConstitutivo, 'relacao_interna_de_' + I1.id);
}
const correspondencia = Object.fromEntries(individuos.map(i => [i.origem.idAnterior, i.id]));
function alvoDaFonte(edges) {
  return edges.flatMap(e => e.refs.map(r => {
    const par = e.par.map(id => correspondencia[id]);
    const id = 'E1/K4/' + par.join('') + '/' + r;
    const c = original.contextos.find(c => c.id === id);
    return c ?? {
      id, parceria: par, estadoConstitutivo: 's0', rotulo: r,
      incidencias: par.map(p => ({ id: 'inc/' + par.join('') + '/' + r + '/' + p,
        individuo: p, referencia: p + '@' + r, origemDirecional: p + ':' + r[0] }))
    };
  }));
}
let reparos = 0;
for (const caso of intervencoes) {
  const resultado = conferir(caso.estado);
  assert.equal(resultado.fechado, caso.avaliacao.fechado, caso.nome);
  assert.deepEqual(resultado.cobertura, caso.avaliacao.cobertura.map(c => c.distintas));
  assert.equal(resultado.componentes, caso.avaliacao.componentes.length);
  assert.deepEqual(caso.estado.acervo, original.acervo);
  const minimos = fonte.atribuicoesK4.map(edges => {
    const alvo = alvoDaFonte(edges);
    const novos = alvo.filter(c => !caso.estado.contextos.some(x => x.id === c.id)).length;
    const excluidos = caso.estado.contextos.filter(c => !alvo.some(x => x.id === c.id)).length;
    const alterados = alvo.filter(c => caso.estado.contextos.some(x => x.id === c.id &&
      JSON.stringify(x) !== JSON.stringify(c))).length;
    return novos + excluidos + alterados;
  });
  for (const plano of caso.reconstrucaoNaFamiliaOriginal) {
    assert.equal(plano.edicoesContextuais, Math.min(...minimos));
    const alvo = alvoDaFonte(fonte.atribuicoesK4[plano.atribuicao]);
    const mapa = new Map(caso.estado.contextos.map(c => [c.id, c]));
    plano.retirar.forEach(id => mapa.delete(id));
    for (const id of [...plano.restaurar, ...plano.corrigirContextos]) {
      mapa.set(id, alvo.find(c => c.id === id));
    }
    const reconstruido = { ...caso.estado, ativos: [...caso.estado.ativos, ...plano.individuosRestaurados],
      contextos: [...mapa.values()] };
    assert.equal(conferir(reconstruido).fechado, true, caso.nome);
    reparos++;
  }
}
assert.deepEqual(intervencoes.filter(c => c.avaliacao.fechado).map(c => c.nome),
  ['original', 'permutacao_global_C1_C2']);
const retiradas = intervencoes.find(c => c.nome === 'retirada_individuo_D');
assert.deepEqual(retiradas.avaliacao.cobertura.map(c => c.distintas), [6, 6, 6]);
// Mesmo permitindo reutilização entre parcerias, duas trincas têm união ≤6.
for (const a of fonte.transversais) for (const b of fonte.transversais) {
  assert.ok(new Set([...a, ...b]).size <= 6);
}
const resultado = {
  verificacao: 'aprovada', I1: I1.id, classe: 'testemunha_combinatoria_K4',
  individuosI0: 4, referenciasDirecionais: 12, referenciasDerivadas: 36,
  contextosE1: 18, incidencias: 36, casosVerificados: intervencoes.length,
  planosMinimosReconstrutivosConferidos: reparos,
  arquivosPreservados: Object.keys(manifesto.antes).length,
  simulacoesAdicionais: 0, A: 'realizavel_formalmente', B: 'indeterminado', C: 'nao_avaliado'
};
if (process.argv[3]) fs.writeFileSync(path.resolve(process.argv[3]),
  JSON.stringify(resultado, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify(resultado, null, 2));
