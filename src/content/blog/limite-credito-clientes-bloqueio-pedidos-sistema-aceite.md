---
content_id: torno-artigo-pt-20261209-limite-credito
intent_id: buyer-customer-credit-limit-order-block-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Limite de crédito de clientes no sistema da indústria ou distribuidora B2B, do lado de quem especifica, contrata e aceita o sistema: o que compõe a exposição (títulos a vencer e vencidos, pedidos aprovados não faturados, faturado ainda sem título, cheques e adiantamentos), a fórmula do saldo disponível, bloqueio de pedido por limite, por atraso e por cadastro ou limite vencido, fila de liberação com motivos e alçada, liberação pontual e aumento de limite, revisão periódica, grupo econômico e raiz de CNPJ, consulta a birô e dados de crédito sob a LGPD e a Lei do Cadastro Positivo, permissões, trilha, quem decide cada regra e critérios de aceite'
h1: 'Limite de crédito de clientes no sistema: bloqueio de pedidos, liberação e o que testar antes de aceitar'
seo_title: 'Limite de crédito de clientes: sistema e aceite | Torno'
seo_description: 'Limite de crédito de clientes no sistema: o que entra na exposição, saldo disponível, bloqueio de pedido, liberação com alçada, grupo econômico, LGPD e aceite.'
summary: 'Roteiro para crédito, financeiro, comercial e TI de indústrias e distribuidoras B2B médias e grandes que vão especificar, contratar ou aceitar o controle de limite de crédito de clientes, em módulo de ERP ou sistema sob medida: o que entra na exposição do cliente (títulos a vencer e vencidos, pedidos aprovados ainda não faturados, faturado sem título, cheques e adiantamentos) e a fórmula escrita do saldo disponível; os três tipos de bloqueio (limite, atraso e cadastro ou limite vencido) e por que cada um precisa de motivo próprio; a fila de liberação com alçada pelo excesso e registro de quem liberou, por quê e por quanto tempo; a diferença entre liberar um pedido e aumentar o limite; revisão periódica; limite por CNPJ e por grupo econômico; dados de birô e de crédito sob a LGPD e a Lei 12.414/2011, sem recomendar birô; permissões, trilha, quem decide cada regra e critérios de aceite com um exemplo fictício de dezembro de 2026 conferido em Python. Sem política de crédito pronta, sem parecer jurídico e sem recomendar software.'
primary_question: 'O que uma indústria ou distribuidora B2B precisa especificar e testar no sistema que controla o limite de crédito dos clientes para que todo pedido seja comparado com uma exposição calculada sempre do mesmo jeito, pare pelo motivo certo, seja liberado só por quem tem alçada e com registro, e volte a andar sozinho quando o motivo desaparece, antes de aceitar o sistema?'
proposed_path: /blog/limite-credito-clientes-bloqueio-pedidos-sistema-aceite/
canonical_url: https://tornostudio.com/blog/limite-credito-clientes-bloqueio-pedidos-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Crédito e cobrança, financeiro, comercial e gestão de vendas, faturamento, controladoria e TI de indústrias e distribuidoras que vendem a prazo para empresas, médias e grandes, ao especificar, contratar ou aceitar o controle de limite de crédito de clientes (módulo de ERP ou sistema sob medida).'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a planilha de limites por regra no sistema, ao migrar de ERP, ao juntar empresas num grupo ou depois de um pedido grande que saiu para um cliente que já estava atrasado.'
scope: 'Composição da exposição de crédito do cliente; fórmula do saldo disponível; valor do pedido que entra na conta; bloqueio por limite, por atraso e por cadastro ou limite vencido; cliente novo sem limite; momento das verificações (inclusão, alteração, faturamento, baixa de pagamento); fila de liberação com motivos, alçada pelo excesso acumulado e validade da liberação; liberação pontual e aumento de limite; revisão periódica; limite por CNPJ, por raiz e por grupo econômico; dados de birô, consulta e decisão automatizada à luz da LGPD e da Lei 12.414/2011; permissões; trilha; integrações com contas a receber, conciliação e pedidos; quem decide cada regra; critérios de aceite com dados fictícios.'
not_scope: 'Política de crédito pronta, cálculo ou modelo de limite (score, percentual de faturamento, análise de balanço), garantias e sua formalização, seguro de crédito, cessão e desconto de recebíveis, duplicata escritural, cobrança e régua de cobrança (coberta em outro artigo), negativação e protesto, parecer jurídico, escolha de base legal na LGPD, crédito ao consumidor pessoa física e regras do CDC, recomendação ou comparação de birô de crédito, ERP, software ou fornecedor; qualquer resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-09T11:25:00Z'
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
  - path: https://tornostudio.com/blog/regua-cobranca-inadimplencia-sistema-aceite/
    reason: Trata a cobrança dos títulos e exclui expressamente política e limite de crédito; aqui o limite que decide se o próximo pedido sai.
  - path: https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/
    reason: Trata cliente cadastrado duas vezes, que parte a exposição em dois; aqui a soma por CNPJ e por grupo.
  - path: https://tornostudio.com/blog/cnpj-alfanumerico-sistema-adaptar-testar/
    reason: Trata o CNPJ alfanumérico e o agrupamento pela raiz; aqui a raiz como chave do limite.
  - path: https://tornostudio.com/blog/tabela-precos-cliente-descontos-sistema-aceite/
    reason: Trata preço e desconto por cliente; aqui o valor do pedido que entra na exposição.
  - path: https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/
    reason: Trata o desenho geral de um fluxo de aprovação; aqui a fila de liberação de crédito e suas alçadas.
  - path: https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/
    reason: Trata o aprovador ausente; aqui o pedido parado na fila de crédito quando o gerente está de férias.
  - path: https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/
    reason: Trata a baixa dos recebimentos pelo extrato; aqui o efeito da baixa no saldo disponível e no desbloqueio.
  - path: https://tornostudio.com/blog/integracao-pagamentos-status-pedido-aceite/
    reason: Trata o pedido pago antes de ser confirmado; aqui o pedido a prazo que depende do crédito.
  - path: https://tornostudio.com/blog/estoque-consignacao-saldo-cliente-sistema-aceite/
    reason: Trata o saldo em consignação, que também é crédito concedido; aqui a decisão de somá-lo ou não à exposição.
  - path: https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/
    reason: Trata números que divergem por definição; aqui a fórmula única da exposição em todas as telas.
  - path: https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/
    reason: Trata o atendimento aos pedidos do titular na LGPD; aqui o pedido de revisão de uma decisão de crédito.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso em geral; aqui quem cadastra limite, libera pedido e muda regra.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui cada bloqueio, liberação e mudança de limite.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a planilha de limites e as liberações por e-mail em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'A Lei 12.414/2011 (Lei do Cadastro Positivo), no texto compilado do Planalto, disciplina a formação e a consulta a bancos de dados com informações de adimplemento de pessoas naturais ou jurídicas para formação de histórico de crédito (art. 1º); define banco de dados como conjunto de dados relativo a pessoa natural ou jurídica armazenados com a finalidade de subsidiar a concessão de crédito, a realização de venda a prazo ou de outras transações comerciais e empresariais que impliquem risco financeiro (art. 2º, I); veda anotar informações excessivas, não vinculadas à análise de risco de crédito, e sensíveis (art. 3º, §3º); autoriza o gestor, na redação da Lei Complementar 166/2019, que substituiu a exigência original de autorização prévia, a abrir cadastro com informações de adimplemento de pessoas naturais e jurídicas, com comunicação ao cadastrado em até 30 dias e disponibilização a consulentes só 60 dias após a abertura (art. 4º, I e §§ 4º e 7º); dá ao cadastrado o direito de conhecer os principais elementos e critérios considerados para a análise de risco, resguardado o segredo empresarial (art. 5º, IV), e de solicitar ao consulente a revisão de decisão realizada exclusivamente por meios automatizados (art. 5º, VI); limita o uso das informações à análise de risco de crédito e a subsidiar a concessão de crédito ou outras transações que impliquem risco financeiro (art. 7º); e permite o acesso só a consulentes que mantenham ou pretendam manter relação comercial ou creditícia com o cadastrado (art. 15).'
    reference: https://planalto.gov.br/ccivil_03/_Ato2011-2014/2011/Lei/L12414.htm
    entity: 'Presidência da República, Lei 12.414/2011, texto compilado'
    source_date: '2019-04-08'
    checked_at: '2026-12-09T11:00:00Z'
    limit: 'Lido por ferramenta que devolve paráfrase e trechos curtos, a partir de cópia armazenada de 08/12/2026; o Planalto adverte que o texto não substitui o publicado no DOU. A data da fonte é a da LC 166/2019, última alteração indicada na página. A redação exata do art. 2º, I, foi conferida em trecho; o alcance de cada artigo para uma empresa que vende a prazo e consulta birô é pergunta para o advogado.'
  - classification: FATO
    claim: 'A Lei 13.709/2018 (LGPD), no texto do Planalto, trata de dados pessoais com o objetivo de proteger direitos da pessoa natural (art. 1º); define dado pessoal como informação relacionada a pessoa natural identificada ou identificável (art. 5º, I); tem os princípios da finalidade e da necessidade, este como limitação do tratamento ao mínimo necessário, com dados pertinentes, proporcionais e não excessivos (art. 6º, I e III); lista a proteção do crédito, inclusive quanto ao disposto na legislação pertinente, entre as hipóteses de tratamento (art. 7º, X); e dá ao titular o direito de solicitar a revisão de decisões tomadas unicamente com base em tratamento automatizado de dados pessoais que afetem seus interesses, incluídas as que definem seu perfil de crédito, com o controlador fornecendo, quando solicitadas, informações claras e adequadas sobre critérios e procedimentos, observados os segredos comercial e industrial (art. 20, caput e §1º). A redação original de 2018 previa revisão "por pessoa natural"; a expressão saiu na redação atual, e o §3º incluído pela Lei 13.853/2019 foi vetado.'
    reference: https://planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13709.htm
    entity: 'Presidência da República, Lei 13.709/2018 (LGPD), texto compilado'
    source_date: '2019-07-08'
    checked_at: '2026-12-09T11:00:00Z'
    limit: 'Lido por ferramenta que devolve trechos, a partir de cópia armazenada de 09/12/2026, só nos primeiros 100 mil caracteres da página. A data da fonte é a da Lei 13.853/2019, que deu a redação atual do art. 20. A escolha da base legal e o alcance a dados de sócios, avalistas e contatos de clientes empresa são decisão do controlador com o encarregado e o advogado.'
  - classification: FATO
    claim: 'A Lei 13.853/2019 deu ao art. 20 da LGPD a redação: "O titular dos dados tem direito a solicitar a revisão de decisões tomadas unicamente com base em tratamento automatizado de dados pessoais que afetem seus interesses, incluídas as decisões destinadas a definir o seu perfil pessoal, profissional, de consumo e de crédito ou os aspectos de sua personalidade."'
    reference: https://planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13853.htm
    entity: 'Presidência da República, Lei 13.853/2019'
    source_date: '2019-07-08'
    checked_at: '2026-12-09T11:00:00Z'
    limit: 'Lida a partir de cópia armazenada de 08/12/2026; usada só para conferir a origem da redação do art. 20.'
  - classification: FATO
    claim: 'O manual de processos "Pedidos de vendas" do Gestão Empresarial ERP 5.10.4 da Senior descreve: limite de crédito no cadastro do cliente, por empresa ou filial, e limite por grupo de clientes, ambos verificados no fechamento do pedido; bloqueio de novos pedidos quando o limite não está aprovado; parâmetro para considerar ou não pedidos em aberto não faturados na análise, com o exemplo de limite de R$ 10.000 e pedidos em aberto de R$ 1.000 e R$ 8.000, sobrando R$ 1.000; critérios de bloqueio por média e maior número de dias de atraso, número de títulos em atraso, dias de atraso por título, títulos protestados, cheques sem fundo e limite excedido, com o motivo registrado no pedido; nova verificação ao alterar o pedido; liberação individual ou em lote por usuário com permissão, com justificativa, usuário e motivo; e liberação por área quando configurada.'
    reference: https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/mercado/gestao-de-vendas/pedidos-de-vendas.htm
    entity: 'Senior Sistemas, documentação do Gestão Empresarial ERP 5.10.4, "Pedidos de vendas"'
    source_date: '2026-11-03'
    checked_at: '2026-12-09T11:00:00Z'
    limit: 'Documentação de fornecedor sem data visível; uso a data da cópia armazenada lida (03/11/2026). Citada só como exemplo de como um produto de mercado modela o assunto, sem recomendação. Lida por ferramenta que devolve paráfrase.'
  - classification: FATO
    claim: 'A página "Different Types of Credit Checks" da SAP Library descreve a exposição de crédito do cliente como a soma de pedidos em aberto (não entregues), entregas em aberto (não faturadas), documentos de faturamento ainda não enviados à contabilidade e partidas em aberto (enviadas à contabilidade e não pagas); divide a verificação numa parte estática (partidas, faturamento e entregas) e numa dinâmica (pedidos em aberto, com um horizonte de datas); e lista outros tipos de verificação: valor máximo de documento, típico de cliente novo sem limite, alteração de campos sensíveis ao crédito, data da próxima revisão de crédito, proporção de itens vencidos sobre o saldo, dias de atraso da partida mais antiga e nível de cobrança.'
    reference: https://help.sap.com/saphelp_globext607_10/helpdata/en/93/74382d546011d1a7020000e829fd11/content.htm
    entity: 'SAP, SAP Library, "Different Types of Credit Checks"'
    source_date: '2026-12-09'
    checked_at: '2026-12-09T11:00:00Z'
    limit: 'Documentação de fornecedor de uma versão antiga do produto (SAP Library da extensão de globalização 6.07), sem data visível; uso a data da leitura. Citada só como exemplo de modelagem, sem recomendação e sem afirmar que vale para versões atuais.'
  - classification: HIPÓTESE
    claim: 'A Embalagens Modelo Ltda., o Grupo Laticínios Exemplo, a Laticínios Exemplo Ltda. (matriz e filial), a Queijaria Exemplo Ltda., as pessoas Caio M., Renata S., Helena V. e Jorge P., os pedidos PV 88412 e PV 88430, o título T-5531, os limites, alçadas, tolerâncias, prazos e valores são modelo editorial, não empresa, pessoa, cliente, pedido ou sistema reais.'
    reference: 'Modelo editorial deste artigo; contas conferidas em Python em 09/12/2026: matriz 98.400 + 12.600 + 44.500 − 10.000 = 145.500; filial 41.000 + 30.000 = 71.000; Queijaria 29.000; grupo 245.500 (títulos a vencer 168.400; pedidos 74.500); disponível 300.000 − 245.500 = 54.500; excesso do PV 88412 61.800 − 54.500 = 7.300; atraso do T-5531 de 27/11 a 03/12 = 6 dias; depois da baixa 245.500 − 12.600 = 232.900, disponível 67.100, sobra 67.100 − 61.800 = 5.300; com o PV 88412, 294.700; PV 88430 de 40.000: excesso 40.000 − 5.300 = 34.700, exposição 334.700; pedidos divididos de 20.000: excessos acumulados 14.700 e 34.700; dias da semana: 27/11/2026 sexta, 03/12 quinta, 04/12 sexta, 07/12 segunda, 15/06 e 15/12 segunda e terça, 16/12 quarta.'
    entity: Torno
    limit: Não representam empresa, pessoa, cliente ou sistema reais; regras, alçadas, tolerâncias e valores não são política de crédito recomendada nem referência de mercado.
---

*Leitura estimada: 17 minutos.*

**O limite de crédito de clientes só funciona no sistema se cada pedido for comparado com a mesma conta, sempre: limite aprovado menos a exposição do cliente, que soma o que ele já deve (títulos a vencer e vencidos), o que já foi aprovado e ainda não foi faturado e o que mais a empresa decidir incluir. Quando a conta não fecha, o pedido para com um motivo claro (limite, atraso ou cadastro vencido), entra numa fila e só sai por decisão de quem tem alçada para aquele tamanho de excesso, ou sozinho, quando o motivo desaparece. Antes de aceitar, teste com um cliente de verdade da sua carteira, em dados de teste: um pedido que estoura, um título vencido, um pagamento baixado no meio do dia, um grupo com dois CNPJs e uma tentativa de dividir o pedido para caber na alçada.**

**Este artigo não é parecer jurídico nem financeiro, não traz política de crédito pronta e não recomenda birô de crédito, ERP ou fornecedor.** Quanto de limite dar a cada cliente, que critério usar e quanto risco aceitar são decisões da empresa. O que está aqui é o que o sistema precisa fazer para que essas decisões sejam aplicadas sempre do mesmo jeito e deixem rastro. Cito leis pelo texto do Planalto e documentação de dois ERPs, com data de leitura. A empresa, os clientes, as pessoas e os números do exemplo são inventados.

## O que o sistema precisa responder sobre cada cliente

Na venda a prazo para empresas, a pergunta de todo pedido é a mesma: **este cliente pode levar mais isto agora?** Para o sistema responder, ele precisa de quatro números por cliente, sempre atualizados:

1. **Limite aprovado**, com quem aprovou, quando e até quando vale.
2. **Exposição**: quanto do crédito o cliente já está usando, com a composição visível.
3. **Saldo disponível**: o limite menos a exposição.
4. **Situação**: se há algo que bloqueia independentemente do saldo, como um título vencido além da tolerância ou o limite com revisão vencida.

Parece simples, e é por isso que tantas empresas fazem isso em planilha. O problema aparece quando a planilha e o ERP não concordam sobre o que entra na exposição, quando o vendedor libera por e-mail um pedido que ninguém registrou, ou quando duas empresas do mesmo grupo compram ao mesmo tempo e cada uma "cabe" no seu limite.

### Legislação, documentação de fornecedor, interpretação e recomendação

- **Legislação.** A [Lei 12.414/2011, do Cadastro Positivo](https://planalto.gov.br/ccivil_03/_Ato2011-2014/2011/Lei/L12414.htm), e a [Lei 13.709/2018, a LGPD](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13709.htm), lidas no Planalto em 9 de dezembro de 2026.
- **Documentação de fornecedor.** O manual de pedidos de vendas de um ERP brasileiro e uma página de ajuda de um ERP estrangeiro, citados para mostrar como produtos de mercado modelam o limite, sem recomendação.
- **Interpretação e recomendação.** "Na minha leitura" é leitura minha; "recomendo" e o que "o sistema precisa" fazer são sugestão de modelagem da Torno, não norma nem padrão de mercado.

## Onde este artigo termina e começam os outros

Aqui o assunto é **a regra que decide se o próximo pedido sai**. O que acontece com o título depois que ele vence, os lembretes, os toques e a negativação estão em [régua de cobrança](https://tornostudio.com/blog/regua-cobranca-inadimplencia-sistema-aceite/), que deixa de fora justamente o limite de crédito. O cliente cadastrado duas vezes, que parte a exposição ao meio, está em [cadastro duplicado de clientes](https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/). A baixa do pagamento pelo extrato, que é o que libera o crédito de volta, está em [conciliação bancária](https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/). O desenho geral de qualquer fluxo de aprovação está em [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/).

Ficam fora: como calcular o limite de cada cliente (percentual do faturamento, score, análise de balanço), garantias e sua formalização, seguro de crédito, desconto e cessão de recebíveis, crédito ao consumidor pessoa física e as regras do Código de Defesa do Consumidor, e qualquer escolha de birô ou de base legal na LGPD.

## O que entra na exposição do cliente

A exposição é a soma de tudo o que o cliente já levou ou já tem garantido levar sem ter pago. **A lista do que entra é a primeira decisão da política de crédito que o sistema precisa receber por escrito**, porque muda o número de todos os clientes.

Produtos de mercado fazem escolhas diferentes, e configuráveis. A documentação de um ERP estrangeiro descreve a exposição como a soma de [pedidos em aberto, entregas não faturadas, faturamento ainda não contabilizado e partidas em aberto](https://help.sap.com/saphelp_globext607_10/helpdata/en/93/74382d546011d1a7020000e829fd11/content.htm), com a opção de ignorar pedidos com entrega depois de um horizonte de datas. O manual de um ERP brasileiro tem um parâmetro para [considerar ou não os pedidos em aberto não faturados na análise de crédito](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/mercado/gestao-de-vendas/pedidos-de-vendas.htm), com o exemplo de um limite de R$ 10.000 e pedidos de R$ 1.000 e R$ 8.000: considerando os pedidos, sobram R$ 1.000.

O que precisa estar decidido, item por item:

| Componente | Pergunta a responder | Risco se ninguém decidir |
|---|---|---|
| Títulos a vencer | Entram pelo saldo em aberto, inclusive os parcialmente pagos? | Pagamento parcial que some da conta |
| Títulos vencidos | Entram no saldo e também bloqueiam por atraso? | Cliente atrasado com "saldo disponível" |
| Pedidos aprovados não faturados | Todos, ou só os com entrega prevista até uma data? | Carteira grande aprovada em pedaços |
| Faturado ainda sem título | A nota saiu e o título ainda não foi gerado ou integrado: entra? | Buraco de horas ou dias entre faturar e cobrar |
| Pedido parcialmente faturado | Entra só o saldo a faturar? | Mesma mercadoria contada duas vezes |
| Cheques ou outros recebíveis não compensados | Contam como pagos ou como em aberto até compensar? | Crédito liberado por cheque que volta |
| Adiantamentos recebidos e não aplicados | Abatem a exposição? | Cliente que pagou antes e fica bloqueado |
| Créditos de devolução e notas de crédito | Abatem quando, e com que aprovação? | Abatimento de devolução que ainda não chegou |
| Saldo em consignação no cliente | Entra, se a empresa consigna? | Crédito concedido sem limite nenhum |
| Títulos descontados ou cedidos com direito de regresso | Continuam na exposição? | Risco que sai do relatório e não do balanço |

Sobre consignação: mercadoria consignada é mercadoria entregue sem pagamento, ou seja, crédito. O saldo em poder do cliente está em [estoque em consignação](https://tornostudio.com/blog/estoque-consignacao-saldo-cliente-sistema-aceite/); a decisão de somá-lo à exposição é do crédito.

### A fórmula do saldo disponível, escrita

Recomendo que a fórmula fique escrita no documento de requisitos e na própria tela de análise, com cada parcela clicável até os documentos que a compõem. No exemplo deste artigo, a empresa fictícia decidiu assim:

> **Saldo disponível = limite aprovado − (títulos a vencer + títulos vencidos + pedidos aprovados não faturados − adiantamentos não aplicados)**

Nessa empresa, a nota e o título nascem juntos, por isso não há parcela de faturado sem título; onde os dois sistemas são separados, ela precisa entrar.

Não é a fórmula certa; é uma fórmula. O importante é que **exista uma só**, usada na tela do vendedor, na análise do crédito, no bloqueio do pedido e no relatório da diretoria. Quando cada lugar calcula de um jeito, o vendedor vê saldo onde o crédito vê estouro, e a discussão vira sobre o número, não sobre o cliente. Números que divergem por definição estão em [painéis com números divergentes](https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/).

### Que valor do pedido entra na conta

O pedido precisa entrar com **o valor que o cliente vai pagar**, e isso nem sempre é o total dos itens:

- **Impostos que vêm na nota e são cobrados do cliente**, como IPI e ICMS por substituição tributária, quando houver. Se o limite é comparado com o valor sem imposto e o título nasce com imposto, a exposição real fica maior que a calculada.
- **Frete e despesas cobrados na nota.**
- **Descontos e condições do cliente**, que vêm da [tabela de preços e descontos](https://tornostudio.com/blog/tabela-precos-cliente-descontos-sistema-aceite/).
- **Moeda**, se houver venda em outra moeda: com que câmbio e quando ele é atualizado.

Se o valor do pedido só é conhecido com precisão no faturamento, a verificação precisa acontecer de novo ali (veja a seção sobre quando verificar).

![Barras empilhadas com o selo exemplo fictício, intituladas Quanto do limite o grupo já usa, para o Grupo Laticínios Exemplo na quinta, 03/12/2026, com valores em milhares de reais e eixo de 0 a 350, e uma linha vermelha vertical marcando o limite de 300,0. Barra 1, às 9h, antes do pedido: títulos a vencer 168,4 em azul, vencido 12,6 em vermelho, com a nota de 6 dias de atraso, pedidos 64,5 em azul-claro, que são pedidos de 74,5 menos adiantamento de 10,0, e um trecho tracejado verde marcado disponível até o limite; legenda exposição 245,5 e disponível 54,5. Barra 2, entra o PV 88412 de 61,8: o pedido em laranja passa a linha do limite e um trecho vermelho marca mais 7,3; legenda passa 7,3 do limite e tem título vencido, bloqueado. Barra 3, às 14h, pagamento do vencido baixado: o trecho vermelho do vencido some, o PV 88412 cabe antes da linha e sobra um trecho tracejado; legenda exposição 294,7 com o pedido, sobram 5,3, liberação automática. Abaixo, a tabela Exposição por CNPJ às 9h: Laticínios Exemplo matriz /0001, a vencer 98,4, vencidos 12,6, pedidos 44,5, adiantamento menos 10,0, exposição 145,5; filial /0002, a vencer 41,0, pedidos 30,0, exposição 71,0; Queijaria Exemplo, de outra raiz de CNPJ, a vencer 29,0, exposição 29,0; grupo, 168,4, 12,6, 74,5, menos 10,0 e 245,5. Num quadro, a fórmula: disponível igual a limite menos a soma de a vencer, vencidos e pedidos aprovados não faturados, menos adiantamentos; 300,0 menos 245,5 igual a 54,5. No rodapé, a nota de que empresas, valores e regras são inventados, as contas foram conferidas em Python e a fórmula é a do exemplo, não padrão de mercado nem política de crédito recomendada.](./torno-credito-exposicao-limite.svg)

*Exemplo fictício: empresas, valores e regras inventados. O mesmo pedido passa ou para dependendo do que está na exposição e de quando ela é recalculada. Ilustração original Torno, 2026.*

## Os três motivos de bloqueio, separados

Um pedido pode parar por razões diferentes, e cada uma tem um dono e uma saída diferentes. Recomendo que o sistema registre **cada motivo separadamente**, e não um "bloqueado por crédito" genérico:

| Motivo | O que dispara | Quem costuma resolver | Como sai sozinho |
|---|---|---|---|
| **Limite** | O pedido não cabe no saldo disponível | Crédito, por alçada do excesso | Pagamento baixado, pedido reduzido ou cancelado, outro pedido cancelado |
| **Atraso** | Título vencido além da tolerância, ou outro critério de atraso | Crédito, com alçada própria | Pagamento do título vencido baixado |
| **Cadastro ou limite vencido** | Revisão do limite vencida, cadastro incompleto, cliente sem limite | Crédito, com revisão do cadastro | Revisão registrada e aprovada |

O manual do ERP brasileiro citado acima lista critérios de bloqueio como [média e maior número de dias de atraso, quantidade de títulos em atraso, títulos protestados, cheques sem fundo e limite excedido, com o motivo registrado no pedido](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/mercado/gestao-de-vendas/pedidos-de-vendas.htm). A página do ERP estrangeiro tem, entre outros, [dias de atraso da partida mais antiga, data da próxima revisão de crédito e valor máximo de documento para cliente novo sem limite](https://help.sap.com/saphelp_globext607_10/helpdata/en/93/74382d546011d1a7020000e829fd11/content.htm). Qual desses critérios usar, e com que números, é política de crédito; o sistema precisa permitir que cada um seja ligado, desligado e parametrizado, com vigência.

Três detalhes que costumam ficar sem decisão:

- **Tolerância de atraso em dias corridos ou úteis**, e o que acontece com título que vence no fim de semana.
- **Título vencido e contestado** (o cliente diz que a mercadoria veio errada): bloqueia ou não? A contestação está registrada em algum lugar que o crédito vê?
- **Cliente novo, sem histórico.** Sem limite aprovado, o sistema bloqueia tudo, aceita até um valor máximo por pedido, ou exige pagamento antecipado? A documentação do ERP estrangeiro cita justamente o [valor máximo de documento para cliente novo sem limite](https://help.sap.com/saphelp_globext607_10/helpdata/en/93/74382d546011d1a7020000e829fd11/content.htm).

## Quando o sistema verifica

O bloqueio na inclusão do pedido é o óbvio. O que costuma faltar são as outras verificações:

- **Na alteração do pedido.** Aumentar a quantidade de um pedido já liberado não pode passar sem nova verificação. O manual do ERP brasileiro tem um parâmetro para [verificar o crédito de novo ao alterar o pedido](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/mercado/gestao-de-vendas/pedidos-de-vendas.htm), e a página do ERP estrangeiro descreve a verificação disparada pela [alteração de campos sensíveis ao crédito](https://help.sap.com/saphelp_globext607_10/helpdata/en/93/74382d546011d1a7020000e829fd11/content.htm).
- **Antes de faturar**, quando o pedido foi aprovado há dias ou semanas. Entre a aprovação e o faturamento, o cliente pode ter atrasado um título.
- **Na baixa de um pagamento.** Pedido bloqueado só por motivos que desapareceram precisa sair da fila sozinho, e a trilha precisa dizer que saiu por recálculo, não por liberação manual.
- **Na mudança do limite ou da regra.** Um limite reduzido não cancela pedidos já liberados, mas os próximos são comparados com o novo; isso precisa estar escrito.
- **Pedidos que chegam por integração** (portal, EDI, força de vendas, marketplace B2B) passam pela mesma regra; não existe caminho que pule o crédito.

E uma regra de concorrência: dois pedidos do mesmo grupo entrando no mesmo minuto não podem usar o mesmo saldo disponível. O sistema precisa tratar a reserva do saldo de forma que o segundo pedido veja o primeiro.

## A fila de liberação: motivo, alçada e registro

Um pedido bloqueado vai para uma fila que o crédito trabalha. Na minha leitura, a fila precisa mostrar, sem o analista abrir cinco telas: o pedido, o cliente e o grupo, os motivos de bloqueio, a composição da exposição, o excesso, os títulos vencidos com dias de atraso, o histórico de liberações do cliente e há quanto tempo o pedido está parado.

**Alçada pelo excesso, e não pelo valor do pedido.** Um pedido de R$ 500 mil que passa R$ 2 mil do limite é uma decisão pequena; um pedido de R$ 30 mil que passa R$ 30 mil é outra. E o excesso que importa é o **acumulado do cliente ou do grupo**, não o do pedido isolado: senão, o vendedor divide um pedido em dois e cada metade cabe na alçada do analista. As regras gerais de quem aprova o quê estão em [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/), e o que fazer quando o aprovador está de férias, em [aprovador ausente](https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/).

**Cada motivo com sua alçada.** Liberar um excesso de limite e liberar um cliente com título vencido há 40 dias são decisões diferentes. Se o pedido tem dois motivos, quem libera precisa ter alçada para os dois, ou o pedido passa por duas pessoas.

**Liberação registrada, com validade.** O manual do ERP brasileiro diz que a liberação exige [justificativa registrada, com usuário responsável e motivo](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/mercado/gestao-de-vendas/pedidos-de-vendas.htm). Recomendo registrar também **por quanto tempo** a liberação vale: um pedido liberado hoje e faturado daqui a 30 dias deveria passar de novo pelo crédito.

**Recusa também é decisão.** O pedido recusado precisa voltar ao comercial com motivo, e a recusa entra no histórico do cliente.

![Fluxo vertical com o selo exemplo fictício, intitulado Por que o pedido parou?, com o subtítulo os portões do exemplo, verificados juntos, sempre que o pedido muda ou o cliente paga. Quatro portões em sequência. 1, Cadastro e limite vigentes? Revisão do limite vence em 15/12/2026; sim, passa, em verde. 2, Algum título vencido além de 5 dias? T-5531, R$ 12.600,00, vencido em 27/11: 6 dias; não passa, motivo ATRASO, em vermelho. 3, O pedido cabe no disponível do grupo? R$ 61.800,00 contra R$ 54.500,00 disponíveis; não passa, motivo LIMITE, excesso de R$ 7.300,00, em vermelho. 4, Todos os portões passaram? Se sim, o pedido segue para faturar sem ninguém tocar; não, vai à fila com os 2 motivos, em laranja. À direita, um quadro laranja, Fila de liberação: PV 88412, matriz; motivos ATRASO, 6 dias, e LIMITE, mais 7.300,00; alçada pelo excesso acumulado do grupo: até 10 mil, analista; até 50 mil, gerente; acima, diretoria; ATRASO, só gerente; registro da decisão: quem, quando, motivo, valor e validade. Embaixo, um quadro verde, O que aconteceu no exemplo: às 14h o pagamento do T-5531 é baixado pela conciliação; o sistema refaz os portões; o portão 2 passa, o disponível vira R$ 67.100,00 e o pedido cabe, sobrando R$ 5.300,00; os dois motivos caem e o pedido sai da fila sozinho, com o recálculo registrado na trilha; ninguém precisou liberar à mão, e ninguém pôde liberar só um dos motivos. No rodapé, a nota de que regras, alçadas, tolerância e valores são do exemplo fictício, não política de crédito recomendada, e de que empresas, títulos e pessoas são inventados, com contas conferidas em Python.](./torno-credito-portoes-bloqueio.svg)

*Exemplo fictício: regras, alçadas, tolerância, empresas, títulos e valores inventados; não é política de crédito recomendada. Ilustração original Torno, 2026.*

## Liberar um pedido não é aumentar o limite

São duas decisões que muitas empresas misturam, e o sistema precisa separar:

| | Liberação pontual | Aumento de limite |
|---|---|---|
| O que muda | Só aquele pedido passa | O limite do cliente, para todos os pedidos |
| Quem decide | Alçada pelo excesso | Quem aprova limite, geralmente acima |
| Validade | Até faturar, ou um prazo | Até a próxima revisão |
| Base | Contexto do pedido | Análise do cliente: histórico, documentos, consultas |
| Efeito colateral | O cliente fica acima do limite até pagar | Todos os próximos pedidos cabem |

O sinal de que a separação não existe é o "aumento temporário" que ninguém desfaz: o limite sobe para um pedido e fica lá. Se a empresa quiser limite temporário, ele precisa ter data de fim no próprio cadastro, e o sistema volta ao valor anterior sozinho.

**Muitas liberações pontuais para o mesmo cliente** são um sinal de que o limite está errado, para baixo ou para cima. Um relatório de liberações por cliente, por quem liberou e por motivo ajuda o crédito a revisar o limite com dados, e a diretoria a ver se as alçadas estão sendo usadas como previsto.

## Revisão periódica e limite vencido

Limite dado há três anos com base num balanço de quatro anos atrás não diz muito sobre o cliente de hoje. Recomendo que cada limite tenha **data de aprovação, aprovador, base da decisão e data da próxima revisão**. A página do ERP estrangeiro tem justamente uma verificação que usa a [data da próxima revisão de crédito como gatilho](https://help.sap.com/saphelp_globext607_10/helpdata/en/93/74382d546011d1a7020000e829fd11/content.htm), e o manual do ERP brasileiro bloqueia novos pedidos quando o [limite não está aprovado](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/mercado/gestao-de-vendas/pedidos-de-vendas.htm).

Decisões que precisam estar escritas:

- **Periodicidade** por faixa de limite ou de risco.
- **Aviso antes de vencer**, para quem, com quanta antecedência.
- **O que acontece no vencimento**: bloqueia tudo, bloqueia só acima de um valor, ou só avisa.
- **Gatilhos de revisão fora do calendário**: atraso relevante, mudança de sócios, pedido muito acima do histórico.

## Limite por CNPJ, por raiz e por grupo econômico

Em B2B, o "cliente" raramente é um CNPJ só. Há matriz e filiais (mesma raiz de CNPJ, ordens diferentes) e há empresas diferentes do mesmo grupo (raízes diferentes, mesmos sócios ou controle). O risco é do grupo, mas os pedidos chegam por CNPJ.

O manual do ERP brasileiro, por exemplo, permite [limite no cliente, por empresa ou por filial, e limite do grupo de clientes, os dois verificados no fechamento do pedido](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/mercado/gestao-de-vendas/pedidos-de-vendas.htm). O que precisa estar decidido:

- **Matriz e filiais compartilham limite?** Se sim, a soma é automática pela raiz. O CNPJ alfanumérico mantém a raiz nas primeiras posições; o agrupamento e o que testar estão em [CNPJ alfanumérico](https://tornostudio.com/blog/cnpj-alfanumerico-sistema-adaptar-testar/).
- **Quem decide que duas raízes são do mesmo grupo**, com que documento, e quem pode desfazer. Isso não é automático: é uma decisão do crédito, registrada.
- **Limite do grupo e sublimite por empresa**, ou só um deles. Com os dois, o pedido precisa caber nos dois.
- **Atraso de uma empresa bloqueia as outras do grupo?**
- **Cadastro duplicado.** Se a mesma empresa existe duas vezes no cadastro, a exposição se parte em duas e cada metade cabe no limite. O tratamento está em [cadastro duplicado de clientes](https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/).

## Dados de crédito, birô e LGPD

Para dar e revisar limite, o crédito usa dados de dentro (histórico de pagamento, volume de compras) e de fora (consultas a birôs de crédito, documentos do cliente). Este artigo não recomenda birô e não escolhe base legal. O que o texto das leis diz, e o que isso pede do sistema:

**Lei do Cadastro Positivo.** A [Lei 12.414/2011](https://planalto.gov.br/ccivil_03/_Ato2011-2014/2011/Lei/L12414.htm) trata de bancos de dados com informações de adimplemento de pessoas naturais e jurídicas, formados para subsidiar a concessão de crédito, a venda a prazo e outras transações que impliquem risco financeiro (arts. 1º e 2º). Ela diz que as informações só podem ser usadas para análise de risco de crédito e para subsidiar essas transações (art. 7º), que só podem ser acessadas por quem mantém ou pretende manter relação comercial ou creditícia com o cadastrado (art. 15), e dá ao cadastrado o direito de conhecer os principais elementos e critérios da análise de risco, resguardado o segredo empresarial, e de **pedir ao consulente a revisão de decisão realizada exclusivamente por meios automatizados** (art. 5º, IV e VI). Desde a Lei Complementar 166/2019, que substituiu a exigência original de autorização prévia do cadastrado, o gestor está autorizado a abrir cadastro com informações de adimplemento de pessoas naturais e jurídicas, comunicando o cadastrado em até 30 dias, e só pode disponibilizar as informações a consulentes 60 dias depois da abertura (art. 4º, I e §§ 4º e 7º).

**LGPD.** A [LGPD](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13709.htm) protege dados de **pessoas naturais** (arts. 1º e 5º, I). Na minha leitura, no crédito B2B os dados da empresa cliente em si não são dados pessoais, mas os de sócios, avalistas e contatos são, e os de um empresário individual podem ser. A lei lista a [proteção do crédito](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13709.htm) entre as hipóteses de tratamento (art. 7º, X), pede que o tratamento se limite ao mínimo necessário para a finalidade (art. 6º, III) e dá ao titular o direito de pedir a revisão de decisões tomadas unicamente com base em tratamento automatizado, incluídas as que definem seu perfil de crédito, numa redação dada pela [Lei 13.853/2019](https://planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13853.htm) (art. 20). A redação original de 2018 falava em revisão "por pessoa natural"; o texto atual não traz essa exigência. Qual base legal sustenta o seu tratamento é decisão do controlador com o encarregado e o advogado.

**Na minha leitura, isso pede do sistema:**

- **Uma pessoa no caminho de toda recusa.** Se o limite ou o bloqueio sai de uma regra automática que usa dados de birô ou dados pessoais, há um caminho para revisão humana, registrado. Isso é recomendação da Torno, não exigência literal do art. 20 da LGPD na redação atual. O bloqueio automático por saldo, seguido de fila trabalhada por uma pessoa, já resolve boa parte disso.
- **Critérios escritos e explicáveis.** Se o cliente perguntar por que o pedido parou, o crédito consegue responder com os motivos registrados.
- **Consulta registrada.** Quem consultou que birô, quando, sobre quem, e para qual decisão. O pedido de um titular para saber o que a empresa tem sobre ele está em [pedido do titular na LGPD](https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/).
- **Guardar o necessário.** O relatório completo do birô sobre o sócio, anexado ao cadastro e visível para o comercial inteiro, é mais do que a decisão de limite precisa. Recomendo guardar a decisão, a data e a referência da consulta, com o relatório acessível só ao crédito e com prazo de guarda definido.

## Permissões

Como recomendação da Torno:

| Ação | Comercial | Analista de crédito | Gerente de crédito | Diretoria financeira | Faturamento | TI |
|---|---|---|---|---|---|---|
| Ver saldo disponível do cliente | Sim | Sim | Sim | Sim | Sim | Não |
| Ver composição da exposição e títulos | Resumo | Sim | Sim | Sim | Não | Não |
| Ver relatórios de birô e dados de sócios | Não | Sim | Sim | Sim | Não | Não |
| Liberar pedido, até a alçada | Não | Sim | Sim | Sim | Não | Não |
| Recusar pedido | Não | Sim | Sim | Sim | Não | Não |
| Propor limite novo | Sim | Sim | Sim | Sim | Não | Não |
| Aprovar limite, até a alçada | Não | Não | Sim | Sim | Não | Não |
| Ligar empresas num grupo econômico | Não | Propõe | Sim | Sim | Não | Não |
| Mudar fórmula, critérios, tolerâncias e alçadas | Não | Não | Propõe | Sim | Não | Executa com registro |
| Faturar pedido bloqueado | Não | Não | Não | Não | Não | Não |

A última linha é proposital: **ninguém fatura pedido bloqueado.** O pedido sai da fila liberado ou não sai. A matriz geral de perfis está em [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Trilha

A trilha responde: cada bloqueio, com os motivos e a composição da exposição naquele momento; cada liberação, recusa e saída automática, com quem, quando, motivo, valor do excesso e validade; cada limite aprovado, alterado ou vencido, com aprovador e base; cada ligação ou desligamento de empresas num grupo; cada consulta a birô, com quem consultou e para quê; e cada mudança de fórmula, critério, tolerância e alçada, com vigência. Guardar a **foto da exposição no momento da decisão** é o que permite, seis meses depois, explicar por que um pedido foi liberado com o cliente que depois deixou de pagar. O conteúdo de um bom registro está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## Integrações que mexem no saldo

O saldo disponível depende de sistemas que nem sempre são o mesmo:

- **Contas a receber**: título gerado no faturamento, baixa de pagamento, baixa parcial, estorno. Se a baixa demora um dia para chegar, o cliente fica um dia bloqueado sem motivo. A baixa automática pelo extrato está em [conciliação bancária](https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/).
- **Pedidos de outros canais**: portal, EDI, força de vendas. Todos entram pela mesma verificação.
- **Pagamento antecipado**, Pix ou cartão no pedido, que dispensa crédito: o pedido pago antes de faturar segue outra regra, tratada em [integração de pagamentos](https://tornostudio.com/blog/integracao-pagamentos-status-pedido-aceite/).
- **Birô de crédito**, quando há integração: o que é gravado, onde e com que acesso.

Em cada uma, a pergunta de aceite é a mesma: **se a integração atrasar ou falhar, o sistema bloqueia por segurança ou libera por padrão?** A resposta é do crédito, e precisa estar escrita.

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| O que entra na exposição | Crédito com financeiro | Fórmula única, com composição visível | Mesmo número na tela do vendedor, do crédito e no relatório |
| Valor do pedido na conta (impostos, frete) | Crédito com fiscal | Usa o valor que o cliente vai pagar | Pedido com IPI comparado pelo total da nota |
| Critérios de atraso e tolerância | Crédito | Bloqueio com motivo próprio | Título com 6 dias bloqueia, com 5 não |
| Alçadas de liberação | Diretoria financeira | Alçada pelo excesso acumulado, por motivo | Pedido dividido não cabe na alçada menor |
| Validade da liberação | Crédito | Liberação expira e o pedido volta à fila | Pedido liberado e não faturado no prazo volta |
| Limite e revisão | Crédito, com aprovação pela alçada | Data de revisão e bloqueio no vencimento | Pedido depois do vencimento para |
| Grupo econômico | Crédito | Soma das empresas ligadas | Pedidos de duas empresas do grupo somam |
| Comportamento se a integração falhar | Crédito com TI | Bloqueia ou libera, conforme escrito | Baixa atrasada não libera nem bloqueia errado |
| Dados de birô e guarda | Crédito com encarregado de dados | Acesso restrito e prazo de guarda | Comercial não vê relatório de birô |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Embalagens Modelo Ltda. fabrica potes e tampas plásticas e vende a prazo para indústrias de alimentos. Um dos clientes é o Grupo Laticínios Exemplo: a Laticínios Exemplo Ltda., com matriz (/0001) e uma filial (/0002) na mesma raiz de CNPJ, e a Queijaria Exemplo Ltda., de outra raiz, ligada ao grupo pelo crédito com base no contrato social. Empresas, pessoas, pedidos, títulos e valores são inventados; as contas foram conferidas em Python.

Pessoas: **Caio M.**, analista de crédito; **Renata S.**, gerente de crédito; **Helena V.**, diretora financeira; **Jorge P.**, vendedor.

Regras da empresa fictícia (escolhas do exemplo, não política de crédito recomendada):

- Limite do grupo de **R$ 300.000,00**, aprovado por Helena na segunda 15/06/2026, com revisão a cada seis meses: vence na terça 15/12/2026.
- Exposição = títulos a vencer + títulos vencidos + pedidos aprovados não faturados − adiantamentos não aplicados (a nota e o título nascem juntos). O pedido entra pelo total da nota.
- Atraso: título vencido há mais de 5 dias corridos bloqueia todos os pedidos do grupo.
- Alçada pelo excesso acumulado do grupo depois do pedido: até R$ 10.000,00, analista; até R$ 50.000,00, gerente; acima, diretoria. Motivo de atraso, só gerente ou diretoria.
- Liberação vale até o faturamento ou por 10 dias, o que vier primeiro.

### A posição na quinta 03/12, às 9h

| Empresa | Títulos a vencer | Vencidos | Pedidos aprovados | Adiantamentos | Exposição |
|---|---|---|---|---|---|
| Laticínios Exemplo, matriz | R$ 98.400,00 | R$ 12.600,00 | R$ 44.500,00 | − R$ 10.000,00 | R$ 145.500,00 |
| Laticínios Exemplo, filial | R$ 41.000,00 | — | R$ 30.000,00 | — | R$ 71.000,00 |
| Queijaria Exemplo | R$ 29.000,00 | — | — | — | R$ 29.000,00 |
| **Grupo** | **R$ 168.400,00** | **R$ 12.600,00** | **R$ 74.500,00** | **− R$ 10.000,00** | **R$ 245.500,00** |

Saldo disponível do grupo: R$ 300.000,00 − R$ 245.500,00 = **R$ 54.500,00**. O vencido é o título T-5531, da matriz, que venceu na sexta 27/11: em 03/12, está com **6 dias** de atraso.

### O pedido que parou e andou sozinho

Às 9h30, Jorge inclui o PV 88412 da matriz, de **R$ 61.800,00**. O pedido não cabe: excesso de R$ 61.800,00 − R$ 54.500,00 = **R$ 7.300,00**. E o T-5531 passou da tolerância. O pedido entra na fila com **dois motivos**, LIMITE e ATRASO. Caio teria alçada para o excesso de R$ 7.300,00, mas não para o atraso.

Às 14h, a conciliação baixa o pagamento do T-5531. O sistema recalcula: exposição de R$ 245.500,00 − R$ 12.600,00 = R$ 232.900,00, disponível de **R$ 67.100,00**, sem atraso. O PV 88412 cabe, sobram **R$ 5.300,00**, e o pedido sai da fila sozinho, com o recálculo na trilha. Com ele, a exposição do grupo vai a **R$ 294.700,00**. Na sexta 04/12, o PV 88412 é faturado: R$ 61.800,00 saem de pedidos e entram em títulos a vencer, e a exposição não muda.

### A liberação pontual

Na segunda 07/12, Jorge inclui o PV 88430 da filial, de **R$ 40.000,00**, para o pico de fim de ano. Excesso: R$ 40.000,00 − R$ 5.300,00 = **R$ 34.700,00**, acima da alçada de Caio e dentro da de Renata. Renata libera com o motivo "pedido sazonal; grupo sem atraso desde o pagamento de 03/12", validade de 10 dias, e **não altera o limite**. A exposição do grupo vai a **R$ 334.700,00**, R$ 34.700,00 acima do limite: até que pagamentos baixem esse valor, qualquer pedido novo do grupo para.

Se Jorge tivesse dividido o pedido em dois de R$ 20.000,00, o primeiro já passaria R$ 14.700,00 do disponível, acima da alçada de Caio, e o segundo levaria o excesso acumulado a R$ 34.700,00. Nenhum dos dois caberia na alçada do analista, porque a alçada olha o excesso acumulado do grupo, não o de cada pedido.

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Posição do grupo em 03/12, 9h | Exposição de R$ 245.500,00 com a composição por CNPJ da tabela; disponível de R$ 54.500,00 | Tela de análise e relatório, com o mesmo número |
| PV 88412 de R$ 61.800,00 às 9h30 | Bloqueado com dois motivos: LIMITE (excesso de R$ 7.300,00) e ATRASO (T-5531, 6 dias) | Fila e trilha |
| Simulação: Caio tenta liberar o PV 88412 às 10h | Recusado: Caio tem alçada para o excesso, não para o atraso | Tela e trilha |
| Baixa do T-5531 às 14h | Pedido sai da fila sozinho; disponível de R$ 67.100,00, sobra de R$ 5.300,00; trilha registra recálculo, não liberação manual | Trilha do pedido |
| Faturamento do PV 88412 em 04/12 | Exposição continua R$ 294.700,00: sai de pedidos, entra em títulos | Composição antes e depois |
| Simulação: o mesmo título vencido com 5 dias | Não bloqueia por atraso | Tela |
| PV 88430 de R$ 40.000,00 em 07/12 | Excesso de R$ 34.700,00 vai para a alçada de gerente; Renata libera com motivo e validade; limite continua R$ 300.000,00 | Fila, trilha e cadastro do limite |
| Simulação: dois pedidos de R$ 20.000,00 em vez de um | Excessos acumulados de R$ 14.700,00 e R$ 34.700,00; nenhum cabe na alçada do analista | Fila e trilha |
| Simulação: pedido de R$ 5.000,00 da Queijaria em 08/12 | Bloqueado por LIMITE: o grupo já está acima do limite, embora a exposição da Queijaria sozinha seja de R$ 29.000,00 | Fila |
| Simulação: Jorge aumenta a quantidade do PV 88430 depois de liberado | Pedido volta à fila com o novo excesso | Trilha |
| Simulação: PV 88430 ainda não faturado em 18/12, 11 dias depois da liberação | Liberação expirada; o pedido volta à fila | Trilha |
| Simulação: pedido do grupo na quarta 16/12, sem revisão registrada | Bloqueado por limite vencido, além de qualquer outro motivo | Fila e cadastro do limite |
| Simulação: falha da integração com contas a receber por 2 horas | Comportamento escrito pelo crédito (bloquear ou liberar) aplicado, com aviso | Log da integração e trilha |
| Simulação: Jorge tenta ver o relatório de birô do sócio da Queijaria | Acesso negado | Tela e registro de acesso |
| Simulação: Helena muda a tolerância de atraso para 3 dias em 10/12 | Bloqueios e liberações anteriores mantêm a regra antiga; os novos usam a nova | Histórico das regras |

*Fim do exemplo fictício. Empresas, pessoas, pedidos, títulos, limites, alçadas, tolerâncias, prazos e valores são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo não são política de crédito recomendada nem comportamento padrão de ERP.*

Antes de aceitar, pegue um cliente grande da carteira, com os dados copiados para o ambiente de teste, e tente responder com o sistema: quanto ele estava usando do limite ontem às 9h, e de que documentos vinha cada parcela; que pedidos dele pararam no último mês, por quais motivos, quem liberou e com que justificativa; se o limite está vigente e quem aprovou; e se as empresas do grupo estão somadas. As perguntas sem resposta são os requisitos. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é limite de crédito de clientes?

É o valor máximo que a empresa aceita ter a receber de um cliente, ou de um grupo de empresas, ao mesmo tempo, vendendo a prazo. No sistema, ele é comparado com a exposição do cliente, que soma o que ele já deve e o que já foi aprovado e não faturado. Quanto dar a cada cliente é decisão da política de crédito da empresa.

### Como calcular o saldo disponível de crédito de um cliente?

Limite aprovado menos a exposição. O que entra na exposição precisa ser decidido e escrito: nas documentações de ERP que li, títulos em aberto e pedidos aprovados ainda não faturados aparecem como parcelas, os pedidos de forma configurável, e uma delas inclui também o faturamento ainda não contabilizado. Outras parcelas possíveis, como cheques não compensados, saldo em consignação e, abatendo, adiantamentos não aplicados, são decisão da empresa. O importante é que a mesma fórmula seja usada em todas as telas e relatórios.

### Por que o pedido ficou bloqueado por crédito se o cliente tem limite?

Porque o bloqueio pode ter outros motivos além do saldo: um título vencido além da tolerância, o limite com revisão vencida ou o grupo econômico acima do limite, mesmo com a empresa sozinha dentro dele. Por isso o sistema deve mostrar cada motivo separado.

### Qual a diferença entre liberar o pedido e aumentar o limite?

A liberação pontual deixa passar só aquele pedido, por decisão de quem tem alçada para o excesso, e o limite continua o mesmo. O aumento de limite muda o valor para todos os pedidos seguintes, com análise do cliente e aprovação, em geral, de uma alçada maior.

### Posso bloquear pedidos automaticamente com base em dados de birô de crédito?

O que a lei permite no seu caso é pergunta para o advogado. O texto da Lei 12.414/2011 dá ao cadastrado o direito de pedir ao consulente a revisão de decisão tomada exclusivamente por meios automatizados, e a LGPD dá ao titular de dados pessoais direito parecido para decisões que definem o perfil de crédito. Para o sistema, a recomendação da Torno é registrar os critérios e manter uma pessoa no caminho de toda recusa.

Para transformar a planilha de limites e as liberações por e-mail em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) a fórmula de exposição que vocês usam hoje, se houver, a lista de critérios de bloqueio, as alçadas, um mês de pedidos bloqueados e liberados e um grupo de clientes com mais de um CNPJ.

*Fontes consultadas em 9 de dezembro de 2026: Presidência da República, Lei 12.414/2011 (texto compilado, com as alterações da Lei Complementar 166/2019), Lei 13.709/2018 (LGPD, texto compilado) e Lei 13.853/2019; Senior Sistemas, manual de processos "Pedidos de vendas" do Gestão Empresarial ERP 5.10.4; SAP, SAP Library, "Different Types of Credit Checks" (documentação de versão antiga do produto). Não lidos: o Decreto 9.936/2019, que regulamenta a Lei 12.414/2011; regulamentos e guias da ANPD sobre decisões automatizadas; normas sobre duplicata escritural e registro de recebíveis.*
