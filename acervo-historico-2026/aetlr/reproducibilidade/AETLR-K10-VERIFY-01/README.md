# AETLR-K10-VERIFY-01 — Reprodução combinatória do K₁₀

**Ravena Bazzotti Minussi · AETLR v7 · 8 de dezembro de 2026**

Complemento computacional posterior à publicação do [preprint v7](https://doi.org/10.5281/zenodo.24977314). Não é um registro histórico recuperado nem altera a SAT-01.3-CLOSE. Fonte matemática: seção 9.2, Teorema 9.2, equações (48)–(55) e tabela 1; comparação com seções 9.1 e 9.3.

## Reprodução

Requer Node.js (testado em 22.16.0); não há dependências externas. Na raiz deste pacote:

```sh
node verificar.cjs
```

A saída JSON determinística deve corresponder a `Resultado.json`. Pode ser gravada em um arquivo novo, sem sobrescrever os registros fornecidos. O manifesto `SHA256SUMS.txt` identifica os três arquivos da entrega.

## Método e resultados

Construção de nove emparelhamentos perfeitos em V = {∞} ∪ Z₉, com Mₖ = {{∞, k}} ∪ {{k+j, k−j}: j=1,2,3,4}, módulo 9. Cada emparelhamento recebe uma referência distinta na ordem XX, XY, XZ, YX, YY, YZ, ZX, ZY, ZZ. A atribuição de rótulos é uma escolha explícita de representação. A verificação de cada aresta finita usa independentemente k = 5(a+b) mod 9; a aresta {∞,a} tem k=a.

- 9 emparelhamentos perfeitos de 5 pares; 45 parcerias distintas, 45 contextos e 90 incidências.
- Cada indivíduo possui 9 parceiros distintos e realiza cada referência uma única vez, sem disponibilidades restantes.
- Cardinalidade mínima 10 no regime de uma referência exclusiva por parceria: N−1 ≥ 9; a construção atinge a cota.
- Tabela 1: contagem explícita em subgrafos completos induzidos de 1 a 10 participantes, confrontada com R(N)=N(N−1)/2, C(N)=N(N−1), D(N)=N(10−N).
- Comparação com a testemunha K₄ da seção 9.1: 6 parcerias, 18 contextos, 36 incidências, cobertura exclusiva das 9 referências por participante. Não reexecuta as intervenções históricas da SAT-01.3-CLOSE.
- Cinco controles negativos rejeitados pelo verificador: emparelhamento ausente, referência repetida, parceria ausente, parceria repetida e troca de emparelhamentos que viola a atribuição modular. O último verifica a construção específica, não a impossibilidade de outra fatoração válida.

## Estatuto

Verifica a realização combinatória publicada e a cardinalidade mínima dentro das condições declaradas, não a emergência espontânea, a dinâmica física ou a constituição Tetriz de uma nova individualidade K₁₀. Nenhum experimento dinâmico adicional. Não inclui o Motor ETLR nem arquiteturas privadas.

## Licenciamento

O conteúdo textual segue a licença geral de conteúdo do repositório (CC BY-NC-ND 4.0). O script é disponibilizado para reprodução científica; a licença de conteúdo não se aplica automaticamente a software. Este complemento não modifica as licenças anteriores nem concede licença geral de software.
