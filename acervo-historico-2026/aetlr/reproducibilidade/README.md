# AETLR — Reprodução científica SAT-01.3-CLOSE (R01)

**Ravena Bazzotti Minussi · Preprint v7 · Dezembro de 2026**

Artigo: [Álgebra Espaço–Tempo Lógico Relacional](https://doi.org/10.5281/zenodo.24977314).

Este pacote público preserva a fonte combinatória original, os scripts históricos, o laudo e os registros R01 da testemunha `I1/K4/CLOSE-01`. Permite reproduzir as intervenções constitutivas da seção 11.2 (tabela 2) e verificar a composição Tetriz na classe K₄. Não inclui motores de investigação, arquiteturas tecnológicas ou os demais 82 arquivos históricos.

## Executar

Requer Node.js; o laudo histórico especifica 24.22.3. O adaptador público foi testado em Node.js 22.16.0, sem dependências externas ou instalação de pacotes. Na raiz deste diretório:

```sh
node reproduzir.cjs
```

Opcionalmente, indique um diretório de saída **novo**, que não exista:

```sh
node reproduzir.cjs minha-reconstrucao
```

O adaptador confere a fonte e os registros publicados contra o manifesto histórico. Cria uma cópia temporária do construtor, alterando exclusivamente `selos()` para auditar o único arquivo histórico de entrada efetivamente distribuído. O verificador original é executado sem alterações. Os scripts históricos e registros publicados não são sobrescritos. Os quatro arquivos formais reconstruídos devem coincidir byte por byte com os hashes R01.

## Material publicado

- [Laudo constitutivo original](AETLR-SAT-01.3-CLOSE/Laudo-constitutivo.md).
- [Fonte combinatória original](AETLR-SAT-01.3/registros/combinatoria.json).
- [Construtor histórico](AETLR-SAT-01.3-CLOSE/fechamento.cjs) e [verificador histórico](AETLR-SAT-01.3-CLOSE/verificar.cjs).
- [Testemunha](AETLR-SAT-01.3-CLOSE/registros-r01/Testemunha.json), [intervenções e reparos](AETLR-SAT-01.3-CLOSE/registros-r01/Intervencoes.json), [I₁ constituído](AETLR-SAT-01.3-CLOSE/registros-r01/I1-constitutivo.json) e [conclusões](AETLR-SAT-01.3-CLOSE/registros-r01/Conclusoes.json).
- [Manifesto histórico](AETLR-SAT-01.3-CLOSE/registros-r01/Manifesto.json) e [resultado histórico](AETLR-SAT-01.3-CLOSE/Verificacao.json): registram a auditoria original de 83 arquivos; não alegam que os 83 arquivos estejam disponíveis neste pacote.

## Resultado esperado

4 indivíduos, 12 referências direcionais, 36 derivadas, 18 contextos, 36 incidências; dez avaliações constitutivas e dezesseis planos mínimos conferidos na família original de seis atribuições. A saída pública registra um arquivo de entrada preservado, não 83. A auditoria histórica completa não é reproduzida aqui.

A existência formal da composição na classe declarada é distinta da emergência espontânea pela dinâmica e do exercício funcional, que permanecem indeterminado e não avaliado, respectivamente. Não há simulações novas. Este pacote não resolve a questão de admissibilidade futura por genealogias distintas da seção 11.3.

## Referência

MINUSSI, Ravena Bazzotti. *Álgebra Espaço–Tempo Lógico Relacional: Uma investigação da gênese constitutiva da matemática a partir da totalidade espaço–indivíduo*. v7, 2026. DOI: https://doi.org/10.5281/zenodo.24977314.
