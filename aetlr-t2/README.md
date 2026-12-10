# AETLR-T² — Transformer de Segunda Ordem Relacional

**Ravena Bazzotti Minussi** · colaboração instrumental: ChatGPT (OpenAI).

[Artigo consolidado v0.7 (PDF)](AETLR-T2-Artigo-Consolidado-v0.7.pdf) · [Versão anterior v0.3 no Zenodo](https://zenodo.org/records/24991413) · [Página científica](https://aksanafr.github.io/ETLR/aetlr-t2/) · [ORCID](https://orcid.org/0009-0002-5522-6982)

## Artigo consolidado v0.7

**10 de dezembro de 2026 · 27 páginas · Preprint não revisado por pares.**

O artigo consolidado reúne fundamentação matemática, arquitetura, encoder, TINY-01, GEN-01/02, QWEN-01, ARE, RETOMADA e Escopo III (feedback). TINY-01 atingiu 98,70% com pré-memória, 99,12% com contexto integral e 49,09% sem contexto (3.072 episódios). Os controles com informação equivalente igualaram resultados centrais. Não há demonstração de superioridade geral, aquisição semântica autônoma ou economia de tokens em conversas reais.

**Como citar:** MINUSSI, Ravena Bazzotti. *Transformer de Segunda Ordem Relacional — AETLR-T²: Uma arquitetura de memória contextual comprimida, endereçamento paramétrico e continuidade relacional em modelos Transformer*. Artigo consolidado v0.7, 10 dez. 2026. 27 p.

SHA-256 do PDF: `547ef74d3908230cd1cc8cb96070016d14d429c05dcbce44181b1ca362dfcd37`.

## Materiais científicos — versão anterior v0.3

O depósito Zenodo indicado pela autora é a referência para baixar o manuscrito consolidado v0.3, o LaTeX, o pacote de reprodução e a auditoria. Este diretório disponibiliza o artigo v0.7 e indexa os materiais de reprodução da v0.3; não espelha os pacotes experimentais privados. A disponibilidade e identidade dos arquivos do depósito não puderam ser conferidas nesta sessão; confirme-as no registro.

A cópia local do pacote v0.3 teve as 25 entradas de seu manifesto verificadas. O SHA-256 dessa cópia (não necessariamente o do arquivo publicado no Zenodo) é `838f8172ce54fcbae5e271b5a2c0b403fff8099fd6cc78437b5071b1c947593d`. O PDF interno e um PDF avulso local divergiram; use o manuscrito efetivamente depositado, conferindo-o com o manifesto do pacote.

## Arquitetura

T¹: realização paramétrica; T²: constituição e compressão da pré-memória; Conhecimento: articulação funcional da memória com a resolução. A implementação experimental usa síntese relacional, endereçamento por projeções internas e integração de chaves e valores. A composição genealógica sensível à ordem é uma extensão não implementada na TINY-01.

## Evidências registradas

| Protocolo | Precisão | Escopo |
|---|---:|---|
| T²-09-R1 | 93,71% | Recuperação com representação latente |
| INT-01 | 98,67% | Duas posições internas sem propagação; dependência reconstruída |
| ADDR-01 | 98,19% | Seleção entre oito memórias com referência explícita |
| TINY-01 | 98,70% | Geração autorregressiva controlada, 3.032/3.072 |

TINY-01: contexto integral 99,12%; contexto retirado 49,09%. Quatro bytes representam apenas os acumuladores, não o custo total da memória. Não se demonstrou superioridade geral, conversação livre nem vantagem exclusiva da projeção.

## Reprodução do pacote consolidado v0.3

Extraia o pacote obtido no depósito. Confira seu manifesto interno antes de executar, por exemplo `sha256sum -c SHA256SUMS.txt` no diretório extraído. Trabalhe sobre uma cópia: scripts podem sobrescrever resultados.

- `manuscrito/`: PDF e fonte LaTeX.
- `reproducibilidade/AETLR-T2-09-R1.zip`: auditoria algébrica e recuperação contextual.
- `reproducibilidade/AETLR-T2-TINY-01.zip`: protótipo, modelos treinados, memórias, demonstração e resultados.
- `reproducibilidade/INT-ADDR-reconciliacao/`: integração, endereçamento, registros e dependências reconciliadas.
- `suplemento_TINY-01/`: nota técnica suplementar.

No diretório INT-ADDR-reconciliacao:

```sh
python variacao.py 901
python variacao.py 902
python variacao.py 903
python enderecamento.py
```

Ambiente registrado: Python 3.13.5, PyTorch 2.10.0+cpu e NumPy 2.3.5. A auditoria v0.3 registra a reconstrução de `experimento_int.py`, a reexecução das três sementes INT/ADDR e a exclusão de quatro métricas secundárias sem protocolo recuperado. Compare com os JSONs de `historico/`. Para a TINY-01, extraia o respectivo ZIP e execute `python demo.py --list`; consulte o README original para reproduzir o treinamento. A reproducibilidade exata em outros ambientes não é garantida.

## Resultados de continuidade e feedback (v0.7)

| Ensaio | Resultado delimitado |
|---|---|
| ARE-R01 | 72/72 em seleção/constituição; 24/24 em decomposição, com empate dos controles lexical e exaustivo nessa última tarefa |
| RETOMADA-08 | 48/48 variantes e 24/24 pares; controle equivalente empatou |
| RETOMADA-09 | 48/48 resolúveis com verificação e 24/24 pendências; controle ativo empatou |
| FEEDBACK-01 | 60/60 após recarga em todos os braços |
| FEEDBACK-02 | 75,3% menos recomposições no cenário sintético mais favorável frente a LRU; política não exclusiva da T² |

A aquisição linguística no Qwen congelado permanece insuficiente. Os experimentos não constituem um sistema conversacional único de ponta a ponta. Os pacotes citados no artigo não são apresentados como já disponíveis publicamente.

## Licenças e continuidade

[Escopo das licenças](LICENCIAMENTO.md). As obras anteriores permanecem inalteradas. O artigo v0.7 relata GEN, QWEN, ARE, RETOMADA e FEEDBACK, além dos resultados negativos. O runtime local e a integração completa em linguagem natural não foram homologados. O DOI da v0.3 não é atribuído à v0.7.

*Ad Continuum.*
