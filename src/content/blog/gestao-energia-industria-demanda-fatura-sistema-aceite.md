---
content_id: torno-artigo-pt-20261209-gestao-energia-industria
intent_id: buyer-industrial-energy-demand-invoice-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Gestão de energia elétrica no sistema da indústria média ou grande (consumidor do grupo A), do lado de quem especifica, contrata e aceita: medição por quadro e por máquina, demanda medida em intervalos de 15 minutos, demanda contratada e ultrapassagem, postos tarifários e modalidades horárias, energia reativa excedente e fator de potência de referência, conferência da fatura da distribuidora contra a medição própria e o contrato cadastrado, rateio de kWh por centro de custo, consumo por peça, alertas de demanda, permissões, trilha, quem decide cada regra e critérios de aceite'
h1: 'Gestão de energia na indústria: demanda, fatura e rateio no sistema, e o que testar antes de aceitar'
seo_title: 'Gestão de energia na indústria: sistema e aceite | Torno'
seo_description: 'Gestão de energia na indústria: medição por máquina, demanda contratada e ultrapassagem, reativo, conferência da fatura, rateio e critérios de aceite.'
summary: 'Roteiro para utilidades e manutenção elétrica, engenharia, controladoria, compras e TI de indústrias atendidas em média ou alta tensão (grupo A) que vão especificar, contratar ou aceitar um sistema de gestão de energia, em módulo de ERP, plataforma de monitoramento ou sistema sob medida: o que a REN ANEEL nº 1.000/2021 define como demanda contratada, demanda medida em intervalos de 15 minutos e posto de ponta; a ultrapassagem e o fator de potência de 0,92 como aparecem num contrato de uso do sistema de distribuição e na página de uma distribuidora; medição por quadro e por máquina e o que fazer com o consumo não medido; conferência da fatura linha a linha contra a medição própria e o contrato cadastrado; rateio de kWh por centro de custo e consumo por peça com o denominador escrito; alertas de demanda dentro do intervalo de 15 minutos; permissões, trilha, quem decide cada regra e critérios de aceite com um exemplo fictício de novembro de 2026 conferido em Python. Sem orientação tarifária individual, sem recomendar distribuidora, comercializadora, medidor nem software, sem promessa de economia.'
primary_question: 'O que uma indústria do grupo A precisa especificar e testar no sistema de gestão de energia para que a medição por quadro e por máquina feche com o medidor geral, a demanda seja acompanhada nos mesmos intervalos de 15 minutos que a distribuidora fatura, a fatura seja conferida linha a linha contra a medição própria e o contrato vigente, o consumo seja repartido por centro de custo e por peça com regra escrita, e cada alerta e cada mudança de regra deixe trilha, antes de aceitar o sistema?'
proposed_path: /blog/gestao-energia-industria-demanda-fatura-sistema-aceite/
canonical_url: https://tornostudio.com/blog/gestao-energia-industria-demanda-fatura-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Utilidades, manutenção elétrica e engenharia de facilities, gestores de energia, controladoria e custos, compras e contratos, gerentes de produção e TI de indústrias médias e grandes atendidas em média ou alta tensão (grupo A) ao especificar, contratar ou aceitar um sistema de gestão de energia (módulo de ERP, plataforma de monitoramento ou sistema sob medida).'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a planilha da fatura de energia e a leitura manual de medidores por sistema, ao instalar submedição por quadro ou por máquina, ao revisar a demanda contratada ou depois de uma ultrapassagem ou de uma cobrança de reativo que ninguém soube explicar.'
scope: 'Definições da REN ANEEL nº 1.000/2021 que o sistema usa (demanda, demanda contratada, demanda medida em intervalos de 15 minutos, grupo A e subgrupos, fator de potência, posto tarifário de ponta e fora de ponta, dias sem ponta); modalidades horárias azul e verde como a ANEEL as descreve; ultrapassagem e fator de potência de referência como aparecem num contrato de uso do sistema de distribuição e na página de uma distribuidora; medição por quadro e por máquina, consumo não medido e fechamento com o medidor geral; coleta, falhas e lacunas; cadastro do contrato de demanda com vigência; conferência da fatura linha a linha com tolerância escrita; recálculo do reativo excedente; rateio de kWh por centro de custo; consumo por peça e escolha do denominador; alertas de demanda dentro do intervalo de 15 minutos; permissões; trilha; quem decide cada regra; critérios de aceite com dados fictícios; o mercado livre só como contexto.'
not_scope: 'Orientação tarifária, regulatória, jurídica ou de engenharia elétrica para um caso concreto, inclusive que demanda contratar, que modalidade tarifária escolher, se vale migrar para o mercado livre, como corrigir o fator de potência ou como contestar uma fatura; dimensionamento de banco de capacitores e qualidade de energia; projeto elétrico e escolha de medidores, transformadores de corrente ou protocolos; tributos, bandeiras tarifárias e encargos na fatura; geração própria e micro ou minigeração distribuída; contratos e operação no ambiente de contratação livre; certificação ISO 50001; escolha, recomendação ou comparação de distribuidora, comercializadora, gestora de energia, medidor, plataforma de monitoramento, ERP ou software; preço de sistema; promessa de economia; qualquer resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-09T21:15:00Z'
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
  - path: https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/
    reason: Trata o custo de produção e cita a energia só como item de rateio dos indiretos; aqui a medição e a regra que repartem os kWh antes de virarem custo.
  - path: https://tornostudio.com/blog/dados-maquina-erp-integracao-opc-ua/
    reason: Trata o que definir antes de integrar dados de máquina ao ERP, sem energia nem tarifa; aqui o multimedidor como mais uma fonte de dado de máquina.
  - path: https://tornostudio.com/blog/oee-sistema-calculo-definicoes-aceite/
    reason: Trata peça boa, refugo e tempo planejado no OEE; aqui a mesma peça boa como denominador do consumo por peça.
  - path: https://tornostudio.com/blog/apontamento-producao-chao-fabrica-sistema-aceite/
    reason: Trata o apontamento de peças produzidas; aqui de onde vem a quantidade que divide os kWh.
  - path: https://tornostudio.com/blog/monitoramento-software-alertas-fluxo-critico/
    reason: Trata alertas em geral (sinal, condição, resposta e responsável); aqui o alerta de demanda dentro do intervalo de 15 minutos.
  - path: https://tornostudio.com/blog/gestao-contratos-vencimento-renovacao-sistema-aceite/
    reason: Trata vigência, aditivos e prazos de aviso de contratos; aqui o contrato de demanda com a distribuidora.
  - path: https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/
    reason: Trata a conferência do valor cobrado contra a tabela contratada no frete; aqui a mesma lógica na fatura de energia.
  - path: https://tornostudio.com/blog/ocr-pdf-sistema-revisao-dados-aceite/
    reason: Trata a leitura de dados de PDF com revisão; aqui a fatura que chega em PDF.
  - path: https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/
    reason: Trata dados guardados sem conexão e sincronizados depois; aqui o coletor que perde a rede e não pode perder intervalos.
  - path: https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/
    reason: Trata datas, horários e calendários em geral; aqui os intervalos de 15 minutos e os dias sem ponta.
  - path: https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/
    reason: Trata números que diferem entre painel e sistema de origem; aqui o painel de energia que não bate com a fatura.
  - path: https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/
    reason: Detalha arredondamento de valores; aqui kWh, kW e reais com casas decimais na conferência.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso em geral; aqui quem cadastra contrato, tarifa, regra de rateio e contestação.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui as mudanças de contrato, tarifa, regra de rateio e dado de medição corrigido.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a planilha da fatura e a leitura de medidores em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'O texto compilado da REN ANEEL nº 1.000, de 07/12/2021, define demanda como a média das potências elétricas ativas ou reativas injetada ou requerida do sistema de distribuição (art. 2º, XI); demanda contratada como a demanda de potência ativa a ser obrigatória e continuamente disponibilizada pela distribuidora no ponto de conexão (art. 2º, XII); demanda medida como a maior demanda de potência ativa injetada ou requerida, verificada por medição e integralizada em intervalos de 15 minutos durante o período de faturamento (art. 2º, XIII); fator de potência como a razão entre a energia elétrica ativa e a raiz quadrada da soma dos quadrados das energias ativa e reativa (art. 2º, XXI); grupo A como as unidades conectadas em tensão maior ou igual a 2,3 kV (ou atendidas a partir de sistema subterrâneo abaixo disso), com os subgrupos A1, A2, A3, A3a, A4 e AS (art. 2º, XXIII); modalidade tarifária como o conjunto de tarifas aplicáveis às componentes de consumo e demanda (art. 2º, XXXI); e o posto tarifário ponta como 3 horas diárias consecutivas definidas pela distribuidora, considerando a curva de carga de seu sistema, aprovado pela ANEEL, que não se aplica a sábados, domingos, terça-feira de carnaval, sexta-feira da Paixão, Corpus Christi e aos feriados nacionais de 1º de janeiro, 21 de abril, 1º de maio, 7 de setembro, 12 de outubro, 2 de novembro, 15 de novembro, 20 de novembro e 25 de dezembro (art. 2º, XXXVIII, a, com redação da REN ANEEL nº 1.101, de 27/08/2024, que incluiu o 20 de novembro); o fora de ponta são as horas complementares (alínea c).'
    reference: https://www.cemig.com.br/wp-content/uploads/2025/08/ren20211000.pdf
    entity: 'Agência Nacional de Energia Elétrica (ANEEL), Resolução Normativa nº 1.000/2021, texto compilado (cópia hospedada pela Cemig)'
    source_date: '2024-08-27'
    checked_at: '2026-12-09T21:15:00Z'
    limit: 'Lido por ferramenta que devolve paráfrase e trechos curtos, a partir de cópia armazenada de 09/12/2026 de um PDF hospedado por uma distribuidora, não no site da ANEEL: a página oficial (www2.aneel.gov.br/cedoc/ren20211000.html) não abriu. A ferramenta só leu os primeiros cerca de 100 mil caracteres (até o art. 75), então os artigos sobre faturamento da demanda, ultrapassagem e reativo excedente não foram lidos no texto da resolução. Data da fonte é a da última alteração vista na alínea citada; a cópia cita ainda a MP 1.300/2025. Uma segunda compilação de terceiro (Leis.org, gerada em 25/08/2026) cita alterações até a REN nº 1.162/2026, em dispositivos não usados aqui. Em 09/12/2026 o revisor tentou ler os artigos de faturamento em outras cópias (RGE, Light de 02/02/2026, LegisWeb, Cemig portal) e no site da ANEEL: a ferramenta lê só cerca de 120 mil caracteres de cada cópia, que param antes dos artigos de faturamento (no máximo até o art. 98), e o site da ANEEL não abriu; os artigos de faturamento seguem não lidos. Um artigo técnico de terceiro (O Setor Elétrico, 03/08/2022) atribui o fator de potência de referência de 0,92 ao art. 302 e a cobrança do reativo excedente ao art. 304, sem confirmação no texto oficial; por isso não é citado no corpo.'
  - classification: FATO
    claim: 'A página da ANEEL sobre modalidades tarifárias descreve, para o grupo A, a modalidade horária azul, com tarifas diferenciadas de consumo de energia e de demanda de potência conforme as horas de utilização do dia, disponível para todos os subgrupos do grupo A, e a horária verde, com tarifas diferenciadas de consumo por posto tarifário e uma única tarifa de demanda, disponível para os subgrupos A3a, A4 e AS; e cita a REN ANEEL nº 1.000/2021 e o Submódulo 7 do Proret.'
    reference: https://www.gov.br/aneel/pt-br/assuntos/tarifas/entenda-a-tarifa/modalidades-tarifarias
    entity: 'ANEEL, página "Modalidades tarifárias" (gov.br)'
    source_date: '2022-03-11'
    checked_at: '2026-12-09T21:15:00Z'
    limit: 'Página institucional, sem número de artigo; lida a partir de cópia armazenada de 02/12/2026. Publicada em 24/02/2022 e modificada em 11/03/2022. Que modalidade convém a uma unidade é decisão da empresa com a distribuidora e um especialista, não deste artigo.'
  - classification: FATO
    claim: 'Um contrato de uso do sistema de distribuição (CUSD) publicado no gov.br, entre a Energisa Acre e uma unidade do Ministério da Justiça e Segurança Pública, assinado em 20/12/2024, grupo A, modalidade horária verde, define a demanda medida como integralizada em intervalos de 15 minutos durante o ciclo de faturamento; fixa o horário de ponta daquela distribuidora das 18h30 às 21h29; prevê que a demanda faturável é o maior valor entre os definidos na cláusula, entre eles a contratada e a medida; aplica a tarifa de ultrapassagem, de valor igual a duas vezes a TUSD, sobre a diferença positiva entre a demanda medida e a contratada quando a ultrapassagem for superior a 5% da contratada; exige fator de potência indutivo ou capacitivo de no mínimo 0,92 e diz que a energia reativa excedente e a demanda de potência reativa excedente são cobradas conforme a regulamentação em vigor; prevê antecedência de 90 dias (subgrupo A4) ou 180 dias (demais) para reduzir a demanda contratada e veda mais de uma redução em 12 meses; e prevê que a distribuidora pode fornecer pulsos de energia, sincronismo das demandas e segmentos horários a pedido do consumidor, após análise e aprovação, com a adaptação dos medidores por conta do consumidor (cláusula 27).'
    reference: https://www.gov.br/pf/pt-br/assuntos/licitacoes/2025/acre/contratos/epa-contrato-energisa.pdf
    entity: 'Energisa Acre, Contrato de Uso do Sistema de Distribuição nº 879, UC 93269, publicado no gov.br (Polícia Federal, licitações e contratos)'
    source_date: '2024-12-20'
    checked_at: '2026-12-09T21:15:00Z'
    limit: 'Um contrato de uma distribuidora com um consumidor, lido por ferramenta que devolve paráfrase e trechos curtos (primeiros 100 mil de 110,7 mil caracteres) a partir de cópia armazenada de 23/11/2026. Citado como exemplo de como as regras aparecem num contrato real, não como texto da resolução nem como condição de outra distribuidora. O contrato não cita o artigo da REN 1.000 para a ultrapassagem nem para o reativo e usa o termo montante de uso do sistema de distribuição (MUSD) para a demanda. Releitura pelo revisor em 09/12/2026 (cópia armazenada de 23/11/2026) confirmou subgrupo A4, modalidade verde, ponta das 18h30 às 21h29, MUSD faturável pelo maior valor (cláusula 31), ultrapassagem acima de 5% a duas vezes a TUSD (cláusula 32), fator de potência mínimo de 0,92 (cláusulas 4 e 33), 90 dias para redução no A4 (cláusula 3) e vedação de mais de uma redução em 12 meses (cláusula 10).'
  - classification: FATO
    claim: 'A página da Cemig sobre a fatura de média tensão diz que a fatura informa a modalidade (azul ou verde) e o intervalo do horário de ponta; que na tarifa azul são contratadas duas demandas; que a ultrapassagem é cobrada quando a demanda registrada passa do limite de 5 da demanda contratada, com tarifa de ultrapassagem duas vezes maior que a normal; e que a energia reativa é faturada quando o fator de potência é menor que 0,92.'
    reference: https://www.cemig.com.br/faturas/fatura-media-tensao/
    entity: 'Cemig, página "Fatura Média Tensão"'
    source_date: '2026-05-22'
    checked_at: '2026-12-09T21:15:00Z'
    limit: 'Página de uma distribuidora, sem citação de artigo; a página escreve "limite de 5" sem a unidade (o contrato da entrada anterior diz 5%). Data é a de última modificação nos metadados. Usada só como exemplo de distribuidora.'
  - classification: FATO
    claim: 'A Portaria Normativa nº 50/GM/MME, de 27/09/2022, permite que, a partir de 1º de janeiro de 2024, os consumidores do grupo A optem pela compra de energia elétrica de qualquer concessionário, permissionário ou autorizado do Sistema Interligado Nacional, e que os de carga individual inferior a 500 kW sejam representados por agente varejista perante a CCEE.'
    reference: https://www.gov.br/mme/pt-br/acesso-a-informacao/legislacao/portarias/2022/portaria-normativa-n-50-gm-mme-2022.pdf
    entity: 'Ministério de Minas e Energia, Portaria Normativa nº 50/GM/MME/2022'
    source_date: '2022-09-27'
    checked_at: '2026-12-09T21:15:00Z'
    limit: 'Citada só como contexto. A portaria entrou em vigor em 01/11/2022; o texto web não substitui o publicado no DOU de 28/09/2022. Não é recomendação de migrar.'
  - classification: FATO
    claim: 'O Decreto nº 13.097, de 12/08/2026, permite que consumidores atendidos em tensão inferior a 2,3 kV escolham livremente o fornecedor de energia a partir de 25/11/2027 (industriais e comerciais) e de 25/11/2028 (demais), com pedido de migração à distribuidora com antecedência mínima de 90 dias; não trata do grupo A.'
    reference: https://www.gov.br/mme/pt-br/acesso-a-informacao/legislacao/decretos/2026/decreto-n-13-097-2026.pdf
    entity: 'Presidência da República / Ministério de Minas e Energia, Decreto nº 13.097/2026'
    source_date: '2026-08-12'
    checked_at: '2026-12-09T21:15:00Z'
    limit: 'Lido a partir de cópia armazenada de 08/12/2026. Citado só para situar 2026 e deixar claro que a abertura da baixa tensão não muda as regras do grupo A tratadas aqui. O texto web não substitui o publicado no DOU de 13/08/2026.'
  - classification: FATO
    claim: 'Em 27/10/2026, a Diretoria da ANEEL aprovou regras para a abertura do mercado aos consumidores do grupo A (média e alta tensão) e instituiu o Open Energy: acesso padronizado e gratuito do consumidor aos dados de consumo, faturamento e medição, compartilhamento com instituições escolhidas pelo consumidor só com consentimento prévio, revogável, e em conformidade com a LGPD; em até 12 meses da publicação, página dedicada, acesso padronizado e plataforma de comparação de preços operada pela CCEE; em até 24 meses, compartilhamento por APIs padronizadas.'
    reference: https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/aneel-avanca-com-abertura-do-mercado-e-institui-open-energy
    entity: 'ANEEL, notícia "ANEEL avança com abertura do mercado e institui Open Energy" (gov.br)'
    source_date: '2026-10-27'
    checked_at: '2026-12-09T21:26:00Z'
    limit: 'Notícia institucional, lida a partir de cópia armazenada de 06/12/2026; não cita o número da resolução (um agregador de terceiros, não usado como fonte, a identifica como REN nº 1.174/2026). Os prazos contam da publicação; o Open Energy ainda não está disponível. Citada só como contexto; não muda as regras de demanda, ultrapassagem e reativo tratadas aqui, até onde a notícia mostra.'
  - classification: HIPÓTESE
    claim: 'No exemplo, o excedente de reativo de cada hora em que o fator de potência fica abaixo de 0,92 é calculado como energia ativa da hora × (0,92 ÷ fator de potência da hora − 1), e a ultrapassagem é cobrada a duas vezes a tarifa de demanda sobre a diferença entre a demanda medida e a contratada.'
    reference: 'Modelo editorial deste artigo; a ultrapassagem segue o contrato da Energisa Acre citado acima; a fórmula do reativo é a forma usual de cálculo horário, que não li no texto da REN 1.000.'
    entity: Torno
    limit: 'A fórmula do reativo, os períodos do dia em que se avalia o fator indutivo e o capacitivo e o cálculo da demanda reativa excedente precisam ser conferidos no texto vigente da REN 1.000 e com a distribuidora antes de especificar.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Plásticos Injetados Ltda., seus quadros, máquinas, contrato, aditivo, curva de carga, fatura, tarifas, tolerâncias, regras de rateio, peças e pessoas (Renato A., Luísa M., Tiago B.) são modelo editorial, não empresa, distribuidora, contrato ou sistema reais.'
    reference: 'Modelo editorial deste artigo; contas e datas conferidas em Python (datetime e aritmética) em 09/12/2026: novembro de 2026 tem 21 dias de segunda a sexta, dos quais 19 com ponta (02/11 e 20/11, feriados, sem ponta); quarta 18/11/2026: 96 intervalos somam 7.447,25 kWh, 450,75 kWh na ponta, máximo de 536 kW no intervalo 10h15–10h30; limite com tolerância 500 × 1,05 = 525 kW; ultrapassagem pela fatura 538 − 500 = 38 kW × R$ 60,00 = R$ 2.280,00, cobrada 538 − 480 = 58 kW × R$ 60,00 = R$ 3.480,00, diferença R$ 1.200,00; demanda 538 × R$ 30,00 = R$ 16.140,00; ponta 8.610 × R$ 2,10 = R$ 18.081,00; fora de ponta 169.100 × R$ 0,45 = R$ 76.095,00; reativo 1.206 × R$ 0,40 = R$ 482,40; total cobrado R$ 114.278,40 e conferido R$ 113.078,40; diferenças de 0,37% (demanda), 0,58% (ponta) e 0,40% (fora de ponta); reativo 455 × (0,92 ÷ 0,86 − 1) = 31,744 kvarh por hora × 38 h = 1.206,3 kvarh; quadros somam 165.100 kWh, não medido 11.880 kWh (6,71% de 176.980); fator do não medido 11.880 ÷ 165.100 = 7,1955%; centros 142.248,6, 27.870,9 e 6.860,5 kWh (80,38%, 15,75%, 3,88%); INJ-07 15.120 kWh ÷ 189.000 = 80,0 Wh por peça boa, ÷ 192.000 = 78,75 Wh por peça produzida; parcela 15.120 ÷ 104.300 = 14,50% de 142.248,6 = 20.621,3 kWh ÷ 189.000 = 109,1 Wh por peça boa; projeção às 10h21: 53,1 kWh em 6 minutos = 531 kW.'
    entity: Torno
    limit: 'Não representam empresa, distribuidora, tarifa, contrato ou sistema reais; tarifas sem tributos nem bandeiras; tolerâncias, regras de rateio, alertas e a forma de contar são escolhas do exemplo, não orientação tarifária, contábil ou de engenharia nem padrão de mercado.'
---

*Leitura estimada: 14 minutos.*

**Gestão de energia na indústria, no sistema, não é um painel com a curva de consumo. É um conjunto de regras que fecha a medição dos quadros e das máquinas com o medidor geral; acompanha a demanda nos mesmos intervalos de 15 minutos em que a distribuidora a mede e avisa antes de o intervalo terminar; guarda o contrato de demanda com a vigência de cada aditivo; confere a fatura linha a linha contra a medição própria e o contrato, com tolerância escrita; reparte os kWh por centro de custo e por peça com regras que alguém decidiu; e deixa trilha de cada mudança de contrato, tarifa, regra e dado corrigido. Antes de aceitar, teste com um mês real: a soma dos quadros contra o geral, o intervalo de maior demanda, uma fatura conferida, um rateio e o consumo de uma peça.**

**Este artigo não é orientação tarifária, regulatória, jurídica nem de engenharia elétrica para nenhum caso concreto, não recomenda distribuidora, comercializadora, medidor nem software e não promete economia.** Que demanda contratar, que modalidade escolher, se vale migrar para o mercado livre e como corrigir o fator de potência são decisões da empresa com a distribuidora e com especialistas. O sistema mede, calcula pelas regras que recebeu, confere, avisa e registra; não decide. Cito a REN ANEEL nº 1.000/2021, páginas da ANEEL e do MME, um contrato de distribuição publicado no gov.br e a página de uma distribuidora, com data de leitura. A empresa, os números e as tarifas do exemplo são inventados.

## O que a planilha da fatura faz e o sistema precisa fazer melhor

Em muita indústria, a energia é uma planilha: alguém digita da fatura em PDF a demanda, os kWh de ponta e fora de ponta, o reativo e o total; a manutenção anota de vez em quando a leitura de alguns medidores; a controladoria reparte o valor por área instalada ou por potência. Funciona até alguém perguntar:

- Por que pagamos ultrapassagem em novembro, se "ninguém ligou nada diferente"? Em que dia, em que 15 minutos?
- A fatura usou a demanda contratada nova, do aditivo que assinamos?
- Quanto da energia do mês os submedidores explicam, e quanto ninguém sabe onde foi?
- Quanto custa, em energia, uma peça da injetora 7? Por peça boa ou por peça produzida?
- Quem mudou a regra de rateio dos compressores, e desde quando?

O sistema precisa responder com dado, e não com a memória de quem mantém a planilha.

### Norma, contrato, distribuidora, interpretação e recomendação

- **Norma.** As definições vêm da [REN ANEEL nº 1.000/2021](https://www.cemig.com.br/wp-content/uploads/2025/08/ren20211000.pdf), no texto compilado hospedado por uma distribuidora, porque a página oficial da ANEEL não abriu na ferramenta que usei; e as modalidades, da [página de modalidades tarifárias da ANEEL](https://www.gov.br/aneel/pt-br/assuntos/tarifas/entenda-a-tarifa/modalidades-tarifarias). Li até o art. 75 da resolução; os artigos sobre faturamento, ultrapassagem e reativo não abriram.
- **Contrato e distribuidora.** Por isso, a ultrapassagem e o fator de potência de referência aparecem aqui como estão num [contrato de uso do sistema de distribuição publicado no gov.br](https://www.gov.br/pf/pt-br/assuntos/licitacoes/2025/acre/contratos/epa-contrato-energisa.pdf) e na [página da fatura de média tensão da Cemig](https://www.cemig.com.br/faturas/fatura-media-tensao/). São exemplos, não condições de todas as distribuidoras: o que vale para a sua unidade está no seu contrato e na sua fatura.
- **Interpretação e recomendação.** "Na minha leitura" é leitura minha. "Recomendação da Torno" e o que "o sistema precisa" fazer são sugestão de modelagem, não norma nem padrão de mercado.

## Onde este artigo termina e começam os outros

Aqui o assunto é **a energia elétrica como dado, contrato e conta**: da medição à fatura conferida e aos kWh repartidos. O custo de produção, em que a energia é um dos indiretos rateados em reais, está em [custo de produção no sistema](https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/). A integração de dados de máquina ao ERP em geral, sem energia nem tarifa, está em [dados de máquina e OPC UA](https://tornostudio.com/blog/dados-maquina-erp-integracao-opc-ua/). Peça boa, refugo e tempo planejado estão em [OEE](https://tornostudio.com/blog/oee-sistema-calculo-definicoes-aceite/).

Ficam fora: escolha de modalidade e de demanda, dimensionamento de capacitores e qualidade de energia, projeto elétrico e escolha de medidores, tributos e bandeiras, geração própria, operação no mercado livre e certificação ISO 50001.

## As definições que o sistema usa

O sistema de energia vai falar a língua da fatura. As definições estão no art. 2º da [REN 1.000](https://www.cemig.com.br/wp-content/uploads/2025/08/ren20211000.pdf):

| Termo | O que a REN 1.000 diz (art. 2º) | O que isso pede do sistema |
|---|---|---|
| Demanda contratada | Demanda de potência ativa a ser obrigatória e continuamente disponibilizada pela distribuidora no ponto de conexão (XII) | Cadastro do contrato com valor, posto (na azul, ponta e fora de ponta) e vigência de cada aditivo |
| Demanda medida | A maior demanda de potência ativa, verificada por medição e integralizada em intervalos de 15 minutos no período de faturamento (XIII) | Série de 15 minutos alinhada aos mesmos intervalos do medidor da distribuidora, e o máximo do ciclo |
| Grupo A | Unidades conectadas em 2,3 kV ou mais, com subgrupos de A1 a A4 e AS (XXIII) | Subgrupo cadastrado, porque muda modalidades possíveis e prazos do contrato |
| Fator de potência | Razão entre a energia ativa e a raiz quadrada da soma dos quadrados das energias ativa e reativa (XXI) | Energia reativa medida junto com a ativa, no mesmo intervalo |
| Posto de ponta | 3 horas diárias consecutivas definidas pela distribuidora, aprovadas pela ANEEL, que não valem aos sábados, domingos e em feriados listados (XXXVIII, a) | Horário de ponta da sua distribuidora cadastrado, e calendário de dias sem ponta |
| Fora de ponta | As horas complementares (XXXVIII, c) | O resto do dia, e os dias sem ponta inteiros |

Dois detalhes que viram erro de sistema:

- **O calendário de dias sem ponta muda.** A REN ANEEL nº 1.101/2024 incluiu o **20 de novembro** na lista de feriados nacionais em que não há ponta. Em novembro de 2026, por exemplo, há 21 dias de segunda a sexta, mas 2/11 (segunda) e 20/11 (sexta) são feriados sem ponta, e só 19 dias têm ponta. Um sistema com calendário fixo classifica errado a energia desses dias. Datas e calendários em geral estão em [datas e fusos no sistema](https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/).
- **O horário de ponta é da distribuidora.** No contrato que li, da Energisa Acre, é das 18h30 às 21h29; em outra área de concessão é outro. Cadastre o horário com a fonte (a fatura ou o contrato) e a vigência.

### Modalidades horárias azul e verde

A [ANEEL descreve](https://www.gov.br/aneel/pt-br/assuntos/tarifas/entenda-a-tarifa/modalidades-tarifarias) a **horária azul**, com tarifas diferentes de consumo e de demanda conforme o posto, disponível para todos os subgrupos do grupo A; e a **horária verde**, com tarifas de consumo por posto e **uma única** tarifa de demanda, disponível para A3a, A4 e AS. Na azul, segundo a [página da Cemig](https://www.cemig.com.br/faturas/fatura-media-tensao/), contratam-se duas demandas. Para o sistema, a consequência é de modelo de dados: a demanda contratada é um valor ou dois, e a conferência compara cada um com a demanda medida no posto certo. Que modalidade convém à sua unidade não é assunto deste artigo.

## Demanda contratada e ultrapassagem

No [contrato publicado no gov.br](https://www.gov.br/pf/pt-br/assuntos/licitacoes/2025/acre/contratos/epa-contrato-energisa.pdf), a regra aparece assim: a demanda faturável é o **maior valor** entre a contratada e a medida (entre outros casos previstos na cláusula); quando a demanda medida passa **mais de 5%** da contratada, cobra-se a **tarifa de ultrapassagem, igual a duas vezes a TUSD**, sobre a diferença positiva entre a medida e a contratada. A [Cemig](https://www.cemig.com.br/faturas/fatura-media-tensao/) descreve a mesma ideia na fatura de média tensão: tarifa de ultrapassagem "duas vezes maior que a tarifa normal". Confira no seu contrato.

Na minha leitura, isso pede três coisas do sistema:

- **A série de 15 minutos é o dado principal.** O medidor da distribuidora integra a demanda em intervalos de 15 minutos; um sistema que guarda médias horárias ou leituras de minuto sem integrar no mesmo intervalo não reproduz o número da fatura. Pergunte como o sistema alinha os intervalos com os do medidor da distribuidora; no contrato que li, a distribuidora pode fornecer pulsos de energia, sincronismo das demandas e segmentos horários a pedido do consumidor, depois de analisar e aprovar a solicitação, com a adaptação do medidor por conta do consumidor.
- **O contrato de demanda é cadastro com vigência, não um número no painel.** O mesmo contrato prevê 90 dias de antecedência para reduzir a demanda no subgrupo A4 (180 nos demais) e veda mais de uma redução em 12 meses. Cada aditivo entra com data de efeito, e a conferência usa o valor vigente naquele ciclo. Vigência, aditivos e prazos de aviso em geral estão em [gestão de contratos](https://tornostudio.com/blog/gestao-contratos-vencimento-renovacao-sistema-aceite/).
- **Uma ultrapassagem precisa de explicação.** O sistema mostra o dia, o intervalo, o quadro e as máquinas que estavam ligadas, e não só o número do mês.

![Gráfico de barras com o selo exemplo fictício, intitulado Um dia em 96 intervalos de 15 minutos, da Exemplo Plásticos Injetados Ltda. na quarta-feira 18/11/2026, com a medição própria no quadro geral, demanda contratada de 500 kW na modalidade horária verde e ponta do exemplo das 18h00 às 20h59. Eixo vertical em kW, média de 15 minutos, de 0 a 600; eixo horizontal de 00h a 24h. Uma linha preta contínua marca a contratada de 500 kW e uma linha vermelha tracejada marca a tolerância de 5%, 525 kW. Das 00h às 06h a carga fica perto de 120 kW; sobe às 06h15 e fica perto de 450 kW durante o dia, com queda para cerca de 380 kW entre 12h e 13h. Uma única barra vermelha, no intervalo das 10h15 às 10h30, chega a 536 kW, acima da tolerância, com a nota alerta às 10h21, projeção de 531 kW; as barras vizinhas ficam em 497 e 503 kW. Na faixa lilás da ponta, das 18h às 21h, as barras roxas ficam perto de 150 kW, com a nota injetoras paradas. Das 21h às 22h a carga volta a cerca de 410 kW e depois fica perto de 280 kW. Legenda: fora de ponta em azul, ponta em roxo, acima de 525 kW em vermelho; energia do dia 7.447,25 kWh, dos quais 450,75 kWh na ponta. No rodapé, a nota de que empresa, curva, contrato, horário de ponta e alerta são inventados, de que o horário de ponta real é definido pela distribuidora, e de que a fatura do mês registrou 538 kW pelo medidor da distribuidora e a medição própria 536 kW, com contas conferidas em Python.](./torno-energia-curva-carga-dia.svg)

*Exemplo fictício: empresa, curva de carga, contrato, horário de ponta e alerta inventados; o horário de ponta real é o da distribuidora. Ilustração original Torno, 2026.*

## Fator de potência e reativo excedente

O [contrato](https://www.gov.br/pf/pt-br/assuntos/licitacoes/2025/acre/contratos/epa-contrato-energisa.pdf) exige fator de potência **indutivo ou capacitivo de no mínimo 0,92** e diz que a energia reativa excedente e a demanda de potência reativa excedente são cobradas conforme a regulamentação em vigor; a [Cemig](https://www.cemig.com.br/faturas/fatura-media-tensao/) diz que a energia reativa é faturada quando o fator de potência fica abaixo de 0,92.

O que isso pede do sistema:

- **Medir reativo e ativo no mesmo intervalo**, por quadro, para saber onde e quando o fator cai, e não só o fator médio do mês, que esconde as horas ruins.
- **Recalcular o excedente pela regra da distribuidora.** A regulamentação define em que horas se avalia o fator indutivo e o capacitivo e como se calcula o excedente. No exemplo abaixo, uso a forma usual do cálculo horário: energia ativa da hora × (0,92 ÷ fator de potência da hora − 1), somada nas horas em que o fator ficou abaixo de 0,92. Não li esse artigo no texto oficial da REN 1.000; confirme a fórmula e os períodos com a resolução vigente e com a distribuidora antes de especificar.
- **Mostrar onde.** Um reativo excedente que o sistema não consegue atribuir a um quadro e a um horário vira discussão sem fim entre manutenção e financeiro. Como corrigir o fator de potência é assunto de engenharia elétrica, não do sistema.

## Medição: quadro geral, quadros, máquinas e o que ninguém mede

A gestão de energia começa num desenho: o medidor da distribuidora no ponto de conexão; um multimedidor próprio no quadro geral; multimedidores nos quadros de distribuição (injetoras, montagem, compressores, chiller, administrativo); e, onde vale a pena, medidores por máquina. O que precisa estar escrito:

- **A árvore de medição.** Cada medidor, o que ele mede e de quem é filho. Sem isso, a soma dos filhos não tem com o que fechar.
- **O não medido.** A soma dos quadros nunca é igual ao geral: há iluminação, tomadas, perdas, quadros sem medidor. O sistema mostra o não medido em kWh e em porcentagem, todo mês, e a empresa decide a partir de quanto isso é problema.
- **Fonte de cada dado.** Medidor próprio, memória de massa da distribuidora, leitura manual: com origem e horário de chegada. A coleta de dado de máquina em geral está em [dados de máquina e OPC UA](https://tornostudio.com/blog/dados-maquina-erp-integracao-opc-ua/).
- **Lacunas.** O coletor perde a rede por duas horas. O medidor guardou e o sistema busca depois, ou o intervalo fica vazio e marcado como vazio. Nunca preenchido com zero nem com a média sem dizer. O comportamento sem conexão está em [sistema sem internet](https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/).
- **Troca de medidor e correção.** Medidor trocado, relação de TC corrigida, leitura errada: a correção entra com motivo, autor e período afetado, e os relatórios mostram que o número mudou.

## Conferência da fatura

A fatura da distribuidora é a conta que se paga; a medição própria é o que permite saber se ela está certa. Recomendação da Torno: o sistema confere a fatura **linha a linha**, não só o total, contra três coisas: a medição própria do ciclo, o contrato vigente e a tarifa cadastrada. A mesma lógica de conferir o valor cobrado contra o contratado está em [auditoria de frete](https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/).

Decisões que precisam estar escritas:

- **Como a fatura entra.** Arquivo da distribuidora, portal, leitura do PDF ou digitação. Se for leitura de PDF, com conferência humana dos campos lidos; o tema está em [OCR de PDF no sistema](https://tornostudio.com/blog/ocr-pdf-sistema-revisao-dados-aceite/).
- **Ciclo de leitura.** A fatura não segue o mês do calendário; segue as datas de leitura da distribuidora. A conferência usa a medição própria do mesmo período.
- **Tolerância por linha.** O medidor próprio e o da distribuidora não marcam igual. Até que diferença a linha "confere"? É decisão da empresa, escrita, e diferente para kWh, kW e valores. Contrato, modalidade e tarifa não têm tolerância: são iguais ou não.
- **Tarifa cadastrada com vigência.** As tarifas mudam nos reajustes; o sistema guarda cada uma com a data de início e a fonte. Tributos e bandeiras, se a empresa quiser conferir, entram como regras próprias.
- **O que acontece quando diverge.** Quem é avisado, quem decide contestar, com que prazo, e onde fica o registro da contestação e da resposta.

![Tabela em forma de fatura dissecada com o selo exemplo fictício, intitulada A fatura, linha a linha, contra o que o sistema sabe, da Exemplo Plásticos Injetados Ltda. no ciclo de novembro de 2026, com tarifas fictícias, sem tributos nem bandeiras. Três colunas: Fatura da distribuidora, Medição própria e contrato, e Conferência. Sete linhas. Demanda contratada: fatura 480 kW; sistema 500 kW desde 01/11/2026, aditivo cadastrado; diverge, em vermelho. Demanda medida: fatura 538 kW; sistema 536 kW no quadro geral, diferença de 0,37%; confere, em verde. Demanda faturada: 538 kW vezes R$ 30,00, igual a R$ 16.140,00 nas duas colunas; confere. Ultrapassagem: fatura 58 kW vezes R$ 60,00, igual a R$ 3.480,00; sistema 538 menos 500, igual a 38 kW vezes R$ 60,00, igual a R$ 2.280,00; diverge, em vermelho. Energia na ponta: fatura 8.610 kWh vezes R$ 2,10, igual a R$ 18.081,00; sistema 8.560 kWh medidos, diferença de 0,58%; confere. Energia fora de ponta: fatura 169.100 kWh vezes R$ 0,45, igual a R$ 76.095,00; sistema 168.420 kWh medidos, diferença de 0,40%; confere. Reativo excedente: fatura 1.206 kvarh vezes R$ 0,40, igual a R$ 482,40; sistema 1.206,3 kvarh recalculados, 38 horas com fator de potência 0,86; confere. Total: fatura R$ 114.278,40; conferido R$ 113.078,40; caixa laranja contestar R$ 1.200,00. Notas: pela regra do exemplo, kWh e kW conferem se a diferença ficar em até 1%, e contrato e tarifas precisam ser iguais; a ultrapassagem é cobrada porque 538 kW passa de 525 kW, 500 mais 5%, e no exemplo o excedente é cobrado a 2 vezes a tarifa de demanda; a divergência não vem do medidor, a fatura usou a demanda contratada antiga, e quem contesta e com que prazo é decisão da empresa; empresa, valores, tarifas e tolerância inventados, contas conferidas em Python.](./torno-energia-fatura-conferida.svg)

*Exemplo fictício: empresa, fatura, tarifas, tolerância e divergência inventadas; não é orientação para contestar fatura real. Ilustração original Torno, 2026.*

## Rateio por centro de custo e consumo por peça

Com a árvore de medição e o não medido conhecidos, o sistema reparte os kWh. As regras são da empresa, e precisam estar escritas:

- **O que vai direto.** O quadro da montagem vai para o centro de custo da montagem.
- **O que é compartilhado.** Compressores e chiller servem mais de um setor. A repartição (por vazão estimada, por horas, por porcentagem fixa) é decisão da controladoria com a manutenção, com vigência.
- **O que ninguém mede.** O não medido vai proporcional ao que já foi repartido, para um centro "geral" ou para outra regra; mas não some.
- **kWh ou reais.** Repartir kWh é uma coisa; transformar em reais, com demanda, ultrapassagem e reativo, é outra, e a demanda não se reparte pela mesma regra do consumo sem alguém decidir. O custo em reais por produto está em [custo de produção no sistema](https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/).

**Consumo por peça** é o indicador que mais gera discussão, porque tem três escolhas escondidas:

- **Numerador:** só o medidor da máquina, ou a máquina mais a parcela rateada de ar comprimido, chiller e não medido?
- **Denominador:** peças boas ou peças produzidas? A peça boa e o refugo são os mesmos do [OEE](https://tornostudio.com/blog/oee-sistema-calculo-definicoes-aceite/), e a quantidade vem do [apontamento de produção](https://tornostudio.com/blog/apontamento-producao-chao-fabrica-sistema-aceite/).
- **Período:** o mesmo intervalo para kWh e para peças, com o mesmo corte de turno.

Recomendação da Torno: o sistema mostra o indicador com a fórmula ao lado e não permite comparar duas máquinas calculadas por regras diferentes.

![Diagrama de fluxo, tipo sankey, com o selo exemplo fictício, intitulado De onde vem e para onde vai cada kWh, da Exemplo Plásticos Injetados Ltda. em novembro de 2026, com medição própria em kWh. À esquerda, o bloco Quadro geral, 176.980 kWh, multimedidor próprio. Faixas proporcionais saem dele para seis blocos no meio: QD-1 Injetoras, 104.300 kWh; QD-2 Montagem, 18.200 kWh; QD-3 Compressores, 26.000 kWh; QD-4 Chiller, 10.200 kWh; QD-5 Administrativo, 6.400 kWh; e Não medido, 11.880 kWh, 6,71%. Do meio, faixas seguem para três centros de custo à direita: CC Injeção, 142.248,6 kWh, 80,38%, que recebe as injetoras, 70% dos compressores e todo o chiller; CC Montagem, 27.870,9 kWh, 15,75%, que recebe a montagem e 30% dos compressores; CC Administrativo, 6.860,5 kWh, 3,88%. Linhas tracejadas levam o não medido aos três centros. Abaixo, à esquerda, o quadro Regras de rateio do exemplo: compressores 70% Injeção e 30% Montagem; chiller 100% Injeção; não medido proporcional ao já repartido, 11.880 dividido por 165.100, igual a 7,1955%; quem decide, controladoria com a manutenção. À direita, o quadro Injetora INJ-07, multimedidor na máquina: 15.120 kWh divididos por 189.000 peças boas, igual a 80,0 Wh por peça; divididos por 192.000 peças produzidas, 78,75 Wh por peça; com a parcela rateada da Injeção, 14,50%, 20.621 kWh divididos por 189.000, igual a 109,1 Wh por peça boa; o denominador é decisão escrita, não detalhe. No rodapé, a nota de que empresa, quadros, consumos, peças e regras de rateio são inventados, de que as regras são do exemplo e não recomendação contábil, e de que a soma dos quadros é 165.100 kWh e o quadro geral 176.980 kWh, com contas conferidas em Python.](./torno-energia-rateio-centros.svg)

*Exemplo fictício: empresa, quadros, consumos, peças e regras de rateio inventados; as regras são do exemplo, não recomendação contábil. Ilustração original Torno, 2026.*

## Alertas de demanda

A demanda da fatura é a média de 15 minutos. Um alerta que chega quando o intervalo acabou só informa o prejuízo. O que especificar:

- **Projeção dentro do intervalo.** A partir da energia acumulada desde o início do intervalo, o sistema projeta a demanda média dos 15 minutos e avisa quando a projeção passa de um limite escrito (por exemplo, a contratada, ou a contratada mais a tolerância).
- **Para quem e o que fazer.** O alerta chega a quem pode agir naquele turno, com a instrução escrita (que carga pode esperar, quem autoriza). Sinal, condição, resposta e responsável em geral estão em [monitoramento e alertas](https://tornostudio.com/blog/monitoramento-software-alertas-fluxo-critico/).
- **Sem dado também é alerta.** Se o medidor do quadro geral parou de mandar dado, o sistema avisa; o silêncio não pode parecer demanda baixa.
- **O sistema não desliga carga sozinho.** Se a empresa quiser corte automático de carga, isso é projeto de automação, com engenharia e segurança, fora do escopo de um sistema de gestão.

## Permissões

Como recomendação da Torno:

| Ação | Utilidades e manutenção elétrica | Gestor de energia ou engenharia | Controladoria | Compras e contratos | Supervisor de produção | Financeiro | TI |
|---|---|---|---|---|---|---|---|
| Ver curvas, demanda e alertas | Sim | Sim | Sim | Sim | Da sua área | Não | Não |
| Cadastrar medidor, árvore de medição e relação de TC | Sim | Aprova | Não | Não | Não | Não | Executa com registro |
| Corrigir dado de medição | Propõe | Aprova | Não | Não | Não | Não | Não |
| Cadastrar contrato de demanda, aditivo e horário de ponta | Não | Confere | Não | Sim | Não | Não | Não |
| Cadastrar tarifa com vigência | Não | Confere | Sim | Sim | Não | Não | Não |
| Lançar e conferir a fatura | Não | Sim | Sim | Não | Não | Sim | Não |
| Decidir contestar a fatura | Não | Propõe | Sim | Sim | Não | Sim | Não |
| Mudar regra de rateio e de consumo por peça | Propõe | Propõe | Aprova | Não | Não | Não | Executa com registro |
| Mudar limites e destinatários de alerta | Propõe | Aprova | Não | Não | Opina | Não | Executa com registro |

A matriz geral de perfis está em [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Trilha

A trilha responde: cada medidor cadastrado, trocado ou com relação de TC alterada, por quem e desde quando; cada dado de medição corrigido, com o valor antigo, o novo, o motivo e o período; cada contrato e aditivo de demanda, com a data de efeito; cada tarifa cadastrada, com a fonte; cada fatura lançada, conferida e contestada, com a resposta da distribuidora; cada mudança de regra de rateio, de tolerância e de consumo por peça, com a vigência; e cada alerta disparado, com quem recebeu e o que fez. O conteúdo de um bom registro está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/). Quando o painel não bate com a fatura, o caminho de investigação está em [números divergentes no dashboard](https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/).

## E o mercado livre?

Desde 1º de janeiro de 2024, pela [Portaria Normativa nº 50/2022 do MME](https://www.gov.br/mme/pt-br/acesso-a-informacao/legislacao/portarias/2022/portaria-normativa-n-50-gm-mme-2022.pdf), os consumidores do grupo A podem comprar energia de qualquer concessionário, permissionário ou autorizado do Sistema Interligado Nacional; os de carga inferior a 500 kW, representados por agente varejista na CCEE. Em 2026, o [Decreto nº 13.097](https://www.gov.br/mme/pt-br/acesso-a-informacao/legislacao/decretos/2026/decreto-n-13-097-2026.pdf) abriu a escolha para a baixa tensão, a partir de 25/11/2027 para indústrias e comércios; isso não muda as regras do grupo A tratadas aqui.

Em 27/10/2026, a ANEEL [aprovou regras para a abertura do mercado aos consumidores do grupo A e instituiu o Open Energy](https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/aneel-avanca-com-abertura-do-mercado-e-institui-open-energy): acesso padronizado e gratuito do consumidor aos próprios dados de consumo, faturamento e medição, com compartilhamento só mediante consentimento prévio; segundo a agência, a página dedicada vem em até 12 meses da publicação e o compartilhamento por APIs padronizadas em até 24 meses. Na minha leitura, isso pode virar mais uma fonte de dado para o sistema, mas ainda não existe; a especificação de hoje não deve depender dela.

Para o sistema, a consequência do mercado livre é esta: quem migra passa a pagar duas coisas a dois fornecedores (o uso da rede continua com a distribuidora; a energia vem de outro fornecedor), e a conferência precisa juntar as duas cobranças. Se vale migrar é decisão da empresa com especialistas; este artigo não recomenda.

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| Árvore de medição e o que é não medido | Utilidades com engenharia | Fecha a soma dos filhos com o pai e mostra a diferença | Quadros somam 165.100 kWh contra 176.980 no geral: não medido de 11.880 kWh visível |
| Contrato de demanda, modalidade e aditivos | Empresa com a distribuidora | Guarda com vigência e usa o vigente em cada ciclo | Aditivo de 480 para 500 kW a partir de 01/11 usado na conferência de novembro |
| Horário de ponta e dias sem ponta | Distribuidora e ANEEL; a empresa cadastra | Classifica cada intervalo | 02/11 e 20/11/2026 sem ponta; novembro com 19 dias de ponta |
| Tolerância da conferência | Controladoria com engenharia | Marca confere ou diverge por linha | 0,58% confere; demanda contratada diferente diverge |
| Contestar ou não | Controladoria e financeiro | Registra a decisão, o prazo e a resposta | Contestação de R$ 1.200,00 com registro |
| Rateio do compartilhado e do não medido | Controladoria com manutenção | Aplica com vigência e mostra a regra | Compressores 70/30; não medido proporcional |
| Consumo por peça | Produção com controladoria | Mostra a fórmula ao lado do número | 80,0 Wh por peça boa direto; 109,1 com rateio; não mistura |
| Limites e destinatários de alerta | Engenharia com produção | Projeta e avisa dentro do intervalo | Alerta às 10h21 com projeção de 531 kW |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Exemplo Plásticos Injetados Ltda. é uma indústria do subgrupo A4, na modalidade horária verde, com demanda contratada de **500 kW** desde 01/11/2026, por um aditivo que elevou o valor anterior de 480 kW. No exemplo, a ponta é das 18h00 às 20h59. **Renato A.** cuida de utilidades; **Luísa M.** é da controladoria; **Tiago B.** é supervisor da injeção. As tarifas são fictícias e sem tributos nem bandeiras: demanda R$ 30,00 por kW, ultrapassagem R$ 60,00 por kW (duas vezes), energia na ponta R$ 2,10 e fora de ponta R$ 0,45 por kWh, reativo excedente R$ 0,40 por kvarh. Empresa, pessoas, valores e regras são inventados; as contas foram conferidas em Python.

Regras da empresa fictícia (escolhas do exemplo, não orientação):

- Conferência: kWh e kW conferem com diferença de até 1% entre a fatura e a medição própria; contrato, modalidade e tarifa precisam ser iguais.
- Alerta quando a projeção da demanda do intervalo passa de 525 kW, para o supervisor do turno e para utilidades.
- Rateio: compressores 70% injeção e 30% montagem; chiller 100% injeção; não medido proporcional ao já repartido.
- Consumo por peça publicado por peça boa, com a versão por peça produzida ao lado.

### O que aconteceu em novembro

- **Quarta, 18/11/2026.** Às 10h15, depois de uma parada de manutenção, voltam ao mesmo tempo duas injetoras e o segundo compressor. Às 10h21, com 53,1 kWh acumulados em 6 minutos, o sistema projeta **531 kW** e avisa Tiago e Renato. A carga não é segurada a tempo: o intervalo fecha em **536 kW** na medição própria. A fatura registra **538 kW** pelo medidor da distribuidora: acima dos 525 kW.
- **Ultrapassagem correta:** 538 − 500 = **38 kW** × R$ 60,00 = **R$ 2.280,00**. A fatura cobrou 538 − 480 = 58 kW, **R$ 3.480,00**, com a demanda contratada antiga.
- **Energia:** fatura 8.610 kWh na ponta e 169.100 fora de ponta; medição própria 8.560 e 168.420: diferenças de 0,58% e 0,40%, dentro da regra.
- **Reativo:** em 19 dias com ponta, das 6h30 às 8h30, a partida das máquinas deixa o fator em 0,86 com 455 kWh por hora. O sistema recalcula 455 × (0,92 ÷ 0,86 − 1) = 31,74 kvarh por hora, 38 horas, **1.206,3 kvarh**; a fatura traz 1.206 kvarh.
- **Total:** a fatura cobra R$ 114.278,40; o conferido é R$ 113.078,40. Luísa abre a contestação de **R$ 1.200,00**.
- **Rateio:** 176.980 kWh no quadro geral, 165.100 nos quadros, **11.880 kWh não medidos (6,71%)**. Centros: injeção 142.248,6 kWh, montagem 27.870,9 e administrativo 6.860,5.
- **INJ-07:** 15.120 kWh e 189.000 peças boas de 192.000 produzidas: **80,0 Wh por peça boa** (78,75 por peça produzida); com a parcela rateada da injeção, 20.621 kWh, **109,1 Wh por peça boa**.

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Importação de um mês de intervalos de 15 minutos do quadro geral | 96 intervalos por dia, horários iguais aos do medidor da distribuidora; dia 18/11 com 7.447,25 kWh | Série e relatório diário |
| Calendário de novembro de 2026 | 02/11 e 20/11 sem ponta; 19 dias com ponta | Classificação dos intervalos |
| Máxima demanda do ciclo | 536 kW em 18/11, 10h15–10h30, com os quadros e máquinas daquele intervalo | Tela da ultrapassagem |
| Alerta de demanda | Disparado às 10h21 com projeção de 531 kW, entregue a Tiago e Renato, com registro de leitura | Log do alerta |
| Simulação: coletor sem rede das 14h às 16h | Intervalos buscados depois no medidor ou marcados como vazios; nenhum zero inventado; alerta de falta de dado | Série, marcação e alerta |
| Conferência da fatura de novembro | Demanda contratada e ultrapassagem divergem; demais linhas conferem; diferença de R$ 1.200,00 | Tela de conferência |
| Simulação: aditivo cadastrado com data de 01/12 por engano | A conferência de novembro passa a usar 480 kW e não aponta a divergência; a correção do cadastro fica na trilha e a conferência é refeita | Trilha e nova conferência |
| Recálculo do reativo | 1.206,3 kvarh contra 1.206 da fatura: confere | Memória de cálculo hora a hora |
| Fechamento da árvore de medição | Não medido de 11.880 kWh (6,71%) exibido, não escondido | Relatório de fechamento |
| Rateio por centro de custo | 142.248,6, 27.870,9 e 6.860,5 kWh, somando 176.980 | Relatório de rateio |
| Simulação: Luísa muda o rateio dos compressores para 60/40 a partir de dezembro | Novembro mantém 70/30; dezembro usa 60/40; trilha com autor e vigência | Rateios dos dois meses e trilha |
| Consumo por peça da INJ-07 | 80,0 Wh por peça boa direto e 109,1 com rateio, cada um com a fórmula visível | Tela do indicador |
| Simulação: comparar INJ-07 (por peça boa) com INJ-03 (por peça produzida) | O sistema recusa ou avisa que as regras são diferentes | Tela de comparação |
| Simulação: supervisor tenta alterar a tarifa | Acesso negado, tentativa registrada | Tela e registro |

*Fim do exemplo fictício. Empresa, pessoas, contrato, aditivo, curva, fatura, tarifas, tolerâncias, regras de rateio, alertas e peças são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo não são orientação tarifária, contábil ou de engenharia nem comportamento padrão de software.*

Antes de aceitar, pegue três faturas reais e os dados de medição dos mesmos ciclos, copiados para o ambiente de teste, e tente responder com o sistema: qual foi o intervalo de maior demanda e o que estava ligado; se a fatura usou o contrato vigente; quanto os submedidores explicam do total; quanto cada centro de custo consumiu e por qual regra; e quanto consome uma peça, por qual fórmula. As perguntas sem resposta são os requisitos. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/); para os arredondamentos de kWh, kW e reais, veja [valores monetários e arredondamento](https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/).

## Perguntas frequentes

### Como funciona a ultrapassagem de demanda contratada?

A demanda medida é a maior média de 15 minutos do ciclo. No contrato de distribuição que li, quando ela passa mais de 5% da demanda contratada, a diferença entre a medida e a contratada é cobrada com a tarifa de ultrapassagem, igual a duas vezes a tarifa de uso; a demanda faturada é a maior entre a contratada e a medida. Confira as condições no seu contrato e na sua fatura.

### Qual o fator de potência mínimo para não pagar reativo?

No contrato que li, 0,92, indutivo ou capacitivo; a página da distribuidora citada também usa 0,92. Abaixo disso, a energia e a demanda reativas excedentes são cobradas pela regulamentação. O sistema precisa medir o reativo por intervalo e por quadro para mostrar onde o fator cai.

### Dá para conferir a fatura de energia com medição própria?

Dá, com uma tolerância escrita, porque dois medidores não marcam igual. O valor da conferência está menos na diferença de kWh e mais em pegar o que não depende do medidor: contrato, modalidade, tarifa e calendário de ponta.

### Medir consumo de energia por máquina vale a pena?

Depende do que a empresa vai decidir com o número. O sistema precisa deixar claro o que é medido direto, o que é rateado e qual é o denominador; sem isso, o consumo por peça vira discussão, não indicador.

Para transformar a planilha da fatura e as leituras de medidores em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) três faturas recentes, o contrato de demanda com os aditivos, a lista de medidores com o que cada um mede e a regra de rateio que a controladoria usa hoje.

*Fontes consultadas em 9 de dezembro de 2026: ANEEL, REN nº 1.000/2021, texto compilado (cópia hospedada pela Cemig, lida até o art. 75), e página "Modalidades tarifárias"; Energisa Acre, contrato de uso do sistema de distribuição nº 879, publicado no gov.br; Cemig, página "Fatura Média Tensão"; ANEEL, notícia "ANEEL avança com abertura do mercado e institui Open Energy", de 27/10/2026; MME, Portaria Normativa nº 50/2022 e Decreto nº 13.097/2026. Não lidos: a página oficial da REN 1.000 no site da ANEEL e os artigos da resolução sobre faturamento da demanda, ultrapassagem e reativo excedente; a página da ISO sobre a ISO 50001.*
