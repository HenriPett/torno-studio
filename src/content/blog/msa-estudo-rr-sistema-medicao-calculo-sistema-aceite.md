---
content_id: torno-artigo-pt-20261231-msa-gage-rr
intent_id: buyer-msa-gage-rr-measurement-system-analysis-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Estudo R&R e análise do sistema de medição (MSA): desenho, média-amplitude e ANOVA, alfa da interação, percentual da tolerância, da variação total e de contribuição, ndc, registros e critérios de aceite do cálculo'
h1: 'Estudo R&R: o que o sistema precisa calcular, recusar e guardar'
seo_title: 'Estudo R&R: cálculo e 14 testes de aceite | Torno'
seo_description: 'Veja como calcular um estudo R&R, escolher entre tolerância e variação total, ler o ndc e testar planilha ou software com 14 casos e resultado esperado.'
summary: 'Roteiro para qualidade, metrologia e TI que vão especificar ou aceitar o cálculo de um estudo R&R: desenho com peças, operadores e repetições, exemplo fictício com as 90 leituras, tolerância, variação total e contribuição, método e alfa gravados, ndc, erros comuns com números, recusas, registros e 14 testes com resultado esperado.'
primary_question: 'O que o sistema precisa calcular, recusar e guardar em um estudo R&R, e como testar isso antes de aceitar?'
proposed_path: /blog/msa-estudo-rr-sistema-medicao-calculo-sistema-aceite/
canonical_url: https://tornostudio.com/blog/msa-estudo-rr-sistema-medicao-calculo-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: 'Qualidade, metrologia, engenharia de processo e TI de indústrias que medem peças para aprovar ou controlar o processo.'
buyer_stage: 'Especificação, contratação e aceite de planilha controlada, software estatístico, módulo de qualidade ou desenvolvimento sob medida.'
scope: 'Repetibilidade e reprodutibilidade; desenho cruzado; média-amplitude e ANOVA; alfa da interação; percentual da tolerância, da variação total e de contribuição; ndc; erros de cálculo; recusas; registros; exemplo fictício; aceite; escolha da solução.'
not_scope: 'Cálculo de viés, linearidade, estabilidade e incerteza; estudo de atributos; estudo aninhado; texto do manual AIAG MSA-4 e da IATF 16949, que não foram lidos; parecer de certificação; critério de cliente; comparação ou ranking de produtos; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-31T11:28:00Z'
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
  - path: https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/
    reason: 'Trata validade e critério do instrumento; aqui a variação do conjunto formado por instrumento, método e pessoas.'
  - path: https://tornostudio.com/blog/cep-controle-estatistico-processo-cartas-sistema-aceite/
    reason: 'Trata as cartas de controle; aqui a medição que alimenta essas cartas.'
  - path: https://tornostudio.com/blog/ppap-aprovacao-peca-producao-sistema-aceite/
    reason: 'Trata o pacote de aprovação da peça; aqui o cálculo do estudo de medição que entra nele.'
  - path: https://tornostudio.com/blog/fmea-processo-plano-controle-sistema-aceite/
    reason: 'Trata o plano de controle; aqui o estudo dos meios de medição citados nesse plano.'
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: 'Trata o conteúdo do registro de auditoria; aqui a correção de uma leitura do estudo.'
  - path: https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/
    reason: 'Trata a regra geral de arredondamento; aqui a ordem da conta e o truncamento do ndc.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar as regras do estudo em requisitos e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'IATF 16949, 7.1.5.1.1: estudos estatísticos da variação dos resultados de cada tipo de inspeção, com métodos e critérios dos manuais de referência e registro da aceitação do cliente para métodos alternativos; 7.1.5.2.1: verificação da versão do software usado no controle de produto e processo.'
    reference: 'https://www.dnv.com/siteassets/images/pdf-documents/iatf-2009-to-2016-comparison-matrix.pdf'
    entity: 'DNV, matriz comparativa ISO/TS 16949 e IATF 16949'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Fonte secundária. O texto oficial da IATF 16949 não foi lido, nem interpretações posteriores.'
  - classification: FATO
    claim: 'O manual AIAG MSA está listado na 4ª edição, de junho de 2010.'
    reference: 'https://webstore.ansi.org/standards/aiag/aiagmsa2010'
    entity: 'ANSI Webstore, ficha do AIAG MSA'
    source_date: '2010-06'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido. O manual é pago e não foi lido. Edição mais nova não verificada.'
  - classification: FATO
    claim: 'VIM: repetibilidade é a precisão de medição sob condições de repetibilidade.'
    reference: 'https://jcgm.bipm.org/vim/en/2.21.html'
    entity: 'JCGM/BIPM, VIM, verbete 2.21'
    source_date: '2014-12-01'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido. Paráfrase da Torno a partir do inglês.'
  - classification: FATO
    claim: 'VIM: reprodutibilidade é a precisão de medição sob condições de reprodutibilidade.'
    reference: 'https://jcgm.bipm.org/vim/en/2.25.html'
    entity: 'JCGM/BIPM, VIM, verbete 2.25'
    source_date: '2014-12-01'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido. Paráfrase da Torno.'
  - classification: FATO
    claim: 'VIM: as condições de reprodutibilidade incluem locais, operadores e sistemas de medição diferentes.'
    reference: 'https://jcgm.bipm.org/vim/en/2.24.html'
    entity: 'JCGM/BIPM, VIM, verbete 2.24'
    source_date: '2014-12-01'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido. Paráfrase da Torno.'
  - classification: FATO
    claim: 'Recomendação usual de 10 peças, 2 ou 3 operadores e 2 ou 3 repetições; 10 peças não bastam para estimar com precisão a variação entre peças.'
    reference: 'https://support.minitab.com/en-us/minitab/20/media/pdfs/translate/Assistant_Gage_R_and_R.pdf'
    entity: 'Minitab, white paper do Assistente'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido. Fonte de fornecedor de software.'
  - classification: FATO
    claim: 'Requisito da Ford reproduzido pela Motherson: mínimo de 10 peças, 3 operadores e 3 repetições; R&R reportado sobre a variação do estudo e sobre a tolerância; aceite pela tolerância.'
    reference: 'https://suppliers.motherson.com/storage/supplier-expectations/MPP/Appendix_L_--_Ford_CSR.pdf'
    entity: 'Motherson, apêndice L, requisitos específicos da Ford'
    source_date: '2025-02-12'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Reprodução de terceiro. Regra de um cliente; pode ter mudado.'
  - classification: FATO
    claim: 'No conjunto de exemplo, as 10 peças cobrem a faixa esperada do processo e são medidas em ordem aleatória.'
    reference: 'https://support.minitab.com/en-us/datasets/measurement-systems-analysis-data-sets/gage-data/'
    entity: 'Minitab, conjunto Gage data'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido.'
  - classification: FATO
    claim: 'Fórmulas da média-amplitude e constantes K1, K2, K3 e D4; AV negativo sob a raiz vira zero; ndc arredondado para baixo.'
    reference: 'https://jiahon.com.tw/en/gauge-rr-repeatability-reproducibility-guide/'
    entity: 'Jiahon, guia de R&R'
    source_date: '2026-11-04'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Fonte secundária, que atribui as constantes à AIAG MSA 4ª edição. A página arredonda D4 para 2,58; o artigo usa 2,574.'
  - classification: FATO
    claim: 'Conta dos componentes de variância por ANOVA, no modelo sem interação.'
    reference: 'https://blog.minitab.com/en/crossed-gage-rr-how-are-the-variance-components-calculated'
    entity: 'Minitab Blog'
    source_date: '2015-02-20'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido.'
  - classification: FATO
    claim: 'Alfa padrão de 0,05 para remover a interação, com 0,10 ou 0,25 como alternativas que tendem a mantê-la; multiplicador padrão 6, para 99,73%.'
    reference: 'https://support.minitab.com/en-us/minitab/help-and-how-to/minitab-environment/settings-and-defaults/control-charts-and-quality-tools/gage-r-r-study/'
    entity: 'Minitab, configurações do estudo R&R'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Configuração de um produto.'
  - classification: FATO
    claim: 'Muitos programas removem a interação quando p passa de certo valor, na maioria das vezes 0,25.'
    reference: 'https://www.spcforexcel.com/knowledge/measurement-systems-analysis/anova-gage-rr-part-3'
    entity: 'SPC for Excel'
    source_date: '2012-10'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Relato de prática. Não sustenta que 0,25 seja regra da AIAG.'
  - classification: FATO
    claim: 'A calculadora da SYMESTIC agrupa a interação com p acima de 0,25, exige combinações completas e arredonda o ndc para baixo.'
    reference: 'https://www.symestic.com/pt-pt/ferramentas/calculadora-msa-grr'
    entity: 'SYMESTIC, calculadora MSA'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Produto não testado. Citação sem recomendação.'
  - classification: FATO
    claim: 'Faixas de 10% e 30% para o percentual da variação, 1% e 9% para a contribuição, e ndc maior ou igual a 5.'
    reference: 'https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/is-my-measurement-system-acceptable/'
    entity: 'Minitab, citando AIAG MSA 4ª edição'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Fonte secundária; o manual não foi lido.'
  - classification: FATO
    claim: 'O manual da AIAG adverte, segundo citação, que usar só as faixas como critério de decisão não é prática aceitável.'
    reference: 'https://www.spcforexcel.com/knowledge/measurement-systems-analysis/acceptance-criteria-for-MSA'
    entity: 'SPC for Excel, citando AIAG MSA-4, p. 78'
    source_date: '2018-04-30'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Citação de segunda mão, parafraseada.'
  - classification: FATO
    claim: 'O ndc é truncado e, quando menor que 1, exibido como 1.'
    reference: 'https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/gage-study/crossed-gage-r-r-study/methods-and-formulas/number-of-distinct-categories'
    entity: 'Minitab, métodos e fórmulas'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. A fórmula aparece como imagem e não foi lida.'
  - classification: FATO
    claim: 'Variância negativa é reportada como zero; as contribuições somam 100%, e os percentuais de variação não.'
    reference: 'https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/gage-study/crossed-gage-r-r-study/methods-and-formulas/gage-r-r-table'
    entity: 'Minitab, métodos e fórmulas'
    source_date: '2026'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido.'
  - classification: FATO
    claim: 'Tabela antiga com K1 de 3,05, K2 de 2,70 e K3 de 1,62 para 3 repetições, 3 operadores e 10 peças.'
    reference: 'https://www.stat.purdue.edu/~kuczek/stat513/improved-gage-rr-measurement-studies.pdf'
    entity: 'Ermer, Quality Progress, cópia da Purdue University'
    source_date: '2006-03'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. A tabela não menciona 5,15. A relação com 5,15 é conta da Torno.'
  - classification: FATO
    claim: 'Prévia da MSA-3: 5,15 corresponde a 99% e 6 a 99,73%; saber qual foi usado é essencial ao comparar com a tolerância.'
    reference: 'https://webstore.ansi.org/preview-pages/AIAG/preview_AIAG+MSA-3-2003.pdf'
    entity: 'AIAG MSA-3, prévia na ANSI Webstore'
    source_date: '2002-03'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Edição anterior; só a prévia pública foi lida.'
  - classification: FATO
    claim: 'Resultados publicados do conjunto de exemplo por ANOVA, com alfa 0,05 e tolerância 8: p 0,974; %VT 27,86; %tolerância 22,68; %contribuição 7,76; ndc 4.'
    reference: 'https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/gage-study/crossed-gage-r-r-study/before-you-start/example'
    entity: 'Minitab, exemplo de R&R cruzado'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido.'
  - classification: FATO
    claim: 'As 90 leituras do conjunto de exemplo estão publicadas; a média-amplitude dá 26,68%.'
    reference: 'https://www.spcforexcel.com/knowledge/measurement-systems-analysis/three-methods-analyze-gage-rr-studies'
    entity: 'SPC for Excel'
    source_date: '2015-02-27'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. O texto da página cita 26,88% em um trecho e 26,68% na tabela; o recálculo dá 26,68%.'
  - classification: FATO
    claim: 'Média-amplitude do conjunto de exemplo: 26,68% e ndc 5.'
    reference: 'https://www.unistat.com/?p=1378'
    entity: 'Unistat'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido.'
  - classification: FATO
    claim: 'Saída com interação significativa: quadrados médios 311,246; 0,147; 0,497; 0,198; %VT 9,25; ndc 15; operador com variância zero.'
    reference: 'https://community.jmp.com/kvoqx44227/attachments/kvoqx44227/discussions/58818/1/MinitabCrossed.pdf'
    entity: 'Saída do Minitab anexada à comunidade JMP'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido. Sem as leituras individuais.'
  - classification: FATO
    claim: 'Estudo cruzado ou aninhado em ensaio destrutivo e suposição de lote homogêneo.'
    reference: 'https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/gage-studies-with-destructive-testing/'
    entity: 'Minitab, estudos com ensaio destrutivo'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Página lida em 2026-12-31 com ferramenta que extrai e resume, em parte de cópia armazenada; texto bruto não lido.'
  - classification: FATO
    claim: 'Kappa de pelo menos 0,75 indica boa concordância, segundo a AIAG, via Minitab.'
    reference: 'https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/attribute-agreement-analysis/kappa-statistics-and-kendall-s-coefficients/'
    entity: 'Minitab, estatística kappa'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido. Fonte secundária.'
  - classification: FATO
    claim: 'O capítulo 2.4 trata a variabilidade e o viés em seções separadas; linearidade e deriva são subtópicos do viés. Trata também de incerteza.'
    reference: 'https://itl.nist.gov/div898/handbook/mpc/section4/mpc4.htm'
    entity: 'NIST/SEMATECH e-Handbook, capítulo 2.4'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido.'
  - classification: FATO
    claim: 'Página de produto que descreve estudos de tipo 1, 2 e 3 e de atributos.'
    reference: 'https://hexagon.com/pt/products/q-das-solaramp'
    entity: 'Hexagon, Q-DAS solara.MP'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Lida em 2026-12-31 na pesquisa do artigo, por ferramenta que devolve extratos; não reaberta na redação; texto bruto não lido. Página comercial; produto não testado. Citação sem recomendação.'
  - classification: HIPÓTESE
    claim: 'O diâmetro de 25,000 mm, a tolerância, as 90 leituras, os operadores A, B e C, o desvio histórico de 0,015 mm e os testes são modelo editorial.'
    reference: 'Modelo editorial; contas refeitas em Python (numpy e scipy) em 31/12/2026. Média-amplitude: EV 0,00137853; AV 0,00039787; GRR 0,00143480; PV 0,00499864; TV 0,00520049; %VT 27,5897; %tolerância 8,6088; %contribuição 7,6119; ndc 4,9122. ANOVA: p da interação 0,081748; com interação, 27,4343; 9,2664; 7,5264; 4,9424; sem interação, 26,9067; 9,0897; 7,2397; 5,0471. No conjunto publicado, 34 de 36 comparações ficaram dentro do arredondamento; as duas diferenças estão na última casa.'
    entity: Torno
    checked_at: '2026-12-31T11:28:00Z'
    limit: 'Não representam cliente, produto nem sistema entregue. Leituras inventadas e escolhidas para mostrar mudanças de decisão.'
---

*Leitura estimada: 12 minutos.*

**O estudo R&R mede quanto da variação dos resultados vem da própria medição: do instrumento repetindo a mesma peça e da troca de operador. Para aceitar o cálculo, confira se o sistema grava a base do percentual, o método e as constantes, recusa dados incompletos e reproduz um resultado publicado.** Os 14 testes deste artigo verificam isso com números.

Em um estudo fictício, o erro de medição consumiu 8,61% da tolerância. O mesmo erro representou 27,59% da variação total. Pelas faixas mais usadas, o primeiro número é aceitável e o segundo depende da aplicação. Um relatório que mostra apenas "R&R" esconde essa diferença.

**Limite das fontes.** Não li no original o manual AIAG MSA-4, que é pago, nem a IATF 16949. As regras atribuídas a eles vêm de fontes secundárias, com link em cada ponto. Consultei as páginas com ferramenta que extrai e resume. Confirme os critérios no manual e nos requisitos do seu cliente.

## O que o estudo R&R mede

A análise do sistema de medição, ou MSA, avalia o conjunto: instrumento, método, pessoa, peça e ambiente. O R&R é uma parte dela, com dois componentes:

- **Repetibilidade (EV):** variação quando a mesma pessoa mede a mesma peça, nas mesmas condições. É a leitura prática da [definição do VIM](https://jcgm.bipm.org/vim/en/2.21.html).
- **Reprodutibilidade (AV):** variação quando [mudam as condições](https://jcgm.bipm.org/vim/en/2.25.html) de medição. No VIM, isso inclui [locais, operadores e sistemas](https://jcgm.bipm.org/vim/en/2.24.html). No estudo comum de chão de fábrica, muda sobretudo o operador.

A combinação das duas é o GRR. A variação entre as peças é PV, e a variação total é TV.

A [calibração](https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/) trata da relação entre o instrumento e um padrão. Um instrumento calibrado pode variar demais nas mãos de três pessoas. O contrário também ocorre: três pessoas podem repetir muito bem um valor deslocado. Por isso, R&R baixo não prova exatidão. O [NIST](https://itl.nist.gov/div898/handbook/mpc/section4/mpc4.htm) trata o viés em uma seção separada da variabilidade, com linearidade e deriva dentro dela.

Na cadeia automotiva, a IATF 16949 pede estudos estatísticos para os meios de inspeção do plano de controle, segundo a [matriz comparativa da DNV](https://www.dnv.com/siteassets/images/pdf-documents/iatf-2009-to-2016-comparison-matrix.pdf). O estudo costuma acompanhar o [PPAP](https://tornostudio.com/blog/ppap-aprovacao-peca-producao-sistema-aceite/) e se liga ao [plano de controle](https://tornostudio.com/blog/fmea-processo-plano-controle-sistema-aceite/). Fora dessa cadeia, veja o que o contrato exige.

## Como desenhar o estudo

O desenho comum é cruzado: todos os operadores medem todas as peças, o mesmo número de vezes. Um [documento técnico do Minitab](https://support.minitab.com/en-us/minitab/20/media/pdfs/translate/Assistant_Gage_R_and_R.pdf) descreve a recomendação usual de 10 peças, 2 ou 3 operadores e 2 ou 3 repetições. O mesmo texto avisa que 10 peças não bastam para estimar com precisão a variação entre peças.

Seu cliente pode fixar outro mínimo. Os requisitos da Ford, [reproduzidos pela Motherson](https://suppliers.motherson.com/storage/supplier-expectations/MPP/Appendix_L_--_Ford_CSR.pdf), pedem ao menos 10 peças, 3 operadores e 3 repetições. Também pedem o resultado nas duas bases, variação do estudo e tolerância. É a regra de um cliente.

Quatro cuidados antes de coletar:

1. **Peças que cobrem a faixa do processo.** Dez peças quase iguais reduzem PV e pioram o percentual da variação total. Peças escolhidas nos extremos fazem o inverso.
2. **Ordem aleatória.** O [conjunto de exemplo do Minitab](https://support.minitab.com/en-us/datasets/measurement-systems-analysis-data-sets/gage-data/) foi medido assim. O sistema deve sortear a ordem e guardá-la.
3. **Operador sem ver a leitura anterior.** Recomendo que a tela de coleta oculte os valores já lançados.
4. **Quem mede no estudo é quem mede na rotina.** Use o mesmo método e o mesmo instrumento.

## Exemplo calculado de ponta a ponta

Todos os dados são inventados e foram escolhidos para mostrar mudanças de decisão. A característica é um diâmetro de 25,000 ± 0,050 mm, com tolerância total de 0,100 mm. Três operadores mediram 10 peças, três vezes cada.

A tabela traz o desvio em milésimos de milímetro. O valor -5 corresponde a 24,995 mm.

| Operador e repetição | P1 | P2 | P3 | P4 | P5 | P6 | P7 | P8 | P9 | P10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A1 | -5 | -6 | -1 | 3 | 0 | 4 | 2 | -12 | 3 | -9 |
| A2 | -4 | -4 | 0 | 1 | 2 | 4 | 3 | -12 | 1 | -7 |
| A3 | -5 | -4 | -4 | 1 | 1 | 3 | 3 | -14 | -1 | -7 |
| B1 | -6 | -6 | -3 | 3 | 5 | 4 | 4 | -9 | 1 | -8 |
| B2 | -4 | -6 | 0 | 4 | 1 | 4 | 6 | -14 | 4 | -9 |
| B3 | -3 | -5 | 0 | 1 | 3 | 6 | 5 | -12 | 4 | -7 |
| C1 | -4 | -7 | -1 | 0 | 5 | 2 | 3 | -15 | 2 | -6 |
| C2 | -4 | -6 | -3 | 1 | 3 | 1 | 3 | -13 | 3 | -7 |
| C3 | -6 | -3 | -3 | 0 | 6 | 3 | 2 | -11 | 2 | -6 |

### Média-amplitude passo a passo

Este método cabe em uma planilha. As fórmulas e constantes estão neste [guia da Jiahon](https://jiahon.com.tw/en/gauge-rr-repeatability-reproducibility-guide/), que as atribui à 4ª edição do manual. Para 3 repetições, 3 operadores e 10 peças: K1 = 0,5908, K2 = 0,5231 e K3 = 0,3146.

```text
amplitude média das 30 células:             0,0023333
maior média - menor média dos operadores:   0,0009000
maior média - menor média das peças:        0,0158889

EV  = 0,0023333 x 0,5908                               = 0,0013785
AV  = raiz[(0,0009 x 0,5231)² - 0,0013785² / (10 x 3)] = 0,0003979
GRR = raiz(0,0013785² + 0,0003979²)                    = 0,0014348
PV  = 0,0158889 x 0,3146                               = 0,0049986
TV  = raiz(0,0014348² + 0,0049986²)                    = 0,0052005
```

Antes de usar o resultado, confira as amplitudes. O limite é D4 vezes a amplitude média: 2,574 × 0,0023333 = 0,006006 mm. O guia da Jiahon arredonda D4 para 2,58, e a conclusão é a mesma. A maior amplitude do estudo é 0,005 mm, então nenhuma célula precisa de investigação por esse critério.

## Tolerância, variação total ou contribuição

O mesmo GRR gera três percentuais:

| Percentual | Conta | Resultado | Referência usual |
|---|---|---:|---|
| Da tolerância | 6 × 0,0014348 ÷ 0,100 | 8,61% | 10% e 30% |
| Da variação total | 0,0014348 ÷ 0,0052005 | 27,59% | 10% e 30% |
| De contribuição | 0,0014348² ÷ 0,0052005² | 7,61% | 1% e 9% |

As faixas aparecem na [página do Minitab](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/is-my-measurement-system-acceptable/), que cita o manual da AIAG de 2010. Abaixo da primeira, o sistema de medição é aceitável; entre as duas, depende da aplicação e do custo; acima da segunda, precisa melhorar. São referências usuais, sem força de lei. O próprio manual, [segundo citação do SPC for Excel](https://www.spcforexcel.com/knowledge/measurement-systems-analysis/acceptance-criteria-for-MSA), adverte contra usar só essas faixas para decidir.

A contribuição é o quadrado do percentual da variação total. Por isso, 30% de um equivale a 9% do outro. Quem lê 7,61% na régua de 10% conclui "aceitável", quando a régua correta, de 1% e 9%, diz "depende".

![Exemplo fictício. Dois micrômetros desenhados na mesma escala, cada um com um bloco vermelho de 0,0086 mm entre os contatos, que representa 6 vezes o GRR. No de cima, a abertura é a tolerância total, 0,100 mm: o bloco ocupa 8,61% e fica na faixa abaixo de 10%. No de baixo, a abertura é a variação total do estudo, 6 vezes TV, igual a 0,0312 mm: o mesmo bloco ocupa 27,59% e fica na faixa de 10% a 30%.](./torno-msa-micrometro-duas-bases.svg)

*Exemplo fictício: o erro de medição é o mesmo, e o percentual depende da abertura com que ele é comparado. Ilustração original Torno Studio, 2026.*

Qual base usar? Minha leitura:

- **Tolerância**, quando a medição separa peça conforme de não conforme.
- **Variação total**, quando ela alimenta o acompanhamento do processo, como nas [cartas de CEP](https://tornostudio.com/blog/cep-controle-estatistico-processo-cartas-sistema-aceite/).

No exemplo, as peças variam pouco diante da tolerância. Seis vezes TV dá 0,0312 mm, contra 0,100 mm permitidos. O instrumento serve melhor para aprovar peça do que para enxergar pequenas mudanças no processo.

A variação total também pode vir do histórico. Com um desvio de processo hipotético de 0,015 mm, o percentual cai de 27,59% para 9,57% sem mudar nenhuma leitura. O relatório precisa dizer se a base saiu do estudo ou do histórico, e de qual período.

## Método e alfa da interação são parâmetros gravados

A média-amplitude não separa um efeito: a interação, quando um operador mede certas peças de modo diferente dos demais. A ANOVA separa. O Minitab mostra a [conta dos componentes](https://blog.minitab.com/en/crossed-gage-rr-how-are-the-variance-components-calculated) em um caso no qual a interação saiu do modelo.

O programa testa se a interação é significativa. Se o valor p fica acima do alfa configurado, ela sai do modelo e se junta à repetibilidade. No exemplo, p = 0,0817:

| Resultado | Média-amplitude | ANOVA, alfa 0,05 | ANOVA, alfa 0,25 |
|---|---:|---:|---:|
| Interação | não separa | removida | mantida |
| GRR (mm) | 0,0014348 | 0,0015149 | 0,0015444 |
| Da tolerância | 8,61% | 9,09% | 9,27% |
| Da variação total | 27,59% | 26,91% | 27,43% |
| De contribuição | 7,61% | 7,24% | 7,53% |
| ndc bruto | 4,912 | 5,047 | 4,942 |
| ndc exibido | 4 | 5 | 4 |

![Exemplo fictício. Painel com uma chave rotativa de duas posições, alfa 0,05 e alfa 0,25, e um visor com o valor p da interação, 0,0817. Na posição 0,05, a interação sai do modelo: GRR 9,09% da tolerância, 26,91% da variação total, ndc bruto 5,047, exibido 5. Na posição 0,25, a interação fica: GRR 9,27% da tolerância, 27,43% da variação total, ndc bruto 4,942, exibido 4. As 90 leituras são as mesmas nas duas posições.](./torno-msa-chave-alfa.svg)

*Exemplo fictício: uma configuração muda o ndc de 5 para 4 sem alterar nenhuma leitura. Ilustração original Torno Studio, 2026.*

O Minitab usa [0,05 como padrão](https://support.minitab.com/en-us/minitab/help-and-how-to/minitab-environment/settings-and-defaults/control-charts-and-quality-tools/gage-r-r-study/) e aceita outros valores. Segundo o [SPC for Excel](https://www.spcforexcel.com/knowledge/measurement-systems-analysis/anova-gage-rr-part-3), muitos programas usam 0,25, valor adotado também pela [calculadora da SYMESTIC](https://www.symestic.com/pt-pt/ferramentas/calculadora-msa-grr). Não confirmei a origem do 0,25 e não o atribuo à AIAG.

Defina método e alfa antes da coleta. Escolher depois de ver o ndc permite procurar a configuração que aprova.

## ndc: quantas categorias a medição distingue

O ndc estima em quantas faixas a medição consegue separar as peças. A conta é 1,41 × PV ÷ GRR. No exemplo, 1,41 × 0,0049986 ÷ 0,0014348 = 4,912.

O resultado é cortado para o inteiro de baixo: 4. O [Minitab](https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/gage-study/crossed-gage-r-r-study/methods-and-formulas/number-of-distinct-categories) trunca e mostra 1 quando o valor é menor que 1. A referência usual é [5 ou mais](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/is-my-measurement-system-acceptable/).

O ndc deriva da mesma razão entre GRR e PV que forma o percentual da variação total. Quando TV vem do próprio estudo, ndc de 5 equivale a no máximo 27,1% da variação total. Um estudo com 28% ou 29% fica abaixo de 30% e mesmo assim falha no ndc. O sistema deve mostrar os dois resultados e deixar a divergência visível.

## Erros comuns que mudam o resultado

Todos usam as mesmas 90 leituras, por média-amplitude:

| Erro | Correto | Errado | Consequência |
|---|---|---|---|
| K1 de 2 repetições (0,8862) em estudo com 3 | 8,61% da tolerância; 27,59% da variação | 12,52%; 38,53% | As duas faixas pioram |
| Somar os percentuais de EV e AV | 8,61%; 27,59% | 10,66%; 34,16% | As duas faixas pioram |
| Arredondar o ndc para o mais próximo | 4,912 vira 4 | 5 | A falha some |
| Multiplicador 5,15 com tolerância de 0,080 | 10,76% | 9,24% | "Depende" vira "aceitável" |
| 6 × GRR sobre 5,15 × TV | 27,59% | 32,14% | "Depende" vira "precisa melhorar" |
| Constantes antigas com multiplicador 6 | 8,61% da tolerância | 44,44% | O fator entra duas vezes |

![Exemplo fictício. Triângulo retângulo desenhado em escala. O cateto horizontal é a repetibilidade, 8,27% da tolerância. O cateto vertical é a reprodutibilidade, 2,39%. A hipotenusa é o GRR correto, 8,61%, abaixo da marca de 10%. Mais abaixo, os dois catetos colocados em linha reta somam 10,66% e ultrapassam a marca de 10%: esse é o erro de somar percentuais.](./torno-msa-triangulo-soma.svg)

*Exemplo fictício: os desvios se combinam pelos quadrados, e a soma direta muda a faixa do resultado. Ilustração original Torno Studio, 2026.*

**O 5,15 merece atenção.** Ele cobre 99% da distribuição, e o 6 cobre 99,73%. A [prévia da edição anterior do manual](https://webstore.ansi.org/preview-pages/AIAG/preview_AIAG+MSA-3-2003.pdf) já dizia que é essencial saber qual foi usado ao comparar com a tolerância. Com tolerância de 0,100, o 5,15 mostraria 7,39% em vez de 8,61%.

**Tabelas antigas confundem.** Um [artigo de 2006](https://www.stat.purdue.edu/~kuczek/stat513/improved-gage-rr-measurement-studies.pdf) traz K1 = 3,05, K2 = 2,70 e K3 = 1,62 para esse desenho. Pela minha conta, são cerca de 5,15 vezes as constantes atuais. Quem copia essa tabela e multiplica por 6 infla o resultado. O percentual da variação total quase não muda, e o erro passa despercebido.

## O que o sistema deve recusar

Estas recusas são recomendações minhas:

- **Célula vazia.** O sistema aponta operador, peça e repetição. Completar com a média da célula ou repetir um valor tende a reduzir a variação de forma artificial.
- **Desenho sem constante cadastrada.** Quatro repetições sem K1 correspondente param o cálculo por média-amplitude.
- **Uma só repetição.** Não há como estimar a repetibilidade.
- **Tolerância zero, negativa ou ausente** quando se pede o percentual da tolerância.
- **Variação total zero.** Noventa leituras iguais não significam medição perfeita. A resolução do instrumento pode ser grosseira demais.
- **Desvio histórico menor que o GRR.** A base é incoerente.
- **Instrumento com calibração vencida** na data da coleta.

Há situações em que a conta fecha, mas o sistema deve avisar. Uma amplitude acima do limite pede investigação. A exclusão da leitura exige motivo, autor e valor original. Séries idênticas entre operadores sugerem cópia.

Variância negativa também pode aparecer. É um efeito do cálculo, e o [Minitab](https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/gage-study/crossed-gage-r-r-study/methods-and-formulas/gage-r-r-table) a reporta como zero. Peça que o sistema mostre zero e guarde o valor bruto.

## O que o sistema precisa guardar

O objetivo é refazer a conta anos depois e chegar ao mesmo número. Recomendo guardar:

- as leituras originais, com peça, operador, repetição, ordem e hora;
- o instrumento, a resolução e a calibração válida na data;
- a característica, a revisão do desenho e a tolerância;
- o método, as constantes, o multiplicador, o alfa e o valor p;
- a base da variação e sua origem;
- os componentes antes de zerar e o ndc antes de truncar;
- o critério de aceitação, com a regra para 10% e 30% exatos;
- a versão do cálculo, a decisão, o responsável e a aprovação do cliente, quando houver.

Correções ficam na [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/), com valor anterior, valor novo e motivo. Calcule com a precisão inteira e arredonde só na exibição, como em outras [regras de arredondamento](https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/).

Se o alfa ou uma constante mudar, os estudos antigos conservam a versão com que foram aprovados. Um recálculo gera novo resultado, ao lado do anterior. A [matriz da DNV](https://www.dnv.com/siteassets/images/pdf-documents/iatf-2009-to-2016-comparison-matrix.pdf) também menciona verificar a versão do software usado no controle de produto e processo.

## 14 testes de aceite do estudo R&R

Existe um conjunto público de 90 leituras com resultado conhecido. As leituras estão no [SPC for Excel](https://www.spcforexcel.com/knowledge/measurement-systems-analysis/three-methods-analyze-gage-rr-studies). Os resultados por ANOVA estão no [exemplo do Minitab](https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/gage-study/crossed-gage-r-r-study/before-you-start/example), e os da média-amplitude, na [Unistat](https://www.unistat.com/?p=1378). O script usado nas contas deste artigo reproduziu esses percentuais e os dois ndc.

Nos testes, "público" é esse conjunto, com tolerância 8. "Base" é o exemplo fictício, com tolerância de 0,100 e multiplicador 6. Sugiro aceitar diferença de até 0,01 ponto percentual e exigir ndc idêntico. O método para escrever os casos está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Nº | Caso | Resultado esperado |
|---|---|---|
| 1 | Público, ANOVA, alfa 0,05 | p 0,974; 27,86% da variação; 22,68% da tolerância; 7,76% de contribuição; ndc 4 |
| 2 | Público, média-amplitude | 26,68% da variação; ndc 5; sinaliza operador B, peça 4: amplitude 1,02 acima de 0,879 |
| 3 | Base, média-amplitude | 8,61% da tolerância, 27,59% da variação e 7,61% de contribuição, cada um com o nome da base |
| 4 | Base sem a 3ª repetição; depois, 4 repetições sem constante | K1 passa a 0,8862 e D4 a 3,267; 8,08% da tolerância; 25,84% da variação; ndc 5; sinaliza operador B, peça 8: amplitude 0,005 acima de 0,0049. Com 4 repetições, recusa |
| 5 | Base, ANOVA, com alfa 0,05 e depois 0,25 | 9,09% e ndc 5; 9,27% e ndc 4. O relatório mostra o alfa e p = 0,0817 |
| 6 | Base, média-amplitude: abrir o detalhe do ndc | Bruto 4,912; exibido 4 |
| 7 | Base com tolerância de 0,080 | 10,76% da tolerância; muda de faixa. Se der 9,24%, há 5,15 no numerador |
| 8 | 10 peças, 3 operadores, 3 repetições, interação mantida. Quadrados médios: 311,246 (peça); 0,147 (operador); 0,497 (interação); 0,198 (erro) | Operador bruto -0,0117, exibido 0; 9,25% da variação; ndc 15; sem erro de raiz |
| 9 | Copiar as leituras de A para B e C | AV zero; 7,44% da tolerância; ndc 5; alerta de séries idênticas |
| 10 | Apagar operador C, repetição 2, peça 7 | Recusa e aponta a célula; não completa |
| 11 | Trocar 25,004 por 25,040 em operador B, repetição 2, peça 4 | Amplitude 0,039 acima de 0,0091; sinaliza; 13,97% da tolerância; 38,02% da variação; ndc 3; não exclui sozinho |
| 12 | Base em micrômetros com tolerância 100; linhas embaralhadas; "25,004" e "25.004" | Mesmos 8,61%, 27,59% e ndc 4 em todos |
| 13 | Tolerância 0; 90 leituras iguais; desvio histórico de 0,001; uma repetição; calibração vencida na data da coleta | Cinco recusas, com mensagens distintas; nenhuma mostra 0% |
| 14 | Aprovar a base com alfa 0,05, mudar o padrão para 0,25 e reabrir o estudo | Continua 9,09% e ndc 5, com a versão antiga; recalcular cria outro resultado |

O teste 8 vem de uma [saída publicada do Minitab](https://community.jmp.com/kvoqx44227/attachments/kvoqx44227/discussions/58818/1/MinitabCrossed.pdf), sem as leituras. O fornecedor precisa executá-lo direto na função de cálculo. Os testes 9 a 14 seguem recomendações minhas, e a qualidade deve aprovar o resultado esperado antes da execução.

**Recomendo reprovar o aceite** se o sistema errar o teste 2, errar o teste 1 quando oferecer ANOVA, completar célula vazia ou omitir a base do percentual.

## Limites: atributos e ensaio destrutivo

**Passa ou não passa.** Calibrador e inspeção visual não geram os números desta conta. O estudo usa concordância entre avaliadores e com uma referência. O [Minitab](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/attribute-agreement-analysis/kappa-statistics-and-kendall-s-coefficients/) atribui à AIAG a indicação de kappa de ao menos 0,75 como boa concordância. Grave o critério adotado.

**Ensaio destrutivo.** A peça não pode ser medida de novo. O estudo usa peças de um mesmo lote como se fossem iguais. Se cada lote é medido por um só operador, o desenho é aninhado, segundo o [Minitab](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/gage-studies-with-destructive-testing/). Se as peças do lote diferem entre si, essa variação se mistura à da medição. As contas deste artigo não valem para o desenho aninhado.

## Planilha, software pronto ou sob medida

**Planilha** pode bastar para poucos estudos por média-amplitude. Trave as fórmulas, mostre as constantes e controle a versão. Rode os testes 2, 3, 4, 6, 7 e 9 a 13. Ela costuma ter dificuldade para guardar correções e impedir mudança de critério.

**Software pronto** costuma trazer ANOVA e relatórios. Alguns, como o [solara.MP, da Hexagon](https://hexagon.com/pt/products/q-das-solaramp), descrevem também outros tipos de estudo. Não testei produtos nem recomendo um deles. Pergunte o alfa padrão, o multiplicador, a regra do ndc e como a versão fica registrada.

**Sob medida** faz sentido para uma lacuna delimitada: coletar leituras no posto, ligar o estudo ao cadastro de instrumentos ou guardar o resultado junto da característica. O cálculo pode continuar em um programa estatístico já conferido. Se for reescrito, os testes 1, 2 e 8 são o ponto de partida.

## Perguntas frequentes

### O percentual da tolerância passou e o ndc deu 4. O estudo está reprovado?

Depende do uso e do critério combinado com o cliente. O ndc compara a medição com a variação das peças, e o outro percentual, com a tolerância. Registre os dois e a decisão.

### Por que a planilha e o software deram números diferentes?

Confira método, alfa, multiplicador, constantes e base. No conjunto público, média-amplitude dá ndc 5 e ANOVA dá 4, sem erro em nenhuma das contas.

### O percentual pode passar de 100%?

O da tolerância pode, se seis vezes o GRR for maior que a tolerância. O da variação total não passa de 100% quando TV é calculada no próprio estudo.

## Próximo passo

Escolha um estudo R&R já aprovado e tente refazê-lo só com o que ficou guardado: leituras, método, constantes, multiplicador, alfa e base. Depois rode o conjunto público na mesma ferramenta. Leve as diferenças e os campos que faltaram à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) para transformá-los em requisitos e testes de aceite.

*Fontes consultadas em 31 de dezembro de 2026 com ferramenta que extrai e resume a página, em parte de cópia armazenada, e não o texto bruto. O manual AIAG MSA-4, [listado pela ANSI](https://webstore.ansi.org/standards/aiag/aiagmsa2010) com data de junho de 2010, e a IATF 16949 não foram lidos no original, e não verifiquei se há edição mais nova. Os requisitos da Ford foram lidos em reprodução de um fornecedor. Confirme os critérios em vigor com o seu cliente antes de configurar o sistema.*
