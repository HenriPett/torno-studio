---
content_id: torno-artigo-pt-20261207-previsao-demanda
intent_id: buyer-demand-forecast-accuracy-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Previsão de demanda no sistema da indústria ou distribuidora, do lado de quem especifica e aceita um sistema sob medida ou adapta o ERP: que histórico entra no cálculo (demanda × faturamento, ruptura e venda perdida, promoção, venda atípica, data do pedido × data da nota); nível de agregação (SKU, família, cliente, mês) e coerência entre níveis; métodos simples (média móvel, suavização exponencial, sazonal ingênuo) como referência e teste retroativo, sem método único certo; ajuste manual com motivo, dono e trilha, e medição do efeito do ajuste; versão congelada e horizonte firme; medição de erro (MAPE, WMAPE, viés) por horizonte (lag) e por nível, com convenção de sinal escrita; entrega da versão ao MRP e a compras; permissões; trilha; quem decide e critérios de aceite'
h1: 'Previsão de demanda no sistema: histórico, versões e erro, e o que testar antes de aceitar'
seo_title: 'Previsão de demanda no sistema: acuracidade e aceite | Torno'
seo_description: 'Previsão de demanda no sistema: histórico limpo, métodos simples, ajuste com motivo, versão congelada, MAPE, WMAPE e viés por lag e critérios de aceite.'
summary: 'Roteiro para responsáveis de planejamento, PCP, compras, comercial, controladoria e TI de indústrias e distribuidoras que querem que a previsão de demanda viva dentro do próprio sistema (sob medida ou ERP adaptado), e não numa planilha paralela: que histórico entra no cálculo e como ele é limpo (pedido × faturamento, ruptura, promoção, venda atípica); em que nível se prevê e como os níveis se somam; que métodos simples servem de referência e como compará-los num teste retroativo; como registrar ajuste manual com motivo e medir se ele ajudou; como congelar versões e definir horizonte firme; como medir o erro (MAPE, WMAPE, viés) por horizonte e por nível, com convenção de sinal escrita; como entregar a versão certa ao MRP e a compras; quem decide; e critérios de aceite (cenário, resultado esperado, evidência), com um exemplo fictício de novembro de 2026 conferido em Python.'
primary_question: 'O que uma indústria ou distribuidora precisa definir e testar no sistema para que a previsão de demanda use um histórico limpo e rastreável, seja feita no nível certo, tenha ajustes manuais com motivo e efeito medido, fique guardada em versões congeladas, tenha o erro medido por horizonte com fórmula e sinal escritos e chegue ao MRP e a compras na versão combinada, antes de aceitar o sistema?'
proposed_path: /blog/previsao-demanda-acuracidade-sistema-aceite/
canonical_url: https://tornostudio.com/blog/previsao-demanda-acuracidade-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Gerentes e analistas de planejamento de demanda, PCP, compras, comercial e trade marketing, controladoria e TI, e quem vai implementar o sistema, em indústrias e distribuidoras médias e grandes (200 ou mais pessoas) que planejam produção ou compras a partir de uma previsão mensal ou semanal por produto.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a planilha de previsão por um módulo dentro do sistema, ao encomendar um módulo sob medida, ao adaptar o ERP, ao ligar a previsão ao MRP ou ao processo de compras, ou ao revisar o processo depois de um trimestre de ruptura e excesso de estoque ao mesmo tempo.'
scope: 'Previsão de demanda de produto acabado ou revendido, mensal ou semanal: definição de demanda e limpeza do histórico (data do pedido × data da nota, ruptura e venda perdida, promoção, venda atípica, devolução); nível de agregação e coerência entre SKU, família, cliente e total; métodos simples como referência (média, ingênuo, sazonal ingênuo, média móvel, suavização exponencial) e teste retroativo; ajuste manual com motivo, dono, trilha e medição do efeito; versão, congelamento e horizonte firme; medição de erro (MAPE, WMAPE, viés) por horizonte e nível, com fórmula e sinal escritos; entrega ao MRP e a compras; permissões; trilha; integrações; quem decide; critérios de aceite com dados fictícios.'
not_scope: 'Recomendação, comparação ou escolha de software de planejamento, ERP, ferramenta estatística, modelo de aprendizado de máquina ou consultoria; escolha do melhor método para uma empresa concreta; modelos estatísticos avançados (ARIMA, regressão com variáveis externas, aprendizado de máquina), intervalos de previsão e cálculo estatístico do estoque de segurança; processo de S&OP completo, orçamento e metas de vendas; previsão de vendas de funil comercial (CRM); cálculo do MRP, programação da produção, kanban e reposição (cobertos em outros artigos); conciliação de painéis e importação de planilhas em geral (cobertas em outros artigos); qualquer resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-07T21:13:00Z'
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
  - path: https://tornostudio.com/blog/mrp-calculo-necessidade-materiais-sistema-aceite/
    reason: Trata o cálculo de necessidades que consome a previsão e deixa a previsão fora do escopo; aqui como a previsão é feita, versionada, medida e entregue ao MRP.
  - path: https://tornostudio.com/blog/programacao-producao-sequenciamento-capacidade-sistema-aceite/
    reason: Trata a sequência e a capacidade no chão de fábrica, depois do plano; aqui o número que alimenta o plano.
  - path: https://tornostudio.com/blog/kanban-producao-cartoes-reposicao-sistema-aceite/
    reason: Trata a reposição puxada pelo consumo e o dimensionamento de cartões; aqui a previsão que pode servir para redimensionar.
  - path: https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/
    reason: Trata lote, validade e FEFO no estoque; aqui o histórico de demanda que não deve perder a venda que faltou.
  - path: https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/
    reason: Trata a conciliação de indicadores entre painel e ERP; aqui a definição de um indicador específico, o erro da previsão.
  - path: https://tornostudio.com/blog/importacao-planilhas-sistema-tratar-erros/
    reason: Trata a importação de planilhas com erros; aqui a carga da previsão do comercial quando ela ainda chega por planilha.
  - path: https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/
    reason: Trata o fluxo de devolução e troca; aqui só a decisão de como a devolução entra no histórico de demanda.
  - path: https://tornostudio.com/blog/tabela-precos-cliente-descontos-sistema-aceite/
    reason: Trata preço e desconto por cliente; aqui a marcação de promoção no histórico.
  - path: https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/
    reason: Trata datas, cortes de período e relatórios; aqui a data que define o mês da demanda.
  - path: https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/
    reason: Trata regras de aprovação em geral; aqui a aprovação de ajuste grande e de mudança dentro do horizonte firme.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso em geral; aqui quem ajusta, congela, publica e corrige a previsão.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui cada ajuste, versão, limpeza de histórico e publicação.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a planilha de previsão de hoje em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'No livro Forecasting: Principles and Practice (3ª edição, Hyndman e Athanasopoulos, OTexts), seção 5.8, o erro de previsão é a diferença entre o valor observado e a previsão, e difere do resíduo por ser calculado no conjunto de teste e poder envolver previsões de vários passos à frente; medidas baseadas em erro percentual não têm unidade, mas ficam infinitas ou indefinidas quando o valor observado é zero, assumem valores extremos quando ele é próximo de zero, pressupõem zero com significado na unidade de medida e penalizam mais os erros negativos que os positivos; erros escalados (Hyndman e Koehler) são propostos como alternativa para comparar séries de unidades diferentes.'
    reference: https://otexts.com/fpp3/toolbox.html#sec-accuracy
    entity: 'Rob J. Hyndman e George Athanasopoulos, Forecasting: Principles and Practice, 3ª edição, OTexts (Monash University), capítulo 5'
    source_date: '2026-12-05'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Livro-texto aberto; a data da fonte é a da última modificação informada na página inicial do livro. Lido por ferramenta que devolve paráfrase e trechos curtos; a página da seção não abriu diretamente nesta sessão (limite do serviço de leitura), e o conteúdo veio da página do capítulo. O texto usa a convenção erro = observado − previsto.'
  - classification: FATO
    claim: 'No mesmo livro, seção 5.2, os métodos da média, ingênuo, sazonal ingênuo e com tendência linear (drift) são descritos como extremamente simples e surpreendentemente eficazes, e usados como referência (benchmark) para garantir que um método novo seja melhor que essas alternativas simples.'
    reference: https://otexts.com/fpp3/toolbox.html#sec-simple-methods
    entity: 'Rob J. Hyndman e George Athanasopoulos, Forecasting: Principles and Practice, 3ª edição, OTexts, seção 5.2'
    source_date: '2026-12-05'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Lido por ferramenta que devolve paráfrase e trechos curtos. Não afirmo que método simples seja o melhor para qualquer série.'
  - classification: FATO
    claim: 'No mesmo livro, capítulo 8, as previsões por suavização exponencial são médias ponderadas de observações passadas com pesos que decaem exponencialmente; a suavização exponencial simples serve para séries sem tendência nem sazonalidade claras, com parâmetro alfa entre 0 e 1; no método sazonal de Holt-Winters, a versão aditiva é preferida quando a variação sazonal é aproximadamente constante e a multiplicativa quando ela muda em proporção ao nível.'
    reference: https://otexts.com/fpp3/exponential-smoothing.html
    entity: 'Rob J. Hyndman e George Athanasopoulos, Forecasting: Principles and Practice, 3ª edição, OTexts, capítulo 8'
    source_date: '2026-12-05'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Lido por ferramenta que devolve paráfrase e trechos curtos.'
  - classification: FATO
    claim: 'No mesmo livro, seção 6.7, os ajustes por julgamento devem ser usados com parcimônia, são mais eficazes quando há informação adicional relevante fora do modelo, parecem mais precisos quando são grandes, e ajustes pequenos, especialmente para cima, prejudicam a precisão; não devem tentar corrigir padrão sistemático dos dados; uma abordagem estruturada melhora os ajustes, e exigir que cada ajuste seja documentado e justificado torna mais difícil sobrepor a previsão estatística.'
    reference: https://otexts.com/fpp3/judgmental.html#sec-judgmental-adjustments
    entity: 'Rob J. Hyndman e George Athanasopoulos, Forecasting: Principles and Practice, 3ª edição, OTexts, seção 6.7'
    source_date: '2026-12-05'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Lido por ferramenta que devolve paráfrase e trechos curtos.'
  - classification: FATO
    claim: 'No mesmo livro, capítulo 11, previsões de séries hierárquicas precisam somar de forma coerente com a estrutura de agregação; na abordagem de baixo para cima, prevê-se cada série do nível de baixo e soma-se, com a desvantagem de que os dados do nível de baixo podem ser muito ruidosos; nas abordagens de cima para baixo, prevê-se o total e desagrega-se por proporções.'
    reference: https://otexts.com/fpp3/hierarchical-forecasting.html
    entity: 'Rob J. Hyndman e George Athanasopoulos, Forecasting: Principles and Practice, 3ª edição, OTexts, capítulo 11'
    source_date: '2026-12-05'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Lido por ferramenta que devolve paráfrase e trechos curtos. Não trato os métodos de reconciliação do capítulo.'
  - classification: FATO
    claim: 'Fildes, Goodwin, Lawrence e Nikolopoulos (International Journal of Forecasting, v. 25, n. 1, p. 3-23, 2009) analisaram mais de 60.000 previsões e resultados de quatro empresas da cadeia de suprimentos em que planejadores ajustam previsões estatísticas; em três delas, em média, os ajustes aumentaram a precisão; ajustes maiores tenderam a ajudar e os menores muitas vezes prejudicaram; ajustes para cima foram muito menos propensos a melhorar a precisão, o que os autores associam a otimismo.'
    reference: https://econpapers.repec.org/RePEc:eee:intfor:v:25:y:2009:i:1:p:3-23
    entity: 'Robert Fildes, Paul Goodwin, Michael Lawrence e Konstantinos Nikolopoulos, Effective forecasting and judgmental adjustments, International Journal of Forecasting, 2009, resumo no EconPapers (RePEc)'
    source_date: '2009-01-01'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Li o resumo, não o artigo completo; a data da fonte é aproximada pelo ano e número da revista. Os resultados valem para as empresas estudadas; não os generalizo para outra empresa.'
  - classification: FATO
    claim: 'No resumo de Makridakis, Spiliotis e Assimakopoulos sobre a competição M4 (International Journal of Forecasting, v. 34, n. 4, p. 802-808, 2018), 12 dos 17 métodos mais precisos foram combinações de abordagens majoritariamente estatísticas; a maior surpresa foi um método híbrido com características estatísticas e de aprendizado de máquina; os seis métodos puros de aprendizado de máquina foram mal, nenhum mais preciso que a referência de combinação e só um mais preciso que o Naïve2.'
    reference: https://econpapers.repec.org/RePEc:eee:intfor:v:34:y:2018:i:4:p:802-808
    entity: 'Spyros Makridakis, Evangelos Spiliotis e Vassilios Assimakopoulos, The M4 Competition: Results, findings, conclusion and way forward, International Journal of Forecasting, 2018, resumo no EconPapers (RePEc)'
    source_date: '2018-10-01'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Li o resumo, não o artigo completo; a data da fonte é aproximada pelo número da revista. A M4 usou 100.000 séries de vários domínios (página da competição no site da Universidade de Nicósia, https://www.unic.ac.cy/iff/research/forecasting/m-competitions/m4/); o resultado não diz qual método serve para uma empresa concreta.'
  - classification: FATO
    claim: 'O guia de cálculos de cadeia de suprimentos da AWS (Prescriptive Guidance) define WMAPE como a soma dos erros absolutos ponderados dividida pela soma da demanda real ponderada, e viés como (soma do real − soma da previsão) / soma do real; na versão lida, a fórmula impressa do MAPE não tem o valor absoluto, e o texto diz que o MAPE se calcula dividindo o MAD pela demanda média, conta que corresponde a outra medida.'
    reference: https://docs.aws.amazon.com/prescriptive-guidance/latest/supply-chain-calculations-quicksight/forecast-error.html
    entity: 'Amazon Web Services, AWS Prescriptive Guidance, Supply chain calculations for Amazon QuickSight, página Forecast error'
    source_date: '2026-12-07'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Documentação de fornecedor, citada só como exemplo de que nomes e sinais das medidas variam; não é norma nem recomendação. A página não mostrou data; uso a data da leitura. Lida por ferramenta que devolve paráfrase e trechos; a observação sobre o valor absoluto vale para a versão lida.'
  - classification: FATO
    claim: 'A documentação do Dynamics 365 Supply Chain Management distingue a precisão histórica da previsão, comparando a previsão usada no planejamento com a demanda histórica, da precisão do modelo, um MAPE que, quando se usa o serviço de previsão do Azure Machine Learning, é calculado num conjunto de teste interno definido como a última parte do histórico (por exemplo, os últimos 20%); outra página diz que, ao ajustar a previsão num nível agregado, o sistema distribui a mudança entre as linhas por alocação ponderada e marca em negrito a célula ajustada à mão.'
    reference: https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/monitor-forecast-accuracy
    entity: 'Microsoft Learn, Dynamics 365 Supply Chain Management, páginas Monitor forecast accuracy e Manual adjustments to the baseline forecast (https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/manual-adjustments-baseline-forecast)'
    source_date: '2025-10-03'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Documentação de fornecedor, citada só como exemplo de modelagem, sem recomendar o produto. Datas de atualização informadas: 17/06/2025 e 03/10/2025 (usada como data da fonte). A página de ajustes não informa motivo, autor nem se o ajuste sobrevive a um novo cálculo.'
  - classification: FATO
    claim: 'Pedregal, Trapero e Holgado (arXiv:2407.17920, julho de 2024) escrevem que dados censurados são críticos na gestão da cadeia de suprimentos quando há ruptura, que as vendas registradas não refletem corretamente a demanda quando há falta e que a demanda real costuma ser maior que as vendas, o que produz previsões em geral viesadas para baixo.'
    reference: https://arxiv.org/pdf/2407.17920
    entity: 'D. J. Pedregal, J. R. Trapero e E. Holgado, Tobit Exponential Smoothing, towards an enhanced demand planning in the presence of censored data, arXiv, 2024'
    source_date: '2024-07-25'
    checked_at: '2026-12-07T21:00:00Z'
    limit: 'Pré-publicação (arXiv); não verifiquei se foi publicada em revista com revisão por pares. Não trato o método Tobit proposto no artigo.'
  - classification: HIPÓTESE
    claim: 'A definição de demanda pela data do pedido, a camada de limpeza do histórico com marcações e motivo, o nível de previsão com regra de coerência, o teste retroativo de métodos simples, o ajuste com motivo, dono e efeito medido, a versão congelada imutável, o horizonte firme com tolerância, a medição por lag com fórmula e sinal escritos, a entrega da versão identificada ao MRP, os perfis de permissão e os critérios de aceite são recomendação de modelagem da Torno, não norma, prática de mercado nem comportamento de sistema de mercado.'
    reference: Modelo editorial deste artigo.
    entity: Torno
    checked_at: '2026-12-07T21:15:00Z'
    limit: 'Cada empresa precisa decidir e escrever as próprias regras com planejamento, comercial, PCP, compras, controladoria e TI; método, nível e horizonte dependem do negócio.'
  - classification: HIPÓTESE
    claim: 'A Tintas Exemplo Ltda., sua fábrica em Contagem (MG), as pessoas Renata L., Diego S., Fábio M., Sônia A. e Marcos V., a rede Casa & Obra Exemplo, os produtos, códigos, quantidades, versões, ajustes, datas e regras internas da empresa fictícia são modelo editorial, não empresa, pessoa, cliente, produto nem sistema reais.'
    reference: Modelo editorial deste artigo; degraus do histórico de outubro (1.240 − 90 + 60 + 150 − 320 = 1.040), teste retroativo de julho a outubro (WMAPE de 15,07%, 20,27% e 5,75%), erros de novembro por SKU, família e total (MAPE de 60,00%, WMAPE de 12,95%, viés de +8,13%, Látex −4,52%, total −0,11%), versões de novembro (950, 1.150 e 1.100 contra 1.000) e dias da semana conferidos em Python em 07/12/2026.
    entity: Torno
    limit: Não representam empresa, pessoa, cliente, produto ou sistema reais; as escolhas do exemplo não são recomendação de método nem de parâmetro.
---

*Leitura estimada: 18 minutos.*

**Para ter a previsão de demanda dentro do sistema, escreva e aprove sete regras antes de escolher qualquer método: o que conta como demanda (pedido, nota ou consumo) e como o histórico é limpo de ruptura, promoção e venda atípica, sempre com marcação e motivo; em que nível se prevê (SKU, família, cliente, mês ou semana) e como os níveis se somam; que métodos simples servem de referência e como eles são comparados num teste retroativo; quem pode ajustar o número, com que motivo, e como se mede se o ajuste ajudou; quando a previsão vira versão congelada e que meses ficam firmes; como o erro é medido (fórmula, sinal, horizonte e nível); e que versão vai para o MRP e para compras. Depois, teste com um mês fechado que tenha uma ruptura, um pedido atípico, uma promoção, um item que vendeu zero e um ajuste do comercial que errou.**

**Este artigo não recomenda método, software nem consultoria.** Cito um livro-texto aberto de previsão, dois artigos de revista acadêmica (pelo resumo), uma pré-publicação e a documentação de dois fornecedores, com fonte e data de leitura. Não há um método certo para todas as séries; o que o sistema precisa é deixar a empresa comparar, escolher, registrar e medir. A empresa, as pessoas, os produtos e os números do exemplo são inventados.

## O que dá errado quando a previsão mora numa planilha

A previsão de demanda costuma nascer numa planilha do planejamento ou do comercial, e funciona até o dia em que:

- o produto que faltou em setembro aparece com venda baixa em setembro, e a previsão de setembro do ano seguinte já nasce pequena;
- um pedido único de uma construtora entra no histórico como se fosse se repetir, e a fábrica produz de novo para um cliente que não volta;
- compras pergunta "que número vocês me passaram em agosto?" e ninguém sabe, porque a planilha foi sobrescrita;
- o comercial acrescenta 20% "por causa da campanha" em todo item, todo mês, e ninguém mede se a campanha veio;
- a diretoria vê "acuracidade de 87%" num painel e "MAPE de 60%" em outro, e as duas contas estão certas, com fórmulas diferentes.

Na minha leitura, o problema raramente é o método estatístico. É que a empresa não escreveu **o que conta como demanda**, **quem mexe no número**, **que número foi entregue a quem** e **como o erro é medido**. Um bom sistema **guarda o histórico bruto e o limpo lado a lado**, **separa a previsão estatística do ajuste humano**, **congela versões** e **mede o erro da versão que de fato foi usada**.

### Fonte, documentação de fornecedor, interpretação e recomendação

- **Livro-texto e pesquisa.** *Forecasting: Principles and Practice*, de Hyndman e Athanasopoulos (3ª edição, aberto); o artigo de Fildes e outros (2009) e o resumo da competição M4 (2018), lidos pelo resumo; uma pré-publicação de 2024 sobre ruptura.
- **Documentação de fornecedor.** Uma página da AWS e duas do Dynamics 365, só como exemplo de como nomes e contas variam. Não recomendo nenhum dos dois.
- **Interpretação e recomendação.** "Na minha leitura" é leitura minha; "recomendo" e o que "o sistema precisa" fazer são sugestão de modelagem da Torno.

## Onde este artigo termina e começam os outros

Aqui a previsão é **um número com origem, dono, versão e erro medido**. O cálculo que a consome, com estoque, lead time, lote e mensagens de ação, está em [MRP no sistema](https://tornostudio.com/blog/mrp-calculo-necessidade-materiais-sistema-aceite/), que deixa a previsão fora do escopo de propósito. A sequência na fábrica está em [programação da produção](https://tornostudio.com/blog/programacao-producao-sequenciamento-capacidade-sistema-aceite/); a reposição puxada pelo consumo, em [kanban de produção](https://tornostudio.com/blog/kanban-producao-cartoes-reposicao-sistema-aceite/). Se o problema é um painel que mostra número diferente do ERP, comece por [dashboard e ERP com números diferentes](https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/). Ficam fora: modelos estatísticos avançados, aprendizado de máquina, intervalos de previsão, estoque de segurança, o processo de S&OP inteiro, orçamento e metas, e a previsão de vendas do funil comercial no CRM, que é outra pergunta.

## O que conta como demanda: pedido, nota ou consumo

A primeira decisão é a mais ignorada: **que número do passado representa a demanda**. As opções comuns:

- **Faturamento (nota emitida).** Está sempre disponível e bate com o financeiro. Mas mostra o que a empresa **conseguiu entregar**, não o que o cliente pediu: o que faltou não aparece, e o pedido de um mês faturado no outro troca de mês.
- **Pedido (entrada do pedido).** Mostra o que o cliente pediu, na data em que pediu. Precisa tratar pedido cancelado, pedido duplicado e pedido alterado.
- **Consumo ou saída de estoque.** Útil para peça de reposição, matéria-prima e transferência entre filiais.

Não existe resposta universal, mas a regra precisa estar escrita: **que data define o mês** (data do pedido, data pedida pelo cliente, data da nota) e **que quantidade conta** (pedida, confirmada, faturada). A data que corta o período é a mesma discussão de [datas e cortes de período](https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/), com consequência direta na previsão.

### Ruptura e venda perdida

Quando falta produto, a venda registrada fica abaixo da demanda. Uma pré-publicação de 2024 sobre previsão com dados censurados resume o efeito: [as vendas registradas não refletem a demanda quando há falta, a demanda real costuma ser maior que as vendas, e isso produz previsões em geral viesadas para baixo](https://arxiv.org/pdf/2407.17920). O que recomendo no sistema:

- **Registrar o que faltou no pedido.** Item cortado por falta de estoque fica no pedido com quantidade pedida, atendida e motivo do corte; sem isso, a ruptura não se recupera depois.
- **Marcar períodos em ruptura.** Onde não há pedido registrado (balcão, loja própria), marcar os dias sem estoque, para que não sejam lidos como demanda baixa.
- **Não inventar venda perdida.** Se a empresa decidir estimar a demanda dos dias em ruptura, a estimativa é uma linha separada, com regra escrita e marcada como estimativa.

O cuidado com o estoque em si (lote, validade, FEFO) está em [estoque por lote e validade](https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/); aqui interessa que a falta deixe rastro no histórico.

### Promoção, venda atípica e devolução

- **Promoção.** A venda com preço promocional não some do histórico: ela é **marcada**, com o período e o desconto, para que o método não leia o pico como padrão e para que a próxima promoção possa ser prevista a partir das anteriores. O preço e o desconto vêm do cadastro comercial, como em [tabela de preços por cliente](https://tornostudio.com/blog/tabela-precos-cliente-descontos-sistema-aceite/).
- **Venda atípica.** Pedido único de obra, licitação, exportação pontual, pedido de um cliente que fechou. Não se apaga: **marca-se como fora da base**, com motivo e quem marcou, e o número continua visível.
- **Devolução.** Decida se devolução reduz a demanda do mês da venda, do mês da devolução ou nenhuma. Devolução por avaria no transporte normalmente não diz nada sobre a demanda; o fluxo da devolução está em [devolução e troca](https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/).

### Bruto e limpo, lado a lado

O sistema guarda **duas séries**: a bruta, que vem dos documentos e nunca é editada, e a limpa, que é a bruta mais as correções marcadas. Cada correção tem tipo (deslocamento de período, ruptura, atípico, promoção, devolução), quantidade, motivo, quem fez e quando. Assim, qualquer número da série limpa se explica por degraus a partir da bruta, e quem audita consegue desfazer uma decisão.

![Gráfico de degraus, no estilo cascata, intitulado Do faturamento à demanda base, com o selo exemplo fictício, para o SKU ESM-BR-3,6, esmalte branco em galão, em outubro de 2026, na Tintas Exemplo Ltda., em caixas, com eixo vertical de 0 a 1.400. Primeira barra cinza, faturado em outubro pela data da nota, 1.240. Degrau vermelho para baixo, menos 90, pedidos de setembro faturados em outubro, deslocados para setembro. Degrau verde para cima, mais 60, pedidos de outubro faturados em novembro, trazidos para outubro. Degrau verde para cima, mais 150, quantidades cortadas por falta de estoque e registradas no pedido. Degrau vermelho para baixo, menos 320, pedido único de uma construtora marcado como atípico e fora da base, com motivo. Última barra azul, demanda base de outubro, 1.040. Linhas tracejadas ligam o topo de cada degrau ao seguinte, e cada degrau mostra o valor acumulado: 1.150, 1.210, 1.360 e 1.040. Uma nota no rodapé diz que a série bruta não é editada, que cada degrau é uma marcação com tipo, motivo, autor e data, e que a venda em promoção fica na base, marcada, e não vira degrau.](./torno-previsao-degraus-historico.svg)

*Exemplo fictício: empresa, produto e quantidades inventados; a escolha da data do pedido como data da demanda e o tratamento de cada degrau são regras da empresa fictícia, não recomendação universal. Conta conferida em Python. Ilustração original Torno, 2026.*

## Em que nível prever: SKU, família, cliente, mês

A previsão pode ser feita por SKU, por família, por cliente ou canal, por filial, por mês ou por semana. O nível depende de quem usa o número: compras de matéria-prima pode precisar só da família; a produção, do SKU; a logística, do SKU por centro de distribuição.

O livro de Hyndman e Athanasopoulos lembra que, quando há vários níveis, as previsões precisam [somar de forma coerente com a estrutura de agregação](https://otexts.com/fpp3/hierarchical-forecasting.html). Ele descreve a abordagem de baixo para cima (prever cada SKU e somar), com a desvantagem de que **o nível de baixo costuma ser ruidoso**, e a de cima para baixo (prever o total e repartir por proporções). O que isso pede do sistema:

- **Um nível de previsão escrito por grupo de produto.** Por exemplo: família por mês, repartida em SKU pela participação dos últimos seis meses.
- **Regra de rateio visível.** Se o ajuste é feito na família, o sistema mostra como ele foi distribuído entre os SKUs. A documentação do Dynamics 365, por exemplo, diz que um ajuste num nível agregado é [distribuído entre as linhas por alocação ponderada](https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/manual-adjustments-baseline-forecast); seja qual for o sistema, a regra precisa estar escrita e ser testável.
- **Coerência obrigatória.** A soma dos SKUs é igual à família, que é igual ao total publicado. Diferença de arredondamento tem regra (por exemplo, vai para o SKU de maior volume).
- **O erro muda com o nível.** Como o exemplo vai mostrar, o erro da família é menor que o dos SKUs somados, porque erros para cima e para baixo se compensam. Medir só no nível agregado esconde o erro que a produção sente.

## Métodos simples, como referência

Não há método certo para todas as séries, e o sistema não precisa começar com um modelo sofisticado. O livro de Hyndman e Athanasopoulos descreve métodos [extremamente simples e surpreendentemente eficazes](https://otexts.com/fpp3/toolbox.html#sec-simple-methods), que servem de **referência**: qualquer método novo precisa ser melhor do que eles.

- **Média, ingênuo e sazonal ingênuo.** A média do histórico; o último valor; o valor do mesmo mês do ano anterior.
- **Média móvel.** A média dos últimos *n* meses (por exemplo, três).
- **Suavização exponencial.** Segundo o mesmo livro, uma [média ponderada das observações passadas com pesos que decaem exponencialmente](https://otexts.com/fpp3/exponential-smoothing.html); a versão simples serve para séries sem tendência nem sazonalidade claras e tem um parâmetro α entre 0 e 1, e o método de Holt-Winters acrescenta tendência e sazonalidade, aditiva quando a variação sazonal é mais ou menos constante, multiplicativa quando ela cresce com o nível.

Sobre métodos complexos, a competição M4 é uma referência pública: no resumo dos organizadores, [12 dos 17 métodos mais precisos foram combinações de abordagens majoritariamente estatísticas, e nenhum dos seis métodos puros de aprendizado de máquina superou a referência de combinação](https://econpapers.repec.org/RePEc:eee:intfor:v:34:y:2018:i:4:p:802-808). Isso não diz que método simples é sempre melhor; diz que **sofisticação não substitui comparação**.

O que recomendo no sistema:

- **Teste retroativo.** Escolhidos os meses de teste (por exemplo, os últimos quatro), cada método prevê cada mês usando só o que existia antes dele, e o sistema mostra o erro de cada um. O livro chama a atenção para isso: o erro de previsão é [medido em dados que o método não viu](https://otexts.com/fpp3/toolbox.html#sec-accuracy), diferente do resíduo do ajuste.
- **Método por grupo, com data.** O método escolhido para cada grupo de produto fica registrado, com parâmetros e data da escolha. Trocar de método é uma decisão, não um clique.
- **Precisão do modelo não é precisão da previsão.** A documentação do Dynamics 365 separa a [precisão do modelo, um MAPE num conjunto de teste interno, da precisão histórica, que compara a previsão usada no planejamento com a demanda](https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/monitor-forecast-accuracy). Para o aceite, vale a segunda: o erro da versão que de fato foi entregue.
- **Item novo e item de baixo giro.** Sem histórico, a previsão vem de regra escrita (item parecido, lançamento) e fica marcada assim. Item que vende zero em vários meses pede regra própria.

## Ajuste manual: motivo, dono e efeito medido

O comercial sabe de uma campanha, de um cliente novo, de um concorrente que saiu. Esse conhecimento não está no histórico, e o ajuste humano existe para isso. O livro de Hyndman e Athanasopoulos recomenda [usar ajustes com parcimônia, observa que eles são mais eficazes quando há informação relevante fora do modelo e diz que exigir que cada ajuste seja documentado e justificado torna mais difícil sobrepor a previsão estatística](https://otexts.com/fpp3/judgmental.html#sec-judgmental-adjustments). Diz também que ajustes pequenos, especialmente para cima, prejudicam a precisão, e que o ajuste não deve tentar corrigir um padrão sistemático dos dados.

A pesquisa de Fildes e outros (2009) analisou [mais de 60.000 previsões de quatro empresas da cadeia de suprimentos](https://econpapers.repec.org/RePEc:eee:intfor:v:25:y:2009:i:1:p:3-23): em três delas, em média, os ajustes aumentaram a precisão; os maiores tenderam a ajudar, os menores muitas vezes prejudicaram, e os ajustes para cima foram muito menos propensos a melhorar a precisão. Li o resumo, não o artigo completo, e o resultado vale para as empresas estudadas; mas ele basta para justificar **medir cada ajuste**.

O que recomendo no sistema:

- **Estatística e ajuste em campos separados.** A previsão final é a estatística mais o ajuste, e as duas ficam guardadas. Nunca se digita por cima da estatística.
- **Motivo obrigatório, de uma lista, com texto.** Campanha, cliente novo, perda de cliente, mudança de preço, lançamento, descontinuação, outro. Ajuste sem motivo não é aceito.
- **Dono e prazo.** Quem ajustou, quando e até que mês o ajuste vale. Ajuste sem prazo vira ajuste eterno.
- **Aprovação acima de um limite.** Ajuste acima de um percentual ou de uma quantidade vai para aprovação, como num [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/).
- **Efeito medido.** Depois que o mês fecha, o sistema compara o erro da estatística com o erro da final e mostra, por motivo e por pessoa, se o ajuste ajudou ou atrapalhou. É a pergunta que quase nenhuma planilha responde.
- **Planilha do comercial, se existir, entra por importação.** Com validação, recibo de erros e reenvio, como em [importação de planilhas](https://tornostudio.com/blog/importacao-planilhas-sistema-tratar-erros/), e cada linha vira ajuste com motivo.

## Versões, congelamento e horizonte firme

A previsão muda todo mês, e cada decisão foi tomada com o número daquele momento. Por isso o sistema precisa de **versões**:

- **Versão congelada.** Em data escrita (por exemplo, o último dia útil do mês), a previsão vira uma versão com identificador (V2026-10), que nunca mais é editada. A próxima mudança vai para a versão seguinte.
- **Lag (horizonte).** Para cada mês previsto, a distância entre o congelamento e o mês: a versão de 30/10 prevê novembro com lag 1 e dezembro com lag 2. Cada decisão usa um lag: compras de matéria-prima importada, com prazo longo, decide com lag 2; a produção, com lag 1.
- **Horizonte firme.** Nos primeiros meses da nova versão, onde compras e produção já se comprometeram, mudar o número além de uma tolerância exige aprovação. Fora disso, o planejamento ajusta livremente.
- **Versão de consenso, se houver.** A versão aprovada na reunião de consenso é a que vale; as outras ficam como rascunho.

O congelamento é o que permite medir o erro **da decisão que foi tomada**. Medir novembro com a previsão editada em 25 de novembro mede pouco.

![Gráfico de pontos em linhas horizontais, intitulado Novembro visto por três versões, com o selo exemplo fictício, para o SKU ESM-BR-3,6 da Tintas Exemplo Ltda., em caixas. Um eixo horizontal de 900 a 1.200 caixas e uma linha vertical verde na demanda real de novembro, 1.000. Três linhas, uma por versão congelada, cada uma com um círculo preto na previsão estatística, pelo sazonal ingênuo, e, quando há ajuste do comercial, uma linha laranja até um losango na previsão final. V2026-08, congelada na segunda 31/08/2026, lag 3: estatística 950, sem ajuste; erro final de 50 abaixo; efeito do ajuste, zero. V2026-09, congelada na quarta 30/09/2026, lag 2, usada por compras: estatística 950 e final 1.150, com a anotação mais 200, campanha na rede; erro final de 150 acima, contra 50 abaixo da estatística; efeito do ajuste, piorou 100. V2026-10, congelada na sexta 30/10/2026, lag 1, usada pela produção: estatística 950 e final 1.100, com a anotação mais 150, mesma campanha, menor; erro final de 100 acima, contra 50 abaixo da estatística; efeito do ajuste, piorou 50. Uma legenda identifica estatística, final com ajuste do comercial e demanda real. Um quadro no rodapé diz que a estatística deu 950 nas três versões porque novembro de 2025 teve 950 caixas, que a V2026-10 mudou menos 4,3 por cento sobre a V2026-09, 1.100 contra 1.150, dentro da tolerância de 10 por cento do horizonte firme, e que versão congelada não é editada.](./torno-previsao-versoes-novembro.svg)

*Exemplo fictício: produto, versões, ajustes, motivo, rede e quantidades inventados; o lag usado por compras e pela produção e a tolerância de 10% são escolhas da empresa fictícia. Contas conferidas em Python. Ilustração original Torno, 2026.*

## Como medir o erro: MAPE, WMAPE e viés

"Acuracidade da previsão" é um nome, não uma conta. Antes de aceitar qualquer painel, escreva **a fórmula, o sinal, o nível, o horizonte e o período**.

**O erro.** O livro de Hyndman e Athanasopoulos define o erro como [a diferença entre o valor observado e a previsão](https://otexts.com/fpp3/toolbox.html#sec-accuracy), ou seja, real menos previsto. Nada obriga a usar esse sinal, mas o sistema precisa usar um só e escrevê-lo.

**MAPE (erro percentual absoluto médio).** Para cada item, |real − previsto| ÷ real; depois, a média simples. O mesmo livro aponta os problemas das medidas percentuais: [ficam infinitas ou indefinidas quando o real é zero, assumem valores extremos quando ele é próximo de zero](https://otexts.com/fpp3/toolbox.html#sec-accuracy) e penalizam mais os erros negativos do que os positivos. Em linha de produto com muitos itens de baixo giro, o MAPE é dominado por eles.

**WMAPE (MAPE ponderado).** A soma dos erros absolutos dividida pela soma do real. Cada item pesa pelo volume, e um item que vendeu zero não quebra a conta (a não ser que todos vendam zero). Em alguns materiais aparece como WAPE.

**Viés.** A soma dos erros com sinal, dividida pela soma do real. Mostra se a previsão erra sistematicamente para um lado. Erros para cima e para baixo se cancelam, por isso o viés precisa ser lido **junto** com o WMAPE e **por vários meses**: um mês só é sinal, não prova.

**Acuracidade como 1 − erro.** Se o painel mostra "acuracidade = 100% − erro", escreva qual erro e o que acontece quando ele passa de 100%.

O cuidado com nomes e sinais não é teórico. A página de cálculos de cadeia de suprimentos da AWS, que li como exemplo, define [o viés como (soma do real − soma da previsão) ÷ soma do real](https://docs.aws.amazon.com/prescriptive-guidance/latest/supply-chain-calculations-quicksight/forecast-error.html), o que dá número **negativo** quando a previsão fica acima; e, na versão que li, a fórmula impressa do MAPE não tem o valor absoluto, enquanto o texto diz que ele se calcula dividindo o MAD pela demanda média, conta que corresponde a outra medida. Se um documento de referência mistura assim, o contrato do sistema precisa trazer a fórmula escrita e um exemplo numérico.

O que recomendo no sistema:

- **Fórmula, sinal e nome no próprio relatório**, com um exemplo calculado na tela de ajuda.
- **Erro por lag.** O erro de lag 2 mede a decisão de compras; o de lag 1, a da produção. Misturar os dois não mede nenhuma.
- **Erro por nível.** SKU, família e total, cada um com seu número. O erro do SKU nunca é a média do erro das famílias.
- **Base de comparação.** O erro da estatística, o da final e o de um método simples de referência, lado a lado, no mesmo período.
- **Item com real zero.** Regra escrita: no MAPE, fica fora e aparece numa contagem separada; no WMAPE, entra.
- **Recalculável.** O relatório de erro é recalculado a partir das versões congeladas e da demanda limpa; nenhum número de acuracidade é digitado. Se o painel e o ERP divergirem, a conciliação segue o método de [dashboard e ERP com números diferentes](https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/).

![Placar de erro de novembro de 2026 da Tintas Exemplo Ltda., com o selo exemplo fictício, intitulado Erro por família e por lag. Uma tabela com três linhas, Esmalte, Látex e Total, e duas colunas, lag 1, versão de 30/10, usada pela produção, e lag 2, versão de 30/09, usada por compras. Cada célula traz o WMAPE em destaque e, abaixo, o viés com um símbolo e uma cor, triângulo para cima em laranja quando a previsão ficou acima e triângulo para baixo em azul quando ficou abaixo, e o total previsto. Esmalte, real de 1.660 caixas: lag 1, WMAPE 12,95 por cento, viés mais 8,13 por cento, acima, previsto 1.795; lag 2, WMAPE 14,46 por cento, viés mais 7,23 por cento, acima, previsto 1.780. Látex, real de 3.100: lag 1, WMAPE 4,52 por cento, viés menos 4,52 por cento, abaixo, previsto 2.960; lag 2, WMAPE 8,71 por cento, viés menos 6,77 por cento, abaixo, previsto 2.890. Total, real de 4.760: lag 1, WMAPE 7,46 por cento, viés menos 0,11 por cento, quase zero, em cinza, previsto 4.755; lag 2, WMAPE 10,71 por cento, viés menos 1,89 por cento, abaixo, previsto 4.670. Uma nota abaixo da tabela diz que o viés total de menos 0,11 por cento esconde o Esmalte acima e o Látex abaixo. Abaixo, um quadro com o Esmalte em lag 1 por SKU, com real, previsto e erro percentual: ESM-BR-3,6, 1.000 e 1.100, 10 por cento; ESM-PT-3,6, 400 e 360, 10 por cento; ESM-BR-0,9, 250 e 300, 20 por cento; ESM-AZ-0,9, em vermelho, 10 e 30, 200 por cento; ESM-VD-0,9, em vermelho, 0 e 5, indefinido. Na base do quadro: MAPE dos quatro itens com real acima de zero, 60,00 por cento; WMAPE dos cinco itens, 12,95 por cento, 215 dividido por 1.660; sem o ESM-AZ-0,9, o MAPE seria 13,33 por cento. Rodapé com as fórmulas: WMAPE igual à soma dos erros absolutos dividida pela soma do real; viés igual à soma do previsto menos a soma do real, dividida pela soma do real, positivo quando a previsão fica acima.](./torno-previsao-placar-erro.svg)

*Exemplo fictício: produtos, famílias, versões e quantidades inventados; a convenção de sinal do viés (positivo quando a previsão fica acima) é escolha da empresa fictícia, e há documentação que usa o sinal oposto. Contas conferidas em Python. Ilustração original Torno, 2026.*

## Entrega ao MRP e a compras

A previsão só serve se chegar a quem decide, na versão combinada. O que recomendo:

- **O MRP recebe uma versão identificada.** Cada rodada do MRP registra qual versão de previsão usou, e a versão não muda debaixo dele. O cálculo de necessidade, o consumo da previsão pelos pedidos firmes e as mensagens de ação estão em [MRP no sistema](https://tornostudio.com/blog/mrp-calculo-necessidade-materiais-sistema-aceite/).
- **Uma fonte de demanda só.** O MRP não pode somar a previsão e o pedido do mesmo cliente para o mesmo mês. A regra de consumo da previsão pelos pedidos é escrita uma vez, e o teste de aceite tem um caso para ela.
- **Unidade e calendário.** Caixas viram unidades pela conversão do cadastro; mês vira semana por regra escrita.
- **Compras vê o lag que usa.** A tela de compras mostra a versão e o erro histórico daquele lag para o item, para que o comprador saiba quanto o número costuma errar.
- **Publicação é um evento.** Publicar a versão para o MRP e para compras fica na trilha, com quem publicou e quando, e com a lista de itens que mudaram além da tolerância.

## Permissões

Como recomendação da Torno:

| Ação | Comercial | Planejamento de demanda | PCP e compras | Controladoria | TI |
|---|---|---|---|---|---|
| Ver histórico bruto e limpo | Sim | Sim | Sim | Sim | Sim |
| Marcar ruptura, atípico ou promoção no histórico | Propõe | Sim, com motivo | Não | Vê | Não |
| Escolher método e parâmetros por grupo | Não | Sim, com registro | Opina | Vê | Não |
| Lançar ajuste com motivo | Sim, nos seus clientes ou famílias | Sim | Não | Não | Não |
| Aprovar ajuste acima do limite | Não | Sim, gerente | Opina | Não | Não |
| Congelar e publicar versão | Não | Sim | Recebe | Vê | Não |
| Mudar número no horizonte firme além da tolerância | Não | Propõe | Aprova | Não | Não |
| Editar versão congelada | Não | Não | Não | Não | Não |
| Definir fórmula do erro e convenção de sinal | Não | Propõe | Opina | Aprova | Implementa |

A matriz geral de perfis está em [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Trilha

A trilha responde: que documento gerou cada ponto do histórico bruto; que marcação mudou cada ponto do histórico limpo, por quem, quando e por quê; que método e que parâmetros geraram cada estatística; cada ajuste, com motivo, autor, aprovação e prazo; cada versão congelada, com data e quem congelou; cada publicação ao MRP e a compras; cada mudança no horizonte firme e quem aprovou; e cada mudança na fórmula do erro. O conteúdo de um bom registro está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## Integrações

- **Vendas, faturamento e estoque.** Pedidos com quantidade pedida, atendida e cortada, notas, devoluções e dias sem saldo, com as datas que a regra usa.
- **Comercial.** Calendário de promoções e campanhas; planilha de ajustes, se existir, por importação validada.
- **MRP, compras e painel.** Versão identificada, unidade e calendário convertidos; erro recalculado das versões.
- **Ferramenta estatística externa, se houver.** Recebe o histórico limpo e devolve a estatística com método e data; ajuste, versão e erro continuam no sistema.

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| O que conta como demanda e que data define o mês | Planejamento, comercial e controladoria | Série bruta e limpa com marcações | Pedido de um mês faturado no outro |
| Ruptura, atípico, promoção e devolução | Planejamento, com comercial | Marcação com tipo, motivo e autor | Pedido atípico fora da base, ainda visível |
| Nível de previsão e rateio | Planejamento, com PCP e compras | Coerência entre níveis; rateio visível | Soma dos SKUs igual à família |
| Método por grupo | Planejamento | Teste retroativo; método registrado | Comparação com método simples |
| Ajuste e limite de aprovação | Comercial e planejamento | Campo separado; motivo; aprovação | Ajuste sem motivo recusado |
| Congelamento e horizonte firme | Planejamento, PCP e compras | Versão imutável; tolerância | Mudança acima de 10% exige aprovação |
| Fórmula, sinal, lag e nível do erro | Controladoria e planejamento | Erro recalculado das versões | Item com real zero; sinal do viés |
| Entrega ao MRP | PCP e TI | Versão identificada na rodada | MRP rodando com a versão errada |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Tintas Exemplo Ltda. fabrica tintas imobiliárias em Contagem (MG), tem cerca de 350 pessoas e vende a home centers, lojas de material de construção e construtoras. Prevê por SKU e mês, em caixas, para duas famílias, Esmalte e Látex. Empresa, pessoas, clientes, produtos e números são inventados; as contas foram conferidas em Python.

Pessoas: **Renata L.**, planejamento de demanda; **Diego S.**, comercial; **Fábio M.**, PCP; **Sônia A.**, compras; **Marcos V.**, controladoria.

Regras da empresa fictícia (escolhas do exemplo, não recomendação de método nem de parâmetro):

- A demanda é a quantidade **pedida**, pela **data do pedido**. Corte por falta de estoque fica registrado no pedido e volta para a demanda.
- Pedido único de obra é marcado como atípico e fica fora da base. Venda em promoção fica na base, marcada.
- A versão é congelada no último dia útil do mês. Compras de pigmento e resina usa lag 2; a produção, lag 1.
- Nos dois primeiros meses de cada nova versão, mudança acima de 10% sobre a versão anterior precisa de aprovação de Fábio e Sônia.
- Erro: WMAPE por família e lag; viés = (Σ previsto − Σ real) ÷ Σ real, **positivo quando a previsão fica acima**; MAPE só como informação, com itens de real zero contados à parte.

### Outubro: do faturamento à demanda base

Para o SKU ESM-BR-3,6 (esmalte branco, galão), o faturamento de outubro, pela data da nota, foi de **1.240** caixas. Renata limpa o histórico com quatro marcações: −90 de pedidos de setembro faturados em outubro; +60 de pedidos de outubro faturados em novembro; +150 cortados por falta de estoque, registrados nos pedidos; −320 de um pedido único de uma construtora, marcado como atípico. A demanda base de outubro fica em **1.040** (1.240 − 90 + 60 + 150 − 320).

### Teste retroativo de três métodos simples

Histórico limpo do mesmo SKU, em caixas: de julho a novembro de 2025, 760, 800, 900, 980 e 950; de janeiro a junho de 2026, 520, 560, 640, 680, 700 e 720. Renata compara três métodos prevendo julho a outubro de 2026, cada mês com o que existia no fim do mês anterior:

| Mês de 2026 | Real | Média móvel de 3 meses | Suavização exponencial (α = 0,3) | Sazonal ingênuo |
|---|---|---|---|---|
| Julho | 800 | 700,0 | 656,5 | 760 |
| Agosto | 850 | 740,0 | 699,6 | 800 |
| Setembro | 960 | 790,0 | 744,7 | 900 |
| Outubro | 1.040 | 870,0 | 809,3 | 980 |
| **WMAPE de julho a outubro** | **3.650** | **15,07%** | **20,27%** | **5,75%** |

A suavização exponencial começou com o nível de janeiro de 2026 (520). Os três métodos ficaram sempre abaixo do real (viés de −15,07%, −20,27% e −5,75%), porque a demanda de 2026 cresceu sobre 2025. Para esse SKU e esses meses, o sazonal ingênuo foi o melhor, e Renata mantém o registro dele como método do grupo, que já gerava a estatística das versões de agosto a outubro, agora com a data desta comparação. Para outro SKU, sem sazonalidade, o resultado pode ser outro, e o sistema precisa deixar a comparação ser refeita. A previsão estatística de novembro fica em **950** (o novembro de 2025); a média móvel daria o mesmo número por coincidência.

### Três versões para novembro

- **V2026-08**, congelada na segunda 31/08/2026, prevê novembro com lag 3: 950, sem ajuste.
- **V2026-09**, congelada na quarta 30/09/2026, lag 2, usada por compras: Diego lança +200, com o motivo "campanha de fim de ano na rede Casa & Obra Exemplo"; final de **1.150**.
- **V2026-10**, congelada na sexta 30/10/2026 (o dia 31 cai num sábado), lag 1, usada pela produção: Diego reduz o ajuste para +150, porque a campanha ficou menor; final de **1.100**, uma mudança de −4,3% sobre a versão anterior, dentro da tolerância de 10%.

A demanda limpa de novembro do SKU foi de **1.000** caixas, com 120 vendidas na campanha, marcadas como promoção. A estatística errou 50 para baixo nas três versões; a final errou 150 para cima em lag 2 e 100 em lag 1. O ajuste piorou o erro em 100 e em 50 caixas. O sistema mostra isso no fechamento, por motivo e por pessoa, e Renata leva o caso à reunião mensal: é a medição que decide como estimar a próxima campanha.

### Fechamento de novembro: erro por SKU, família e lag

Família Esmalte, em lag 1 (versão de 30/10):

| SKU | Real | Previsto | Erro (previsto − real) | Erro percentual absoluto |
|---|---|---|---|---|
| ESM-BR-3,6 | 1.000 | 1.100 | +100 | 10% |
| ESM-PT-3,6 | 400 | 360 | −40 | 10% |
| ESM-BR-0,9 | 250 | 300 | +50 | 20% |
| ESM-AZ-0,9 | 10 | 30 | +20 | 200% |
| ESM-VD-0,9 | 0 | 5 | +5 | indefinido |
| **Família** | **1.660** | **1.795** | **+135** | |

- **MAPE** dos quatro itens com real acima de zero: (10 + 10 + 20 + 200) ÷ 4 = **60,00%**. Sem o ESM-AZ-0,9, seria 13,33%: um item de 10 caixas decide o número.
- **WMAPE** dos cinco itens: (100 + 40 + 50 + 20 + 5) ÷ 1.660 = 215 ÷ 1.660 = **12,95%**.
- **Viés**: (1.795 − 1.660) ÷ 1.660 = **+8,13%**, previsão acima. Pela convenção da AWS citada acima, o mesmo mês daria −8,13%.
- **Erro da família agregada**: |1.660 − 1.795| ÷ 1.660 = 8,13%, menor que o WMAPE por SKU, porque erros para cima e para baixo se compensam.

Placar de novembro por família e lag:

| Família | Real | Lag 1: previsto, WMAPE, viés | Lag 2: previsto, WMAPE, viés |
|---|---|---|---|
| Esmalte | 1.660 | 1.795; 12,95%; +8,13% | 1.780; 14,46%; +7,23% |
| Látex | 3.100 | 2.960; 4,52%; −4,52% | 2.890; 8,71%; −6,77% |
| **Total** | **4.760** | **4.755; 7,46%; −0,11%** | **4.670; 10,71%; −1,89%** |

No Látex, os três SKUs (2.000, 800 e 300 reais) foram previstos abaixo em lag 1 (1.900, 780 e 280) e em dois dos três em lag 2 (1.800, 760 e 330). O viés total de −0,11% em lag 1 parece perfeito e esconde o Esmalte acima e o Látex abaixo. Marcos pede que o painel mostre viés por família, nunca só o total, e que o sinal fique escrito no cabeçalho. Um mês só não prova viés; a regra da empresa é olhar três meses seguidos antes de mudar método ou ajuste.

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Histórico de outubro do ESM-BR-3,6 | Bruto 1.240; quatro marcações; limpo 1.040 | Série bruta, limpa e marcações com autor |
| Simulação: editar o faturamento bruto de outubro | Recusado; correção só por marcação com motivo | Tela e trilha |
| Pedido atípico de 320 caixas | Fora da base, visível, com motivo e autor | Histórico limpo e trilha |
| Teste retroativo de julho a outubro | WMAPE de 15,07%, 20,27% e 5,75%; método registrado com data | Relatório recalculado |
| Simulação: ajuste de +150 sem motivo | Recusado | Tela |
| V2026-10 com mudança de −4,3% em novembro | Aceita sem aprovação, dentro da tolerância | Versão e trilha |
| Simulação: mudar novembro para 1.300 na V2026-10 | Exige aprovação de Fábio e Sônia (+13,0% sobre 1.150) | Fluxo de aprovação |
| Simulação: editar a V2026-09 depois de congelada | Recusado | Tela e trilha |
| Rodada do MRP de novembro | Registra a versão V2026-10; não soma previsão e pedido do mesmo mês duas vezes | Log da rodada e caso de consumo |
| Fechamento de novembro do ESM-BR-3,6 | Estatística erra 50; final erra 150 (lag 2) e 100 (lag 1); efeito do ajuste: piorou 100 e 50 | Relatório de efeito do ajuste |
| Erro do Esmalte em lag 1 | MAPE 60,00% com um item fora; WMAPE 12,95%; viés +8,13% | Relatório com fórmula e sinal |
| Placar por família e lag | Valores da tabela acima; total com viés −0,11% e famílias com sinais opostos | Painel recalculado das versões |
| Simulação: comercial tenta mudar a fórmula do erro | Recusado; só controladoria aprova | Perfis |

*Fim do exemplo fictício. Empresa, pessoas, clientes, produtos, versões e quantidades são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo não são recomendação de método, parâmetro ou tolerância, nem comportamento padrão de ERP ou software de planejamento.*

Antes de aceitar, pegue três meses fechados e tente responder com o sistema: que pedidos foram cortados por falta de estoque e se voltaram para a demanda; que vendas foram marcadas como atípicas, por quem e por quê; que número cada versão deu para cada mês, e qual delas o MRP e compras usaram; que ajustes foram feitos, com que motivo, e se ajudaram; e qual foi o erro por lag e por família, com a fórmula escrita. As perguntas sem resposta são os requisitos. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é previsão de demanda?

É a estimativa de quanto os clientes vão pedir de cada produto num período futuro, a partir do histórico e de informação que ele não tem, como campanhas. No sistema, é um número com origem, método, ajuste, versão e erro medido.

### Como calcular a acuracidade da previsão?

Escolha e escreva uma medida de erro. A mais usada em operações com muitos itens é o WMAPE: some os erros absolutos (|real − previsto|) dos itens e divida pela soma do real. Se o painel mostrar acuracidade como 100% menos esse erro, escreva isso no relatório. Meça por horizonte (lag) e por nível, sempre com a versão congelada que foi usada na decisão.

### Qual a diferença entre MAPE e WMAPE?

O MAPE é a média simples dos erros percentuais de cada item, então um item de baixo volume com erro grande pesa tanto quanto o item principal, e um item com venda zero deixa a conta indefinida. O WMAPE divide a soma dos erros absolutos pela soma do real, então cada item pesa pelo volume. No exemplo, o mesmo mês deu MAPE de 60,00% e WMAPE de 12,95%.

### O que é viés da previsão?

É a tendência de errar sempre para o mesmo lado. Calcula-se somando os erros com sinal e dividindo pela soma do real. O sinal depende da convenção: há quem use previsto menos real e quem use real menos previsto, por isso o sistema precisa escrever a convenção no relatório. Um mês só não prova viés; olhe vários meses e cada família separada.

### Qual o melhor método de previsão de demanda?

Não há um método melhor para todas as séries. Métodos simples, como sazonal ingênuo, média móvel e suavização exponencial, servem de referência, e qualquer método mais complexo precisa vencê-los num teste com meses que ele não viu. O sistema deve permitir comparar, registrar a escolha e medir o resultado.

Para transformar a planilha de previsão de hoje em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) três meses de pedidos com cortes por falta de estoque, as previsões que foram passadas a compras nesses meses, os ajustes do comercial com os motivos que existirem e o relatório de acuracidade que a empresa usa hoje, com a fórmula.

*Fontes consultadas em 7 de dezembro de 2026: Hyndman e Athanasopoulos, Forecasting: Principles and Practice, 3ª edição (OTexts), capítulos 5, 6, 8 e 11; resumos de Fildes e outros (International Journal of Forecasting, 2009) e de Makridakis, Spiliotis e Assimakopoulos sobre a M4 (mesma revista, 2018), no EconPapers, e página da M4 na Universidade de Nicósia; Pedregal, Trapero e Holgado (arXiv, 2024); página Forecast error do AWS Prescriptive Guidance; duas páginas do Dynamics 365 Supply Chain Management. Não lidos: os artigos completos de Fildes e outros e da M4, o artigo da M3 e o dicionário da ASCM (APICS).*
