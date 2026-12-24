---
content_id: torno-artigo-pt-20261224-otif-entregas
intent_id: buyer-otif-on-time-in-full-calculation-definitions-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'OTIF no sistema: fórmula conjunta ou produto, data de referência, janela, completude, unidade de medida, evento de chegada, causas, exclusões, versão da regra, conciliação com o cliente e critérios de aceite'
h1: 'OTIF: como calcular entregas no prazo e completas e testar no sistema'
seo_title: 'Cálculo do OTIF no sistema: regras e aceite | Torno'
seo_description: 'OTIF no sistema: escolha a fórmula, a data que vale, a janela e a unidade de medida, concilie com o cliente e teste o cálculo antes do aceite.'
summary: 'Roteiro para logística, comercial e TI definirem o cálculo do OTIF antes de contratar ou aceitar um sistema: contagem conjunta ou multiplicação, data solicitada e prometida, janela, completude, pedido, linha ou caixa, evento de chegada, causas, exclusões, mês fechado, conciliação com o cliente, permissões e testes com resultado conhecido.'
primary_question: Que regras a empresa precisa escrever para o sistema calcular o OTIF, e como provar no aceite que a conta está certa?
proposed_path: /blog/otif-calculo-entregas-prazo-completas-sistema-aceite/
canonical_url: https://tornostudio.com/blog/otif-calculo-entregas-prazo-completas-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: Logística, comercial, atendimento e TI de indústrias e distribuidoras que entregam a outras empresas.
buyer_stage: Especificação, contratação e aceite do sistema ou painel que calcula o OTIF.
scope: Fórmula conjunta e por multiplicação; data solicitada, prometida e reagendada; janela e antecipação; tolerância, corte, substituição, saldo, avaria e recusa; pedido, linha e caixa; evento de chegada; motivos e exclusões; versão da regra e mês fechado; conciliação com o cliente; permissões e trilha; exemplo fictício; aceite.
not_scope: Meta ou referência universal de OTIF; regra vigente de varejista específico; multas contratuais; definição oficial do SCOR; parecer fiscal ou jurídico; roteirização; captura do comprovante; escolha ou comparação de software.
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-24T11:23:40Z'
reviewer: null
reviewed_at: null
verified_at: null
release_approved_by: null
release_approved_at: null
release_approval_evidence: null
first_published_at: null
last_substantive_update_at: null
evidence_of_publication: null
indexation_observation: null
translation_of: null
translation_status: Sem versão EN.
internal_links:
  - path: https://tornostudio.com/blog/oee-sistema-calculo-definicoes-aceite/
    reason: Trata as definições do OEE na fábrica; aqui as definições da entrega ao cliente.
  - path: https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/
    reason: Trata a prova da entrega e os eventos fiscais; aqui qual horário entra no cálculo.
  - path: https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/
    reason: Trata falta, corte e substituição no armazém; aqui o efeito deles no indicador.
  - path: https://tornostudio.com/blog/roteirizacao-entregas-rotas-sistema-aceite/
    reason: Trata janela e rota planejada; aqui a janela usada para medir o prazo.
  - path: https://tornostudio.com/blog/agendamento-docas-recebimento-sistema-aceite/
    reason: Trata a doca de quem recebe; aqui o reagendamento por falta de vaga no cliente.
  - path: https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/
    reason: Trata divergência entre painel e ERP; aqui a ponte entre o OTIF da empresa e o do cliente.
  - path: https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/
    reason: Trata a devolução após a entrega; aqui se ela altera um mês fechado.
  - path: https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/
    reason: Trata datas, fusos e cortes; aqui os limites da janela de entrega.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Trata a matriz geral de perfis; aqui quem altera promessa, motivo e regra.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo do registro; aqui os eventos que mudam o OTIF.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a ficha do indicador em regras e testes.
claims_and_sources:
  - classification: FATO
    claim: 'A FM2S define o OTIF pela contagem conjunta: pedidos no prazo e completos divididos pelos pedidos analisados.'
    reference: https://www.fm2s.com.br/blog/otif
    entity: 'FM2S, consultoria e ensino'
    source_date: '2026-01-29'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Data da atualização; publicação em 27/05/2025. Fonte de ensino, sem força de norma.'
  - classification: FATO
    claim: 'Afirmação de fornecedor: a TranspNet usa a contagem conjunta, com 200 entregas, 184 no prazo, 190 completas e 176 nas duas condições, ou 88%, e distingue esse resultado de 87,4% por multiplicação.'
    reference: https://www.transp.net/blog/posts/otif-transportadora-como-medir-entregas/
    entity: 'TranspNet, fornecedora de TMS'
    source_date: 'SEM DADO'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Data ambígua na página: 16/11/2026 visível e 16/12/2026 nos metadados. Exemplo da fornecedora; contas refeitas pela Torno.'
  - classification: FATO
    claim: 'Afirmação de fornecedor: a Omie calcula o OTIF por multiplicação, 0,95 × 0,87 = 82,65%.'
    reference: https://www.omie.com.br/blog/otif-indicador-chave-da-gestao-logistica/
    entity: 'Omie, fornecedora de ERP'
    source_date: '2024-06-06'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. A fórmula escrita na página não combina bem com o próprio exemplo; usada só a conta do exemplo.'
  - classification: FATO
    claim: 'Afirmação de fornecedor: a Senior multiplica prazo e completude e mostra avaria reduzindo a completude.'
    reference: https://www.senior.com.br/blog/otif
    entity: 'Senior, fornecedora de ERP e TMS'
    source_date: '2025-03-06'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Exemplo didático de fornecedor; não representa padrão.'
  - classification: FATO
    claim: 'A MundoLogística publica as duas fórmulas na mesma matéria; a de multiplicação é atribuída à Bsoft.'
    reference: https://mundologistica.com.br/noticias/otif-desafio-lideres-avanca-transporte-de-cargas
    entity: 'MundoLogística, imprensa setorial'
    source_date: '2026-04-16'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Pesquisas citadas na matéria não foram usadas, porque os originais não foram abertos.'
  - classification: FATO
    claim: 'A APQC calcula o pedido perfeito multiplicando componentes: 0,98 × 0,97 × 0,99 × 0,82 = 77,16%.'
    reference: https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/perfect-order-performance
    entity: 'APQC, entidade de benchmarking'
    source_date: 'SEM DADO'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Pedido perfeito é indicador parente do OTIF, com outros componentes.'
  - classification: FATO
    claim: 'Proposta McKinsey e Trading Partner Alliance: quantidade em caixas entregue até a data solicitada, em percentual da quantidade pedida; 79% dos participantes preferiram caixa e 67% a data solicitada; prazo até o fim do dia de trabalho, com um dia de antecipação; chegada ao destino como evento; sem vaga, a referência passa para a data real da entrega postergada; excesso desconsiderado.'
    reference: https://www.mckinsey.com/capabilities/operations/our-insights/defining-on-time-in-full-in-the-consumer-sector
    entity: 'McKinsey e Trading Partner Alliance'
    source_date: '2019-06-13'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Base de 24 varejistas e fabricantes norte-americanos. É proposta, sem força de norma, e não consenso sobre a janela. O cálculo proposto não faz concessão para avaria no recebimento; esse trecho não sustenta regra no artigo.'
  - classification: FATO
    claim: 'Material de exemplo hospedado pela ASCM lista métricas de prazo separadas pela data solicitada e pela data de compromisso com o cliente.'
    reference: https://www.ascm.org/globalassets/ascm_website_assets/docs/2026-scormark-dashboard-example-deliverables.pdf
    entity: 'ASCM'
    source_date: 'SEM DADO'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. O nome do arquivo cita 2026, o rodapé cita 2025 e a PwC. O material não traz fórmula. O texto oficial do SCOR não foi lido; o artigo não atribui a ele uma definição de OTIF.'
  - classification: FATO
    claim: 'A documentação do Oracle Fusion Analytics 25R4 traz métricas por linha e por pedido, versões pela data solicitada e uma contagem de linha perfeita que usa datas de expedição e exige ausência de devolução.'
    reference: https://docs.oracle.com/en/cloud/saas/analytics/25r4/fascm/order-management-subject-area-metric-details.html
    entity: 'Oracle, documentação de produto'
    source_date: 'SEM DADO'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Versão 25R4. Exemplo de modelagem; a página lida não traz métrica chamada OTIF. A leitura sobre mudança retroativa é da Torno.'
  - classification: FATO
    claim: 'Afirmação de fornecedor: segundo a SPS Commerce, a completude da Walmart é medida em caixas, com quantidade original em pedido gerado por sistema e ajustada em pedido manual.'
    reference: https://www.spscommerce.com/community/articles/walmart-otif-metrics
    entity: 'SPS Commerce, fornecedora'
    source_date: '2024-02-05'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Nenhum documento oficial atual da Walmart foi aberto. Não apresentar como regra vigente da varejista.'
  - classification: FATO
    claim: 'Dissertação sobre um caso de entrega ao consumidor mede o prazo só sobre pedidos entregues e reconhece que a métrica não capta os não entregues.'
    reference: https://run.unl.pt/server/api/core/bitstreams/9c622a12-2758-401f-995f-17e7a1750063/content
    entity: 'Ravaioli, Universidade Nova de Lisboa'
    source_date: '2019-01-04'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Páginas 7 e 24 na leitura feita. A métrica é de prazo pela data prometida; o texto não usa o termo OTIF. Trabalho acadêmico de um caso, sem alcance geral.'
  - classification: FATO
    claim: 'O evento 110130 da NF-e, Comprovante de Entrega, tem campo de data e hora da entrega.'
    reference: https://blog.tecnospeed.com.br/nota-tecnica-2021-001-da-nf-e/
    entity: 'Tecnospeed, reprodução da NT 2021.001'
    source_date: '2022-07-13'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Fornecedora de software fiscal. A página cita o campo em regras de validação, sem defini-lo. Modificada em 21/08/2024. A nota técnica oficial não abriu no portal da NF-e. Vigência de versões posteriores não verificada.'
  - classification: FATO
    claim: 'NT 2023.005, evento 110192: insucesso na entrega com data e hora da tentativa e motivos recebedor não encontrado, recusa, endereço inexistente e outros; registro facultativo.'
    reference: https://inventti.com.br/wp-content/uploads/2024/05/NT2023.005_v1.02.pdf
    entity: 'Nota Técnica 2023.005 v1.02, cópia da Inventti'
    source_date: '2024-04'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Reaberto na revisão de 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Cópia em site de terceiro. O documento oficial não abriu no portal da NF-e. Versões posteriores não verificadas.'
  - classification: FATO
    claim: 'No evento 110180, Comprovante de Entrega do CT-e, o campo dhEntrega é a data e hora da conclusão da entrega.'
    reference: https://www.cte.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=8EkgHcpFoPE%3D
    entity: 'Nota Técnica 2019.001 v1.00, Portal do CT-e'
    source_date: '2019-05'
    checked_at: '2026-12-24T11:25:07Z'
    limit: 'Aberto na revisão de 24/12/2026 com ferramenta que extrai e resume, de cópia guardada. A capa traz maio de 2019 e a tabela de versões, maio de 2018. Versões posteriores não verificadas.'
  - classification: HIPÓTESE
    claim: A Distribuidora Exemplo, a Rede Exemplo, os pedidos A a F, as datas, os horários, as quantidades, a regra versão 1, os limites e os testes são modelo editorial.
    reference: 'Modelo editorial; contas conferidas em Python em 24/12/2026. Pela primeira promessa: pedidos 3/5 = 60,0%; linhas 4 + 4 + 0 + 10 + 1 = 19/22 = 86,4%; caixas 100 + 480 + 0 + 300 + 50 = 930/1.000 = 93,0%; prazo 4/5 = 80% e completude 4/5 = 80%, produto 64,0%, limites do conjunto 60% a 80%. Cenário com as duas falhas no mesmo pedido: 4/5 = 80,0%, produto 64,0%. Pela data solicitada: pedidos 2/5 = 40,0%; caixas 100 + 480 + 300 = 880/1.000 = 88,0%. Pela última promessa: 4/5 = 80,0%. Descarga como evento: 2/5 = 40,0%. Base após corte, 480/480 no pedido B: 4/5 = 80,0%. Sem o pedido C: 3/4 = 75,0%, com 1/5 = 20% excluído. Com o pedido F: pedidos 3/6 = 50,0%; linhas 19/24 = 79,2%; caixas 930/1.040 = 89,4%. Ponte: 60,0 − 20,0 + 48,0 = 88,0; caminho inverso 60,0 + 33,0 − 5,0 = 88,0. Excesso: (10 + 8)/20 = 90%. TranspNet: 176/200 = 88,0%; 92% × 95% = 87,4%; 200 − 184 − 190 + 176 = 2; limites 87% a 92%.'
    entity: Torno
    limit: Não representam cliente, sistema entregue nem resultado real. Cinco ou seis pedidos servem para conferir a conta à mão e exageram o efeito de cada regra no percentual.
---

*Leitura estimada: 14 minutos.*

**OTIF, de *on time in full*, é o percentual de entregas que chegaram no prazo e completas. A decisão central é contar, entrega por entrega, quantas cumpriram as duas condições, com data, janela, quantidade e unidade de medida escritas antes.**

**Antes do aceite, peça três provas:** cinco pedidos com resultado conhecido, uma promessa alterada pela própria empresa e um pedido vencido que nunca chegou.

Sem essas regras, o mesmo mês pode mostrar 60% ou 93%, e as duas contas fecham. Este roteiro serve para quem vai contratar, configurar ou aceitar o cálculo do OTIF em um sistema. As recomendações são minhas. A empresa, os pedidos e os números do exemplo são inventados.

## O exemplo: cinco pedidos de novembro

A **Distribuidora Exemplo** atende a **Rede Exemplo**. Cinco pedidos entregues em novembro de 2026 acompanham o artigo até o fim.

| Pedido | Data solicitada | Primeira promessa | Chegada | Linhas completas | Caixas entregues |
|---|---|---|---|---|---|
| A | 10/11 | 10/11 | 10/11, 09:10 | 4 de 4 | 100 de 100 |
| B | 11/11 | 11/11 | 11/11, 08:40 | 4 de 5 | 480 de 500 |
| C | 12/11 | 12/11 | 13/11, 10:05 | 2 de 2 | 50 de 50 |
| D | 17/11 | 17/11 | 17/11, 11:50 | 10 de 10 | 300 de 300 |
| E | 13/11 | 16/11 | 16/11, 09:30 | 1 de 1 | 50 de 50 |

A regra da empresa, versão 1, diz:

- a data que vale é a primeira promessa confirmada ao cliente;
- a janela vai das 08:00 às 12:00, com os dois limites incluídos;
- não há tolerância de prazo nem de quantidade;
- o evento é a chegada ao endereço de entrega;
- a unidade principal é o pedido, contra a quantidade original;
- entram no mês todos os pedidos com promessa vencida nele.

Por essa regra, A, D e E cumprem tudo. B chegou no prazo e incompleto. C chegou completo e atrasado. O OTIF é 3 ÷ 5 = **60,0%**.

## As duas fórmulas e quando elas divergem

**Contagem conjunta.** Conta as entregas que cumpriram prazo e completude e divide pelo total de entregas avaliadas. É a fórmula da [FM2S](https://www.fm2s.com.br/blog/otif), consultoria e escola.

**Multiplicação.** Multiplica o percentual no prazo pelo percentual completo. Aparece nos exemplos de fornecedores de ERP como [Omie](https://www.omie.com.br/blog/otif-indicador-chave-da-gestao-logistica/) e [Senior](https://www.senior.com.br/blog/otif). A [MundoLogística](https://mundologistica.com.br/noticias/otif-desafio-lideres-avanca-transporte-de-cargas) mostra as duas fórmulas na mesma matéria.

No exemplo, 4 dos 5 pedidos estão no prazo e 4 dos 5 estão completos. A multiplicação dá 80% × 80% = **64,0%**. A contagem conjunta dá 60,0%.

![Dois diagramas de círculos sobrepostos com o selo exemplo fictício, intitulados Mesmas taxas, OTIF diferente. Nos dois, um círculo se chama No prazo e o outro, Completo. Diagrama 1, falhas em pedidos diferentes: B só no círculo No prazo, C só no círculo Completo, A, D e E na área comum; contagem conjunta 3 de 5, 60,0%. Diagrama 2, falhas no mesmo pedido: A, C, D e E na área comum, B fora dos dois círculos; contagem conjunta 4 de 5, 80,0%. Faixa abaixo dos dois diagramas: no prazo 80%, completo 80%, multiplicação 64,0% nos dois casos.](./torno-otif-circulos-formulas.svg)

*Exemplo fictício: o diagrama 1 usa os cinco pedidos do artigo; o diagrama 2 supõe que B concentrou as duas falhas. Ilustração original Torno Studio, 2026.*

O segundo diagrama explica a diferença. Se o mesmo pedido tivesse atrasado e chegado incompleto, as duas taxas continuariam em 80%. O OTIF subiria para 80,0%, porque quatro pedidos teriam cumprido tudo. A multiplicação ficaria em 64,0% nos dois casos.

**Os percentuais separados não bastam para recuperar o OTIF.** Eles só delimitam uma faixa. Com 80% e 80%, o resultado conjunto pode ir de 60% a 80%. A multiplicação só coincide com ele quando atraso e falta são estatisticamente independentes naquela base, o que inclui o caso de uma das taxas ser 100%.

A [TranspNet](https://www.transp.net/blog/posts/otif-transportadora-como-medir-entregas/), fornecedora de sistema de transporte, publica um exemplo maior: 200 entregas, 184 no prazo, 190 completas e 176 nas duas condições. A conta conjunta dá 88,0%; a multiplicação, 87,4%. Uma distância pequena pode esconder a troca de fórmula.

Multiplicar também tem uso reconhecido. A [APQC](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/perfect-order-performance), entidade de benchmarking, compõe assim o seu indicador de pedido perfeito, parente do OTIF e com mais componentes. Recomendo a contagem conjunta para o OTIF porque cada ponto do número leva a uma lista de pedidos. Se o contrato usa multiplicação, calcule as duas e dê nomes diferentes.

O sistema precisa guardar, por entrega, o resultado do prazo, o da completude e o conjunto.

## Qual data vale: solicitada, prometida ou reagendada

Um pedido pode ter três datas. A solicitada é a que o cliente pediu. A prometida é a que a empresa confirmou. A reagendada substitui a anterior, por iniciativa de um dos lados.

| Data de referência | Pedidos que cumprem tudo | OTIF |
|---|---|---|
| Solicitada pelo cliente | A, D | 40,0% |
| Primeira promessa | A, D, E | 60,0% |
| Última promessa | A, C, D, E | 80,0% |

A última linha merece cuidado. Em 12/11, faltou caminhão e o vendedor mudou a promessa de C para 13/11. **O número melhora 20 pontos e a mercadoria chega no mesmo dia.**

Não há acordo geral sobre a escolha. Uma [proposta da McKinsey com a Trading Partner Alliance](https://www.mckinsey.com/capabilities/operations/our-insights/defining-on-time-in-full-in-the-consumer-sector), de 2019, usa a data solicitada, preferida por 67% dos participantes. A base tinha 24 varejistas e fabricantes norte-americanos. Já um [material de exemplo da ASCM](https://www.ascm.org/globalassets/ascm_website_assets/docs/2026-scormark-dashboard-example-deliverables.pdf) lista métricas separadas para a data solicitada e para a data de compromisso. Nenhum dos dois é norma para o seu contrato.

Recomendo publicar o OTIF pela primeira promessa e acompanhar, ao lado, a data solicitada. A distância entre os dois mostra quanto a empresa deixa de prometer o que o cliente quer.

**O histórico da promessa** precisa de uma linha por versão: data, janela, quem pediu a mudança, quem registrou, quando e por quê. Nada é sobrescrito. A versão 1 do exemplo trata o reagendamento assim:

- pedido pelo cliente antes da expedição: a referência muda e a data original continua visível;
- decidido pela distribuidora: a referência não muda;
- causado por falta de vaga no cliente: a referência passa para a vaga oferecida, com prova da consulta à agenda.

A proposta da McKinsey também move a data quando não há vaga, mas para o dia em que a entrega de fato ocorreu. O lado de quem recebe está em [agendamento de docas](https://tornostudio.com/blog/agendamento-docas-recebimento-sistema-aceite/).

## Janela de entrega e antecipação

"Entregar dia 17" pode significar até meia-noite, até o fim do recebimento ou entre 08:00 e 12:00. Escreva o início, o fim e se cada limite entra. No exemplo, 12:00:00 está no prazo e 12:00:01 está atrasado.

**Chegar antes também precisa de regra.** Para um cliente sem espaço, a carga da véspera atrapalha. A proposta da McKinsey conta até o fim do dia de trabalho e aceita um dia de antecipação, mas registra que não houve consenso sobre a janela. Na versão 1, chegar às 07:59 conta como fora do prazo. Se o caminhão espera e o cliente recebe às 08:00, decida qual horário prevalece.

Tolerância zero e tolerância não definida são situações diferentes. O campo vazio deve bloquear o cálculo daquele cliente e gerar pendência. Defina também o fuso do local de entrega e o calendário de feriados, como em [datas e fusos](https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/). A janela do cadastro deve ser a mesma usada na [roteirização](https://tornostudio.com/blog/roteirizacao-entregas-rotas-sistema-aceite/).

## O que conta como completo

A completude compara o que foi pedido com o que foi entregue, item por item. Seis situações pedem decisão escrita:

| Situação | Pergunta | Regra da versão 1 |
|---|---|---|
| Tolerância | Faltar 1% ainda é completo? | Não; tolerância zero |
| Corte por falta de estoque | A base cai junto? | Não; vale a quantidade original |
| Substituição | Item equivalente conta? | Só com aceite do cliente antes da expedição |
| Saldo parcial | A segunda entrega corrige a primeira? | Não; o saldo tem acompanhamento próprio |
| Avaria no recebimento | Caixa danificada foi entregue? | Não conta como completa |
| Recusa | A quantidade recusada conta? | Não conta; a causa fica registrada |

**O corte é o ponto mais fácil de esconder.** Faltaram 20 caixas no pedido B. Se o sistema reduzir o pedido para 480 antes de medir, B aparece completo e o OTIF vai de 60,0% para 80,0%. O cliente continua sem as 20 caixas. As decisões do armazém estão em [separação e expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/); o indicador precisa receber a quantidade anterior ao corte.

A redução pedida pelo cliente é outro caso. Na versão 1, ela muda a base se chegar até as 17:00 da véspera da separação. Depois disso, a base fica. A [SPS Commerce](https://www.spscommerce.com/community/articles/walmart-otif-metrics), fornecedora de software, descreveu em 2024 uma distinção parecida na Walmart: quantidade original no pedido gerado por sistema e ajustada no pedido manual.

**Excesso não compensa falta.** O cliente pediu 10 caixas de um item e 10 de outro. Recebeu 12 e 8. A soma dá 20, mas a completude em caixas é 18 ÷ 20 = 90%. Limite cada item à quantidade pedida.

Na avaria, o exemplo da [Senior](https://www.senior.com.br/blog/otif) desconta a mercadoria danificada da completude. Escreva a sua regra e o prazo para o cliente apontar o dano.

## Pedido, linha ou caixa: a unidade muda o número

Os mesmos cinco pedidos, com a mesma data e a mesma janela, dão três resultados:

| Unidade | Conta | OTIF |
|---|---|---|
| Pedido | 3 ÷ 5 | 60,0% |
| Linha do pedido | 19 ÷ 22 | 86,4% |
| Caixa | 930 ÷ 1.000 | 93,0% |

As linhas somam 4 + 4 + 0 + 10 + 1. As caixas somam 100 + 480 + 0 + 300 + 50. O pedido C entra com zero porque atrasou.

Por pedido, uma linha faltante reprova tudo. Por caixa, o volume grande domina o resultado e a falta de um item pequeno quase some. Na pesquisa da McKinsey, 79% dos participantes preferiram a caixa. Na minha leitura, o pedido mostra melhor quantas vezes o cliente teve problema, e a caixa mostra o tamanho da falta.

Escolha uma unidade principal e mostre as outras com nome completo: "OTIF por linha", "OTIF por caixa". Ao juntar clientes ou meses, some os numeradores e os denominadores. A média de percentuais dá o mesmo peso a quem fez 5 e a quem fez 500 pedidos.

## Que evento prova a chegada

O caminhão do pedido D chegou à portaria às 11:50, fez check-in às 12:05, terminou a descarga às 14:00 e teve o recebimento aceito às 14:20. A janela fechou às 12:00.

![Quatro mostradores de relógio em duas fileiras, ligados em sequência, com o selo exemplo fictício, intitulados Pedido D: qual horário entra na conta. Sob o título, janela de 08:00 a 12:00 em 17/11/2026. Relógio 1, chegada à portaria, 11:50, etiqueta verde no prazo. Relógio 2, check-in, 12:05, etiqueta laranja fora do prazo. Relógio 3, fim da descarga, 14:00, etiqueta laranja fora do prazo. Relógio 4, aceite do recebimento, 14:20, etiqueta laranja fora do prazo. Rodapé: com a chegada, o OTIF dos cinco pedidos é 60,0%; com qualquer um dos outros três eventos, é 40,0%.](./torno-otif-relogios-chegada.svg)

*Exemplo fictício: horários inventados; nos pedidos A, B e E, os quatro eventos ocorreram dentro da janela. Ilustração original Torno Studio, 2026.*

A proposta da McKinsey usa a chegada, porque check-in e descarga podem atrasar fora do controle de quem entrega. Recomendo guardar todos os horários e medir a fila do cliente à parte.

**Confira se o relatório pronto mede entrega ou expedição.** A [documentação do Oracle Fusion Analytics](https://docs.oracle.com/en/cloud/saas/analytics/25r4/fascm/order-management-subject-area-metric-details.html), por exemplo, tem uma contagem de linha perfeita que compara datas de expedição. Para o OTIF, falta saber quando a carga chegou.

O comprovante fiscal ajuda, com limites. O evento de entrega da NF-e tem [campo de data e hora da entrega](https://blog.tecnospeed.com.br/nota-tecnica-2021-001-da-nf-e/). No comprovante do CT-e, a nota técnica define o campo como [conclusão da entrega](https://www.cte.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=8EkgHcpFoPE%3D). Nenhum dos dois prova, sozinho, a hora em que o caminhão chegou ao portão. A captura e os eventos estão em [comprovante de entrega](https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/).

Defina uma ordem de confiança entre as fontes, como registro da portaria, aplicativo do motorista e comprovante. Quando nenhuma existir, a situação é "sem evidência". Na versão 1, ela fica no denominador, não conta como sucesso e aparece em uma fila de pendências.

## Quem causou a falha, sem limpar o número

Medir e atribuir causa são dois passos. Primeiro o sistema calcula o resultado. Depois alguém registra o motivo, o responsável e a evidência.

Uma lista curta costuma bastar para começar: falta de estoque, separação errada, atraso na saída, transporte, cadastro, fila no cliente, recusa e bloqueio externo. No exemplo, B recebe "falta de estoque" e C recebe "transporte". O registro fiscal de insucesso traz motivos próprios, como [recusa e recebedor não encontrado](https://inventti.com.br/wp-content/uploads/2024/05/NT2023.005_v1.02.pdf). Ele é facultativo e pode não cobrir todas as entregas.

**Exclusão é a porta por onde o indicador melhora sem a entrega melhorar.** Se C sair da conta porque a culpa foi da transportadora, o OTIF passa a 3 ÷ 4 = 75,0%. O cliente recebeu atrasado do mesmo jeito.

Recomendo cinco travas:

1. publicar sempre o OTIF bruto, com todos os pedidos vencidos;
2. mostrar o ajustado ao lado, com a contagem dos excluídos;
3. aceitar só motivos de uma lista fechada, com documento anexo;
4. separar quem pede a exclusão de quem aprova;
5. fixar um teto por mês e exigir aprovação da diretoria acima dele.

Na versão 1, o teto é de 2% dos pedidos vencidos. Excluir C seria tirar 1 de 5, ou 20%. O sistema recusa: "transporte" nem está na lista de motivos excluíveis.

## Versão da regra, mês fechado e reprocessamento

Novembro fecha em 01/12/2026 com 60,0%. Em 03/12, alguém encontra o pedido F: 2 linhas, 40 caixas, prometido para 26/11 e ainda não entregue. Ele foi digitado fora da integração e não chegou ao painel.

| Novembro | Pedidos | Linhas | Caixas |
|---|---|---|---|
| Fechamento 1, em 01/12 | 3 ÷ 5 = 60,0% | 19 ÷ 22 = 86,4% | 930 ÷ 1.000 = 93,0% |
| Revisão 2, em 03/12 | 3 ÷ 6 = 50,0% | 19 ÷ 24 = 79,2% | 930 ÷ 1.040 = 89,4% |

**Um pedido vencido e não entregue precisa contar como falha.** Uma [dissertação da Universidade Nova de Lisboa](https://run.unl.pt/server/api/core/bitstreams/9c622a12-2758-401f-995f-17e7a1750063/content) mede o prazo só sobre pedidos entregues e reconhece a limitação: os demais ficam fora. Compare todo mês a lista de pedidos vencidos do ERP com a lista do indicador.

O sistema deve conservar o fechamento 1 e publicar a revisão 2 com data, autor, motivo e pedidos afetados. Separe três mudanças:

- **Dado corrigido.** O pedido F apareceu. Gera revisão do mês, com a mesma regra.
- **Regra alterada.** A janela mudou. Vale a partir de uma data; os meses anteriores podem ser simulados, com rótulo de simulação.
- **Fato posterior.** O cliente devolveu mercadoria em dezembro. Decida se isso altera novembro ou entra em outro indicador. O fluxo está em [devolução e troca](https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/).

Cada resultado guarda a versão da regra usada. Reprocessar o mesmo mês com os mesmos dados e a mesma versão tem de dar o mesmo número, mesmo que um evento chegue repetido ou fora de ordem.

## Quando o cliente apresenta outro número

A Rede Exemplo informa 88,0% para os mesmos cinco pedidos. A distribuidora publicou 60,0% no fechamento 1.

Monte uma ponte e troque uma regra por vez. O cliente mede pela data solicitada e por caixa.

![Gráfico de cascata com o selo exemplo fictício, intitulado Do nosso número ao número do cliente. Eixo vertical de 0% a 100%. Barra 1, nosso OTIF, por pedido e primeira promessa: 60,0%. Barra 2, descendente, trocar para a data solicitada: menos 20,0 pontos, porque o pedido E passa a falhar, chegando a 40,0%. Barra 3, ascendente, trocar pedido por caixa: mais 48,0 pontos, chegando a 88,0%. Barra 4, OTIF do cliente, por caixa e data solicitada: 88,0%, com a conta 880 dividido por 1.000. Rodapé: mesmos cinco pedidos, nenhuma entrega alterada.](./torno-otif-cascata-conciliacao.svg)

*Exemplo fictício: a ordem das trocas muda o tamanho de cada degrau, e o ponto final é o mesmo. Ilustração original Torno Studio, 2026.*

Com a data solicitada, E passa a falhar: ele foi pedido para 13/11 e chegou em 16/11. Sobram A e D, ou 40,0%. Em caixas, contam 100 de A, 480 de B e 300 de D: 880 ÷ 1.000 = 88,0%.

Peça ao cliente o arquivo por pedido, com data, quantidade, horário e resultado. O sistema importa esse arquivo, casa os pedidos e classifica cada divergência como regra, dado ou pedido ausente. Se o conflito é entre telas da própria empresa, siga o roteiro de [dashboard e ERP com números diferentes](https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/). Na fábrica, o [cálculo do OEE](https://tornostudio.com/blog/oee-sistema-calculo-definicoes-aceite/) pede o mesmo cuidado.

## Permissões e trilha

Quem é cobrado pelo indicador não deveria poder mudá-lo sozinho. Uma divisão possível:

| Papel | Pode | Não pode |
|---|---|---|
| Comercial | Registrar nova promessa, com motivo | Apagar a anterior |
| Logística | Registrar evento e causa | Aprovar a própria exclusão |
| Controladoria | Fechar o mês e publicar revisão | Editar horário de chegada |
| Dono do indicador | Aprovar nova versão da regra | Aplicá-la a mês já fechado |
| TI | Corrigir a integração e reprocessar | Alterar o resultado à mão |

Veja como montar a [matriz de permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/). A [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/) registra valor anterior, valor novo, autor, hora e motivo de cada mudança em promessa, quantidade, evento, causa, exclusão e regra.

## Casos de teste para o aceite

Os testes usam a versão 1 e são desenho meu, salvo o da TranspNet. Rode-os em homologação, com dados fictícios. O método está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Caso de teste | Resultado esperado | Evidência |
|---|---|---|
| Pedidos A a E | Pedido 60,0%; linha 86,4%; caixa 93,0% | Painel e lista por pedido |
| Base com 200 entregas, 184 no prazo, 190 completas, 176 nas duas | 88,0%; 87,4% só com o nome da outra fórmula | Memória de cálculo |
| Chegada às 12:00:00 e às 12:00:01 | Primeira no prazo, segunda fora | Dois registros |
| Chegada às 07:59 | Fora do prazo, por antecipação | Registro do pedido |
| Pedido D | No prazo; quatro horários guardados | Linha do tempo |
| Vendedor muda a promessa de C em 12/11 | C continua como falha; duas promessas visíveis | Histórico |
| Cliente pede nova data antes da expedição | Referência muda; original preservada | Histórico com o pedido do cliente |
| Corte de 100 para 90 caixas, com 90 entregues | Incompleto; por caixa, 90% | Quantidades original e entregue |
| Cliente reduz para 90 até as 17:00 da véspera da separação | Base 90; completo com 90 | Registro da alteração |
| 60 caixas no prazo e 40 no dia seguinte | OTIF falha; saldo aparece como entregue depois | Duas entregas ligadas |
| Itens com 12 de 10 e 8 de 10 | Incompleto; por caixa, 90% | Conta por item |
| Recusa de 10 em 100 caixas por avaria | Incompleto; causa e quantidade registradas | Ocorrência com foto |
| Pedido F, vencido e não entregue | Falha no denominador; revisão de 60,0% para 50,0% | Fechamento 1 e revisão 2 |
| Entrega sem horário de chegada | "Sem evidência"; não conta como sucesso | Fila de pendências |
| Mesmo evento recebido duas vezes e fora de ordem | Resultado igual após reprocessar | Comparação dos resultados |
| Tentativa de excluir C por transporte | Recusada e registrada | Trilha |
| Arquivo da Rede Exemplo | Ponte de 60,0% para 88,0%, com o pedido E listado | Relatório de conciliação |

Depois, rode um mês real em paralelo com a planilha atual. Refaça a conta fora do sistema com a lista exportada e explique cada divergência, pedido por pedido.

## O que decidir antes de contratar

1. A fórmula é conjunta? O contrato com o cliente diz outra coisa?
2. Qual data vale, e quem pode mudar uma promessa?
3. Qual é a janela de cada cliente, e chegar antes conta como falha?
4. O que é completo quando há corte, substituição, saldo, avaria ou recusa?
5. A unidade principal é pedido, linha ou caixa?
6. Que evento prova a chegada, e quem o registra hoje?
7. Que motivos permitem exclusão, com qual teto e aprovação?
8. Quando o mês fecha, e quem publica uma revisão?
9. Que arquivo o cliente consegue enviar para a conciliação?

Comece pela sexta. Se o horário de chegada não é registrado, o sistema vai calcular com precisão um dado que ninguém tem.

## Perguntas frequentes

### Qual é uma boa meta de OTIF?

Depende da definição. No exemplo, 93,0% por caixa e 60,0% por pedido descrevem as mesmas entregas. Não recomendo copiar a meta de outra empresa. Meça alguns meses com a regra escrita e só então fixe a sua.

### OTIF é o mesmo que pedido perfeito?

Os dois são parentes. Pedido perfeito costuma incluir outras condições, como documentação correta e mercadoria em bom estado. Mantenha nomes e fichas separados.

## Próximo passo

Separe 20 pedidos do mês passado, incluindo atrasados, incompletos e não entregues. Calcule o OTIF pela data solicitada e pela primeira promessa, por pedido e por caixa. Se os quatro números não puderem ser refeitos, você já sabe que dado falta. Com essa lista, a [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar a ficha do indicador em regras, integrações e testes de aceite.

*Fontes da pesquisa de 24 de dezembro de 2026, lidas em parte por cópias guardadas e com ferramenta que resume: FM2S; TranspNet, Omie, Senior e SPS Commerce, que são fornecedoras; MundoLogística; APQC; McKinsey com a Trading Partner Alliance; material de exemplo da ASCM; documentação da Oracle; dissertação da Universidade Nova de Lisboa; Tecnospeed; cópia da NT 2023.005; e NT 2019.001 no Portal do CT-e. Não li o texto oficial do SCOR, documento oficial atual de OTIF da Walmart nem as notas técnicas no portal da NF-e. Não confirmei se há versões mais novas delas. A busca não esgotou possíveis padrões brasileiros.*
