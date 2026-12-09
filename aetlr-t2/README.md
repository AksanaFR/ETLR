# AETLR-T² — Transformer de Segunda Ordem Relacional

**Ravena Bazzotti Minussi** · colaboração instrumental: ChatGPT (OpenAI).

[Publicação Zenodo](https://zenodo.org/records/24991413) · [DOI informado](https://doi.org/10.5281/zenodo.24991413) · [Página científica](https://aksanafr.github.io/ETLR/aetlr-t2/) · [ORCID](https://orcid.org/0009-0002-5522-6982)

## Materiais científicos

O depósito Zenodo indicado pela autora é a referência para baixar o manuscrito consolidado v0.3, o LaTeX, o pacote de reprodução e a auditoria. Este diretório é um índice científico, não um espelho dos binários. A disponibilidade e identidade dos arquivos do depósito não puderam ser conferidas nesta sessão; confirme-as no registro.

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

## Licenças e continuidade

[Escopo das licenças](LICENCIAMENTO.md). As obras anteriores permanecem inalteradas. GEN-01 (historicidade), QWEN (linguagem natural) e LOCAL (runtime) não são resultados demonstrados neste depósito.

*Ad Continuum.*
