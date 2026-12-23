# AETLR-T² — Transformer de Segunda Ordem Relacional

**Ravena Bazzotti Minussi** · colaboração instrumental: ChatGPT (OpenAI).

[Artigo consolidado v0.9.1 (PDF)](AETLR-T2-Artigo-Consolidado-v0.9.1.pdf) · [v0.9 no Zenodo](https://doi.org/10.5281/zenodo.25132602) · [Página científica](https://aksanafr.github.io/ETLR/aetlr-t2/) · [ORCID](https://orcid.org/0009-0002-5522-6982)

## Artigo consolidado v0.9.1

**12 de dezembro de 2026 · 34 páginas · Preprint não revisado por pares.**

### Como a AETLR-T² funciona

A AETLR-T² investiga como um Transformer pode preservar o que aprendeu sobre um contexto sem reprocessar toda a conversa nem alterar os pesos do modelo de base. T¹ é o Transformer que realiza a tarefa; T² constitui e organiza a pré-memória. O artigo chama de Conhecimento a articulação funcional entre a memória pertinente e a realização atual.

- **Comprimir, endereçar e reinserir a memória na atenção:** A síntese agrega observações em quatro acumuladores; uma referência contextual explícita ajuda a selecionar o registro persistido. Um adaptador compartilhado de 513 parâmetros transforma a síntese em duas posições de chave e valor por camada. No Tiny de 5.120 parâmetros, a geração acertou 98,70% com pré-memória, 99,12% com contexto integral e 49,09% sem histórico, em 3.072 episódios. Os quatro bytes por contexto medem só o conteúdo comprimido, sem endereços, metadados ou adaptador.
- **Compor, preservar e revisar relações:** GEN, ARE e RETOMADA testam como guardar uma relação com sua origem, seu escopo e sua vigência, recuperá-la após reiniciar e usá-la como premissa de outra composição. Isso permite mudar o próximo encaminhamento sem reler todo o histórico. Se falta evidência ou há conflito, a bancada pode deixar a decisão pendente. Controles convencionais com informação equivalente igualaram resultados centrais.
- **Reabrir alternativas após feedback:** No Escopo III, rejeitar uma proposta reabre alternativas sem descartar o contexto que continua válido. Num cenário sintético com cache de 24 entradas, a política de retenção reduziu as recomposições em 75,3% frente à recência. A medida não é economia de tokens nem aceleração ponta a ponta.
- **Aprender o que guardar pela pós-leitura:** O Escopo IV compara o que muda ao retirar ou combinar fontes. A dupla fita histórica separa o efeito imediato do efeito que só aparece mais tarde. Em retomadas estruturadas, a prioridade adquirida acertou 48/48, empatando com uma regra que já recebia as dependências corretas.
- **Gerar a próxima investigação:** No ETLR Lab, uma relação resultante de um ciclo torna-se premissa do seguinte. No ensaio A/B, uma instância incorporou a evidência enviada pela outra e derivou a próxima pergunta. O roteiro fixou três mensagens e a parada; a pergunta seguinte não estava escrita no roteiro. Ela foi comunicada à supervisão, sem iniciar outra rodada.
- **Avaliar a realização em linguagem:** Os ensaios com Qwen local, de pesos congelados, distinguem localizar a fonte, ler seu valor e compor a consequência correta. Uma demonstração das consequências de dois caminhos elevou de 2/20 para 4/20 as decisões corretas nas duas ordens das alternativas, apenas quando a evidência já bastava. Isso não demonstra aprendizado dos pesos, diálogo autônomo ou melhoria geral de memória conversacional.

**Retificação.** A v0.9.1 retifica condições da fundamentação matemática sem alterar o motor, os protocolos ou os resultados: domínio binário completo e uniforme na equação 42; distinção entre invariância exterior e endereçamento por cosseno; e vigência de conclusões com uma ou mais cadeias de suporte independentes. Os ensaios sustentam continuidade relacional em domínios controlados, sem demonstrar autonomia, melhoria geral em conversas ou economia global de tokens.

**Como citar:** MINUSSI, Ravena Bazzotti. *Transformer de Segunda Ordem Relacional — AETLR-T²: Uma arquitetura de memória contextual comprimida, endereçamento paramétrico e continuidade relacional em modelos Transformer*. Artigo consolidado v0.9.1, 12 dez. 2026. 34 p. O DOI da v0.9 não identifica esta retificação.

SHA-256 do PDF: `90d3ebdccf00d2a344029dc14ee0d89cb35d267fbe2e07b9292d31bae5eee697`.

**Histórico:** [PDF v0.7](AETLR-T2-Artigo-Consolidado-v0.7.pdf) · [v0.9 no Zenodo](https://doi.org/10.5281/zenodo.25132602).

**English:** AETLR-T² studies how contextual relations can be compressed, retrieved and integrated into attention without changing the base model's weights. Its experiments also test cross-session relational composition, scoped feedback, retrospective prioritization and bounded question generation. The results support feasibility in controlled settings, not general conversational improvement or autonomy.

## Materiais científicos — versão anterior v0.3

O depósito Zenodo indicado pela autora é a referência para baixar o manuscrito consolidado v0.3, o LaTeX, o pacote de reprodução e a auditoria. Este diretório disponibiliza o PDF v0.9.1, preserva o PDF v0.7 e indica os materiais históricos da v0.3. Não espelha pacotes experimentais privados. Consulte o registro de cada versão para conferir os arquivos e as permissões correspondentes.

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

## Resultados complementares de continuidade e feedback

| Ensaio | Resultado delimitado |
|---|---|
| ARE-R01 | 72/72 em seleção/constituição; 24/24 em decomposição, com empate dos controles lexical e exaustivo nessa última tarefa |
| RETOMADA-08 | 48/48 variantes e 24/24 pares; controle equivalente empatou |
| RETOMADA-09 | 48/48 resolúveis com verificação e 24/24 pendências; controle ativo empatou |
| FEEDBACK-01 | 60/60 após recarga em todos os braços |
| FEEDBACK-02 | 75,3% menos recomposições no cenário sintético mais favorável frente a LRU; política não exclusiva da T² |

A aquisição linguística no Qwen congelado permanece insuficiente. Os experimentos não constituem um sistema conversacional único de ponta a ponta. Os pacotes citados no artigo não são apresentados como já disponíveis publicamente.

## Licenças e continuidade

**Copyright © 2026 Ravena Bazzotti Minussi. Todos os direitos reservados / All rights reserved.** A v0.9.1 pode ser baixada para leitura e avaliação científica nos termos do [aviso de direitos](LICENCIAMENTO.md). Não inclui código do motor, dados brutos ou pesos. As obras e licenças anteriores permanecem inalteradas.

*Ad Continuum.*
