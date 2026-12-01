---
content_id: torno-artigo-pt-20261201-auditoria-frete-cte-sistema
intent_id: buyer-freight-audit-cte-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Sistema de auditoria e conferência de fretes (CT-e) para embarcadores: tabela de frete contratada por transportadora, rota e faixa (peso, peso cubado, valor da mercadoria, generalidades como ad valorem, GRIS, pedágio e TDE) com vigência, cálculo do frete esperado, captura do CT-e pelo XML e pela chave de acesso, vínculo do CT-e com as NF-e transportadas, tolerâncias e divergências, CT-e complementar, CT-e substituto depois do evento de prestação em desacordo, cancelamento e o fim do CT-e de anulação (Ajuste SINIEF 09/2007, pelo que li), fatura da transportadora, bloqueio e liberação para pagamento, contestação, vale-pedágio (Lei 10.209/2001), prazo de quitação e piso mínimo (Lei 13.703/2018 com a Lei 15.485/2026), IBS e CBS no CT-e (NT 2025.001 e NT 2026.002), rateio do frete por pedido e cliente para custo, permissões, trilha e critérios de aceite, antes de aceitar um sistema próprio, sob medida ou adaptado'
h1: 'Auditoria de frete: o que um sistema de conferência de CT-e precisa calcular, bloquear e provar antes do aceite'
seo_title: 'Auditoria de frete: sistema de conferência de CT-e | Torno'
seo_description: 'Auditoria de frete no sistema: tabela com vigência, frete esperado, CT-e x NF-e, tolerância, substituto e complementar, fatura bloqueada, rateio e aceite.'
summary: 'Roteiro para gerentes de logística, analistas de frete, compras, fiscal, contas a pagar, controladoria e TI de embarcadores (indústrias, distribuidores e varejistas que contratam transportadoras) que vão trocar a conferência de fretes em planilha por um sistema: como modelar a tabela de frete contratada por transportadora, rota e faixa, com peso cubado, generalidades e vigência; como calcular o frete esperado e comparar componente por componente com o CT-e; como capturar o CT-e e ligá-lo às NF-e transportadas; tolerâncias, divergências e contestação; o que li no Ajuste SINIEF 09/2007 sobre cancelamento, CT-e complementar, evento de prestação em desacordo, CT-e substituto e o fim do CT-e de anulação; fatura da transportadora, bloqueio e liberação para pagamento; vale-pedágio; prazo de quitação e piso mínimo pela Lei 15.485/2026; IBS e CBS no CT-e pelas notas técnicas lidas; rateio do frete por pedido e cliente; permissões; trilha; quem decide; e critérios de aceite (cenário, resultado esperado, evidência) com um exemplo fictício de novembro de 2026, contas e datas refeitas em Python.'
primary_question: 'O que um embarcador precisa definir e testar num sistema de auditoria de frete, próprio, sob medida ou adaptado, para que cada CT-e recebido seja comparado com o frete calculado pela tabela contratada vigente, componente por componente, ligado às NF-e que transportou, bloqueado para pagamento quando passar da tolerância, contestado com evidência e resolvido pelo documento certo (CT-e substituto, complementar, cancelamento ou acordo registrado), sem confundir o que é norma fiscal, cláusula do contrato com a transportadora e decisão da empresa, e com o custo do frete distribuído aos pedidos, antes de aceitar o sistema?'
proposed_path: /blog/auditoria-frete-cte-conferencia-sistema-aceite/
canonical_url: https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Gerentes e analistas de logística e de fretes; compras e suprimentos que negociam com transportadoras; fiscal e contabilidade; contas a pagar e tesouraria; controladoria e custos; comercial, quando o frete é repassado ao cliente; jurídico; TI; e quem vai implementar o sistema.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a conferência de fretes em planilha por um sistema, ao encomendar um módulo sob medida, ao adaptar um TMS ou ERP ou ao ligar a auditoria ao contas a pagar, ao fiscal e ao custo dos pedidos.'
scope: 'Auditoria e conferência de frete do lado do embarcador que contrata transportadoras (transporte rodoviário, carga fracionada e lotação); tabela de frete contratada por transportadora, rota e faixa, com peso cubado, generalidades, mínimos e vigência; cálculo do frete esperado; captura do CT-e (XML, chave de acesso, consulta) e vínculo com as NF-e; tolerâncias e divergências por componente; contestação com evidência; CT-e complementar, cancelamento, evento de prestação em desacordo e CT-e substituto pelo Ajuste SINIEF 09/2007; fatura da transportadora, bloqueio e liberação para pagamento; vale-pedágio; prazo de quitação e piso mínimo no que afeta o sistema; IBS e CBS no CT-e pelas notas técnicas lidas; rateio do frete por pedido e cliente; permissões; trilha; integrações; migração; quem decide; critérios de aceite com dados fictícios.'
not_scope: 'Parecer fiscal, tributário, contábil ou jurídico; crédito de ICMS, IBS ou CBS sobre frete; escolha entre CT-e substituto, carta de correção, complemento ou acordo comercial num caso concreto; emissão de CT-e e MDF-e pela própria empresa; gestão de frota própria; roteirização, cotação spot e torre de controle; seguro de carga e regulação de sinistro; cálculo do piso mínimo da ANTT; CIOT; recomendação, comparação ou escolha de TMS, ERP, plataforma de auditoria terceirizada ou transportadora; preço de sistema.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-01T15:20:00Z'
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
  - path: https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/
    reason: Trata a NF-e de mercadoria contra o pedido e o recebimento, com o frete só como componente da nota; aqui o CT-e da transportadora contra a tabela de frete.
  - path: https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/
    reason: Trata a cotação e o pedido de compra, incluindo quem paga o frete; aqui a conferência do frete que a empresa contratou e paga.
  - path: https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/
    reason: Trata IBS e CBS na NF-e emitida pela empresa; aqui o grupo de IBS e CBS no CT-e recebido da transportadora.
  - path: https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/
    reason: Trata o casamento do pagamento com o extrato; aqui a liberação da fatura antes do pagamento.
  - path: https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/
    reason: Trata método de custeio e rateio de indiretos; aqui só a distribuição do frete de um CT-e aos pedidos que ele levou.
  - path: https://tornostudio.com/blog/gestao-frota-abastecimento-multas-sistema-aceite/
    reason: Trata frota própria; aqui o transporte contratado de terceiros.
  - path: https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/
    reason: Trata separação e conferência na expedição; aqui o peso e o volume medidos ali como base do frete esperado.
  - path: https://tornostudio.com/blog/gestao-contratos-vencimento-renovacao-sistema-aceite/
    reason: Trata vigência, renovação e aditivos de contratos; aqui a tabela de frete como anexo com vigência.
  - path: https://tornostudio.com/blog/reajuste-contratos-indice-ipca-igpm-sistema-aceite/
    reason: Trata a conta do reajuste por índice; aqui a tabela reajustada como versão nova com data de início.
  - path: https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/
    reason: Trata devolução e troca de mercadoria; aqui o frete de retorno e de reentrega como CT-e a conferir.
  - path: https://tornostudio.com/blog/avaliacao-fornecedores-iqf-homologacao-sistema-aceite/
    reason: Trata avaliação e homologação de fornecedores; aqui as divergências por transportadora como insumo dessa avaliação.
  - path: https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/
    reason: Trata arredondamento e centavos; aqui o arredondamento de cada componente e do rateio.
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: Trata o mesmo evento recebido duas vezes; aqui o mesmo CT-e chegando por e-mail e pela distribuição.
  - path: https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/
    reason: Trata estados e alçadas de aprovação; aqui a liberação de divergência por valor.
  - path: https://tornostudio.com/blog/importacao-planilhas-sistema-tratar-erros/
    reason: Trata a importação de planilhas; aqui a carga da tabela de frete que a transportadora manda em planilha.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso; aqui quem cadastra tabela, quem libera divergência e quem paga.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui cálculos, contestações, liberações e versões da tabela.
  - path: https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/
    reason: Trata indicadores que não batem entre telas; aqui o custo de frete por pedido e por transportadora.
  - path: https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/
    reason: Trata o pedido do titular na LGPD; aqui o motorista ou o recebedor que aparece num comprovante de entrega.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a tabela de frete, a planilha de conferência e as regras de pagamento em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'O Ajuste SINIEF 09/2007 institui o CT-e. Pela reprodução lida: o emitente pode cancelar o CT-e "no prazo não superior a 168 horas, desde que não tenha iniciado a prestação de serviço de transporte" (cláusula décima quarta, redação do Ajuste 14/2012); transportador e tomador mantêm os CT-e em arquivo digital pelo prazo da legislação tributária e o tomador, antes do aproveitamento de eventual crédito do imposto, verifica a validade e a autenticidade do CT-e e a existência de Autorização de Uso (cláusula décima segunda, caput e § 1º); a administração tributária mantém consulta dos CT-e autorizados por no mínimo 180 dias, e qualquer interessado consulta pela chave de acesso (cláusula décima oitava, caput e § 2º); a cláusula primeira-A, na redação do Ajuste SINIEF 36/2026, remete as especificações técnicas ao Manual de Orientação do Contribuinte (MOC) e admite nota técnica no Portal Nacional do CT-e.'
    reference: https://www.legisweb.com.br/legislacao/?id=205
    entity: 'LegisWeb, reprodução do Ajuste SINIEF nº 9/2007 (DOU de 25/10/2007) com anotações de alterações até 2026'
    source_date: '2007-10-25'
    checked_at: '2026-12-01T14:40:00Z'
    limit: 'Reprodução privada, lida por ferramenta que devolve paráfrase e trechos curtos; a página não mostra data de atualização. O texto no site do CONFAZ e o Portal do CT-e (MOC, notas técnicas e perguntas frequentes) não puderam ser abertos nesta sessão (proxy recusou a conexão; ferramenta recusou a URL). Regras de cada UF não foram lidas.'
  - classification: FATO
    claim: 'Pela mesma reprodução, a cláusula décima sétima (redação do Ajuste SINIEF 31/2022) trata da substituição de valores da prestação por erro comprovado na forma exigida por cada unidade federada, desde que não descaracterize a prestação: o tomador registra o evento "Prestação de serviço em desacordo com o informado no CT-e" e depois o transportador emite o CT-e substituto, referenciando o CT-e com erro; o evento deve ser registrado em até 45 dias e o substituto autorizado em até 60 dias da autorização do CT-e a corrigir; só há um substituto por CT-e, e ele não pode ser cancelado; o procedimento não se aplica quando o erro puder ser corrigido por carta de correção ou por documento fiscal complementar; o tomador não contribuinte pode registrar o evento. A alínea que previa a emissão de CT-e de anulação aparece revogada pelo Ajuste SINIEF 31/2022, e o evento "Autorizado CT-e de Anulação" (cláusula décima oitava-A, § 1º, XIII) aparece revogado com efeitos a partir de 01/06/2023. A lista de eventos inclui "Autorizado CT-e Complementar", "Cancelado CT-e Complementar", "Autorizado CT-e de Substituição", "Insucesso na Entrega do CT-e" e "Cancelamento da prestação de serviço em desacordo".'
    reference: https://www.legisweb.com.br/legislacao/?id=205
    entity: 'LegisWeb, reprodução do Ajuste SINIEF nº 9/2007, cláusulas décima sétima e décima oitava-A'
    source_date: '2022-09-23'
    checked_at: '2026-12-01T14:52:00Z'
    limit: 'Paráfrase por ferramenta; a reprodução não indica data de efeitos da revogação da alínea do CT-e de anulação. Não li o MOC, que detalha os tipos de CT-e e as regras de validação. Qual caminho usar num erro concreto é decisão do fiscal; não é parecer.'
  - classification: FATO
    claim: 'A Nota Técnica 2025.001 do CT-e (Reforma Tributária do Consumo), versão 1.12, de 23/12/2025, adapta o leiaute para IBS, CBS e Imposto Seletivo conforme a LC 214/2025, com o grupo imp/IBSCBS (CST, cClassTrib, vBC, pIBSUF, pIBSMun, pCBS, vIBS, vCBS) e o total vTotDFe; trata os tipos de CT-e normal, complementar e substituição; indica alíquotas de teste para 2026 de 0,1% (IBS estadual), 0% (IBS municipal) e 0,90% (CBS); e diz que, em 2026, o vTotDFe não soma IBS e CBS.'
    reference: https://www.reformatributaria.com/wp-content/uploads/2025/12/CTe_Nota_Tecnica_2025_001_RTC_v1.12.pdf
    entity: 'Projeto CT-e, Nota Técnica 2025.001 RTC, v1.12 (cópia em reformatributaria.com)'
    source_date: '2025-12-23'
    checked_at: '2026-12-01T14:58:00Z'
    limit: 'Cópia hospedada por terceiro (o Portal do CT-e não abriu nesta sessão); lida por ferramenta que devolve paráfrase. Versões posteriores da NT 2025.001 (v1.13, de produção em 02/03/2026, segundo notícia de fornecedor) não foram lidas no original. Os arts. 343 a 346 da LC 214/2025 não foram lidos: Planalto e Câmara truncaram o texto antes deles.'
  - classification: FATO
    claim: 'A Nota Técnica 2026.002 do CT-e, versão 1.00, de 10/06/2026, tornou exigido o grupo imp/IBSCBS para emitente do regime normal (CRT 3), com a rejeição 310 "IBS / CBS não informado", homologação em 01/07/2026 e produção em 03/08/2026; a versão 1.01, de 16/07/2026, alterou a data de exigência em produção para "implementação futura". O Ato Técnico Conjunto RFB/CGIBS nº 1, de 31/07/2026, aprovou a NT 2026.002 v1.01 para CT-e, CT-e OS e GTV-e e ratificou a v1.00.'
    reference: https://www.reformatributaria.com/wp-content/uploads/2026/08/CTe_Nota_Tecnica_2026_002-v1.01-1.pdf
    entity: 'Projeto CT-e, NT 2026.002 v1.00 (https://www.reformatributaria.com/wp-content/uploads/2026/06/CTe_Nota_Tecnica_2026_002-v1.00.pdf) e v1.01 (cópias em reformatributaria.com); CGIBS, Ato Técnico Conjunto RFB/CGIBS nº 1/2026 (https://www.cgibs.gov.br/upload/arquivos/202608/01153321-am-ato-tecnico-conjunto-rfb-e-cgibs-ratificacao-nts-dfes-revisao-assinado.pdf)'
    source_date: '2026-07-31'
    checked_at: '2026-12-01T15:05:00Z'
    limit: 'NTs em cópia de terceiro; o Portal do CT-e não abriu. Não encontrei, na busca de 01/12/2026, versão posterior à v1.01 que fixe nova data; isso não exclui que exista. A página do DOU do Ato Técnico não abriu; li o PDF no site do CGIBS.'
  - classification: FATO
    claim: 'O Ato Conjunto RFB/CGIBS nº 1/2025 inclui o CT-e (modelo 57) entre os documentos fiscais eletrônicos recepcionados para o IBS e a CBS (art. 2º, § 1º, IV) e diz que, até o primeiro dia do quarto mês subsequente ao da publicação da parte comum dos regulamentos do IBS e da CBS, "não haverá aplicação de penalidades pela falta de registro dos campos do IBS e da CBS nos documentos fiscais" (art. 3º, I). Um boletim da EY de 04/05/2026 informa que os regulamentos foram publicados em 30/04/2026 e que as penalidades podem começar a partir do quarto mês seguinte (agosto de 2026); notícia da Agência Gov de 30/04/2026 confirma a publicação, no DOU desse dia, do Decreto 12.955, que regulamenta a CBS.'
    reference: https://www.normaslegais.com.br/legislacao/ato-conjunto-rfb-cgibs-1-2025.htm
    entity: 'Normas Legais, reprodução do Ato Conjunto RFB/CGIBS nº 1, de 22/12/2025; EY Tax News, 04/05/2026 (https://taxnews.ey.com/news/2026-0987-brazil-publishes-ibs-and-cbs-regulations-marking-start-of-operational-phase-of-indirect-tax-reform)'
    source_date: '2025-12-22'
    checked_at: '2026-12-01T15:10:00Z'
    limit: 'Reprodução privada do ato e boletim de consultoria, não os atos de publicação dos regulamentos, que não li. Não verifiquei ato posterior que mude esse prazo. Não é parecer.'
  - classification: FATO
    claim: 'A Lei 10.209/2001 diz que o pagamento de pedágio por veículos de carga é de responsabilidade do embarcador (art. 1º, § 1º); que o valor do Vale-Pedágio "não integra o valor do frete" (art. 2º); que o embarcador antecipa o Vale-Pedágio ao transportador em modelo próprio, independentemente do valor do frete (art. 3º, redação da Lei 10.561/2002); que, no transporte fracionado, o rateio segue regulamento e, no caso de empresa comercial, o valor é destacado no conhecimento para quitação junto com o frete (art. 3º, §§ 4º e 5º); e que a infração obriga o embarcador a indenizar o transportador em quantia equivalente a duas vezes o valor do frete (art. 8º).'
    reference: https://planalto.gov.br/ccivil_03/LEIS/LEIS_2001/L10209.htm
    entity: 'Presidência da República (Planalto), Lei nº 10.209, de 23/03/2001, texto com alterações'
    source_date: '2001-03-23'
    checked_at: '2026-12-01T15:12:00Z'
    limit: 'Lida por ferramenta que devolve trechos curtos; o art. 8º traz a indicação "Vide ADIN 6031", cujo resultado não verifiquei. O regulamento do rateio no fracionado (ANTT) não foi lido. Não é parecer.'
  - classification: FATO
    claim: 'A Lei 15.485, de 05/08/2026 (DOU de 06/08/2026), alterou a Lei 13.703/2018: os pisos mínimos de frete definidos pela ANTT "têm natureza vinculativa" (art. 5º, § 4º); a operação de transporte rodoviário remunerado de cargas deve ser previamente registrada por meio do CIOT, com dados das partes, da carga, do frete e da forma de quitação (art. 7º); e o prazo de quitação do frete "não poderá exceder 30 (trinta) dias úteis" (art. 7º, § 12). A mesma lei deu ao art. 2º da Lei 11.442/2007 a exigência de inscrição prévia no RNTRC com revalidação anual; e o art. 9º da Lei 15.485 condiciona obrigações que dependem de regulamentação ao ato da ANTT.'
    reference: https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15485.htm
    entity: 'Presidência da República (Planalto), Lei nº 15.485/2026; Lei nº 11.442/2007 no Planalto (https://planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11442.htm)'
    source_date: '2026-08-06'
    checked_at: '2026-12-01T15:15:00Z'
    limit: 'Lida por ferramenta que devolve paráfrase e trechos curtos; não li o § 1º do novo art. 7º nem a regulamentação da ANTT, e não sei se o § 12 já é exigível em cada tipo de contratação. A resolução vigente da ANTT com os pisos não foi lida. Como isso se aplica ao contrato com cada transportadora é avaliação do jurídico; não é parecer.'
  - classification: FATO
    claim: 'A Lei 11.442/2007 torna obrigatórios para os transportadores, entre outros (o artigo inclui também o de danos a terceiros), os seguros de perdas ou danos à carga por acidente e de roubo, furto e outros eventos (art. 13, redação da Lei 14.599/2023) e limita a responsabilidade do transportador ao valor declarado pelo expedidor e consignado no contrato ou conhecimento de transporte (art. 14).'
    reference: https://planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11442.htm
    entity: 'Presidência da República (Planalto), Lei nº 11.442, de 05/01/2007'
    source_date: '2007-01-05'
    checked_at: '2026-12-01T15:16:00Z'
    limit: 'Lida por ferramenta que devolve trechos curtos. A lei não define ad valorem nem GRIS; esses nomes vêm da prática de mercado e da tabela de cada transportadora.'
  - classification: FATO
    claim: 'A LGPD (texto compilado) define dado pessoal como "informação relacionada a pessoa natural identificada ou identificável" (art. 5º, I), traz o princípio da necessidade (art. 6º, III), admite o tratamento para execução de contrato e para interesses legítimos (art. 7º, V e IX) e exige medidas de segurança técnicas e administrativas (art. 46).'
    reference: https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
    entity: 'Presidência da República (Planalto), Lei nº 13.709/2018 (LGPD), texto compilado'
    source_date: '2018-08-14'
    checked_at: '2026-12-01T15:17:00Z'
    limit: 'Lido por ferramenta que devolve trechos curtos; sem nota de alteração nos dispositivos citados. A base legal de cada uso é avaliação do encarregado e do jurídico.'
  - classification: HIPÓTESE
    claim: 'A Fábrica Exemplo de Utensílios Ltda., a Transportes Exemplo Sul Ltda., a Varejo Exemplo, a Distribuidora Exemplo Norte, a Loja Exemplo Centro, as pessoas Renata C., Paulo M., Carla F. e Diego A., a tabela TB-2026/2 e suas cláusulas, os CT-e 10.231, 10.240, 10.244, 10.250, 10.262 e 10.275, as NF-e, os pedidos, as faturas F-5531, F-5531-A e F-5547, a tolerância, as alçadas, o critério de rateio e as decisões do exemplo são modelo editorial fictício e recomendação de modelagem da Torno, não parecer fiscal, exigência legal, tabela de mercado nem comportamento padrão de TMS ou de plataforma de auditoria.'
    reference: Modelo editorial deste artigo; valores, faixas, arredondamentos, somas, percentuais, rateio, datas, dias da semana e prazos de 45 e 60 dias refeitos em Python (decimal e datetime) em 01/12/2026.
    entity: Torno
    limit: Não representam empresa, transportadora, pessoa, contrato, tabela ou sistema reais.
---

*Leitura estimada: 21 minutos.*

**Antes de aceitar um sistema de auditoria de frete, escreva e aprove sete regras: como a tabela de frete de cada transportadora vira dado (rota, faixa, peso cubado, mínimos, generalidades e vigência); que data escolhe a versão da tabela; como o sistema calcula o frete esperado e com quais dados da expedição; como o CT-e chega e se liga às NF-e que transportou; qual diferença é tolerada e qual bloqueia o pagamento; quem contesta, quem libera e com qual prova; e qual documento resolve cada divergência (CT-e substituto, complementar, cancelamento ou acordo registrado), com o fiscal decidindo o caminho.** Escreva também o que o sistema não decide: crédito de tributos, piso mínimo e o valor de prova de um documento são do fiscal e do jurídico. Depois, teste com um mês fictício cujas contas você já fez à mão. Sem isso, a planilha vira tela com os mesmos defeitos: a taxa de dificuldade de entrega cobrada de quem não está no anexo passa porque "sempre veio", o CT-e cancelado aparece na fatura e é pago, e ninguém sabe dizer quanto de frete cada pedido custou.

**Este artigo não é parecer fiscal, tributário, contábil nem jurídico.** Cito o que li do Ajuste SINIEF 09/2007 (em reprodução, porque o site do CONFAZ e o Portal do CT-e não abriram nesta sessão), das notas técnicas do CT-e sobre IBS e CBS, das Leis 10.209/2001, 11.442/2007, 13.703/2018 (com a Lei 15.485/2026) e da LGPD, com a fonte e a data de leitura. O que vale para o seu caso é com o fiscal, o contador e o jurídico. Também não recomendo TMS, ERP, plataforma de auditoria terceirizada nem transportadora. A fábrica, a transportadora, as pessoas, a tabela e os documentos do exemplo são inventados.

## O que a planilha de conferência faz e onde ela falha

Em muitos embarcadores, a auditoria de frete é uma planilha: alguém baixa os CT-es do mês, cola o valor ao lado de uma cópia da tabela da transportadora, confere por amostragem e marca "ok" ou "divergente". A fatura chega, o contas a pagar pergunta se pode pagar, e a resposta depende de quem lembrou de conferir o quê.

Funciona enquanto o volume é pequeno e a tabela é simples. Falha de jeitos previsíveis:

- **Tabela que ninguém sabe qual vale.** A transportadora mandou um reajuste por e-mail; a planilha tem a tabela nova colada por cima da antiga; os CT-es de antes do reajuste passam a "divergir".
- **Conferência só do total.** O total parece razoável, e ninguém vê que a TDE (taxa de dificuldade de entrega) foi cobrada de um destinatário que não está na lista do contrato, compensada por um pedágio menor.
- **Peso cubado de quem?** A transportadora mede o volume no terminal; a expedição tem outro número no cadastro da embalagem. Sem regra, ganha quem insistir.
- **CT-e fora da fatura, fatura fora do CT-e.** Chega um CT-e que nenhuma fatura cobra, e uma fatura que cobra um CT-e cancelado.
- **Correção que vira desconto informal.** A diferença é "abatida na próxima fatura" por telefone; o documento fiscal continua com o valor errado e ninguém registra o acordo.
- **Custo por pedido inventado.** O frete do mês vai para o custo como percentual médio, e o pedido que realmente custou caro de entregar fica invisível.

Um sistema resolve isso só se as regras estiverem escritas. Ele calcula, compara, bloqueia e guarda a prova. Não decide se a empresa tem crédito do imposto sobre o frete, nem se um acordo comercial basta em vez de um documento fiscal novo.

### Norma, prática de mercado, contrato, decisão da empresa e recomendação

Ajuda separar cinco camadas:

- **Norma.** O Ajuste SINIEF 09/2007 institui o CT-e e diz como ele é cancelado, corrigido e substituído; as notas técnicas definem o leiaute, inclusive os campos de IBS e CBS; a Lei 10.209/2001 trata do vale-pedágio; a Lei 13.703/2018, alterada pela Lei 15.485/2026, trata de piso mínimo, CIOT e prazo de quitação; a Lei 11.442/2007, do transporte rodoviário de cargas; a LGPD vale para dados de pessoas que aparecem em comprovantes. Nas fontes que li, não há norma que obrigue o embarcador a auditar frete nem que defina como a tabela deve ser montada.
- **Prática de mercado.** Frete-peso por faixa, peso cubado com um fator por metro cúbico, frete-valor (ad valorem), GRIS, pedágio por fração de peso, TDE, taxa de reentrega, frete mínimo. São nomes comuns, mas cada transportadora define o seu; prática não é obrigação.
- **Contrato.** A tabela, o fator de cubagem, quem mede o volume, quais destinatários pagam TDE, como se cobra reentrega, prazo de contestação, prazo de pagamento, reajuste. Quando o contrato diz, ele manda.
- **Decisão da empresa.** Tolerância, alçadas, se a fatura é paga parcialmente ou devolvida inteira, critério de rateio do frete por pedido, quem pode mudar a tabela.
- **Recomendação da Torno.** Onde escrevo "recomendação da Torno", e também onde descrevo o que "o sistema precisa" fazer, é sugestão de modelagem, não exigência legal nem comportamento padrão de ferramenta.

## Onde este artigo termina e começam os outros

Este artigo trata a auditoria do frete que a empresa contrata e paga, do CT-e recebido até o custo do pedido. Os assuntos vizinhos têm texto próprio aqui no blog:

- **Compras e notas de mercadoria.** A NF-e do fornecedor contra o pedido e o recebimento está em [conferência de NF-e de entrada](https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/); ali o frete é um componente da nota. Quem paga o frete na compra, na [requisição, cotação e pedido de compra](https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/). Aqui, o CT-e da transportadora contra a tabela.
- **Tributos.** IBS e CBS na nota que a empresa emite estão em [IBS e CBS na NF-e](https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/). Aqui, o grupo de IBS e CBS no CT-e recebido, só para guardar e mostrar.
- **Expedição e devolução.** Peso e volume na saída vêm da [separação e conferência da expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/); o retorno de mercadoria, da [devolução e troca](https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/).
- **Dinheiro e custo.** O casamento do pagamento com o extrato está na [conciliação bancária](https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/); método de custeio, em [custo de produção](https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/). Aqui, só a distribuição de um CT-e aos pedidos que ele levou.
- **Contratos e fornecedores.** Vigência e renovação em [gestão de contratos](https://tornostudio.com/blog/gestao-contratos-vencimento-renovacao-sistema-aceite/); conta do reajuste em [reajuste por índice](https://tornostudio.com/blog/reajuste-contratos-indice-ipca-igpm-sistema-aceite/); nota da transportadora como fornecedor em [avaliação de fornecedores](https://tornostudio.com/blog/avaliacao-fornecedores-iqf-homologacao-sistema-aceite/).
- **Fora do escopo.** Frota própria (está em [gestão de frota](https://tornostudio.com/blog/gestao-frota-abastecimento-multas-sistema-aceite/)), emissão de CT-e e MDF-e pela própria empresa, roteirização, cotação de frete spot, seguro de carga e sinistro, cálculo do piso mínimo da ANTT e CIOT.

## A tabela de frete como dado, não como PDF

A auditoria começa antes do primeiro CT-e: a tabela contratada precisa estar no sistema como dado estruturado, por transportadora, com vigência. O que costuma entrar:

- **Rota.** Origem e destino por cidade, faixa de CEP ou região da transportadora. A tabela diz como um CEP cai numa região; o sistema precisa da mesma regra, senão o "destino" do CT-e e o da tabela nunca se encontram.
- **Modalidade.** Carga fracionada (cobrança por peso e valor) ou lotação (por veículo, por viagem ou por quilômetro). São estruturas diferentes; misturar numa tabela só costuma dar errado.
- **Peso taxado.** O maior entre o peso real e o peso cubado. O peso cubado é o volume em metros cúbicos vezes um fator em quilos por metro cúbico; o fator é do contrato. Escreva também quem mede o volume e qual medida vale quando a da expedição e a do terminal da transportadora não batem.
- **Frete-peso por faixa.** Valor por quilo em cada faixa de peso taxado, ou valor fixo por faixa, com frete mínimo. Escreva se a faixa é "até" ou "acima de" em cada limite; 200 kg na fronteira é o caso que mais dá discussão.
- **Generalidades.** Ad valorem (percentual sobre o valor da mercadoria), GRIS (gerenciamento de risco, também percentual, às vezes com mínimo), pedágio (por fração de peso ou por eixo), TDE, taxa de despacho, reentrega, devolução, armazenagem, agendamento. Cada uma com base de cálculo, mínimo, máximo e condição de cobrança.
- **Condições.** Quem paga TDE (lista anexa de destinatários, não "quando a transportadora achar difícil"), quando cabe reentrega (com comprovante de insucesso), prazo de contestação, prazo de pagamento.
- **Tributos.** Se os preços são com ou sem ICMS incluso. A conferência do tributo destacado é do fiscal; o sistema precisa saber só se o valor da tabela já inclui o imposto, para comparar o mesmo número.

Duas regras que a planilha raramente tem:

- **Vigência com data de início e de fim, e nunca sobrescrever.** Reajuste é uma versão nova da tabela, com início definido; a anterior continua consultável e é usada para os CT-es do seu período. A conta do índice, se houver, está no texto de [reajuste por índice](https://tornostudio.com/blog/reajuste-contratos-indice-ipca-igpm-sistema-aceite/).
- **Data que escolhe a versão.** Data de emissão do CT-e, data da coleta ou data da NF-e? Escolha uma, escreva no contrato e teste o CT-e emitido no primeiro dia da tabela nova para uma coleta do último dia da anterior.

Muitas transportadoras mandam a tabela em planilha. Importar é bom, desde que cada linha seja validada (faixas sem buraco nem sobreposição, região conhecida, percentuais plausíveis) e que a importação gere uma versão em rascunho que alguém aprova; o cuidado está em [importação de planilhas](https://tornostudio.com/blog/importacao-planilhas-sistema-tratar-erros/).

## Frete esperado: a conta que o sistema faz antes de olhar o CT-e

O frete esperado é o que a tabela vigente manda cobrar por aquele embarque, calculado com os dados do embarcador: peso real e volume da expedição, valor das NF-e, destinatário, rota. Recomendação da Torno:

- **Calcular por componente, não só o total.** Frete-peso, ad valorem, GRIS, pedágio, TDE e demais taxas, cada um com a cláusula que o originou e a base usada. É isso que permite dizer "a diferença está na TDE" em vez de "o total não bate".
- **Mostrar a conta.** Peso taxado escolhido e por quê, faixa, percentual, mínimo aplicado, frações de pedágio. Quem contesta precisa mandar a conta para a transportadora, não um número.
- **Calcular quando o embarque sai, e de novo quando o CT-e chega.** O valor na saída serve de custo provisório do pedido; na chegada do CT-e, o sistema recalcula com a versão da tabela pela data escolhida.
- **Arredondar por componente, com regra escrita.** Duas casas por componente e soma dos componentes arredondados, ou o contrário? A diferença é de centavos, mas aparece em todo CT-e; o cuidado está em [valores monetários e arredondamento](https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/).
- **Saber o que não sabe.** Embarque sem volume medido, destinatário sem região, transportadora sem tabela vigente: o sistema marca "sem frete esperado" e não inventa um valor. CT-e sem base de comparação não é CT-e conferido.

![Ilustração, com o selo exemplo fictício, do CT-e nº 10.231, de terça 03/11/2026, da Transportes Exemplo Sul para a Fábrica Exemplo como tomadora, desenhado como um recibo de papel com bordas serrilhadas, transportando as NF-e 88.410 e 88.411, R$ 18.500,00, 320 kg e 1,40 m³. Cada valor cobrado no recibo é ligado por uma linha a um cartão com a cláusula da tabela TB-2026/2. Frete-peso 462,00: peso taxado é o maior entre 320 kg e 1,40 m³ vezes 300 kg por m³, 420 kg, na faixa acima de 200 até 1.000 kg a R$ 1,10 por kg; confere. Ad valorem 55,50: 0,30% de 18.500,00; confere. GRIS 37,00: 0,20%, mínimo R$ 5,00; confere. Pedágio 22,50: R$ 4,50 por fração de 100 kg taxados, 5 frações; confere. TDE 120,00, ligada por linha tracejada vermelha: só para destinatário do anexo B, e a Varejo Exemplo não está no anexo; esperado 0,00; não confere. Total da prestação 697,00. Embaixo: esperado R$ 577,00, cobrado R$ 697,00, diferença R$ 120,00, 20,80%; tolerância da empresa de R$ 1,00 por CT-e; resultado: bloqueado para pagamento, com motivo TDE fora do anexo B e contestação aberta.](./torno-frete-recibo-dissecado.svg)

*Exemplo fictício: transportadora, tomadora, tabela, cláusulas, valores e tolerância inventados; o fator de cubagem, as faixas, as generalidades e a regra da TDE são escolhas do contrato fictício, não tabela de mercado nem exigência legal. Contas refeitas em Python. Ilustração original Torno, 2026.*

## Captura do CT-e e vínculo com as NF-e

O CT-e é um documento eletrônico autorizado pela administração tributária, identificado pela chave de acesso. Pelo que li no [Ajuste SINIEF 09/2007](https://www.legisweb.com.br/legislacao/?id=205) (reprodução da LegisWeb), o tomador do serviço deve, antes de aproveitar eventual crédito do imposto, verificar a validade e a autenticidade do CT-e e a existência de Autorização de Uso (cláusula décima segunda, § 1º), transportador e tomador guardam o arquivo digital pelo prazo da legislação tributária (cláusula décima segunda, caput), e a administração tributária mantém consulta pela chave de acesso por pelo menos 180 dias (cláusula décima oitava). As especificações técnicas ficam no Manual de Orientação do Contribuinte e nas notas técnicas do Portal Nacional do CT-e (cláusula primeira-A, na redação do Ajuste SINIEF 36/2026); o portal não abriu nesta sessão, então não cito o manual.

Na prática, o XML chega por três caminhos: a transportadora manda por e-mail ou por integração (EDI, API), o embarcador baixa pelo serviço de distribuição de documentos da administração tributária, ou alguém digita a chave e consulta. Recomendação da Torno para o sistema:

- **A chave de acesso é a identidade.** O mesmo CT-e que chega por e-mail e pela distribuição é um registro só; o segundo vira "já recebido", com data e canal. O problema de receber o mesmo evento duas vezes está em [evento duplicado](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/).
- **Situação na administração tributária antes de pagar.** Autorizado, cancelado, com evento de substituição ou de prestação em desacordo: o sistema consulta ou recebe os eventos e mostra a situação do dia, não a do dia em que o XML chegou.
- **Só entra na auditoria a pagar o CT-e em que a empresa é tomadora.** Em venda com frete por conta do cliente, a empresa aparece como remetente, mas quem paga é outro. O CT-e fica visível para consulta, fora da fila de pagamento.
- **Vínculo com as NF-e pelo que o CT-e informa.** O CT-e traz as chaves das NF-e transportadas; o sistema liga cada uma à nota emitida pela empresa e, por ela, ao pedido e ao cliente. NF-e citada que a empresa não emitiu, NF-e em dois CT-es da mesma viagem e NF-e emitida sem CT-e depois de dias são três filas de exceção diferentes.
- **Peso e valor do CT-e contra os da expedição.** Peso declarado no CT-e diferente do peso da expedição é sinal antes mesmo do cálculo.

## Tolerância, divergência e bloqueio para pagamento

Nenhuma conta bate sempre no centavo: arredondamento, tabela de pedágio da transportadora, medição de volume. A tolerância é decisão da empresa, escrita e testada:

- **Por CT-e, em valor e, se quiser, em percentual.** "Até R$ 1,00 por CT-e" ou "até 0,5% do esperado, com teto de R$ 20,00". Escreva se o limite é "até" ou "menor que".
- **Por componente, quando fizer sentido.** Pedágio pode ter tolerância; TDE indevida não tem, porque é cobrança sem cláusula.
- **Só para cima.** CT-e abaixo do esperado também é divergência, para registro: pode ser erro que vai voltar como complemento.

Fora da tolerância, o CT-e fica **bloqueado para pagamento** com motivo, componente e valor. Recomendação da Torno:

- **Bloqueio por CT-e, decisão por fatura.** A empresa decide se paga a fatura parcialmente, se pede outra fatura sem os CT-es bloqueados ou se segura tudo. Escreva no contrato com a transportadora; o sistema aplica.
- **Liberação com motivo e alçada.** "Aceito pela medição do terminal", "acordo comercial registrado", "erro da tabela do embarcador". Liberação acima de um valor exige outro perfil, e quem cadastrou a tabela não libera divergência da própria tabela. Alçadas e estados estão em [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/).
- **O bloqueio tem prazo.** Pelo que li na [Lei 15.485/2026](https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15485.htm), que alterou a Lei 13.703/2018, o prazo de quitação do frete "não poderá exceder 30 (trinta) dias úteis" (novo art. 7º, § 12), e a operação deve ser registrada antes, com a forma de quitação, no CIOT (art. 7º). Não li a regulamentação da ANTT nem sei se o dispositivo já é exigível em cada tipo de contratação; se e como isso limita uma contestação longa é pergunta para o jurídico. Para o sistema, a consequência é simples: mostrar há quantos dias úteis cada CT-e está bloqueado e avisar antes do limite que o contrato e o jurídico definirem.

## Contestação: a conta e a prova

Contestar é mandar à transportadora o CT-e, o componente divergente, o valor esperado, a cláusula e a conta, e receber uma resposta com prova. Recomendação da Torno:

- **Uma contestação por CT-e, com estado.** Aberta, respondida, aceita pela empresa, aceita pela transportadora, encerrada. Prazo de resposta do contrato, com aviso.
- **Prova anexada e ligada ao componente.** Relatório de cubagem do terminal, comprovante de insucesso de entrega, lista de destinatários com TDE, foto do volume. Se a prova muda o cálculo (a medição do terminal vale mais que o cadastro, por exemplo), a decisão fica registrada com motivo e o frete esperado é recalculado com o dado novo, sem apagar o primeiro cálculo.
- **Cadastro errado é tarefa, não exceção eterna.** Se a embalagem do produto está com volume errado no cadastro, a contestação perdida abre uma tarefa para corrigir o cadastro; senão a mesma divergência volta todo mês.
- **Indicador por transportadora.** Quantos CT-es divergiram, em quanto, por componente, quanto foi recuperado, quanto tempo levou. É insumo para a [avaliação de fornecedores](https://tornostudio.com/blog/avaliacao-fornecedores-iqf-homologacao-sistema-aceite/), não ranking automático.

## Complemento, cancelamento, prestação em desacordo e CT-e substituto

Quando a contestação mostra que o CT-e está errado, a pergunta é qual documento resolve. Isso é decisão do fiscal; o sistema precisa reconhecer cada caminho e ligar os documentos ao CT-e original. O que li no [Ajuste SINIEF 09/2007](https://www.legisweb.com.br/legislacao/?id=205), na reprodução da LegisWeb consultada em 01/12/2026:

- **Cancelamento.** O emitente pode cancelar o CT-e "no prazo não superior a 168 horas, desde que não tenha iniciado a prestação de serviço de transporte" (cláusula décima quarta, redação do Ajuste SINIEF 14/2012). Para o embarcador, o efeito prático é: um CT-e cancelado não se paga, e uma fatura que o cobra precisa ser barrada.
- **CT-e complementar.** O ajuste lista os eventos "Autorizado CT-e Complementar" e "Cancelado CT-e Complementar" (cláusula décima oitava-A, § 1º, X e XI); não encontrei cláusula própria descrevendo o complemento. Na prática, é o documento que acrescenta valor a um CT-e (uma reentrega, uma diária, um valor a menor). O sistema precisa ligar o complementar ao original, somar os dois na conferência e exigir a causa contratual (a reentrega com o registro de insucesso, por exemplo; o ajuste lista o evento "Insucesso na Entrega do CT-e").
- **Valor errado: evento do tomador e CT-e substituto.** A cláusula décima sétima, na redação do Ajuste SINIEF 31/2022, trata da substituição de valores da prestação por erro comprovado na forma exigida por cada unidade federada, desde que a substituição não descaracterize a prestação. O tomador registra o evento "Prestação de serviço em desacordo com o informado no CT-e" e, depois, o transportador emite o CT-e substituto, que referencia o CT-e com erro. O evento tem de ser registrado em até 45 dias, e o substituto autorizado em até 60 dias, contados da autorização do CT-e a corrigir; só há um substituto por CT-e, e ele não pode ser cancelado. O procedimento não se aplica quando o erro puder ser corrigido por carta de correção ou por documento fiscal complementar. O tomador não contribuinte também pode registrar o evento.
- **E o CT-e de anulação?** Na mesma reprodução, a alínea que previa o CT-e de anulação aparece revogada pelo Ajuste SINIEF 31/2022, e o evento "Autorizado CT-e de Anulação" aparece revogado com efeitos a partir de 01/06/2023. Textos e sistemas antigos ainda falam em "anular e substituir"; pelo que li, o caminho atual é evento do tomador e substituto. Se o seu sistema ainda espera um CT-e de anulação, a especificação está desatualizada, e vale confirmar com o fiscal e com o MOC vigente.
- **Carta de correção.** Corrige erros em campos específicos do CT-e (cláusula décima sexta). Quais campos, e se alcança valores, depende do art. 58-B do Convênio SINIEF 06/89, que o ajuste cita e que não li; a cláusula décima sétima só deixa claro que o substituto não se aplica a erro corrigível por carta de correção. Um CT-e com carta de correção não pode mais ser cancelado (cláusula décima quarta, § 7º).

Para o sistema, recomendação da Torno:

- **Família de documentos.** Cada CT-e mostra seus eventos e os documentos ligados: complementar, substituto, cancelamento, prestação em desacordo e o cancelamento desse evento. O valor a pagar é o da família, não o de um XML solto.
- **Prazos contados da autorização.** O sistema mostra, em cada CT-e em desacordo, o limite do evento (45 dias) e do substituto (60 dias) e avisa antes, pelo prazo interno que o fiscal escolher. Quem registra o evento é o fiscal, normalmente no sistema que tem o certificado digital da empresa; o sistema de auditoria guarda o protocolo, não precisa assinar nada.
- **Acordo comercial é registro, não documento fiscal.** Se a empresa e a transportadora acertam um desconto na fatura sem documento fiscal novo, o sistema registra o acordo, quem aprovou e o efeito no custo; se isso basta fiscalmente é decisão do fiscal e do contador.

![Ilustração, com o selo exemplo fictício, de quatro famílias de documentos da Transportes Exemplo Sul para a Fábrica Exemplo, cada uma com três cartões ligados por setas. Primeira, valor errado: CT-e 10.231, normal, terça 03/11/2026, R$ 697,00, TDE indevida; evento XV, prestação em desacordo, registrado pela tomadora na quarta 11/11/2026; CT-e 10.275, substituto, terça 17/11/2026, R$ 577,00, igual ao esperado. Segunda, reentrega: CT-e 10.250, normal, quarta 04/11/2026, R$ 100,20, confere; evento de insucesso na entrega, sexta 06/11/2026, loja fechada; CT-e 10.262, complementar, segunda 09/11/2026, R$ 85,00, reentrega pela cláusula 5.2. Terceira, cubagem contestada, sem documento novo: CT-e 10.244, normal, quarta 04/11/2026, R$ 308,50, com 0,80 m³ cobrado; contestação na terça 10/11/2026, cadastro com 0,50 m³ e esperado de 292,00; aceito com motivo na segunda 16/11/2026, pela medição do terminal, liberando 308,50. Quarta: CT-e 10.240, normal, terça 03/11/2026, R$ 410,00, carga não saiu; evento de cancelamento na quarta 04/11/2026, dentro de 168 horas e antes do início da prestação; cobrado na fatura F-5531 de terça 10/11/2026 e recusado. Embaixo, uma régua dos prazos do CT-e 10.231 pela cláusula 17 do Ajuste SINIEF 09/2007: autorizado em 03/11, evento em 11/11, substituto em 17/11, limite do evento em 18/12 (45 dias), limite do substituto em 02/01/2027 (60 dias). Nota: o CT-e de anulação teve a alínea revogada pelo Ajuste SINIEF 31/2022 e o evento revogado com efeitos desde 01/06/2023.](./torno-frete-genealogia-documentos.svg)

*Exemplo fictício: documentos, datas e valores inventados; a escolha do caminho de cada divergência é do fiscal da empresa fictícia. Os prazos de 45 e 60 dias, o de 168 horas e a revogação do CT-e de anulação vêm do Ajuste SINIEF 09/2007 pelo que li em reprodução da LegisWeb; datas refeitas em Python. Ilustração original Torno, 2026.*

## A fatura da transportadora

A fatura junta CT-es de um período e tem vencimento. A auditoria por CT-e só protege o caixa se a fatura for conferida contra ela. Recomendação da Torno:

- **Fatura como lista de chaves, não como PDF.** Cada CT-e cobrado é identificado pela chave (ou número, série e emitente) e ligado ao CT-e auditado. Se a fatura chega em PDF, a leitura gera uma lista que alguém confere antes de entrar.
- **Quatro verificações por linha.** O CT-e existe no sistema; está autorizado e não cancelado; não foi cobrado em outra fatura; está conferido ou liberado. Uma família com substituto cobra o substituto, não o original.
- **Total da fatura igual à soma das linhas.** Parece óbvio; não é, quando a fatura traz "ajustes" sem CT-e.
- **Decisão por fatura, aplicada pelo sistema.** Pela regra que a empresa escolher (pagar parcialmente, devolver e pedir outra, segurar tudo), o sistema produz o valor liberado, o valor bloqueado e o motivo de cada linha, e manda ao contas a pagar só o liberado.
- **Pagamento e baixa.** O contas a pagar paga o que foi liberado; a baixa contra o extrato está em [conciliação bancária](https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/).

## Pedágio e vale-pedágio

Pedágio aparece na tabela de muitas transportadoras como componente do frete fracionado. A [Lei 10.209/2001](https://planalto.gov.br/ccivil_03/LEIS/LEIS_2001/L10209.htm) diz que o pagamento de pedágio por veículos de carga é de responsabilidade do embarcador (art. 1º, § 1º), que o valor do vale-pedágio "não integra o valor do frete" (art. 2º) e que o embarcador antecipa o vale-pedágio ao transportador em modelo próprio, independentemente do valor do frete (art. 3º). Para o transporte fracionado, a lei remete o rateio ao regulamento e, quando o transporte é feito por empresa comercial, manda destacar o valor no conhecimento para quitação junto com o frete (art. 3º, §§ 4º e 5º). A infração obriga o embarcador a indenizar o transportador em duas vezes o valor do frete (art. 8º; a página indica "Vide ADIN 6031", cujo resultado não verifiquei).

Para o sistema, sem entrar no mérito: o pedágio precisa ser um componente separado, com a regra do contrato (por fração de peso no fracionado, por eixo e praça na lotação, ou vale-pedágio antecipado), e o frete esperado não pode somar o pedágio se ele foi pago à parte como vale-pedágio. Qual regime se aplica a cada contratação é com o jurídico.

## Piso mínimo, RNTRC e o que o sistema não calcula

Pelo que li, a Lei 15.485/2026 deu ao art. 5º, § 4º, da Lei 13.703/2018 a regra de que os pisos mínimos de frete definidos pela ANTT "têm natureza vinculativa", e deu ao art. 2º da [Lei 11.442/2007](https://planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11442.htm) a exigência de inscrição prévia no RNTRC com revalidação anual. Não li a resolução vigente da ANTT com os pisos. Para a auditoria, duas consequências modestas:

- **Cadastro da transportadora com RNTRC e validade**, conferido na homologação e na renovação, como qualquer documento de fornecedor.
- **Tabela abaixo do piso é assunto do contrato, não da auditoria.** O sistema pode guardar um valor de referência que o jurídico informar e alertar quando uma tabela nova ficar abaixo dele; não calcula o piso nem decide se ele se aplica.

A mesma Lei 11.442/2007 torna obrigatórios para os transportadores, entre outros, os seguros de perdas ou danos à carga e de roubo e furto (art. 13, redação da Lei 14.599/2023) e limita a responsabilidade do transportador ao valor declarado e consignado no conhecimento (art. 14). Ad valorem e GRIS não estão definidos na lei; são cobranças da tabela de cada transportadora, e é por isso que precisam de cláusula escrita.

## IBS e CBS no CT-e

A reforma tributária chegou ao CT-e pelo leiaute. Pelo que li:

- A [NT 2025.001 do CT-e](https://www.reformatributaria.com/wp-content/uploads/2025/12/CTe_Nota_Tecnica_2025_001_RTC_v1.12.pdf), versão 1.12, de 23/12/2025 (cópia hospedada por terceiro; o portal oficial não abriu), criou o grupo imp/IBSCBS (CST, cClassTrib, base, alíquotas de IBS estadual, IBS municipal e CBS, valores) e o total vTotDFe; trata dos tipos de CT-e normal, complementar e substituição; indica, para 2026, alíquotas de 0,1% de IBS estadual, 0% de IBS municipal e 0,90% de CBS, remetendo à LC 214/2025; e diz que, em 2026, o vTotDFe não soma IBS e CBS. Não li os artigos da LC 214/2025 que ela cita: os textos do Planalto e da Câmara foram cortados pela ferramenta antes deles.
- A [NT 2026.002, versão 1.00](https://www.reformatributaria.com/wp-content/uploads/2026/06/CTe_Nota_Tecnica_2026_002-v1.00.pdf), de 10/06/2026, passou a exigir o grupo de IBS e CBS do emitente do regime normal, com a rejeição 310 em produção a partir de 03/08/2026. A [versão 1.01](https://www.reformatributaria.com/wp-content/uploads/2026/08/CTe_Nota_Tecnica_2026_002-v1.01-1.pdf), de 16/07/2026, trocou a data de produção por "implementação futura". O [Ato Técnico Conjunto RFB/CGIBS nº 1/2026](https://www.cgibs.gov.br/upload/arquivos/202608/01153321-am-ato-tecnico-conjunto-rfb-e-cgibs-ratificacao-nts-dfes-revisao-assinado.pdf), de 31/07/2026, aprovou a v1.01. Na busca de 01/12/2026 não encontrei versão posterior com data nova, o que não garante que não exista.
- O [Ato Conjunto RFB/CGIBS nº 1/2025](https://www.normaslegais.com.br/legislacao/ato-conjunto-rfb-cgibs-1-2025.htm) (reprodução da Normas Legais) inclui o CT-e entre os documentos do IBS e da CBS e afasta penalidades pela falta dos campos até o primeiro dia do quarto mês seguinte ao da publicação da parte comum dos regulamentos (art. 3º, I). Segundo um [boletim da EY](https://taxnews.ey.com/news/2026-0987-brazil-publishes-ibs-and-cbs-regulations-marking-start-of-operational-phase-of-indirect-tax-reform), os regulamentos foram publicados em 30/04/2026, o que levaria a agosto de 2026. A [Agência Gov](https://agenciagov.ebc.com.br/noticias/202604/publicado-decreto-que-regulamenta-a-contribuicao-social-sobre-bens-e-servicos) confirma a publicação, no DOU de 30/04/2026, do Decreto 12.955, que regulamenta a CBS; não li os atos de publicação.

Ou seja: em 01/12/2026, pelo que li, um CT-e de transportadora do regime normal pode chegar sem o grupo de IBS e CBS e ainda assim ser autorizado, mas isso não diz nada sobre a obrigação da transportadora nem sobre os efeitos para o tomador. Para o sistema de auditoria, recomendação da Torno, sem parecer:

- **Guardar e mostrar o grupo de IBS e CBS de cada CT-e**, com CST e cClassTrib, sem recalcular tributo.
- **CT-e sem o grupo, de emitente do regime normal, vira aviso para o fiscal**, não bloqueio de pagamento, a menos que o fiscal decida outra regra; a regra fica escrita e datada, porque vai mudar.
- **Comparar o frete esperado com o valor da prestação, não com o total do documento.** Em 2026, pelo que diz a NT 2025.001, o vTotDFe não soma IBS e CBS; nos anos seguintes, a relação pode mudar, e a regra de comparação precisa de vigência como a tabela.
- **O que o tomador faz com esses valores** (crédito, custo) é do fiscal e do contador. O lado da nota que a empresa emite está em [IBS e CBS na NF-e](https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/).

## Frete por pedido e por cliente

Saber quanto de frete cada pedido custou é o que transforma a auditoria em informação de margem. Um CT-e pode levar várias NF-e, de vários pedidos, às vezes de clientes diferentes num mesmo veículo. Recomendação da Torno:

- **Critério de rateio escrito, por componente.** Frete-peso e pedágio pelo peso (real ou taxado; escolha um), ad valorem e GRIS pelo valor da NF-e, TDE e reentrega pela NF-e que as causou. Escreva onde fica a diferença de centavo do arredondamento.
- **Custo provisório e definitivo.** Na saída, o pedido recebe o frete esperado como custo provisório; quando o CT-e é liberado, o custo definitivo substitui o provisório, com data. Valor bloqueado não vira custo definitivo antes de decidido.
- **Família inteira no custo.** O complementar soma; o substituto substitui; o cancelado sai.
- **Frete cobrado do cliente separado do frete pago.** Se o comercial repassa frete ao cliente, as duas colunas aparecem lado a lado; a decisão de cobrar a reentrega do cliente é do comercial.
- **Um número, uma origem.** O custo de frete por pedido no painel de vendas e na controladoria vem do mesmo cálculo; os sintomas de quando não vem estão em [números divergentes no painel](https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/).

## Permissões, trilha e LGPD

Quem faz o quê, recomendação da Torno, com perfis definidos como em [permissões de acesso](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/):

- **Cadastro de tabela:** compras ou logística, com aprovação de outra pessoa para publicar a versão. Quem cadastra não libera divergência.
- **Analista de fretes:** vê cálculos, abre e conduz contestações, propõe liberação.
- **Gerente de logística:** libera divergência dentro da alçada; acima dela, a controladoria.
- **Fiscal:** decide o caminho documental, registra eventos no sistema fiscal, define a regra de IBS e CBS.
- **Contas a pagar:** vê o liberado; não altera conferência.
- **Transportadora, se tiver portal:** vê os próprios CT-es, contestações e faturas; responde com anexos.

Trilha, como em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/): versões de tabela com quem aprovou e quando; cada cálculo com a versão usada; contestações, respostas e anexos; liberações com motivo e alçada; mudanças de situação do CT-e na administração tributária; faturas recebidas, devolvidas e liberadas.

Dados pessoais aparecem pouco, mas aparecem: nome e documento do motorista, nome de quem recebeu, foto do canhoto ou da entrega no comprovante. A [LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) define dado pessoal como "informação relacionada a pessoa natural identificada ou identificável" (art. 5º, I) e traz o princípio da necessidade (art. 6º, III). Para auditar frete, o sistema raramente precisa do motorista; se guardar comprovantes, que seja por necessidade da contestação, com acesso restrito e prazo de guarda definido pelo jurídico e pelo encarregado. O pedido de um titular segue o fluxo de [pedido do titular](https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/).

## Integrações e migração

- **Entradas:** XML do CT-e (e-mail, integração com a transportadora, distribuição de documentos), eventos do CT-e, NF-e emitidas e pedidos do ERP, peso e volume da expedição, cadastro de clientes e regiões, tabelas das transportadoras, faturas.
- **Saídas:** liberação para o contas a pagar, custo de frete por pedido para a controladoria, indicadores por transportadora, avisos ao fiscal.
- **Falha de integração não é aprovação.** Se a consulta de situação do CT-e falhar, o CT-e fica "situação não verificada" e não é liberado automaticamente.
- **Migração:** comece com as tabelas vigentes de cada transportadora, conferidas por alguém de compras, e com os CT-es em aberto (não pagos). Histórico antigo entra como consulta, sem refazer a conferência de meses fechados. Rode um mês em paralelo com a planilha e compare os resultados linha a linha antes de desligá-la.

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| Tabela, fator de cubagem e generalidades | Contrato (compras e logística com a transportadora) | Guarda por versão, com vigência | CT-e na troca de versão |
| Data que escolhe a versão da tabela | Contrato | Aplica sempre a mesma data | Coleta num mês, emissão no outro |
| Medida que vale na cubagem | Contrato | Guarda as duas e a decisão | Volume da expedição × terminal |
| Tolerância | Logística e controladoria | Bloqueia acima dela | Diferença de R$ 1,00 e de R$ 1,01 |
| Alçada de liberação | Diretoria | Exige o perfil certo | Liberação acima da alçada |
| Caminho documental da divergência | Fiscal | Liga os documentos e conta prazos | Substituto, complementar, cancelado |
| Registro do evento de prestação em desacordo | Fiscal | Guarda protocolo e prazo | Aviso antes do limite de 45 dias |
| Pagamento parcial ou fatura nova | Contrato e financeiro | Separa liberado e bloqueado | Fatura com CT-e cancelado |
| Prazo de quitação diante de contestação | Jurídico e financeiro | Conta dias úteis bloqueados | CT-e bloqueado perto do limite |
| Regra para CT-e sem IBS e CBS | Fiscal | Avisa ou bloqueia, conforme a regra | CT-e de regime normal sem o grupo |
| Critério de rateio por pedido | Controladoria | Distribui e mostra a conta | CT-e com duas NF-e |
| Cobrar reentrega do cliente | Comercial | Mostra frete pago e cobrado | Complemento de reentrega |
| Guarda de XML e comprovantes | Fiscal, jurídico e encarregado | Bloqueia exclusão antes do prazo | Exclusão de CT-e pago |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Fábrica Exemplo de Utensílios Ltda. vende para varejistas e distribuidores e contrata a Transportes Exemplo Sul Ltda. para carga fracionada da sua cidade (Cidade A) para a região metropolitana da Cidade B. A fábrica, a transportadora, os clientes, as pessoas, a tabela e os documentos são inventados; os valores, as faixas, os arredondamentos, as somas, os percentuais, o rateio, as datas, os dias da semana e os prazos foram conferidos em Python.

- **Renata C.**, analista de fretes: confere, contesta e propõe liberação.
- **Paulo M.**, gerente de logística: libera divergências até R$ 500,00 por CT-e.
- **Carla F.**, fiscal: decide o caminho documental e registra eventos no sistema fiscal da empresa.
- **Diego A.**, contas a pagar: programa o pagamento do que foi liberado.

**Tabela TB-2026/2** (contrato fictício), vigente de 01/10/2026 a 31/03/2027, preços com tributos inclusos, versão escolhida pela data de emissão do CT-e:

- **Cláusula 3, peso taxado e frete-peso:** o maior entre o peso real e o volume vezes 300 kg/m³; até 50 kg, frete mínimo de R$ 85,00; acima de 50 até 200 kg, R$ 1,40/kg; acima de 200 até 1.000 kg, R$ 1,10/kg; acima de 1.000 kg, R$ 0,95/kg. Vale o volume medido pela expedição; se a transportadora medir outro, contesta com relatório do terminal.
- **Cláusula 4, generalidades:** ad valorem de 0,30% do valor das NF-e (4.1); GRIS de 0,20%, mínimo de R$ 5,00 (4.2); pedágio de R$ 4,50 por fração de 100 kg taxados (4.3); TDE de R$ 120,00 só para os destinatários do anexo B (4.4).
- **Cláusula 5, ocorrências:** reentrega pelo frete mínimo, R$ 85,00, só com evento de insucesso na entrega registrado (5.2); contestação respondida em até 5 dias úteis (5.3).

Regras da empresa fictícia (escolhas do exemplo, não requisito legal): tolerância de R$ 1,00 por CT-e; fatura com CT-e bloqueado é devolvida e a transportadora emite outra só com os liberados, como prevê o contrato fictício; frete-peso e pedágio rateados por peso real e ad valorem e GRIS por valor da NF-e, com cada parte arredondada a centavos e a diferença no último pedido.

### Terça 03/11 e quarta 04/11: cinco CT-es

- **CT-e 10.231**, terça 03/11, para a Varejo Exemplo: NF-e 88.410 (pedido 5501, 220 kg, R$ 12.000,00) e NF-e 88.411 (pedido 5502, 100 kg, R$ 6.500,00); 320 kg, 1,40 m³, R$ 18.500,00. Peso cubado 420 kg, peso taxado 420 kg. Esperado: frete-peso 420 × 1,10 = 462,00; ad valorem 55,50; GRIS 37,00; pedágio 5 frações × 4,50 = 22,50; total **577,00**. Cobrado: os mesmos componentes mais TDE de 120,00; total **697,00**.
- **CT-e 10.240**, terça 03/11, R$ 410,00: a carga não saiu, e a transportadora cancelou o CT-e na quarta 04/11.
- **CT-e 10.244**, quarta 04/11, para a Distribuidora Exemplo Norte: NF-e 88.455 (pedido 5510), 180 kg, R$ 6.200,00, 0,50 m³ pela expedição. Esperado: peso cubado 150 kg, taxado 180 kg; 180 × 1,40 = 252,00; ad valorem 18,60; GRIS 12,40; pedágio 2 × 4,50 = 9,00; total **292,00**. Cobrado com 0,80 m³: peso cubado 240 kg, taxado 240 kg; 240 × 1,10 = 264,00; pedágio 3 × 4,50 = 13,50; total **308,50**.
- **CT-e 10.250**, quarta 04/11, para a Loja Exemplo Centro: NF-e 88.470 (pedido 5520), 40 kg, 0,10 m³, R$ 1.900,00. Frete mínimo 85,00; ad valorem 5,70; GRIS 3,80, mínimo 5,00; pedágio 4,50; total **100,20**, igual ao cobrado.

### Sexta 06/11 e segunda 09/11: a reentrega

Na sexta 06/11, a Loja Exemplo Centro estava fechada; a transportadora registrou o evento de insucesso na entrega do CT-e 10.250. Na segunda 09/11, reentregou e emitiu o **CT-e complementar 10.262**, de R$ 85,00, referenciando o 10.250. A conferência ligou o complementar ao original, encontrou o evento de insucesso e aplicou a cláusula 5.2: confere.

### Terça 10/11: a fatura F-5531 na triagem

A fatura F-5531 chegou com cinco CT-es, R$ 1.600,70, vencimento na quarta 25/11. A conferência separou:

- **Liberado:** 10.250 (100,20) e 10.262 (85,00): 185,20.
- **Bloqueado em contestação:** 10.231 (697,00; TDE de 120,00 sem cláusula, 20,80% acima do esperado) e 10.244 (308,50; cubagem, 16,50 acima do esperado, 5,65%): 1.005,50.
- **Recusado:** 10.240 (410,00), cancelado em 04/11.

185,20 + 1.005,50 + 410,00 = 1.600,70. Renata devolveu a fatura no mesmo dia, com o relatório por linha, e abriu as duas contestações.

![Ilustração, com o selo exemplo fictício, da fatura F-5531 da Transportes Exemplo Sul desenhada como um envelope, recebida na terça 10/11/2026, com vencimento na quarta 25/11, cinco CT-es e R$ 1.600,70, com três setas para três bandejas. Liberado: CT-e 10.250, 100,20, e CT-e complementar 10.262, 85,00; soma 185,20. Em contestação: CT-e 10.231, 697,00, TDE, e CT-e 10.244, 308,50, cubagem; soma 1.005,50. Recusado: CT-e 10.240, cancelado, 410,00. Abaixo de cada bandeja: a fatura F-5531-A, de quinta 12/11, com R$ 185,20, liberada no mesmo dia; a fatura F-5547, de quarta 18/11, com o CT-e substituto 10.275 de 577,00 e o CT-e 10.244 de 308,50, R$ 885,50, liberada na quinta 19/11; e o CT-e cancelado, sem fatura, que não se paga. Uma linha confere 185,20 mais 1.005,50 mais 410,00 igual a 1.600,70, com a F-5531 devolvida em 10/11. Embaixo, o rateio do CT-e 10.275, de R$ 577,00, para o custo de cada pedido: frete-peso e pedágio, 484,50, pelo peso real; ad valorem e GRIS, 92,50, pelo valor. Pedido 5501, NF-e 88.410, 220 kg e R$ 12.000,00: 333,09 mais 60,00, total 393,09. Pedido 5502, NF-e 88.411, 100 kg e R$ 6.500,00: 151,41 mais 32,50, total 183,91. Total 577,00.](./torno-frete-bandejas-fatura.svg)

*Exemplo fictício: fatura, documentos, valores, datas e critério de rateio inventados; devolver a fatura com CT-e bloqueado e ratear por peso e por valor são escolhas da empresa e do contrato fictícios, não exigência legal. Contas refeitas em Python. Ilustração original Torno, 2026.*

### Quarta 11/11 a quarta 18/11: TDE, cubagem e faturas novas

**Quarta 11/11.** A transportadora reconheceu que a Varejo Exemplo não está no anexo B. Carla decidiu pelo caminho da cláusula décima sétima do Ajuste SINIEF 09/2007 e registrou, no sistema fiscal da empresa, o evento de prestação em desacordo do CT-e 10.231. O sistema de auditoria guardou o protocolo e passou a mostrar os limites: evento até sexta 18/12/2026 (45 dias da autorização em 03/11, já cumprido) e substituto até sábado 02/01/2027 (60 dias).

**Quinta 12/11.** A transportadora emitiu a fatura F-5531-A, com 10.250 e 10.262, R$ 185,20. Todas as linhas conferidas; liberada no mesmo dia, e Diego programou o pagamento para 25/11.

**Sexta 13/11 e segunda 16/11.** A transportadora mandou o relatório de cubagem do terminal: 0,80 m³, medido com o palete. Paulo aceitou na segunda 16/11, com motivo "volume do palete não estava no cadastro logístico do item", liberou 308,50 e abriu uma tarefa para a expedição corrigir o cadastro.

**Terça 17/11.** Chegou o **CT-e substituto 10.275**, de R$ 577,00, referenciando o 10.231. Igual ao esperado: confere. A família do 10.231 passou a valer 577,00.

**Quarta 18/11 e quinta 19/11.** A fatura F-5547 chegou com o 10.275 (577,00) e o 10.244 (308,50), R$ 885,50, vencimento na quinta 03/12; liberada na quinta 19/11.

**Rateio do CT-e 10.275 aos pedidos.** Frete-peso e pedágio, 484,50, por peso real: pedido 5501, 220 de 320 kg, 333,09; pedido 5502, 151,41. Ad valorem e GRIS, 92,50, por valor: pedido 5501, 12.000,00 de 18.500,00, 60,00; pedido 5502, 32,50. Totais: 393,09 e 183,91, somando 577,00. Até a liberação, os dois pedidos carregavam o custo provisório pelo esperado (o mesmo 577,00), nunca os 697,00 cobrados.

### Os cenários

Cada linha é um teste. "Simulação" é um teste feito no ambiente de homologação, fora da história do exemplo.

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Tabela TB-2026/2 publicada | Versão com vigência 01/10/2026 a 31/03/2027, quem cadastrou e quem aprovou | Tela da tabela e trilha |
| Simulação: importar tabela com faixas sobrepostas | Recusada, com a linha do erro | Relatório de importação |
| Simulação: quem cadastrou a tabela tenta aprovar a própria versão | Recusado | Mensagem |
| Simulação: CT-e emitido em 01/04/2027 sem tabela nova | "Sem frete esperado"; não confere sozinho | Tela do CT-e |
| Simulação: tabela reajustada a partir de 01/02/2027 | CT-e de 31/01 usa a versão antiga; de 01/02, a nova | Cálculos dos dois CT-es |
| Frete esperado do CT-e 10.231 | 577,00, com peso taxado 420 kg e cada componente com a cláusula | Tela do cálculo |
| CT-e 10.231 cobrado 697,00 | Divergência só na TDE: 120,00, 20,80% | Tela da conferência |
| Simulação: peso de exatamente 200 kg | Faixa "acima de 50 até 200 kg", R$ 1,40/kg | Tela do cálculo |
| Simulação: embarque sem volume medido | "Sem frete esperado" e pendência para a expedição | Lista de pendências |
| CT-e 10.250 | Frete mínimo 85,00 e GRIS no mínimo de 5,00; total 100,20; confere | Tela do cálculo |
| Simulação: diferença de R$ 1,00 | Dentro da tolerância | Tela da conferência |
| Simulação: diferença de R$ 1,01 | Bloqueado | Tela da conferência |
| Simulação: CT-e R$ 30,00 abaixo do esperado | Divergência registrada, sem bloqueio | Relatório de divergências |
| Mesmo CT-e por e-mail e pela distribuição | Um registro, segundo recebimento anotado | Tela do CT-e e trilha |
| Simulação: XML com chave que a consulta não encontra | "Situação não verificada"; não liberável | Tela do CT-e |
| Simulação: consulta de situação fora do ar | CT-e segue sem liberação automática | Tela do CT-e e alerta |
| Simulação: CT-e em que a empresa é só remetente | Visível para consulta, fora da fila a pagar | Tela do CT-e |
| Vínculo do CT-e 10.231 | NF-e 88.410 e 88.411, pedidos 5501 e 5502, Varejo Exemplo | Tela do vínculo |
| Simulação: NF-e citada no CT-e que a empresa não emitiu | Exceção de vínculo | Fila de exceções |
| Simulação: a mesma NF-e em dois CT-es da mesma rota | Alerta de possível duplicidade | Fila de exceções |
| Contestação do CT-e 10.244 | Componente, esperado 292,00, cobrado 308,50, cláusula e prazo de 5 dias úteis | Tela da contestação |
| Relatório de cubagem anexado em 13/11 | Ligado ao componente; cálculo com 0,80 m³ ao lado do original | Tela da contestação |
| Liberação de Paulo em 16/11 | 308,50 liberado, com motivo; tarefa de cadastro aberta | Trilha e tarefa |
| Simulação: Renata tenta liberar | Opção indisponível | Tela do perfil |
| Simulação: divergência de R$ 600,00 | Paulo não libera; vai à controladoria | Tela da alçada |
| Evento de prestação em desacordo em 11/11 | Protocolo guardado; limites 18/12/2026 e 02/01/2027 | Tela da família |
| Simulação: CT-e em desacordo sem evento após 35 dias | Aviso ao fiscal | Lista de avisos |
| CT-e substituto 10.275 em 17/11 | Ligado ao 10.231; família vale 577,00; confere | Tela da família |
| Simulação: especificação espera CT-e de anulação | Teste mostra que o fluxo não depende dele | Documentação e teste |
| CT-e complementar 10.262 | Ligado ao 10.250, evento de insucesso encontrado, 85,00 pela cláusula 5.2 | Tela da família |
| Simulação: complementar de reentrega sem evento de insucesso | Bloqueado | Tela da conferência |
| Fatura F-5531 | Liberado 185,20, contestação 1.005,50, recusado 410,00; soma 1.600,70 | Relatório da fatura |
| CT-e 10.240 cancelado na fatura | Linha recusada com o evento de cancelamento | Relatório da fatura |
| Simulação: o mesmo CT-e em duas faturas | Segunda cobrança recusada | Relatório da fatura |
| Simulação: fatura cobra o 10.231 depois do substituto | Recusada; cobrar o 10.275 | Relatório da fatura |
| Simulação: total da fatura diferente da soma das linhas | Fatura não entra | Mensagem |
| Fatura F-5547 | 885,50 liberado em 19/11 e enviado ao contas a pagar | Tela e integração |
| Simulação: CT-e bloqueado perto do prazo de quitação definido pelo jurídico | Aviso com dias úteis bloqueados | Lista de avisos |
| Simulação: CT-e de regime normal sem o grupo de IBS e CBS | Aviso ao fiscal, sem bloqueio, pela regra escrita | Tela do CT-e |
| CT-e com o grupo de IBS e CBS | CST, cClassTrib e valores visíveis; nada recalculado | Tela do CT-e |
| Rateio do CT-e 10.275 | 5501: 393,09; 5502: 183,91; soma 577,00 | Tela do custo |
| Custo do pedido 5501 antes de 17/11 | Provisório pelo esperado, não pelo cobrado | Tela do custo |
| Simulação: CT-e liberado depois cancelado | Custo definitivo estornado; alerta ao financeiro | Tela do custo e alerta |
| Simulação: portal da transportadora | Ela vê só os próprios CT-es, contestações e faturas | Tela do perfil |
| Simulação: excluir CT-e pago | Opção indisponível antes do prazo de guarda | Mensagem |
| Histórico de novembro | Versões, cálculos, contestações, eventos, liberações e faturas com autor e hora | Trilha |

*Fim do exemplo fictício. Fábrica, transportadora, clientes, pessoas, tabela, documentos, números e decisões são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo são da empresa e do contrato fictícios, não parecer fiscal nem comportamento padrão de TMS ou plataforma de auditoria.*

Antes de aceitar, pegue a planilha de conferência do mês passado e tente responder com o sistema: qual versão da tabela valeu para cada CT-e; quais CT-es foram pagos sem conferência; quanto de TDE, reentrega e pedágio foi cobrado sem cláusula; quais faturas cobraram CT-e cancelado ou substituído; quanto tempo cada contestação levou; e quanto de frete cada pedido custou. As perguntas que ficarem sem resposta são os requisitos do sistema. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é auditoria de frete?

É a conferência de cada cobrança de frete contra o que foi contratado: o CT-e da transportadora comparado com o frete calculado pela tabela vigente, componente por componente, com bloqueio do pagamento quando a diferença passa da tolerância e contestação com prova. Não é exigência de norma; é controle da empresa, apoiado no contrato com a transportadora.

### Qual a diferença entre CT-e complementar e CT-e substituto?

Pelo que li no Ajuste SINIEF 09/2007, o substituto entra quando há erro de valor comprovado: o tomador registra o evento de prestação em desacordo em até 45 dias e o transportador emite o substituto em até 60 dias da autorização do CT-e errado. O próprio ajuste diz que esse procedimento não se aplica quando o erro pode ser corrigido por documento complementar. Na prática, o complementar acrescenta valor ao original (uma reentrega, um valor a menor). Qual usar num caso concreto é decisão do fiscal.

### Posso descontar a diferença na próxima fatura em vez de pedir um CT-e substituto?

Comercialmente, a empresa e a transportadora podem combinar isso, e o sistema precisa registrar o acordo, quem aprovou e o efeito no custo. Se o documento fiscal com valor errado pode ficar como está é pergunta para o fiscal e o contador; não é algo que o sistema de auditoria decide.

### O CT-e já precisa ter IBS e CBS?

Pelo que li, a NT 2026.002 do CT-e previa rejeitar a partir de 03/08/2026 o CT-e sem o grupo de IBS e CBS de emitente do regime normal, mas a versão 1.01, de 16/07/2026, mudou a produção para "implementação futura". Isso trata da rejeição na autorização, não da obrigação da transportadora nem dos efeitos para quem toma o serviço. O sistema de auditoria deve guardar e mostrar o grupo quando vier e avisar o fiscal quando faltar, pela regra que ele definir.

Para transformar a conferência de frete da sua empresa em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) a tabela vigente de uma transportadora, a planilha de conferência de um mês, uma fatura com divergência e quem hoje decide liberar, contestar e pagar.

*Fontes consultadas em 1º de dezembro de 2026: Ajuste SINIEF nº 9/2007 (cláusulas primeira-A, décima segunda, décima quarta, décima sexta, décima sétima, décima oitava e décima oitava-A), em reprodução da LegisWeb com anotações até o Ajuste SINIEF 36/2026; Nota Técnica 2025.001 do CT-e, v1.12, e Nota Técnica 2026.002 do CT-e, v1.00 e v1.01, em cópias hospedadas por reformatributaria.com; Ato Técnico Conjunto RFB/CGIBS nº 1/2026, no site do CGIBS; Ato Conjunto RFB/CGIBS nº 1/2025, em reprodução da Normas Legais; boletim da EY de 04/05/2026 sobre a publicação dos regulamentos do IBS e da CBS e notícia da Agência Gov de 30/04/2026 sobre o Decreto 12.955 (CBS); Lei nº 10.209/2001 (arts. 1º, 2º, 3º e 8º), Lei nº 11.442/2007 (arts. 2º, 13 e 14), Lei nº 15.485/2026 (alterações nos arts. 5º e 7º da Lei 13.703/2018 e no art. 2º da Lei 11.442/2007) e LGPD, texto compilado (arts. 5º, 6º, 7º e 46), no Planalto. Não puderam ser abertos: o Portal do CT-e (Manual de Orientação do Contribuinte, notas técnicas e perguntas frequentes) e o texto do Ajuste SINIEF 09/2007 no site do CONFAZ (conexão recusada nesta sessão); os arts. 343 a 346 da LC 214/2025 (texto cortado pela ferramenta no Planalto e na Câmara); a página do DOU do Ato Técnico Conjunto nº 1/2026. Não foram pesquisados: regras de cada UF sobre a comprovação do erro na substituição; o art. 58-B do Convênio SINIEF 06/89; a resolução vigente da ANTT com os pisos mínimos e a regulamentação do CIOT e do prazo de quitação; o regulamento do vale-pedágio no transporte fracionado; o resultado da ADI 6031; a nota técnica do serviço de distribuição de documentos do CT-e; normas sobre crédito de ICMS, IBS e CBS sobre frete. Para comparar o que os resultados de busca de "auditoria de frete" oferecem, li em 01/12/2026 dois textos de fornecedores de software (de 30/10/2024, atualizado em 19/11/2024, e de 16/04/2026), que não cito como fonte de norma. Este artigo não recomenda TMS, ERP, plataforma de auditoria ou transportadora e não é parecer fiscal, tributário, contábil nem jurídico; empresas, pessoas, tabela, documentos, datas e ilustrações são fictícios.*
