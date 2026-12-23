const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const raiz = path.join(__dirname, '..');
const eixos = ['X', 'Y', 'Z'];
const rotulos = eixos.flatMap(x => eixos.map(y => x + y));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const clone = x => JSON.parse(JSON.stringify(x));
const ids = ['A', 'B', 'C', 'D'];
const nomesAnteriores = { A: 'A1', B: 'A2', C: 'B1', D: 'B2' };

function selos() {
  const percorrer = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(item => {
    const arquivo = path.join(dir, item.name);
    return item.isDirectory() ? percorrer(arquivo) : [arquivo];
  });
  const pastas = fs.readdirSync(raiz).filter(n => /^AETLR-SAT-01\./.test(n) && n !== path.basename(__dirname));
  const arquivos = [path.join(raiz, 'AETLR-Artigo-Candidato-v0.2.md'),
    ...pastas.flatMap(n => percorrer(path.join(raiz, n)))];
  return Object.fromEntries(arquivos.sort().map(f =>
    [path.relative(raiz, f).split(path.sep).join('/'), hash(fs.readFileSync(f))]));
}

function contexto(a, b, rotulo) {
  return {
    id: 'E1/K4/' + a + b + '/' + rotulo,
    parceria: [a, b],
    estadoConstitutivo: 's0',
    rotulo,
    incidencias: [a, b].map(dono => ({
      id: 'inc/' + a + b + '/' + rotulo + '/' + dono,
      individuo: dono,
      referencia: dono + '@' + rotulo,
      origemDirecional: dono + ':' + rotulo[0]
    }))
  };
}

function avaliar(organizacao) {
  const ativos = organizacao.ativos;
  const porPessoa = new Map(ativos.map(id => [id, []]));
  const parcerias = new Map();
  let reciproca = true;
  let genealogia = true;
  const referencia = new Map(organizacao.acervo.individuos.flatMap(i => i.derivadas.map(r => [r.id, r])));
  for (const c of organizacao.contextos) {
    const chave = c.parceria.join('');
    if (!parcerias.has(chave)) parcerias.set(chave, []);
    parcerias.get(chave).push(c.rotulo);
    reciproca &&= c.incidencias.length === 2 &&
      c.incidencias.map(i => i.individuo).sort().join('') === [...c.parceria].sort().join('');
    for (const i of c.incidencias) {
      const origem = referencia.get(i.referencia);
      genealogia &&= Boolean(origem && origem.individuo === i.individuo &&
        origem.fundamento === i.origemDirecional && c.rotulo === origem.rotulo &&
        c.parceria.includes(i.individuo) && porPessoa.has(i.individuo));
      if (porPessoa.has(i.individuo)) porPessoa.get(i.individuo).push(i.referencia);
    }
  }
  const cobertura = [...porPessoa].map(([id, refs]) => ({
    individuo: id, distintas: new Set(refs).size, incidencias: refs.length,
    referencias: [...new Set(refs)].sort()
  }));
  const simultanea = organizacao.contextos.length > 0 &&
    organizacao.contextos.every(c => c.estadoConstitutivo === organizacao.estado);
  const visitados = new Set();
  const componentes = [];
  for (const id of ativos) {
    if (visitados.has(id)) continue;
    const membros = [id];
    visitados.add(id);
    for (const membro of membros) {
      for (const c of organizacao.contextos.filter(c => c.parceria.includes(membro))) {
        for (const outro of c.parceria) {
          if (ativos.includes(outro) && !visitados.has(outro)) {
            visitados.add(outro);
            membros.push(outro);
          }
        }
      }
    }
    componentes.push(membros);
  }
  const parceriaTres = [...parcerias.values()].every(refs => refs.length === 3 &&
    new Set(refs).size === 3 && new Set(refs.map(r => r[0])).size === 3 &&
    new Set(refs.map(r => r[1])).size === 3);
  const unica = cobertura.every(c => c.incidencias === c.distintas);
  const integral = ativos.length > 0 && cobertura.every(c => c.distintas === 9);
  const identidadeContextos = new Set(organizacao.contextos.map(c => c.id)).size === organizacao.contextos.length;
  const naClasse = ativos.length === 4 && parceriaTres && unica && identidadeContextos;
  const integrada = componentes.length === 1;
  return {
    cobertura, contextos: organizacao.contextos.length,
    incidencias: organizacao.contextos.reduce((n, c) => n + c.incidencias.length, 0),
    referenciasCobertas: cobertura.reduce((n, c) => n + c.distintas, 0),
    parcerias: parcerias.size, componentes, simultanea, reciproca, genealogia,
    unica, integral, naClasse, integrada,
    fechado: naClasse && integral && integrada && simultanea && reciproca && genealogia
  };
}

function construir(acervo, edges) {
  const contextos = edges.flatMap(e => e.refs.map(r => contexto(...e.par, r)));
  return { estado: 's0', ativos: [...ids], acervo, contextos };
}

function tetriz(organizacao, id) {
  const certificado = avaliar(organizacao);
  if (!certificado.fechado) return null;
  // A inclusão preserva os objetos inferiores por identidade e conteúdo.
  return {
    id, tipo: 'individualidade_composta_candidata', grau: 1,
    constituicao: {
      I0: organizacao.ativos,
      E0: organizacao.acervo.individuos.map(i => i.espacialidade),
      E1: 'E1/K4'
    },
    E1: { id: 'E1/K4', grau: 1, suportesI0: organizacao.ativos,
      contextos: organizacao.contextos },
    acervoPreservado: organizacao.acervo,
    incorporacao: organizacao.contextos.map(c => ({
      contexto: c.id, papelAnterior: 'relacao_externa_entre_I0',
      papelConstitutivo: 'relacao_interna_de_' + id,
      incidenciasPreservadas: c.incidencias.map(i => i.id)
    })),
    genealogia: { fonte: 'AETLR-SAT-01.3/registros/combinatoria.json',
      testemunha: 'atribuicoesK4[0]', estado: organizacao.estado },
    certificado, potencialidadeFuncional: 'nao_especificada', exercicioFuncional: 'nao_avaliado'
  };
}

function executar(dir) {
  const antes = selos();
  const fonte = JSON.parse(fs.readFileSync(path.join(raiz, 'AETLR-SAT-01.3/registros/combinatoria.json'), 'utf8'));
  const traduzir = id => ids.find(x => nomesAnteriores[x] === id);
  const atribuicoes = fonte.atribuicoesK4.map(edges => edges.map(e => ({
    par: e.par.map(traduzir), refs: e.refs
  })));
  const acervo = {
    individuos: ids.map(id => ({
      id, grau: 0, origem: { testemunha: 'K4_diferenciado', idAnterior: nomesAnteriores[id],
        estatuto: 'constituinte_do_controle_matematico' },
      espacialidade: 'E0/' + id,
      direcionais: eixos.map(eixo => ({ id: id + ':' + eixo, eixo, individuo: id, grau: 0 })),
      derivadas: rotulos.map(r => ({ id: id + '@' + r, rotulo: r, individuo: id,
        fundamento: id + ':' + r[0], indiceDirecional: id + ':' + r[1] }))
    }))
  };
  const original = construir(acervo, atribuicoes[0]);
  const cenarios = [];
  function intervir(nome, alterar) {
    const estado = clone(original);
    alterar(estado);
    const avaliacao = avaliar(estado);
    const alvos = atribuicoes.map((edges, i) => {
      const alvo = construir(acervo, edges);
      const atuais = new Set(estado.contextos.map(c => c.id));
      const desejados = new Set(alvo.contextos.map(c => c.id));
      const restaurar = alvo.contextos.filter(c => !atuais.has(c.id)).map(c => c.id);
      const retirar = estado.contextos.filter(c => !desejados.has(c.id)).map(c => c.id);
      const corrigirContextos = alvo.contextos.filter(c => {
        const existente = estado.contextos.find(x => x.id === c.id);
        return existente && JSON.stringify(existente) !== JSON.stringify(c);
      }).map(c => c.id);
      const individuosRestaurados = ids.filter(id => !estado.ativos.includes(id));
      return { atribuicao: i, restaurar, retirar, corrigirContextos, individuosRestaurados,
        edicoesContextuais: restaurar.length + retirar.length + corrigirContextos.length };
    });
    const menor = Math.min(...alvos.map(a => a.edicoesContextuais));
    cenarios.push({ nome, estado, avaliacao,
      reconstrucaoNaFamiliaOriginal: alvos.filter(a => a.edicoesContextuais === menor) });
  }
  intervir('original', () => {});
  intervir('retirada_contexto_AB_XX', o => { o.contextos = o.contextos.filter(c => c.id !== 'E1/K4/AB/XX'); });
  intervir('retirada_parceria_AB', o => { o.contextos = o.contextos.filter(c => c.parceria.join('') !== 'AB'); });
  intervir('retirada_individuo_D', o => {
    o.ativos = o.ativos.filter(id => id !== 'D');
    o.contextos = o.contextos.filter(c => !c.parceria.includes('D'));
  });
  intervir('substituicao_AB_C1_por_C2', o => {
    o.contextos = [...o.contextos.filter(c => c.parceria.join('') !== 'AB'),
      ...fonte.conjuntos[1].map(r => contexto('A', 'B', r))];
  });
  intervir('permutacao_global_C1_C2', o => {
    o.contextos = construir(acervo, atribuicoes[2]).contextos;
  });
  intervir('separacao_AB_CD', o => {
    o.contextos = o.contextos.filter(c => ['AB', 'CD'].includes(c.parceria.join('')));
  });
  intervir('separacao_com_cobertura_integral', o => {
    o.contextos = [['A', 'B'], ['C', 'D']].flatMap(p => rotulos.map(r => contexto(...p, r)));
  });
  intervir('mesmos_contextos_tempos_distintos', o => {
    o.contextos.forEach((c, i) => { c.estadoConstitutivo = 's' + i; });
  });
  intervir('retirada_incidencia_de_origem', o => { o.contextos[0].incidencias.pop(); });
  const I1 = tetriz(original, 'I1/K4/CLOSE-01');
  fs.mkdirSync(dir);
  const escrever = (f, obj) => fs.writeFileSync(path.join(dir, f), JSON.stringify(obj, null, 2) + '\n', { flag: 'wx' });
  escrever('Testemunha.json', original);
  escrever('I1-constitutivo.json', I1);
  escrever('Intervencoes.json', cenarios);
  escrever('Conclusoes.json', {
    A: 'existencia_formal_demonstrada_na_classe_candidata',
    B: 'emergencia_dinamica_nao_demonstrada', C: 'exercicio_funcional_nao_avaliado',
    classe: { individuos: 4, referenciasPorIndividuo: 9, referenciasPorParceria: 3,
      uso: 'unico_por_referencia_no_mesmo_estado', integracao: 'conectividade_do_grafo_de_individuos',
      compatibilidade: 'incidencia_combinatoria_sem_obstrucao_adicional' },
    indiceCandidato: { cobertura: [9, 9, 9, 9], parcerias: 6, contextos: 18, incidencias: 36,
      componentes: 1, simultanea: true, reciproca: true, genealogiaPreservada: true },
    correcaoTres: 'Duas parcerias de tres referencias no mesmo estado cobrem no maximo seis referencias distintas, mesmo com uso nao exclusivo.'
  });
  const depois = selos();
  if (JSON.stringify(antes) !== JSON.stringify(depois)) throw new Error('O acervo anterior mudou');
  escrever('Manifesto.json', {
    antes, depois, fonteImplementacao: hash(fs.readFileSync(__filename)),
    arquivos: Object.fromEntries(fs.readdirSync(dir).map(f => [f, hash(fs.readFileSync(path.join(dir, f)))]))
  });
  console.log(JSON.stringify({ I1: I1.id, fechado: I1.certificado.fechado,
    intervencoes: cenarios.length, arquivosPreservados: Object.keys(antes).length }));
}

if (require.main === module) executar(path.resolve(process.argv[2] ?? path.join(__dirname, 'registros-r01')));
module.exports = { avaliar, tetriz, selos };
