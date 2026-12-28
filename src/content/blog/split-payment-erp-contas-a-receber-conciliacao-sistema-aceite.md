---
content_id: torno-artigo-pt-20261228-split-payment-erp
intent_id: buyer-split-payment-erp-receivables-reconciliation-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Split payment no ERP: situação do cronograma, modalidades, valor bruto e líquido do título, vínculo entre nota e pagamento, parcial, parcelas, juros, desconto, antecipação, devolução, contas a pagar, fluxo de caixa e critérios de aceite'
h1: 'Split payment no ERP: como baixar o título, conciliar e testar antes de aceitar'
seo_title: 'Split payment no ERP: o que exigir e testar | Torno'
seo_description: 'Split payment no ERP: como baixar o título com CBS e IBS separados, tratar parcial, desconto e devolução, e o que testar antes do aceite do sistema.'
summary: 'Roteiro para financeiro, controladoria e TI definirem o split payment no ERP antes de contratar ou aceitar: o que é norma, declaração e projeção no cronograma, baixa pelo valor cheio com CBS e IBS separados, quem informa a nota em cada meio de pagamento, casos de parcial, centavo residual, multa, desconto, antecipação, excesso e devolução, contas a pagar, caixa e testes com resultado esperado. Sem parecer fiscal.'
primary_question: 'O que o ERP precisa fazer com o contas a receber quando houver split payment, e como testá-lo antes de aceitar?'
proposed_path: /blog/split-payment-erp-contas-a-receber-conciliacao-sistema-aceite/
canonical_url: https://tornostudio.com/blog/split-payment-erp-contas-a-receber-conciliacao-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: Financeiro, controladoria e TI de empresas que vendem ou compram de outras empresas e contratam, configuram ou aceitam o ERP com split payment.
buyer_stage: Especificação, contratação e aceite do contas a receber, do contas a pagar e da conciliação com split payment.
scope: 'Situação do cronograma em 28/12/2026; termos e modalidades; composição do título e regra de baixa; vínculo entre nota e pagamento por meio; parcial, parcelas, multa, desconto, antecipação, excesso, devolução, cancelamento, retenção e RAD; contas a pagar; fluxo de caixa; exemplo fictício; aceite; perguntas ao ERP e ao banco; pronto, configuração ou sob medida.'
not_scope: 'Parecer fiscal ou contábil; alíquotas oficiais; apuração mensal e conferência com a Receita; leiaute campo a campo da NF-e, do CNAB ou da plataforma; escolha ou comparação de software; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-28T11:27:41Z'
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
  - path: https://tornostudio.com/blog/apuracao-assistida-cbs-conferencia-erp-sistema-aceite/
    reason: 'Trata a apuração mensal, documento a documento; aqui o título, o dinheiro e a baixa.'
  - path: https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/
    reason: 'Trata o casamento com o extrato; aqui o líquido que chega menor que o título.'
  - path: https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/
    reason: 'Trata IBS e CBS na emissão da NF-e; aqui a nota ligada ao pagamento.'
  - path: https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/
    reason: 'Trata arredondamento em geral; aqui o centavo residual do tributo entre parcelas.'
  - path: https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/
    reason: 'Trata a devolução física e o reembolso; aqui a volta do tributo separado.'
  - path: https://tornostudio.com/blog/regua-cobranca-inadimplencia-sistema-aceite/
    reason: 'Trata a régua de cobrança; aqui a pausa quando o líquido está retido.'
  - path: https://tornostudio.com/blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/
    reason: 'Trata o lote de pagamentos; aqui a escolha de pagar com ou sem split.'
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: 'Trata a mensagem repetida em qualquer integração; aqui o retorno do banco reprocessado.'
  - path: https://tornostudio.com/blog/boleto-sistema-remessa-retorno-cnab-aceite/
    reason: 'Trata remessa e retorno do boleto; aqui os campos de tributo nesse retorno.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar a baixa com split em regras e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'A cobrança de CBS, novo IBS e Imposto Seletivo começa em 01/03/2027, por acordo homologado e submetido a referendo do Plenário do STF; a nota recomenda simular o recolhimento pelo adquirente até que o split payment seja totalmente disponibilizado pelas instituições financeiras.'
    reference: 'https://www.gov.br/fazenda/pt-br/canais_atendimento/imprensa/notas-conjuntas/comite-gestor-do-IBS-e-receita-federal-emitem-comunicado-conjunto-sobre-adiamento-da-reforma-tributaria'
    entity: 'Receita Federal e CGIBS, nota conjunta'
    source_date: '2026-12-23'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. É a data do tributo, não do split. Situação mutável; reconferir no dia da publicação.'
  - classification: FATO
    claim: 'A implantação do split tem etapas definidas por ato conjunto, e a primeira pode limitar-se a uso facultativo (art. 33, § 1º).'
    reference: 'https://www2.camara.leg.br/legin/fed/decret/2026/decreto-12955-29-abril-2026-799019-normaatualizada-pe.html'
    entity: 'Câmara dos Deputados, Decreto 12.955/2026 atualizado'
    source_date: '2026-04-29'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Autoriza o ato; não inicia a etapa. Regulamento da CBS; o equivalente do IBS (Resolução CGIBS 6/2026) não foi lido.'
  - classification: FATO
    claim: 'A lista traz os atos conjuntos 1 a 27; não se localizou nela ato que institua a primeira etapa ou fixe a data.'
    reference: 'https://www.cgibs.gov.br/atos-conjuntos'
    entity: 'CGIBS, lista de atos conjuntos'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Foi lida a lista, não cada PDF. Ausência observada, não prova de inexistência.'
  - classification: FATO
    claim: 'A Fase 1 se chama B2B Opcional, só em operações entre pessoas jurídicas (pessoa física pode ser o pagador efetivo nos meios iniciados por quem recebe), e cobre boleto, Pix dinâmico, Pix Automático, Pix estático, TED e TEF; cartões, vouchers, Pix por iniciador e o simplificado ficam fora. Os três primeiros seguem o modelo Super Inteligente; os demais, o Inteligente.'
    reference: 'https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf'
    entity: 'CGIBS, Manual de Operações do Split Payment v1.0.1'
    source_date: '2026-09'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Versão 1.0.1; a vigente é a v1.1.0, de dezembro de 2026, que não foi aberta. Itens 1.2 e 2.1.'
  - classification: FATO
    claim: 'A Receita trabalha com obrigatoriedade do split em 2028.'
    reference: 'https://www.infomoney.com.br/business/receita-preve-obrigatoriedade-do-split-payment-para-2028-saiba-o-que-falta/'
    entity: 'InfoMoney/Estadão'
    source_date: '2026-08-30'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Declaração em reportagem, não norma.'
  - classification: FATO
    claim: 'A Fin projetou piloto de TEF em março e boleto para a base de clientes em outubro de 2027.'
    reference: 'https://cursosmodulos.com.br/Noticia/Split-payment-financeiras-projetam-piloto-em-marco-de-2027?c=95444'
    entity: 'Fin, em notícia reproduzida por Cursos Módulos'
    source_date: '2026-11-11'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Projeção do setor, em fonte secundária, anterior ao adiamento do tributo.'
  - classification: FATO
    claim: 'O Ato Técnico Conjunto 17/2026 aprovou seis documentos técnicos do split payment, entre eles o Manual de Operações v1.1.0.'
    reference: 'https://portaldori.com.br/2026/12/22/reforma-tributaria-receita-federal-e-cgibs-aprovam-seis-documentos-tecnicos-do-split-payment-ato-tecnico-conjunto-no-17-2026/'
    entity: 'Portal do RI'
    source_date: '2026-12-22'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Cobertura de terceiro; os documentos não foram lidos.'
  - classification: FATO
    claim: 'A página do CGIBS publica as versões atuais dos documentos do split payment em arquivo .zip.'
    reference: 'https://www.cgibs.gov.br/split-payment'
    entity: 'CGIBS, página Split Payment'
    source_date: '2026-12-21'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Data de modificação da página. Os arquivos compactados não puderam ser abertos.'
  - classification: FATO
    claim: 'LC 214/2025, arts. 27, 31, 32, 33, 34 e 47: split como modalidade de extinção; separação pelo prestador de pagamento; vínculo e tributos informados por quem origina a transação; na contingência, excesso devolvido em até 3 dias úteis; simplificado por percentual preestabelecido e opção implícita quando falta identificação; separação proporcional por parcela; antecipação sem efeito na obrigação; saldo ainda devido pelo fornecedor; crédito do comprador com a extinção do débito.'
    reference: 'https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html'
    entity: 'Câmara dos Deputados, LC 214/2025 atualizada'
    source_date: '2025-01-16'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Texto atualizado com a LC 227/2026. O artigo não aplica a lei a caso concreto.'
  - classification: FATO
    claim: 'Decreto 12.955/2026, arts. 28, 29 e 57: meios de pagamento, inclusive cartão; contagem do prazo do excesso; em venda desfeita com parcela extinta por split, transferência em dinheiro ao fornecedor em até 3 dias úteis, com início que varia conforme o uso do crédito pelo comprador.'
    reference: 'https://www2.camara.leg.br/legin/fed/decret/2026/decreto-12955-29-abril-2026-799019-normaatualizada-pe.html'
    entity: 'Câmara dos Deputados, Decreto 12.955/2026 atualizado'
    source_date: '2026-04-29'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Regulamento da CBS. Não se localizou regra expressa para devolução parcial.'
  - classification: FATO
    claim: 'Boleto e Pix dinâmico/Automático: quem recebe informa CBS e IBS (zero aceito), e a nota é opcional na cobrança. Pix estático, TED e TEF: quem paga informa nota, CBS e IBS, sem vínculo posterior. Sem os campos, a transação segue sem split. Cada transação aceita um documento; o agregador não passa pelo Super Inteligente.'
    reference: 'https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf'
    entity: 'CGIBS, Manual de Operações do Split Payment v1.0.1'
    source_date: '2026-09'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Versão 1.0.1; a vigente é a v1.1.0, de dezembro de 2026, que não foi aberta. Itens 3.1 a 3.4.2.'
  - classification: FATO
    claim: 'Fórmula por tributo: mín((Vp / Vt) × C ; C ; A), truncada em centavos; parcial reduz o tributo na proporção; multa e juros não o aumentam; não há proporcionalidade em Pix estático, TED e TEF; Pix dinâmico e Automático admitem um pagamento por transação.'
    reference: 'https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf'
    entity: 'CGIBS, Manual de Operações do Split Payment v1.0.1'
    source_date: '2026-09'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Versão 1.0.1; a vigente é a v1.1.0, de dezembro de 2026, que não foi aberta. Itens 5.1 a 5.3. Não se localizou regra de desconto nem de rateio entre parcelas; o resultado com desconto é dedução do artigo.'
  - classification: FATO
    claim: 'O manual prevê informe de baixa sem pagamento e troca da cobrança no Pix Automático; líquido retido em análise por vários dias úteis; campos fiscais no retorno da pessoa jurídica; valor segregado não exibido ao pagador, que vê o informado (TED, TEF, Pix estático) ou o aplicado, sujeito a divergência (boleto, Pix dinâmico e Automático); devolução voluntária por boleto, TED ou TEF como nova transação.'
    reference: 'https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf'
    entity: 'CGIBS, Manual de Operações do Split Payment v1.0.1'
    source_date: '2026-09'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Versão 1.0.1; a vigente é a v1.1.0, de dezembro de 2026, que não foi aberta. Itens 4.2.1, 8.1, 8.2, 8.2.7, 9.1 e 10.2.'
  - classification: FATO
    claim: 'O Manual de Integração v1.1.0 descreve a conexão de prestadores de pagamento com a plataforma, não de empresas ou ERPs.'
    reference: 'https://www.cgibs.gov.br/upload/arquivos/202608/24154349-20260811-manual-de-integracao-plataforma-publica-split-payment-revisao-fin.pdf'
    entity: 'CGIBS, Manual de Integração v1.1.0'
    source_date: '2026-08-11'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. A versão vigente é a v1.2.0, não aberta.'
  - classification: FATO
    claim: 'A nota técnica 2026.006 está na versão 1.02, de 02/12/2026.'
    reference: 'https://dfe-portal.svrs.rs.gov.br/NFe/Documentos'
    entity: 'SVRS, documentos da NF-e'
    source_date: '2026-12-02'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. A página confirma versão e data, não os campos.'
  - classification: FATO
    claim: 'A NT 2026.006 prevê grupo de campos para pagamento criado antes da nota e evento para nota já autorizada.'
    reference: 'https://blog.nfemais.com.br/split-payment-na-nota-fiscal/'
    entity: 'NFe+, blog de fornecedor'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Leitura de fornecedor de software; o PDF oficial da nota técnica não abriu.'
  - classification: FATO
    claim: 'Testes entre prestadores de pagamento e a plataforma a partir de 15/10/2026.'
    reference: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/comunicado-5'
    entity: 'Receita Federal'
    source_date: '2026-09-30'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Testes de prestadores de pagamento, sem transação definitiva; não envolvem empresas nem ERPs.'
  - classification: FATO
    claim: 'O CNAB 240 v11.0 traz tributo informado, corrigido e aplicado, segundo a TecnoSpeed.'
    reference: 'https://blog.tecnospeed.com.br/split-payment-no-boleto/'
    entity: 'TecnoSpeed'
    source_date: '2026-12-14'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Afirmação de fornecedor; o leiaute da Febraban não foi lido.'
  - classification: FATO
    claim: 'A Resolução CGSN 190/2026 incluiu a possibilidade de extinguir por split débitos de IBS e CBS do regime único.'
    reference: 'https://www.normaslegais.com.br/legislacao/Resolucao-cgsn-190-2026.htm'
    entity: 'Comitê Gestor do Simples Nacional, em cópia do Normas Legais'
    source_date: '2026-08-04'
    checked_at: '2026-12-28T11:27:41Z'
    limit: 'Lido em 28/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Cópia privada; vigência e funcionamento na primeira fase não confirmados.'
  - classification: HIPÓTESE
    claim: 'A Peças Exemplo Ltda., a Cliente Exemplo S.A., as notas 7001 e 7002, as alíquotas de 8% e 2%, os valores e os testes são modelo editorial.'
    reference: 'Modelo editorial; contas conferidas em Python em 28/12/2026. Nota 7001: 10.000 + 800 + 200 = 11.000. Parcelas: 3.666,67 + 3.666,67 + 3.666,66 = 11.000,00. Parcial: 1.818,19 + 145,45 + 36,36 = 2.000,00; 1.515,16 + 121,21 + 30,30 = 1.666,67; resíduo 333,34 − 333,32 = 0,02. Multa: 3.740,00 − 333,34 = 3.406,66. Desconto: 261,82 + 65,45 = 327,27; 333,34 − 327,27 = 6,07. Correção: 3.666,66 − 100,00 − 66,66 = 3.500,00. Excesso: 266,66 − 100,00 = 166,66; 3.333,34 + 166,66 = 3.500,00. Nota 7002: 1.000 + 80 + 20 = 1.100.'
    entity: 'Torno'
    limit: 'Não representam cliente, sistema entregue nem resultado real. As alíquotas não são as oficiais. O parcial supõe dois pagamentos no mesmo boleto e valor original mantido. Não é orientação tributária.'
---

*Leitura estimada: 13 minutos.*

**Com split payment, o ERP precisa baixar o título pelo valor cheio, mesmo que entre menos dinheiro na conta. A diferença é a CBS e o IBS que o banco separou, e cada parte tem de aparecer com seu valor, sua nota e sua transação.**

**Ainda não há data oficial para o split payment começar.** A cobrança dos novos tributos está prevista para 01/03/2027, data sujeita ao Plenário do STF. A primeira fase do split foi desenhada como facultativa e só entre empresas. Os meses divulgados pelos bancos são projeções.

**Antes do aceite, peça três provas:** um pagamento parcial, um excesso de tributo devolvido dias depois e uma TED que chegou sem os dados da nota.

Este roteiro serve para financeiro, controladoria e TI. O que é sugestão minha aparece como "recomendo". Não é parecer fiscal: leve as decisões tributárias e contábeis ao seu contador. A empresa e os números do exemplo são inventados.

## Quando começa: o que é norma, declaração e projeção

| Tipo | O que se sabe em 28/12/2026 |
|---|---|
| Nota oficial | A cobrança de CBS, novo IBS e Imposto Seletivo [começa em 01/03/2027](https://www.gov.br/fazenda/pt-br/canais_atendimento/imprensa/notas-conjuntas/comite-gestor-do-IBS-e-receita-federal-emitem-comunicado-conjunto-sobre-adiamento-da-reforma-tributaria), por acordo já homologado no STF, que ainda passa pelo Plenário. É a data do tributo |
| Regulamento da CBS | A primeira etapa depende de ato conjunto e [pode ser de uso facultativo](https://www2.camara.leg.br/legin/fed/decret/2026/decreto-12955-29-abril-2026-799019-normaatualizada-pe.html) (art. 33, § 1º) |
| Atos publicados | Na [lista de atos conjuntos](https://www.cgibs.gov.br/atos-conjuntos), do 1 ao 27, não localizei nenhum que institua a etapa ou fixe a data |
| Manual v1.0.1 | A Fase 1 se chama ["B2B Opcional"](https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf): só em operações entre pessoas jurídicas. No boleto e no Pix dinâmico ou Automático, uma pessoa física pode fazer o pagamento em nome da empresa |
| Declaração | A Receita [trabalha com obrigatoriedade em 2028](https://www.infomoney.com.br/business/receita-preve-obrigatoriedade-do-split-payment-para-2028-saiba-o-que-falta/), segundo reportagem de agosto. Não localizei norma |
| Projeção | A Fin, do setor financeiro, [previa em novembro](https://cursosmodulos.com.br/Noticia/Split-payment-financeiras-projetam-piloto-em-marco-de-2027?c=95444) piloto de TEF em março e boleto para a base de clientes em outubro de 2027. É anterior ao adiamento do tributo |

A mesma nota de 23/12 recomenda que o comprador que vai tomar crédito simule o recolhimento pelo adquirente, o RAD, até que os bancos ofereçam o split por completo.

**Um aviso sobre as fontes.** O detalhe operacional deste artigo vem do manual v1.0.1, de setembro. Já existe a [v1.1.0, aprovada em dezembro](https://portaldori.com.br/2026/12/22/reforma-tributaria-receita-federal-e-cgibs-aprovam-seis-documentos-tecnicos-do-split-payment-ato-tecnico-conjunto-no-17-2026/), que não consegui abrir. Confira cada regra nela, na [página do Comitê Gestor do IBS](https://www.cgibs.gov.br/split-payment).

## Os termos que o contrato precisa definir

Split payment é a separação do tributo no momento do pagamento. Quem separa é o banco ou outro prestador de pagamento, pela [LC 214, art. 31](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html). Os nomes das modalidades confundem:

| Nome | Como funciona | Meios |
|---|---|---|
| Super Inteligente (manual) | Quem recebe inicia a cobrança. A plataforma pública pode corrigir o tributo antes da liquidação | Boleto, Pix dinâmico e Pix Automático |
| Inteligente (manual) | Quem paga inicia. Vale o tributo que ele informou, sem correção | Pix estático, TED e TEF (transferência entre contas do mesmo banco) |
| Simplificado (lei) | Percentual preestabelecido, sem relação com o débito efetivo da nota | Fora da Fase 1 |

Fora do manual, "inteligente" costuma nomear o padrão da lei, com consulta ao sistema antes de liberar o dinheiro. Cartões, vouchers e Pix por iniciador também [ficaram fora da Fase 1](https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf). Recomendo que o contrato cite cada meio de pagamento.

## O que muda no título e na regra de baixa

O título continua com o valor cobrado do cliente. Recomendo guardar em cada parcela:

- **valor bruto** e saldo em aberto;
- **CBS e IBS informados**, corrigidos e segregados, em campos separados;
- **líquido creditado** e data do crédito;
- **nota, parcela e código da transação** no banco.

O manual prevê que [comprovantes, extratos e arquivos de retorno](https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf) da pessoa jurídica tragam os campos fiscais (itens 8.1 e 8.2). A regra de baixa que recomendo é:

```text
valor quitado = líquido + CBS segregada + IBS segregado ± diferenças explicadas
```

"Diferença explicada" é desconto (soma), multa ou juros (subtraem), com motivo e aprovação. Sem essa regra, um ERP que só enxerga o crédito deixa o tributo em aberto e cobra um cliente que já pagou.

![Exemplo fictício em forma de extrato, intitulado Entrou menos, e o título está quitado. No topo, a parcela 1 da nota 7001, paga por boleto, com valor cheio de R$ 3.666,67. A faixa do valor se rasga em três tiras: líquido na conta, R$ 3.333,33; CBS separada pelo banco, R$ 266,67; IBS separado pelo banco, R$ 66,67. Soma das tiras: R$ 3.666,67. Carimbo: saldo do título, R$ 0,00. Rodapé: alíquotas inventadas, CBS de 8% e IBS de 2%.](./torno-split-extrato-parcela.svg)

*Exemplo fictício: a baixa soma o líquido e os dois tributos separados. Ilustração original Torno Studio, 2026.*

A [conciliação bancária](https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/) casa o líquido com o extrato; o contas a receber casa o bruto com o título.

## Quem liga a nota ao pagamento

Pela [LC 214, art. 32](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html), quem origina a transação informa o vínculo com a nota e os valores dos tributos. No manual v1.0.1 (itens 3.1 a 3.3), isso muda conforme o meio:

| Meio | Quem informa | Nota | CBS e IBS |
|---|---|---|---|
| Boleto, Pix dinâmico, Pix Automático | Quem recebe | Opcional na cobrança; pode ser vinculada depois | Obrigatórios; zero é aceito |
| Pix estático, TED, TEF | Quem paga | Obrigatória; sem vínculo posterior | Obrigatórios |

![Duas mesas frente a frente, com o título Quem informa a nota e o tributo. Na mesa da esquerda, quem recebe: boleto, Pix dinâmico e Pix Automático; a nota é opcional na cobrança e pode ser ligada depois; CBS e IBS são obrigatórios, e zero é aceito. Na mesa da direita, quem paga: Pix estático, TED e TEF; nota, CBS e IBS são obrigatórios, e não há como ligar a nota depois. No centro, o banco separa o tributo. Rodapé: sem os campos, segue sem split. Fonte: manual v1.0.1; conferir na v1.1.0.](./torno-split-quem-informa.svg)

*Na TED, o contas a pagar do cliente decide se haverá split. Ilustração original Torno Studio, 2026.*

Uma transação aceita [um só documento fiscal](https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf) (item 3.4.2). Para juntar várias notas, o manual prevê um documento agregador, que perde a correção automática.

Na NF-e, a nota técnica 2026.006 está na [versão 1.02, de 02/12](https://dfe-portal.svrs.rs.gov.br/NFe/Documentos). Segundo a [leitura de um fornecedor](https://blog.nfemais.com.br/split-payment-na-nota-fiscal/), há dois caminhos: um grupo de campos para o pagamento criado antes da nota e um evento para a nota já autorizada. Não li o PDF oficial. Os campos dos tributos estão em [IBS e CBS na NF-e](https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/).

## O exemplo: uma nota, três parcelas

A **Peças Exemplo Ltda.** vende para a **Cliente Exemplo S.A.** A nota 7001 tem base de R$ 10.000. Usei **CBS de 8% e IBS de 2%, alíquotas inventadas e redondas, diferentes das oficiais**. Ignorei os demais tributos.

| Em R$ | Valor cheio | CBS | IBS | Líquido |
|---|---|---|---|---|
| Parcela 1 | 3.666,67 | 266,67 | 66,67 | 3.333,33 |
| Parcela 2 | 3.666,67 | 266,67 | 66,67 | 3.333,33 |
| Parcela 3 | 3.666,66 | 266,66 | 66,66 | 3.333,34 |
| **Nota 7001** | **11.000,00** | **800,00** | **200,00** | **10.000,00** |

A lei prevê [separação proporcional em cada parcela](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html) (art. 34, II). Não localizei no manual como ratear o centavo que sobra. Aqui, o ajuste ficou na última parcela. Com 266,66 de CBS nas três, faltariam R$ 0,02. Recomendo escrever essa regra, como em qualquer [arredondamento de valores](https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/).

### Pagamento parcial

Nos meios iniciados por quem recebe, o tributo cai na proporção do que foi pago. A fórmula do [manual, item 5.2](https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf), vale para cada tributo e despreza as frações de centavo:

```text
segregado = menor valor entre:
  (valor pago ÷ valor original) × tributo
  tributo corrigido ou, sem correção, o informado
  tributo ainda em aberto no fisco, se o sistema responder
```

A Cliente Exemplo paga R$ 2.000,00 da parcela 2 e, depois, os R$ 1.666,67 restantes no mesmo boleto. O exemplo supõe que o banco aceite os dois pagamentos e mantenha o valor original no segundo cálculo.

| Em R$ | Pago | CBS | IBS | Líquido | Saldo do título |
|---|---|---|---|---|---|
| 1º pagamento | 2.000,00 | 145,45 | 36,36 | 1.818,19 | 1.666,67 |
| 2º pagamento | 1.666,67 | 121,21 | 30,30 | 1.515,16 | 0,00 |
| **Soma** | **3.666,67** | **266,66** | **66,66** | **3.333,35** | |

O título fecha, mas o tributo separado soma R$ 333,32, e o previsto era R$ 333,34. Os **R$ 0,02** ficaram no líquido e continuam como tributo a acertar. O ERP deve mostrar esse resíduo no fiscal, sem reabrir o título.

Pix dinâmico e Automático aceitam um só pagamento por transação. No Pix estático, na TED e na TEF não há proporcionalidade: vale o tributo que o pagador informou.

### Juros, multa e desconto

**Atraso.** Com multa de 2%, a parcela 2 vai a R$ 3.740,00. O tributo separado [não aumenta](https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf) (item 5.1): R$ 266,67 e R$ 66,67. Entram R$ 3.406,66, com R$ 73,33 de multa. Se há CBS e IBS sobre o encargo, pergunte ao contador.

**Desconto.** Não localizei regra na parte do manual que li. Se o cliente paga R$ 3.600,00, com R$ 66,67 de desconto, a fórmula daria CBS de R$ 261,82 e IBS de R$ 65,45. Seriam R$ 6,07 a menos que o destacado na nota. É dedução minha. Recomendo decidir por escrito, com contador e banco, se o desconto reduz o tributo e com qual documento.

### Antecipação

Antecipar o recebível [não altera a obrigação tributária](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html) (art. 34, III). A separação ocorre quando o cliente paga. Na parcela 3, o financiador receberia R$ 3.333,34 com split. Pergunte se o adiantamento considera esse líquido ou os R$ 3.666,66.

## Correções, devoluções e outros estados

### Tributo corrigido e excesso devolvido

Suponha que a parcela 3 foi cobrada por boleto já ligado à nota e que restem só R$ 100,00 de CBS em aberto no fisco:

- **Consulta feita:** o banco separa CBS de R$ 100,00 e IBS de R$ 66,66. Entram R$ 3.500,00.
- **Consulta falhou:** o banco separa os R$ 266,66 informados. Entram R$ 3.333,34. Depois chegam os R$ 166,66 de excesso, e o total também dá R$ 3.500,00.

A lei dá [até 3 dias úteis](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html) para a devolução do excesso na contingência (art. 32, § 4º). O [regulamento da CBS](https://www2.camara.leg.br/legin/fed/decret/2026/decreto-12955-29-abril-2026-799019-normaatualizada-pe.html) detalha quando o prazo começa (art. 29, §§ 5º e 6º). O manual v1.0.1 (item 1.2) deixa essa devolução fora do seu escopo: ela vem do fisco "de forma consolidada" e não usa os campos do split. Um crédito pode, então, reunir várias parcelas. Recomendo que o ERP permita dividi-lo entre as parcelas de origem, com um demonstrativo, e deixe o que não for identificado em conta transitória, sem virar receita nova.

### Venda cancelada depois de paga

A nota 7002, com base de R$ 1.000,00 e total de R$ 1.100,00, foi paga por boleto com split: R$ 80,00 de CBS, R$ 20,00 de IBS e R$ 1.000,00 líquidos. A venda é desfeita, e a empresa devolve R$ 1.100,00 ao cliente. Até o tributo voltar, faltam **R$ 100,00** no caixa.

O regulamento prevê a [transferência em dinheiro ao fornecedor em até 3 dias úteis](https://www2.camara.leg.br/legin/fed/decret/2026/decreto-12955-29-abril-2026-799019-normaatualizada-pe.html) (art. 57), mas o início da contagem varia conforme o uso do crédito pelo comprador. Não localizei regra expressa para devolução parcial. No boleto, na TED e na TEF, a devolução ao cliente é [uma transação nova, sem vínculo sistêmico](https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf) (item 10.2). O ERP precisa criar essa ligação. Veja também [devolução de mercadoria](https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/).

![Exemplo fictício com três linhas de metrô, intitulado O título fecha uma vez; o dinheiro pode voltar depois. Linha 1, parcela 2 com pagamento parcial: aberto, R$ 3.666,67; pago R$ 2.000,00, saldo R$ 1.666,67; pago R$ 1.666,67, saldo zero; resta R$ 0,02 de tributo a acertar. Linha 2, parcela 3 com excesso: aberto, R$ 3.666,66; pago, líquido R$ 3.333,34, saldo zero; excesso de R$ 166,66 volta ao caixa, e o título segue fechado. Linha 3, nota 7002 desfeita: paga, R$ 1.100,00, líquido R$ 1.000,00; cliente recebe R$ 1.100,00 de volta; tributo de R$ 100,00 volta ao caixa.](./torno-split-vida-titulo.svg)

*Exemplo fictício: crédito que chega depois se liga ao título de origem, sem reabri-lo. Ilustração original Torno Studio, 2026.*

### Três estados para incluir no ERP

- **Cobrança cancelada.** O manual (item 4.2.1) prevê informar a baixa sem pagamento. O Pix Automático não é atualizado: cancela-se e cria-se outro. Recomendo manter só uma cobrança ativa por parcela.
- **Pago, com líquido retido.** O banco pode segurar o valor para análise por ["vários dias úteis"](https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf) (item 9.1). Recomendo pausar a [régua de cobrança](https://tornostudio.com/blog/regua-cobranca-inadimplencia-sistema-aceite/) sem contar o dinheiro como disponível.
- **Tributo recolhido pelo cliente (RAD).** Se ele recolher CBS e IBS e pagar só o líquido, a diferença precisa de comprovante e aprovação. Defina com o contador quando isso quita o título.

## No contas a pagar, a TED é decisão sua

Quando você paga por TED, TEF ou Pix estático, sua equipe informa nota, CBS e IBS. Sem os campos, o pagamento segue [sem split](https://www.cgibs.gov.br/upload/arquivos/202609/24101007-split-payment-manual-de-operacoes-v1-0-1.pdf) (item 3.1), e não há vínculo posterior.

Isso afeta o seu crédito. Pela [LC 214, art. 47](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html), a regra geral libera o crédito quando o débito é extinto. No comprovante da TED aparece o tributo que você informou. No boleto, o valor mostrado ao pagador pode divergir do que foi separado (manual, item 8.2.7). Por isso, recomendo não tratar o comprovante do banco como prova do crédito. Confira pela [apuração assistida](https://tornostudio.com/blog/apuracao-assistida-cbs-conferencia-erp-sistema-aceite/).

Recomendo que o [lote de pagamento](https://tornostudio.com/blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/) mostre "com split" ou "sem split" por linha e que alguém aprove a escolha.

## Fluxo de caixa: projete o líquido

Na nota 7001, a empresa cobra R$ 11.000,00 e recebe R$ 10.000,00. O tributo já era devido; muda o tempo em que esse dinheiro ficava na conta.

Recomendo quatro linhas na projeção: bruto a receber, tributo a separar, líquido previsto e devoluções a receber do fisco. Separe por meio de pagamento: quem paga por TED sem split deposita o valor cheio, e o tributo a pagar precisa de reserva.

## Testes de aceite

Rode em homologação, com arquivos do banco e o método de [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/). Cada caso parte das parcelas abertas. Ajuste o esperado se o manual v1.1.0 ou o banco divergir.

| Nº | Entrada | Resultado esperado | Evidência |
|---|---|---|---|
| 1 | Três parcelas pagas em dia | Líquido de 10.000,00, CBS de 800,00, IBS de 200,00; títulos zerados | Razão da nota 7001 |
| 2 | Mesmo arquivo de retorno outra vez | Nada muda; [repetição registrada](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/) | Log e saldo |
| 3 | Parcela 2: 2.000,00 e depois 1.666,67 | Saldo de 1.666,67 e depois zero; resíduo fiscal de 0,02 visível | Histórico do título |
| 4 | Parcela 2 paga com 3.740,00 | CBS e IBS sem aumento; 73,33 em multa; líquido de 3.406,66 | Baixa detalhada |
| 5 | Parcela 2 paga com 3.600,00 | Segue a regra escrita; diferença de 6,07 no tributo tem dono | Regra e aprovação |
| 6 | Parcela 3 por boleto, com só 100,00 de CBS em aberto no fisco | Líquido de 3.500,00; título zerado | Informado x segregado |
| 7 | Parcela 3 com consulta falha; depois, crédito consolidado que inclui 166,66 dela | Sem demonstrativo, crédito fica em "a identificar"; com ele, 166,66 vão para a parcela; título continua zerado | Rateio do crédito e demonstrativo |
| 8 | TED de 3.666,67 sem nota nem tributos | Título zerado, marcado "sem split"; tributo segue devido | Ficha do recebimento |
| 9 | No contas a pagar, TED com split e sem a chave da nota | Envio bloqueado até completar ou aprovar "sem split" | Tela e trilha |
| 10 | Parcela 3 antecipada | Sem segregação na antecipação; ela só entra quando o cliente paga | Duas datas |
| 11 | Nota 7002 paga e desfeita | Saída de 1.100,00; 100,00 a receber do fisco até o crédito chegar | Ficha da devolução |
| 12 | Boleto da parcela 2 cancelado e refeito | Uma só cobrança ativa; nota ligada à nova | Histórico |
| 13 | Parcela 1 paga, líquido retido | Cobrança pausada; caixa disponível sem alteração | Painel e régua |
| 14 | Parcela 1: 3.333,33 e comprovante de RAD de 333,34 | Fica pendente até aprovar; depois, zera sem cobrar o cliente | Comprovante e aprovação |

**Eu reprovaria o aceite** se o ERP criasse tributo separado que o banco não informou, deixasse o tributo como dívida do cliente ou lançasse o excesso devolvido como receita.

## O que perguntar ao fornecedor do ERP e ao banco

**Ao fornecedor do ERP:**

1. Qual versão do manual e da nota técnica vocês seguem?
2. Por qual banco vocês se conectam? O [manual de integração que li, v1.1.0](https://www.cgibs.gov.br/upload/arquivos/202608/24154349-20260811-manual-de-integracao-plataforma-publica-split-payment-revisao-fin.pdf), descreve a conexão de prestadores de pagamento, não de ERPs. A vigente é a v1.2.0.
3. Dá para ligar e desligar por meio, cliente e data, sem mudar código?
4. Onde ficam o centavo residual e a diferença de desconto?
5. Quem paga a adaptação quando o manual mudar?

**Ao banco:**

1. Em que data cada meio estará disponível para a minha empresa?
2. Podem enviar arquivos de amostra de parcial, correção e retenção? E como a devolução de excesso feita pelo fisco aparece no extrato?
3. Quais campos vêm no retorno? A [TecnoSpeed](https://blog.tecnospeed.com.br/split-payment-no-boleto/) afirma que o CNAB 240 v11.0 traz tributo informado, corrigido e aplicado; não li o leiaute.
4. O boleto aceita vários pagamentos? Como o último trata os centavos?

Os [testes iniciados em 15/10](https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/comunicado-5) são entre prestadores de pagamento e a plataforma. Não provam que o seu ERP foi testado.

## Pronto, configuração ou sob medida

- **Produto pronto:** recomendo avaliar primeiro, com os 14 casos na demonstração.
- **Configuração:** para regra de centavo, motivos de diferença, aprovações e vigência.
- **Sob medida:** para o que sobrar, como conciliar vários bancos ou dividir o excesso devolvido entre as parcelas.

Recomendo não construir agora uma conexão própria com a plataforma: o caminho documentado passa pelo prestador de pagamento. Prepare os campos do título e a [leitura do retorno de boleto](https://tornostudio.com/blog/boleto-sistema-remessa-retorno-cnab-aceite/).

## O que não foi confirmado

- As mudanças do manual v1.1.0 em relação à v1.0.1.
- As datas da primeira etapa e de cada meio.
- As regras de desconto, de centavo entre parcelas e de devolução parcial, e como identificar a origem do excesso devolvido.
- O espelho do IBS: as regras citadas do decreto são da CBS, e não li a resolução equivalente.
- O efeito prático de pagar sem os campos. O manual diz "sem split"; a lei (art. 33, § 2º-A) trata a falta de identificação como opção pelo simplificado, que está fora da Fase 1.

## Perguntas frequentes

### O split payment será obrigatório em 2027?

Não localizei norma que o obrigue em 2027. A primeira fase do manual v1.0.1 é opcional, e a Receita declarou trabalhar com 2028.

### O split payment aumenta o imposto?

O split é [uma forma de extinguir o débito](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html) (art. 27), sem alíquota própria. Se faltar tributo, o fornecedor continua devendo o saldo; se for separado a mais, há regra de devolução.

### Vale para cartão?

O regulamento inclui o cartão entre os meios, mas ele ficou fora da Fase 1 do manual v1.0.1.

### Empresa do Simples entra?

A [Resolução CGSN 190](https://www.normaslegais.com.br/legislacao/Resolucao-cgsn-190-2026.htm), lida em cópia privada, permite extinguir por split o IBS e a CBS do regime único. Não confirmei como isso funciona na primeira fase.

## Próximo passo

Separe uma nota parcelada, o arquivo de retorno do banco e o razão do cliente. Refaça a baixa de uma parcela com líquido, CBS e IBS. Valor sem campo no ERP vira requisito. A [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar essa lista em regras, integrações e testes de aceite.

*Fontes da pesquisa de 28 de dezembro de 2026, lidas com ferramenta que extrai e resume, em parte por cópias guardadas. Os manuais lidos, 1.0.1 (operações) e 1.1.0 (integração), já foram substituídos. Confirme o texto vigente com o contador e o banco.*
