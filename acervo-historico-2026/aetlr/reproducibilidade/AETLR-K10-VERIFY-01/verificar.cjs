'use strict';
// AETLR-K10-VERIFY-01 — verificação posterior do Teorema 9.2, preprint v7.
// Sem dependências externas. Não simula dinâmica nem executa Tetriz.
const assert = require('node:assert/strict');
const L = ['XX','XY','XZ','YX','YY','YZ','ZX','ZY','ZZ'];
const V = ['∞', ...Array.from({length:9},(_,i)=>i)];
const mod = x => ((x%9)+9)%9;
const edge = (a,b) => [V.indexOf(a),V.indexOf(b)].sort((x,y)=>x-y).join(':');
function pairs(vertices){return vertices.flatMap((a,i)=>vertices.slice(i+1).map(b=>[a,b]));}
const matchings = L.map((referencia,k)=>({k,referencia,pares:[['∞',k],...Array.from({length:4},(_,i)=>[mod(k+i+1),mod(k-i-1)])]}));
function verify(ms){
  assert.equal(ms.length,9);
  assert.deepEqual(new Set(ms.map(m=>m.k)),new Set(L.map((_,i)=>i)));
  assert.deepEqual(new Set(ms.map(m=>m.referencia)),new Set(L));
  const seen = new Map(); const refs = new Map(V.map(v=>[v,[]])); const partners = new Map(V.map(v=>[v,new Set()]));
  for(const {k,referencia,pares} of ms){
    assert.equal(referencia,L[k]); assert.equal(pares.length,5);
    assert.deepEqual(new Set(pares.flat()),new Set(V));
    assert.equal(pares.flat().length,new Set(pares.flat()).size);
    for(const [a,b] of pares){
      assert(V.includes(a)&&V.includes(b)&&a!==b);
      const id=edge(a,b); assert(!seen.has(id),'parceria repetida');
      // Conferência independente: 2^{-1} = 5 mod 9; aresta infinita tem k finito.
      const expected = a==='∞'?b:b==='∞'?a:mod(5*(a+b));
      assert.equal(k,expected,'aresta atribuída ao emparelhamento incorreto');
      seen.set(id,k); refs.get(a).push(referencia); refs.get(b).push(referencia);
      partners.get(a).add(b); partners.get(b).add(a);
    }
  }
  assert.deepEqual(new Set(seen.keys()),new Set(pairs(V).map(([a,b])=>edge(a,b))));
  for(const v of V){assert.equal(refs.get(v).length,9);assert.deepEqual(new Set(refs.get(v)),new Set(L));assert.equal(partners.get(v).size,9);}
  const incidencias=[...refs.values()].reduce((s,x)=>s+x.length,0);
  assert.equal(seen.size,45);assert.equal(incidencias,90);
  return {participantes:V.length,referencias_por_individuo:L.length,referencias_por_parceria:1,parceiros_por_individuo:9,parcerias:seen.size,contextos:seen.size,incidencias,disponibilidades_restantes:9*V.length-incidencias,cobertura:V.map(v=>({individuo:v,referencias:refs.get(v).slice().sort(),parceiros:partners.get(v).size}))};
}
const k10=verify(matchings);
// Tabela 1: subgrafos completos induzidos, preservando as cores do K10.
const tabela=Array.from({length:10},(_,i)=>{
  const N=i+1, subset=new Set(V.slice(0,N));
  const edges=matchings.flatMap(m=>m.pares.filter(([a,b])=>subset.has(a)&&subset.has(b)));
  const R=edges.length,C=2*R,D=9*N-C;
  assert.equal(R,N*(N-1)/2);assert.equal(C,N*(N-1));assert.equal(D,N*(10-N));
  assert.equal(D===0,N===10);
  return {N,R,C,D,limite_referencias_por_individuo:N-1,fechamento_completo_possivel:N===10};
});
// Comparação com a testemunha transversal publicada na seção 9.1.
const C=[['XX','YY','ZZ'],['XY','YZ','ZX'],['XZ','YX','ZY']];
const K4=[['A','B',0],['C','D',0],['A','C',1],['B','D',1],['A','D',2],['B','C',2]];
const v4=['A','B','C','D'];const refs4=new Map(v4.map(v=>[v,[]]));
for(const c of C){assert.equal(new Set(c.map(x=>x[0])).size,3);assert.equal(new Set(c.map(x=>x[1])).size,3);}
assert.deepEqual(new Set(K4.map(([a,b])=>[a,b].sort().join(''))),new Set(pairs(v4).map(p=>p.join(''))));
for(const [a,b,k] of K4){refs4.get(a).push(...C[k]);refs4.get(b).push(...C[k]);}
for(const v of v4){assert.equal(refs4.get(v).length,9);assert.deepEqual(new Set(refs4.get(v)),new Set(L));}
const k4={participantes:4,referencias_por_individuo:9,referencias_por_parceria:3,parceiros_por_individuo:3,parcerias:K4.length,contextos:K4.length*3,incidencias:K4.length*6,disponibilidades_restantes:0};
assert.equal(k4.contextos,18);assert.equal(k4.incidencias,36);
// Controles negativos do verificador, não intervenções constitutivas históricas.
const controles=[];
function negative(nome,mutate){const ms=structuredClone(matchings);mutate(ms);assert.throws(()=>verify(ms),assert.AssertionError);controles.push({nome,rejeitado:true});}
negative('remover emparelhamento',ms=>ms.pop());
negative('repetir referencia',ms=>{ms[1].referencia=ms[0].referencia;});
negative('remover parceria',ms=>ms[0].pares.pop());
negative('duplicar parceria',ms=>{ms[0].pares[1]=ms[0].pares[0];});
negative('trocar emparelhamentos mantendo cobertura interna',ms=>{[ms[0].pares,ms[1].pares]=[ms[1].pares,ms[0].pares];});
const {cobertura,...resumo10}=k10;
const result={id:'AETLR-K10-VERIFY-01',artigo:'10.5281/zenodo.24977314',versao_artigo:'v7',estatuto:'Verificação computacional posterior da construção publicada; sem simulações dinâmicas.',resultado:'APROVADO',comparacao:{K4:k4,K10:resumo10},emparelhamentos:matchings,cobertura,tabela_progressiva:tabela,controles_negativos:controles,cardinalidade_minima:{K4:4,K10:10,justificativa:'Com um parceiro distinto por referência e nove referências, N-1 >= 9; K10 realiza a cota. Para K4, três referências por parceria exigem N-1 >= 3.'}};
console.log(JSON.stringify(result,null,2));
