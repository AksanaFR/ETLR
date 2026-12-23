# ETLR — Linhas de investigação relacional

**Ravena Bazzotti Minussi** · Pesquisadora independente

## Acervo histórico

A produção anteriormente publicada encontra-se integralmente preservada em [acervo-historico-2026/](acervo-historico-2026/), com as versões originais, seus arquivos de reprodução científica e seus avisos de direitos. Os endereços do portal público e os DOIs permanecem os mesmos. A raiz do repositório está reservada à próxima camada de organização científica.

[Direitos da AETLR-T² v0.9.1: All Rights Reserved](acervo-historico-2026/aetlr-t2/LICENCIAMENTO.md) · [Licenças das publicações anteriores e de materiais específicos](LICENSE)

[ORCID 0009-0002-5522-6982](https://orcid.org/0009-0002-5522-6982) · [Portal de publicações](https://aksanafr.github.io/ETLR/)

## A+ETLR — Agente Relacional

**[Da relação aprendida à próxima pergunta (PDF v0.5)](acervo-historico-2026/agente-relacional/AETLR-Fusao-Agente-Relacional-Manuscrito-v0.5.pdf) · [Página científica](https://aksanafr.github.io/ETLR/agente-relacional/) · [Direitos e avaliação científica](acervo-historico-2026/agente-relacional/LICENCIAMENTO.md)**

Ravena Bazzotti Minussi · Manuscrito para avaliação, não revisado por pares · 13 de dezembro de 2026 · 18 páginas.

Uma **linha experimental derivada da ETLR**, baseada na Fusão ETLR–AETLR. Este artigo não substitui a AETLR‑T²: investiga como uma relação aprendida pode transformar o procedimento de um agente local. O protótipo interpreta construções de português controlado, liga as relações às fontes e ao contexto, compõe procedimentos restritos e decide quando perguntar, concluir ou deixar o caso em aberto. O artigo explica o percurso com exemplos antes das equações.

- **Aprender e retomar:** em 24 pares sintéticos, dois históricos distintos mudaram a consequência da mesma resposta após reiniciar; 96 retornos foram verificados.
- **Planejar perguntas em conjunto:** 32 casos de XOR fecharam com duas consultas, sem perguntar pelo fato irrelevante. Com orçamento de uma consulta, ficaram em aberto.
- **Aprender a apresentar:** em bancada, o agente compôs uma ordem de explicação ausente do catálogo fixo, preservando conteúdo, fontes e incerteza. Uma busca convencional por todas as ordens empatou.

O núcleo foi testado localmente, sem LLM tomar as decisões. Os resultados são controlados e não demonstram compreensão geral ou superioridade universal. O PDF inclui método, controles e protocolo de avaliação. O código do agente e as memórias privadas não fazem parte desta publicação. **Todos os direitos reservados.** Esta versão não tem DOI.

**Como citar:** MINUSSI, Ravena Bazzotti. *Da relação aprendida à próxima pergunta: Um agente local de investigação baseado na Fusão A+ETLR*. Manuscrito v0.5, 13 dez. 2026. 18 p. Disponível na [página científica](https://aksanafr.github.io/ETLR/agente-relacional/).

**English:** *From a learned relation to the next question: a local investigation agent based on the A+ETLR Fusion.* A distinct ETLR research branch on relational acquisition, persistent procedures, bounded question planning and adaptive presentation in controlled tests. [Read the manuscript in Portuguese](acervo-historico-2026/agente-relacional/AETLR-Fusao-Agente-Relacional-Manuscrito-v0.5.pdf).

## AETLR-T² — Transformer de Segunda Ordem Relacional

**[Artigo consolidado v0.9.1 (PDF)](acervo-historico-2026/aetlr-t2/AETLR-T2-Artigo-Consolidado-v0.9.1.pdf) · [Página científica](https://aksanafr.github.io/ETLR/aetlr-t2/) · [Documentação científica](acervo-historico-2026/aetlr-t2/)**

Ravena Bazzotti Minussi · Preprint · 12 de dezembro de 2026 · 34 páginas · Colaboração instrumental: ChatGPT (OpenAI).

### Como a AETLR-T² funciona

A AETLR-T² investiga como um Transformer pode preservar o que aprendeu sobre um contexto sem reprocessar toda a conversa nem alterar os pesos do modelo de base. T¹ é o Transformer que realiza a tarefa; T² constitui e organiza a pré-memória. O artigo chama de Conhecimento a articulação funcional entre a memória pertinente e a realização atual.

- **Comprimir, endereçar e reinserir a memória na atenção:** A síntese agrega observações em quatro acumuladores; uma referência contextual explícita ajuda a selecionar o registro persistido. Um adaptador compartilhado de 513 parâmetros transforma a síntese em duas posições de chave e valor por camada. No Tiny de 5.120 parâmetros, a geração acertou 98,70% com pré-memória, 99,12% com contexto integral e 49,09% sem histórico, em 3.072 episódios. Os quatro bytes por contexto medem só o conteúdo comprimido, sem endereços, metadados ou adaptador.
- **Compor, preservar e revisar relações:** GEN, ARE e RETOMADA testam como guardar uma relação com sua origem, seu escopo e sua vigência, recuperá-la após reiniciar e usá-la como premissa de outra composição. Isso permite mudar o próximo encaminhamento sem reler todo o histórico. Se falta evidência ou há conflito, a bancada pode deixar a decisão pendente. Controles convencionais com informação equivalente igualaram resultados centrais.
- **Reabrir alternativas após feedback:** No Escopo III, rejeitar uma proposta reabre alternativas sem descartar o contexto que continua válido. Num cenário sintético com cache de 24 entradas, a política de retenção reduziu as recomposições em 75,3% frente à recência. A medida não é economia de tokens nem aceleração ponta a ponta.
- **Aprender o que guardar pela pós-leitura:** O Escopo IV compara o que muda ao retirar ou combinar fontes. A dupla fita histórica separa o efeito imediato do efeito que só aparece mais tarde. Em retomadas estruturadas, a prioridade adquirida acertou 48/48, empatando com uma regra que já recebia as dependências corretas.
- **Gerar a próxima investigação:** No ETLR Lab, uma relação resultante de um ciclo torna-se premissa do seguinte. No ensaio A/B, uma instância incorporou a evidência enviada pela outra e derivou a próxima pergunta. O roteiro fixou três mensagens e a parada; a pergunta seguinte não estava escrita no roteiro. Ela foi comunicada à supervisão, sem iniciar outra rodada.
- **Avaliar a realização em linguagem:** Os ensaios com Qwen local, de pesos congelados, distinguem localizar a fonte, ler seu valor e compor a consequência correta. Uma demonstração das consequências de dois caminhos elevou de 2/20 para 4/20 as decisões corretas nas duas ordens das alternativas, apenas quando a evidência já bastava. Isso não demonstra aprendizado dos pesos, diálogo autônomo ou melhoria geral de memória conversacional.

**O que muda na v0.9.1.** A revisão v0.9.1 explicita as condições da equação 42, distingue a invariância do operador da recuperação por similaridade e esclarece a revogação quando há mais de uma cadeia de suporte. Preserva o motor e os resultados da v0.9.

**Direitos da v0.9.1:** todos os direitos reservados. O PDF pode ser baixado para leitura e avaliação científica, conforme o [aviso de direitos](acervo-historico-2026/aetlr-t2/LICENCIAMENTO.md). Esta edição não concede licença aberta nem inclui o código de implementação do ETLR Lab, dados brutos ou pesos.

**Como citar:** MINUSSI, Ravena Bazzotti. *Transformer de Segunda Ordem Relacional — AETLR-T²: Uma arquitetura de memória contextual comprimida, endereçamento paramétrico e continuidade relacional em modelos Transformer*. Artigo consolidado v0.9.1, 12 dez. 2026. 34 p. A [v0.9 no Zenodo](https://doi.org/10.5281/zenodo.25132602) tem DOI próprio; esse DOI não identifica a retificação v0.9.1.

**Histórico:** [PDF v0.7](acervo-historico-2026/aetlr-t2/AETLR-T2-Artigo-Consolidado-v0.7.pdf) · [v0.3 e materiais históricos no Zenodo](https://zenodo.org/records/24991413).

**English:** AETLR-T² studies how contextual relations can be compressed, retrieved and integrated into attention without changing the base model's weights. Its experiments also test cross-session relational composition, scoped feedback, retrospective prioritization and bounded question generation. The results support feasibility in controlled settings, not general conversational improvement or autonomy. [Read the corrected preprint v0.9.1 (PDF)](acervo-historico-2026/aetlr-t2/AETLR-T2-Artigo-Consolidado-v0.9.1.pdf) · [Rights and permissions](acervo-historico-2026/aetlr-t2/LICENCIAMENTO.md).

## Chegou pelo artigo científico da AETLR?

Se você chegou a este repositório pela URL indicada no preprint **Álgebra Espaço–Tempo Lógico Relacional (AETLR), versão v7**, este é o ponto de entrada para consultar os materiais científicos públicos, os códigos de verificação, os dados e as instruções de reprodução.

**[Acessar a pasta AETLR](acervo-historico-2026/aetlr/) · [Experimentos e códigos públicos](acervo-historico-2026/aetlr/reproducibilidade/) · [Artigo v7 no Zenodo](https://doi.org/10.5281/zenodo.24977314)**

| Material para reprodução | Acesso à versão científica permanente | Execução |
|---|---|---|
| K₄ — SAT-01.3-CLOSE (R01): fechamento constitutivo, Tetriz, intervenções e reconstruções | [Código, dados e instruções](https://github.com/AksanaFR/ETLR/tree/f7bdaac7a49c293f2840dc573d2fd62b55e3b9b2/aetlr/reproducibilidade) | `node reproduzir.cjs` |
| K₁₀ — AETLR-K10-VERIFY-01: fechamento combinatório e controles negativos | [Código, resultados e instruções](https://github.com/AksanaFR/ETLR/tree/2884a69fcbb17b289f4e3a6f3ba428de06644e2b/aetlr/reproducibilidade/AETLR-K10-VERIFY-01) | `node verificar.cjs` |

Execute cada comando na raiz do respectivo pacote, seguindo seu README. A SAT-01.3-CLOSE preserva os registros experimentais originais; o verificador K₁₀ é uma verificação complementar posterior ao preprint. O material público é delimitado aos resultados disponibilizados para reprodução científica, não à totalidade do ambiente de investigação ou de suas implementações tecnológicas.

### Relação entre ETLR e AETLR

A **ETLR** constitui a base teórica, filosófica e ontológica da investigação relacional, consolidada no [Volume Pétreo I](https://doi.org/10.5281/zenodo.24891577). Investiga os fundamentos relacionais da existência mediante as perspectivas do Universo, do espaço, do indivíduo e da temporalidade.

A **AETLR** desenvolve a investigação lógico-matemática e generativa desses fundamentos, articulando álgebra, geometria, cálculo, lógica e combinatória. As duas linhas possuem publicações e identidades científicas próprias, embora compartilhem a mesma fundamentação investigativa. A base teórica da ETLR oferece o contexto conceitual; a verificação dos resultados formais da AETLR pode ser realizada diretamente a partir do artigo e dos pacotes públicos acima.

**For readers arriving from the AETLR preprint:** [public code and reproducibility materials](acervo-historico-2026/aetlr/reproducibilidade/). ETLR provides the theoretical, philosophical and ontological foundation; AETLR develops its logical-mathematical and generative investigation.

---

| **ETLR — Espaço · Tempo · Ligação · Relação** | **AETLR — Álgebra Espaço–Tempo Lógico Relacional** |
|---|---|
| Fundamentação filosófica e ontológica | Fundamentação lógico-matemática e generativa |
| Volume Pétreo I · 288 páginas | Preprint v7 |
| [Ler a obra](https://aksanafr.github.io/ETLR/volume-petreo-i/ETLR-Volume-Petreo-I.html) · [Zenodo](https://doi.org/10.5281/zenodo.24891577) | [Página científica própria](https://aksanafr.github.io/ETLR/aetlr/) · [Zenodo](https://doi.org/10.5281/zenodo.24977314) |

## AETLR — Álgebra Espaço–Tempo Lógico Relacional

[![DOI AETLR v7](https://zenodo.org/badge/DOI/10.5281/zenodo.24977314.svg)](https://doi.org/10.5281/zenodo.24977314)

**Uma investigação da gênese constitutiva da matemática a partir da totalidade espaço–indivíduo**

Ravena Bazzotti Minussi · Preprint de fundamentos · Versão v7 · Dezembro de 2026

A AETLR investiga a constituição e a transformação das organizações mediante relações, articulando álgebra, cálculo diferencial e integral, geometria, lógica e combinatória. Apresenta testemunhas de fechamento constitutivo K₄ e K₁₀, a composição Tetriz, a preservação genealógica e a emergência de diferenciação espacial mediante composição oscilatória.

A investigação distingue resultados matemáticos, interpretação ontológica e hipóteses de correspondência física. A amplificação da inteligência constitui um horizonte prospectivo, não uma tecnologia validada pelo preprint.

- [Acessar a publicação oficial v7](https://doi.org/10.5281/zenodo.24977314)
- [Página científica da AETLR](https://aksanafr.github.io/ETLR/aetlr/)
- [Histórico: artigo candidato v0.3 (PDF)](acervo-historico-2026/aetlr/AETLR-Artigo-Candidato-v0.3.pdf)

**Como citar:** MINUSSI, Ravena Bazzotti. *Álgebra Espaço–Tempo Lógico Relacional: Uma investigação da gênese constitutiva da matemática a partir da totalidade espaço–indivíduo*. Versão v7. Zenodo, 2026. DOI: https://doi.org/10.5281/zenodo.24977314.

### Reprodução científica — SAT-01.3-CLOSE (R01)

[Pacote científico versionado](https://github.com/AksanaFR/ETLR/tree/f7bdaac7a49c293f2840dc573d2fd62b55e3b9b2/aetlr/reproducibilidade) · [Laudo original](https://github.com/AksanaFR/ETLR/tree/f7bdaac7a49c293f2840dc573d2fd62b55e3b9b2/aetlr/reproducibilidade/AETLR-SAT-01.3-CLOSE/Laudo-constitutivo.md)

Para reproduzir os quatro registros R01, execute `node reproduzir.cjs` na raiz do pacote. O adaptador público foi testado com Node.js 22.16.0, preserva os scripts históricos e limita a auditoria à fonte combinatória distribuída. Foram confirmadas dez avaliações constitutivas, dezesseis planos mínimos e a identidade SHA-256 dos quatro registros. A auditoria dos outros 82 arquivos históricos não integra o pacote; motores e arquiteturas tecnológicas privadas não são publicados.

### Reprodução complementar — AETLR-K10-VERIFY-01

[Pacote K10 versionado](https://github.com/AksanaFR/ETLR/tree/2884a69fcbb17b289f4e3a6f3ba428de06644e2b/aetlr/reproducibilidade/AETLR-K10-VERIFY-01) · [Resultado JSON](https://github.com/AksanaFR/ETLR/blob/2884a69fcbb17b289f4e3a6f3ba428de06644e2b/aetlr/reproducibilidade/AETLR-K10-VERIFY-01/Resultado.json)

Verificação computacional posterior do Teorema 9.2 do preprint v7, sem alterar a SAT-01.3-CLOSE. Confirma nove emparelhamentos perfeitos, 45 parcerias, 45 contextos, 90 incidências, cobertura exclusiva das nove referências por indivíduo, cardinalidade mínima dez e a tabela progressiva para 1–10 participantes. Cinco controles negativos foram rejeitados. Duas execuções em Node.js 22.16.0 produziram saídas idênticas. Execute `node verificar.cjs` na raiz do pacote. Não demonstra emergência dinâmica ou constituição Tetriz de K10.

---

## ETLR — Espaço · Tempo · Ligação · Relação

### Programa independente e continuado de investigação em metafísica e ontologia relacional

[![DOI ETLR](https://zenodo.org/badge/DOI/10.5281/zenodo.24891577.svg)](https://doi.org/10.5281/zenodo.24891577)

*O Universo é nossa referência primordial. A relacionalidade é nossa questão. A continuidade é nossa jornada.*

## 1. O que é a ETLR?

A ETLR é um programa independente de investigação filosófica dedicado à compreensão das possíveis condições relacionais fundamentais da existência e de suas transformações através das diferentes manifestações da realidade.

Constituída mediante uma abordagem transdisciplinar, a investigação estabelece interlocuções entre metafísica, ontologia, física, matemática, biologia, ciências cognitivas, ciências sociais e sistemas complexos.

Seu propósito não é reduzir essas diferentes manifestações a um único mecanismo explicativo, mas investigar aquilo que pode permanecer reconhecível através de suas diferenciações, composições e transformações.

## 2. A questão fundamental

> Existe um fundamento ontológico relacional, comum às diferentes manifestações da realidade, cuja transformação e composição constituem novas individualidades, espacialidades, temporalidades e possibilidades de existência?

A essa questão associa-se outra, inseparável da primeira:

> Como esse fundamento permaneceria reconhecível através das próprias transformações que produzem a diversidade da realidade?

A genealogia das organizações constitui um caminho dessa investigação, não seu destino definitivo.

A ETLR procura compreender aquilo que as transformações relacionais podem revelar acerca da própria constituição da existência.

## 3. A obra fundacional

### ETLR — Volume Pétreo I

**Universo, Espaço, Indivíduo e Temporalidade**

Ravena Bazzotti Minussi · 2026

O Volume Pétreo I consolida o primeiro grande percurso investigativo da ETLR. A obra parte do Universo como referência primordial, particulariza as perspectivas da existência e retorna à origem mediante as aquisições produzidas ao longo de suas jornadas.

| Patrimônio editorial | Quantidade |
|---|---:|
| Páginas | 288 |
| Livros | 5 |
| Capítulos | 36 |
| Figuras editoriais | 86 |
| Inserções gráficas | 109 |
| Tabelas | 18 |
| Obras bibliográficas | 49 |

A publicação inclui prólogo, epílogo, pós-epílogo, modelos conceituais, representações matemáticas, exemplos científicos, glossário conceitual e índice de símbolos e notações.

### Acesso à obra

- [Portal oficial da ETLR](https://aksanafr.github.io/ETLR/)
- [Leitura integral no navegador](https://aksanafr.github.io/ETLR/volume-petreo-i/ETLR-Volume-Petreo-I.html)
- [PDF integral — edição digital escura](https://aksanafr.github.io/ETLR/volume-petreo-i/ETLR-Volume-Petreo-I.pdf)
- [Publicação acadêmica no Zenodo](https://doi.org/10.5281/zenodo.24891577)
- [Preservação documental no Internet Archive](https://archive.org/details/etlr-volume-petreo-i)

## 4. A jornada investigativa

### Livro I — Universo

A totalidade como referência primordial da investigação. A concepção do espaço-indivíduo primordial e a diferenciação investigativa das perspectivas espacial, individual e temporal.

### Livro II — Espaço

A investigação do domínio, da estrutura, da admissibilidade e das interfaces relacionais. A constituição e coexistência de diferentes espacialidades.

### Livro III — Indivíduo

A investigação da unidade, da constituição, da potencialidade, da funcionalidade, da autonomia e das capacidades de participação relacional.

### Livro IV — Temporalidade

A investigação das realizações, continuidades e transformações relacionais. A articulação de relações, a integração coletiva, as genealogias constitutivas e a emergência de novas possibilidades de existência.

### Livro V — O retorno à origem

A reconsideração do Universo mediante as aquisições produzidas pelas jornadas anteriores. A investigação dos co-universos, da reciprocidade constitutiva, do retorno generativo e da possível identificação da relacionalidade como fundamento ontológico.

## 5. Horizonte conceitual

Entre os principais objetos de investigação desenvolvidos pela ETLR encontram-se:

- Espaço-indivíduo primordial.
- Espacialidades relacionais.
- Individualidade e multiplicidade.
- Admissibilidade compartilhada.
- Potencialidade relacional.
- Funcionalidade e exercício.
- Integração e constituição coletiva.
- Abstração e representação.
- Sincronicidade, causalidade e continuidade.
- Paradoxo relacional Espaço–Indivíduo.
- Co-universos e autonomia relativa.
- Genealogia das transformações relacionais.
- Filiação e retorno generativo.
- Relacionalidade como possível fundamento ontológico.

Essas caracterizações constituem um patrimônio investigativo aberto à crítica, à particularização, à formalização e à revisão.

## 6. Metodologia e estatuto epistemológico

A ETLR distingue quatro dimensões fundamentais de seu desenvolvimento:

- Investigação filosófica e elaboração conceitual.
- Formulação de hipóteses investigativas.
- Construção e avaliação de representações formais.
- Confrontação com conhecimento e evidências científicas.

Uma correspondência estrutural entre fenômenos distintos não demonstra, isoladamente, a existência de um fundamento ontológico comum.

Da mesma forma, a consistência matemática de uma representação não estabelece necessariamente sua realização material.

A ETLR não se apresenta como uma teoria física unificada demonstrada, nem como uma explicação definitiva da existência. Constitui um programa investigativo cuja continuidade permanece aberta.

## 7. Investigação humano–IA

O desenvolvimento da ETLR incorpora metodologias de investigação assistida por inteligência artificial.

Ferramentas da OpenAI, incluindo ChatGPT e Codex, participaram dos processos de diálogo investigativo, elaboração textual e gráfica, formalização auxiliar, recuperação documental, apoio à verificação bibliográfica e composição editorial.

O processo investigativo conserva registros de proveniência, manifestações autorais, objeções, reformulações e decisões de homologação.

A inteligência artificial participa como instrumento de investigação e elaboração assistida, enquanto a orientação intelectual, as deliberações autorais e a responsabilidade pela publicação permanecem com a autora.

Essa metodologia também constitui uma dimensão de interesse investigativo: a transformação das possibilidades de produção, organização e continuidade do conhecimento mediante relações entre inteligência humana e artificial.

## 8. Continuidade do programa

O Volume Pétreo I constitui o fundamento conceitual da ETLR, não o encerramento de sua investigação.

Entre os horizontes de desenvolvimento encontram-se:

| Eixo | Horizonte investigativo |
|---|---|
| Fundamentação comparativa | Reconhecimento de antecedentes, convergências e divergências teóricas. |
| Formalização relacional | Investigação de estruturas matemáticas e linguagens relacionais multiescalares. |
| Motor ETLR | Desenvolvimento experimental de mecanismos computacionais de investigação relacional. |
| Interface ETLR | Exploração, representação e interação com estruturas relacionais. |
| Biblioteca de Experiências | Organização e preservação de modelos, experimentos e resultados. |
| Caderno científico-documental | Fundamentação especializada e recuperação genealógica da investigação. |
| Volumes especializados | Particularização e aprofundamento das aquisições conceituais. |

Esses horizontes representam linhas de continuidade investigativa, não resultados científicos previamente demonstrados.

## 9. Arquivo histórico e proveniência

A ETLR preserva sua genealogia documental.

As versões anteriores não são eliminadas pela constituição de novas edições. Permanecem disponíveis como testemunhos do desenvolvimento conceitual, metodológico e experimental.

O acervo histórico compreende:

- Candidata 1.0.
- Candidata 1.1.
- Volume EDIT-02 R4.
- Experimento ETLR-MO-02.

[Consultar o acervo histórico](https://aksanafr.github.io/ETLR/older_versions/)

Os caminhos públicos anteriores são preservados para garantir a continuidade das referências existentes.

## 10. Integridade da edição

| Propriedade | Identificação |
|---|---|
| Arquivo | ETLR-Volume-Petreo-I.pdf |
| Edição | Digital escura |
| Ano | 2026 |
| Idioma | Português brasileiro |
| Páginas | 288 |
| Tamanho | 3.826.856 bytes |
| DOI | 10.5281/zenodo.24891577 |

SHA-256 da edição disponibilizada no GitHub Pages:

`23fc2529be813476db61a94608ce40bfe23972640961d33f58c460987a7146bf`

## 11. Como citar

MINUSSI, Ravena Bazzotti. **ETLR — Volume Pétreo I: Universo, Espaço, Indivíduo e Temporalidade.** 2026. 288 p. DOI: https://doi.org/10.5281/zenodo.24891577.

## 12. Sobre a autora

Ravena Bazzotti Minussi é pesquisadora independente com trajetória acadêmica e profissional multidisciplinar, abrangendo ciências da saúde, Educação Física, Enfermagem, epidemiologia, desenvolvimento de software e estudos em Astrofísica na Universidade Federal do Rio Grande do Sul (UFRGS).

Idealizadora e autora da ETLR, dedica-se à investigação das possíveis condições relacionais da existência, suas transformações e suas manifestações através de diferentes domínios do conhecimento.

[Identificação acadêmica — ORCID](https://orcid.org/0009-0002-5522-6982)

## 13. Licenciamento — ETLR, AETLR e AETLR-T²

A **AETLR-T² v0.9.1** segue o [aviso específico de todos os direitos reservados](acervo-historico-2026/aetlr-t2/LICENCIAMENTO.md), não a licença Creative Commons das edições abaixo. Licenças e permissões anteriormente concedidas permanecem válidas nos seus próprios termos.

**© 2026 Ravena Bazzotti Minussi.**

Os textos autorais e as figuras originais das publicações públicas de ambas as linhas de investigação — ETLR e AETLR — são disponibilizados sob **Creative Commons Atribuição-NãoComercial-SemDerivações 4.0 Internacional (CC BY-NC-ND 4.0)**, na medida em que a autora detenha os direitos necessários.

| Material | Regime de licenciamento |
|---|---|
| ETLR — volumes, livros, artigos e figuras originais | CC BY-NC-ND 4.0 |
| AETLR — preprints, artigos, ensaios e figuras originais | CC BY-NC-ND 4.0 |
| Textos autorais de documentação científica pública | CC BY-NC-ND 4.0, observado o escopo do aviso |
| Software, scripts, verificadores e implementações | Licenças específicas; não abrangidos automaticamente pela licença de conteúdo |
| ETLR-MO-02 | PolyForm Noncommercial License 1.0.0, conforme sua licença própria |
| Dados brutos, auditorias, materiais privados e conteúdos de terceiros | Não abrangidos automaticamente pela licença de conteúdo |

A licença de conteúdo permite a redistribuição não comercial das obras licenciadas, com atribuição adequada, sem distribuição de versões derivadas. Permanecem preservados os direitos de citação e as demais exceções legais aplicáveis. Hipóteses, ideias, métodos e princípios matemáticos não recebem exclusividade por meio dessa licença.

O pacote de reprodução científica SAT-01.3-CLOSE permanece público para conferência dos resultados. A licença de conteúdo não constitui licença de software, e a publicação do pacote não altera as condições específicas de seus componentes nem disponibiliza arquiteturas tecnológicas privadas.

- [Aviso de licença do repositório](LICENSE)
- [Texto jurídico oficial CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/legalcode)
- [Resumo oficial em português](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.pt-br)
- [Licença específica do experimento ETLR-MO-02](acervo-historico-2026/experiments/ETLR-MO-02/LICENSE)

As condições específicas e os direitos validamente concedidos nas edições anteriores são preservados. Para usos adicionais que dependam de autorização, consultar a titular dos direitos.

---

## International Overview

**ETLR — Space, Time, Link and Relation**

ETLR is an independent and continuing philosophical research program dedicated to metaphysics, relational ontology and the transformation of relational structures across different domains of reality.

Its central question concerns the possible existence of a common relational ontological foundation whose transformations and compositions constitute new individuals, spatialities, temporalities and possibilities of existence.

The foundational monograph, *Volume Pétreo I: Universe, Space, Individual and Temporality*, develops this investigation through five books, 36 chapters and 288 pages.

The research integrates philosophical inquiry, mathematical representations and scientific knowledge while maintaining explicit distinctions between conceptual hypotheses, formal consistency and empirical evidence.

ETLR also incorporates human-directed, AI-assisted research methodologies, preserving intellectual responsibility, methodological transparency and documentary provenance.

The program remains open to academic dialogue, critical examination, comparative research, mathematical formalization and experimental development.

**Author:** Ravena Bazzotti Minussi

**Publication language:** Brazilian Portuguese

**AETLR-T² v0.9.1:** [All rights reserved](acervo-historico-2026/aetlr-t2/LICENCIAMENTO.md). **Content license for prior ETLR and AETLR works:** [CC BY-NC-ND 4.0](LICENSE). Software, third-party materials and other excluded resources are governed by their own terms.

**DOI:** https://doi.org/10.5281/zenodo.24891577

**ORCID:** https://orcid.org/0009-0002-5522-6982

**Official website:** https://aksanafr.github.io/ETLR/

---

*Ad continuum.*
etlr metaphysics relational-ontology philosophy philosophy-of-science complex-systems emergence relational-structures independent-research open-research ai-assisted-research human-ai-collaboration transdisciplinary-research mathematical-modeling
