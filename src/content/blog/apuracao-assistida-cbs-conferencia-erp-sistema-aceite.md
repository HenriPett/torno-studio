---
content_id: torno-artigo-pt-20261222-apuracao-assistida-cbs
intent_id: buyer-cbs-assisted-assessment-reconciliation-erp-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Apuração assistida da CBS conferida com o ERP: situação das datas, modelo de dados por documento, tipos de diferença, API da Receita, permissões, prova e critérios de aceite'
h1: 'Apuração assistida da CBS: como conferir com o ERP e o que testar antes do aceite'
seo_title: 'Apuração assistida da CBS: o que testar no ERP | Torno'
seo_description: 'Apuração assistida da CBS: o que comparar com o ERP, o prazo de ajuste, o efeito do silêncio e os testes para fazer antes de aceitar o sistema.'
summary: 'Roteiro para controladoria, fiscal e TI que contratam ou aceitam um módulo de conferência da apuração assistida da CBS: situação das datas em 22/12/2026, prazos, efeito do silêncio, dados por documento, tipos de diferença com dono e prova, limites da API pública, permissões, exemplo fictício, critérios de aceite e perguntas ao fornecedor. Sem parecer tributário e sem recomendar software.'
primary_question: 'O que um sistema precisa comparar, registrar e provar para conferir a apuração assistida da CBS com o ERP, e que testes fazer antes do aceite?'
proposed_path: '/blog/apuracao-assistida-cbs-conferencia-erp-sistema-aceite/'
canonical_url: 'https://tornostudio.com/blog/apuracao-assistida-cbs-conferencia-erp-sistema-aceite/'
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Controllers, equipes fiscais e de TI de empresas no regime regular que especificam, contratam ou aceitam um módulo de conferência da CBS.'
buyer_stage: 'Especificação, contratação e aceite do módulo de conferência, antes do primeiro período com efeito.'
scope: 'Situação das datas em 22/12/2026; apresentação, ajuste e silêncio; dados por documento; tipos de diferença; crédito a apropriar; API pública da CBS; permissões; exemplo fictício; aceite; perguntas ao fornecedor; papel do contador.'
not_scope: 'Parecer tributário; classificação de operações; emissão de NF-e e NFS-e; cClassTrib e leiaute; direito a crédito em caso concreto; módulo do IBS em detalhe; regimes específicos; escolha ou comparação de software; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-22T15:17:26Z'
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
  - path: https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/
    reason: 'Trata a emissão da NF-e com IBS e CBS; aqui o que volta do fisco depois da emissão.'
  - path: https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/
    reason: 'Trata nota, pedido e recebimento; aqui a mesma nota como crédito na apuração.'
  - path: https://tornostudio.com/blog/nfse-padrao-nacional-sistema-integracao-aceite/
    reason: 'Trata a emissão da NFS-e; aqui a NFS-e como documento da conciliação.'
  - path: https://tornostudio.com/blog/efd-reinf-retencoes-servicos-tomados-sistema-aceite/
    reason: 'Trata retenções sobre serviços tomados, obrigação separada da CBS.'
  - path: https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/
    reason: 'Trata a conferência do valor do frete; aqui o CT-e como documento com crédito.'
  - path: https://tornostudio.com/blog/limites-api-integracao-cota/
    reason: 'Trata o comportamento geral ao atingir a cota; aqui os limites da API da CBS.'
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: 'Trata a recepção repetida de um evento; aqui a carga que não pode duplicar documento.'
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: 'Trata a matriz geral de perfis; aqui quem confirma e quem ajusta.'
  - path: https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/
    reason: 'Trata as regras de aprovação; aqui a aprovação de um ato com efeito tributário.'
  - path: https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/
    reason: 'Trata a ausência do aprovador; aqui o risco de ausência na última semana do mês.'
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: 'Trata o conteúdo do registro de auditoria; aqui a prova de cada decisão.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar a conferência em regras escritas e critérios de aceite.'
claims_and_sources:
  - classification: FATO
    claim: 'A AGU informou em 21/12/2026 a homologação, pelo ministro Dias Toffoli, de acordo que fixa 01/03/2027 para o início da cobrança da CBS, das novas alíquotas do IBS e do Imposto Seletivo, mantido até lá o regime vigente em 31/12/2026; decisão sujeita a referendo do Plenário.'
    reference: 'https://www.gov.br/agu/pt-br/comunicacao/noticias/ministro-toffoli-homologa-acordo-e-adia-inicio-da-reforma-tributaria-1'
    entity: 'Advocacia-Geral da União'
    source_date: '2026-12-21'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Situação mutável; reconferir no dia da publicação.'
  - classification: FATO
    claim: 'O pedido de destaque do ministro Flávio Dino levou o referendo ao plenário presencial; a decisão permanece válida enquanto aguarda.'
    reference: 'https://migalhas.com.br/quentes/471038/dino-pede-destaque-em-julgamento-sobre-reforma-tributaria'
    entity: 'Migalhas'
    source_date: '2026-12-21'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Notícia, não o andamento oficial. Data da sessão presencial: SEM DADO.'
  - classification: FATO
    claim: 'LC 214/2025, arts. 42 e 45 a 49: apuração consolidada; apuração assistida; ajustes somente sobre ela; confirmação ou ajuste como confissão de dívida; silêncio com presunção e constituição do crédito tributário; lançamento de ofício de diferenças; crédito com a extinção do débito; dispensa do art. 48; devolução e cancelamento.'
    reference: 'https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html'
    entity: 'Câmara dos Deputados, LC 214/2025 atualizada'
    source_date: '2025-01-16'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Texto atualizado com a LC 227/2026.'
  - classification: FATO
    claim: 'Decreto 12.955/2026, arts. 42 a 47: apuração por todos os estabelecimentos e pagamento na matriz; período mensal; apresentação até o dia 15 ou 20; ajustes até o último dia útil do mês seguinte; calendário da matriz; informação do momento das extinções e dos créditos; crédito com a extinção do débito.'
    reference: 'https://legis.senado.leg.br/norma/43106091/publicacao/43105497'
    entity: 'Senado Federal, Decreto 12.955/2026'
    source_date: '2026-04-29'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Publicação original. O Decreto 13.194/2026 alterou os arts. 45 (parágrafo único) e 47 (§ 7º); não se localizou nele alteração dos arts. 43, 44 e 46.'
  - classification: FATO
    claim: 'Ato Conjunto RFB/CGIBS 15/2026: períodos de janeiro a outubro de 2027; saldo estimado até o último dia útil do mês seguinte; saldo da CBS de janeiro a maio até o último dia útil do segundo mês seguinte; antecipação em dia não útil; dispensa da estimativa com pagamento integral no primeiro prazo; saldo do IBS de janeiro a março em abril.'
    reference: 'https://cgibs.gov.br/upload/arquivos/202612/16081724-ato-conjunto-rfb-cgibs-15-14-12-dou.pdf'
    entity: 'Receita Federal e CGIBS'
    source_date: '2026-12-14'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Anterior ao acordo homologado em 21/12/2026; não se localizou adaptação ao novo início.'
  - classification: FATO
    claim: 'A Resolução do Senado 61/2026 fixou em 10,5% a alíquota de referência da CBS para 2027.'
    reference: 'https://www2.camara.leg.br/legin/fed/ressen/2026/resolucao-61-10-dezembro-2026-800467-publicacaooriginal-182479-pl.html'
    entity: 'Senado Federal, Resolução 61/2026'
    source_date: '2026-12-10'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Alíquota de referência, não a padrão aplicada.'
  - classification: FATO
    claim: 'A cartilha da Fazenda informa alíquota-padrão da CBS de 10,4% em 2027 e IBS de 0,1%.'
    reference: 'https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/arquivo/cartilha-cbs-perguntas-e-respostas/'
    entity: 'Ministério da Fazenda'
    source_date: '2026-12-16'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Anterior à decisão de 21/12: ainda indica início em janeiro.'
  - classification: FATO
    claim: 'A documentação da Receita lista consultas de débitos, créditos, pagamentos e recolhimentos, situação da solicitação e geração de DARF; não lista serviço para confirmar ou ajustar a apuração.'
    reference: 'https://docs.receitafederal.gov.br/apuracao-cbs/'
    entity: 'Receita Federal'
    source_date: 'SEM DADO'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Ausência observada em 22/12/2026; a lista pode crescer.'
  - classification: FATO
    claim: 'Regras comuns das APIs: 4 solicitações por dia por credencial e API, até 240 minutos de processamento, arquivo por 48 horas, erros 429 e 404, faixa de IP para liberação.'
    reference: 'https://docs.receitafederal.gov.br/apuracao-cbs/guiaapiassincrona.html'
    entity: 'Receita Federal'
    source_date: '2026-12-11'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Versão 1.2; números podem mudar.'
  - classification: FATO
    claim: 'As dúvidas frequentes descrevem a janela incremental de até 8 dias, o início no primeiro dia do mês corrente sem consulta concluída em 3 meses e o webhook sem autenticação, assinatura ou mTLS.'
    reference: 'https://docs.receitafederal.gov.br/apuracao-cbs/faq.html'
    entity: 'Receita Federal'
    source_date: '2026-12-11'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. A perda de alterações com 8 dias ou mais sem consulta e na primeira carga tardia é inferência da Torno.'
  - classification: FATO
    claim: 'A API de créditos separa apurado, aApropriar, apropriado, inapropriavel, utilizado e saldoCredor, entre outros; omite valores zerados, salvo apurado e saldoCredor; não traz parâmetro de período nem campo específico de motivo.'
    reference: 'https://docs.receitafederal.gov.br/apuracao-cbs/credito.html'
    entity: 'Receita Federal'
    source_date: '2026-12-11'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Versão 1.5.'
  - classification: FATO
    claim: 'A API de débitos traz período, origem, tipo, chave, datas e valores, com códigos de origem para devolução e cancelamento.'
    reference: 'https://docs.receitafederal.gov.br/apuracao-cbs/debito.html'
    entity: 'Receita Federal'
    source_date: '2026-12-11'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. A existência do código não prova quando cada evento é processado.'
  - classification: FATO
    claim: 'Em dezembro de 2026, as novas APIs da CBS foram liberadas em produção restrita e produção beta.'
    reference: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/liberadas-novas-apis-para-apuracao-de-cbs'
    entity: 'Receita Federal'
    source_date: '2026-12-11'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Página atualizada em 14/12/2026.'
  - classification: FATO
    claim: 'Credencial gerada pelo contribuinte ou procurador digital; chave antiga deve ser cancelada e substituída.'
    reference: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/receita-federal-libera-acesso-as-novas-apis-de-apuracao-da-cbs'
    entity: 'Receita Federal'
    source_date: '2026-11-09'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Não detalha a separação dos ambientes.'
  - classification: FATO
    claim: 'A Fazenda previu leiaute do módulo de ajuste para novembro e protótipo para dezembro.'
    reference: 'https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/novembro/receita-federal-e-orgaos-parceiros-detalham-proximos-passos-da-reforma-tributaria'
    entity: 'Ministério da Fazenda'
    source_date: '2026-11-11'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Previsão. O leiaute não foi localizado até 22/12/2026.'
  - classification: FATO
    claim: 'A documentação da Senior informa que não há data para a produção definitiva das APIs da CBS.'
    reference: 'https://documentacao.senior.com.br/exigenciaslegais/em-alta/apuracao-assistida/'
    entity: 'Senior Sistemas'
    source_date: '2026-12-14'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Fornecedor de software; a página ainda indica início em janeiro.'
  - classification: FATO
    claim: 'O manual da API do IBS usa credencial própria, limita solicitações manuais a duas por dia e marca a produção como implementação futura.'
    reference: 'https://www.cgibs.gov.br/upload/arquivos/202609/23171119-moc-api-apuracao-assistida-ibs-v1-10-23092026.pdf'
    entity: 'Comitê Gestor do IBS'
    source_date: '2026-09-23'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Versão 1.10.'
  - classification: FATO
    claim: 'A Inventti informa que notas de débito dos tipos 03 e 08 são rejeitadas desde 14/12/2026.'
    reference: 'https://inventti.com.br/reforma-tributaria-nt-2025-002-v1-60-cria-novos-campos-na-nf-e-e-nfc-e-e-define-cronograma-em-tres-etapas/'
    entity: 'Inventti'
    source_date: 'SEM DADO'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Leitura de fornecedor sobre a NT 2025.002 v1.60, coincidente com a da Omie; portal da NF-e não abriu e a nota técnica não foi lida.'
  - classification: FATO
    claim: 'O valor reconhecido em PUC de PIS e Cofins aparece na apuração assistida da CBS.'
    reference: 'https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/restituicao-ressarcimento-reembolso-e-compensacao/puc-pedido-de-utilizacao-de-credito.pdf'
    entity: 'Receita Federal'
    source_date: '2026-12-07'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Não cobre datas de corte após o acordo de 21/12.'
  - classification: FATO
    claim: 'Um parecer privado sustenta que o ato que encerraria a dispensa do art. 48 ainda não havia sido publicado.'
    reference: 'https://piraciadv.blog/2026/11/11/rad-conheca-o-mecanismo-pois-podera-ser-aplicavel-desde-o-reveillon-do-apocalipse/'
    entity: 'Piraci Advogados (blog)'
    source_date: '2026-11-11'
    checked_at: '2026-12-22T15:17:26Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Opinião; não é posição oficial.'
  - classification: FATO
    claim: 'A ConJur informa que o plenário físico do STF só volta a ter sessões a partir de 1º de fevereiro e que a decisão de Toffoli segue em vigor até o julgamento.'
    reference: 'https://conjur.com.br/2026-dez-22/dino-pede-destaque-e-interrompe-julgamento-sobre-adiamento-da-reforma-tributaria/'
    entity: 'ConJur'
    source_date: '2026-12-22'
    checked_at: '2026-12-22T15:20:00Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Notícia; não informa data para o caso.'
  - classification: FATO
    claim: 'O Decreto 13.194/2026 deu nova redação ao art. 45, parágrafo único, do regulamento: calendário do município da matriz, com feriados e dias sem expediente bancário.'
    reference: 'https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13194.htm'
    entity: 'Presidência da República, Decreto 13.194/2026'
    source_date: '2026-12-02'
    checked_at: '2026-12-22T15:20:00Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Trata do vencimento; o uso do mesmo calendário para o prazo de ajuste é recomendação da Torno.'
  - classification: FATO
    claim: 'Especialistas ouvidos pela ConJur entendem que a estimativa do Ato 15/2026 admite créditos sem quitação pelo fornecedor.'
    reference: 'https://conjur.com.br/2026-dez-16/receita-e-comite-gestor-definem-recolhimento-de-cbs-ibs-por-estimativa-em-2027/'
    entity: 'ConJur'
    source_date: '2026-12-16'
    checked_at: '2026-12-22T15:20:00Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Opinião; o ato não é expresso.'
  - classification: FATO
    claim: 'Artigo na ConJur sustenta que o recolhimento pelo adquirente, declarado operacional para janeiro de 2027, afasta a dispensa do art. 48.'
    reference: 'https://conjur.com.br/2026-nov-09/sem-split-payment-o-credito-nao-pode-esperar-pelo-pagamento/'
    entity: 'ConJur'
    source_date: '2026-11-09'
    checked_at: '2026-12-22T15:20:00Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Opinião; anterior ao acordo de 21/12/2026.'
  - classification: FATO
    claim: 'A Omie informa o impedimento de emissão das notas de débito dos tipos 03 e 08 na etapa de 14/12/2026 da NT 2025.002 v1.60.'
    reference: 'https://www.omie.com.br/blog/nf-e-versao-1-60-cronograma-reforma-tributaria/'
    entity: 'Omie'
    source_date: 'SEM DADO'
    checked_at: '2026-12-22T15:20:00Z'
    limit: 'Lido por ferramenta que resume, de cópia armazenada; conferir no original antes de citar literalmente. Fornecedor de software; nota técnica não lida.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Componentes Ltda., os documentos 4512, 4533, 881, 207 e 990, as pessoas, os valores e os prazos internos são modelo editorial.'
    reference: 'Modelo editorial; contas e dias da semana conferidos em Python em 22/12/2026: 104.000 − 62.420 = 41.580; 106.080 − 58.240 = 47.840; 3.120 − 1.040 + 4.680 − 520 + 20 = 6.260; 104.000 − 58.240 = 45.760; 104.000 − 62.920 = 41.080; 45.760 − 41.080 = 4.680. Datas de 2027: qui 15/04, ter 20/04, qua 21/04, qua 28/04, sex 30/04, seg 31/05.'
    entity: 'Torno'
    limit: 'Não representam cliente, sistema entregue nem orientação tributária.'
---

*Leitura estimada: 15 minutos.*

**Na apuração assistida da CBS, a Receita calcula o saldo do mês com base nos documentos fiscais e a empresa confere.** O regulamento prevê a apresentação até o dia 15 do mês seguinte e dá até o último dia útil para ajustar. Quem não se manifesta tem o saldo presumido correto, e o débito fica constituído. A cobrança está marcada para começar em 01/03/2027, data que ainda depende do plenário do STF.

O módulo de conferência precisa fazer quatro coisas:

1. Ligar cada valor da Receita a um documento do ERP, pela chave.
2. Dizer a causa de cada diferença e separar erro de espera.
3. Dar a cada diferença um responsável e um prazo anterior ao legal.
4. Guardar a prova do que foi visto, decidido e enviado.

**Antes do aceite, faça três provas:** cancele uma nota depois da carga, deixe a integração parada por nove dias e tente confirmar o período com um usuário sem permissão.

Este artigo não é parecer tributário nem recomenda software. A empresa e os números do exemplo são inventados.

## Situação das datas em 22 de dezembro de 2026

**Hoje, a cobrança da CBS começa em 01/03/2027, mas essa data ainda pode mudar.**

- **Decidido:** em 21/12/2026, o ministro Dias Toffoli, do STF, homologou um acordo que fixa 1º de março de 2027 para a CBS, as novas alíquotas do IBS e o Imposto Seletivo. Até lá segue o regime vigente em 31/12/2026, [informa a AGU](https://www.gov.br/agu/pt-br/comunicacao/noticias/ministro-toffoli-homologa-acordo-e-adia-inicio-da-reforma-tributaria-1).
- **Pendente:** o ministro Flávio Dino pediu destaque, e o referendo foi para o plenário presencial. A decisão continua válida enquanto isso, [segundo o Migalhas](https://migalhas.com.br/quentes/471038/dino-pede-destaque-em-julgamento-sobre-reforma-tributaria). Não localizamos data marcada para o caso; o plenário físico só volta a ter sessões a partir de 1º de fevereiro, [segundo a ConJur](https://conjur.com.br/2026-dez-22/dino-pede-destaque-e-interrompe-julgamento-sobre-adiamento-da-reforma-tributaria/).
- **Consequência, na minha leitura:** se o plenário não confirmar o acordo, o cronograma de janeiro pode voltar. Trate as duas datas como cenários.

Materiais oficiais publicados antes de 21/12 ainda falam em janeiro. O mesmo vale para o ato que organizou os pagamentos de 2027, tratado adiante.

Isso vira requisito de contrato. **Data de início, alíquota e prazo são parâmetros com vigência, fonte e aprovador; nenhum deles pode estar fixo no código.** A alíquota mostra o motivo: o Senado fixou a [referência de 2027 em 10,5%](https://www2.camara.leg.br/legin/fed/ressen/2026/resolucao-61-10-dezembro-2026-800467-publicacaooriginal-182479-pl.html), e a [cartilha da Fazenda](https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/arquivo/cartilha-cbs-perguntas-e-respostas/) explica que a alíquota-padrão fica em 10,4%, com a redução de 0,1 ponto que abre espaço ao IBS. Um sistema com o número errado acusa diferença em todas as notas sujeitas à alíquota-padrão.

### Lei, regulamento e sugestão

Neste texto, **lei** é a [LC 214/2025](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html) e **regulamento** é o [Decreto 12.955/2026](https://legis.senado.leg.br/norma/43106091/publicacao/43105497), alterado pelo [Decreto 13.194/2026](https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13194.htm). **Ato** é o [Ato Conjunto RFB/CGIBS nº 15/2026](https://cgibs.gov.br/upload/arquivos/202612/16081724-ato-conjunto-rfb-cgibs-15-14-12-dou.pdf), sobre pagamento. Notícia e opinião aparecem com o nome de quem publicou. Modelo de dados, donos, prazos internos e testes são **recomendação da Torno**.

## O que o fisco apresenta e o que o silêncio produz

A lei diz que a Receita pode apresentar a apuração assistida ([LC 214, art. 46](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html)). O [regulamento, art. 46](https://legis.senado.leg.br/norma/43106091/publicacao/43105497), trata a apresentação como rotina e define como ela funciona:

- **Base:** documentos fiscais eletrônicos, informações sobre débitos extintos e outras informações.
- **Data:** até o dia 15 do mês seguinte, ou até o dia 20 para quem entrega a DeRE, a declaração dos regimes específicos.
- **Ajuste:** positivo ou negativo, sempre sobre a apuração apresentada. Uma apuração própria, enviada no lugar dela, não é aceita.
- **Prazo:** último dia útil do mês seguinte ao período.
- **Alcance:** todos os estabelecimentos juntos, com pagamento centralizado na matriz (art. 42).

No fim do prazo, a empresa estará em uma de três situações, e o sistema deve tratá-las como estados diferentes:

| Situação | Efeito na norma | O que o sistema registra |
|---|---|---|
| Confirmar | Confissão de dívida e constituição do crédito tributário | Quem confirmou, quando e qual saldo viu |
| Ajustar | O mesmo efeito, sobre o saldo ajustado | Cada ajuste, motivo, aprovador e comprovante |
| Não se manifestar | Saldo presumido correto e crédito tributário constituído | Alerta antes do prazo e registro de que ninguém decidiu |

A fonte é a [LC 214, art. 46, §§ 3º e 4º](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html). Nenhuma das três blinda a empresa: o § 7º mantém o lançamento de ofício de diferenças verificadas depois.

### O calendário de um mês

Tome a competência março de 2027, supondo que o início em 01/03 se mantenha.

![Página de calendário de parede de abril de 2027 com o selo exemplo condicional, intitulada Competência março: o mês da conferência. Quinta 15 está marcada como apuração disponível; terça 20, como limite para quem entrega DeRE; quarta 21, como feriado de Tiradentes; sexta 30, em vermelho, como último dia para ajustar e para recolher o saldo estimado. Os dez dias úteis entre 16 e 30 estão sombreados como janela de conferência. Uma aba lateral de maio mostra segunda 31, vencimento do saldo a recolher. Rodapé: vale se o início em 01/03/2027 se mantiver; situação em 22/12/2026.](./torno-cbs-calendario-abril.svg)

*Exemplo condicional, calculado com o Decreto 12.955/2026 e o Ato Conjunto nº 15/2026, considerando só feriados nacionais. Ilustração original Torno Studio, 2026.*

O [Ato nº 15](https://cgibs.gov.br/upload/arquivos/202612/16081724-ato-conjunto-rfb-cgibs-15-14-12-dou.pdf) divide o pagamento dos períodos de janeiro a outubro de 2027. O saldo **estimado** vence no último dia útil do mês seguinte. O saldo a recolher da CBS de janeiro a maio vence no último dia útil do segundo mês seguinte. Quem paga todo o saldo a recolher no primeiro prazo fica dispensado da estimativa.

O ato é anterior ao acordo no STF, e não localizamos versão adaptada ao início em março. Como março está entre os períodos que ele cobre, o exemplo aplica a regra como está escrita.

Estimativa e apuração assistida podem ter valores diferentes. O ato manda descontar os créditos das aquisições, mas não diz se eles dependem da extinção do débito do fornecedor; [especialistas ouvidos pela ConJur](https://conjur.com.br/2026-dez-16/receita-e-comite-gestor-definem-recolhimento-de-cbs-ibs-por-estimativa-em-2027/) entendem que não dependem. Ele também permite que a Receita ofereça uma apuração assistida do saldo estimado, de uso obrigatório se existir. Peça ao contador a regra da estimativa e guarde os dois saldos em campos separados.

O ato trata de pagamento. No texto dele, não há prazo maior para conferir. Na competência março, portanto, ajuste e saldo estimado caem no mesmo dia, 30/04. Deixar a conferência para maio, porque o saldo final vence no dia 31, perde o prazo de ajuste.

São dez dias úteis entre 16 e 30 de abril, descontado o feriado do dia 21. Para quem recebe a apuração no dia 20, por causa da DeRE, sobram sete. O art. 45 do regulamento, na [redação do Decreto 13.194/2026](https://planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13194.htm), define o último dia útil do vencimento pelo calendário do município da matriz, com feriados estaduais e municipais e dias sem expediente bancário. A recomendação é usar o mesmo calendário para o prazo de ajuste. O cadastro de feriados entra no escopo.

## O modelo de dados: uma linha por documento

Comparar dois totais mostra que há diferença. Só a linha por documento mostra qual é. A documentação da Receita descreve [débitos](https://docs.receitafederal.gov.br/apuracao-cbs/debito.html) e [créditos](https://docs.receitafederal.gov.br/apuracao-cbs/credito.html) por período, origem, tipo de documento, chave e datas, com os valores abertos por situação. O ERP precisa de um espelho com a mesma granularidade.

| Bloco | O que guardar | Para que serve |
|---|---|---|
| Identidade | Chave, tipo, CNPJ do estabelecimento, débito ou crédito | Unir os dois lados e somar filiais no CNPJ base |
| Tempo | Emissão, registro, atualização, período na Receita e no ERP | Achar documento no mês errado |
| Origem | Código de origem: normal, devolução, cancelamento | Não tratar estorno como nota nova |
| Valor na Receita | Apurado, a apropriar, apropriado, inapropriável, utilizado, extinto, saldo | Mostrar em que ponto está cada valor |
| Valor no ERP | Base, alíquota com vigência, CBS, situação do documento | Recalcular e comparar |
| Carga | Data da consulta, tíquete, arquivo recebido, versão da regra | Refazer a conferência depois |
| Decisão | Causa, dono, prazo, motivo, aprovador, anexo | Provar o que foi feito |

A chave não basta como identificador único. Um mesmo documento pode ter linha normal e linha de devolução. Combine chave, período, origem e lado (débito ou crédito), e valide essa escolha com arquivos do beta.

Há um detalhe fácil de errar na leitura do arquivo de créditos: [valores zerados são omitidos](https://docs.receitafederal.gov.br/apuracao-cbs/credito.html), exceto apurado e saldo credor. Campo ausente significa zero. Se o sistema mantiver o número da carga anterior, um crédito já apropriado continuará aparecendo como pendente.

O documento pode ser NF-e, NFS-e ou CT-e, entre outros. A emissão é assunto dos artigos sobre [IBS e CBS na NF-e](https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/) e [NFS-e no padrão nacional](https://tornostudio.com/blog/nfse-padrao-nacional-sistema-integracao-aceite/). No frete, a [auditoria do CT-e](https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/) confere o preço cobrado; aqui interessa o tributo. As retenções sobre serviços tomados seguem na [EFD-Reinf](https://tornostudio.com/blog/efd-reinf-retencoes-servicos-tomados-sistema-aceite/) e não entram nesta conta.

## Tipos de diferença: causa, dono, prazo e prova

![Mesa de triagem vista de cima com os selos modelo da Torno e exemplo fictício, intitulada Cada documento cai em uma caixa. Seis escaninhos, cada um com a causa e o dono: bate, sem dono, só registra; só na Receita, fiscal; só no ERP, fiscal com TI; valor ou período diferente, fiscal; cancelamento ou devolução, faturamento; crédito a apropriar, compras e financeiro. Cinco fichas fictícias aparecem nos escaninhos: NF-e 207 em só na Receita; NF-e 4533 em só no ERP; NF-e 990 em valor ou período diferente; NF-e 4512 em cancelamento ou devolução; NF-e 881 em crédito a apropriar.](./torno-cbs-mesa-triagem.svg)

*Documentos fictícios. As caixas e os donos são recomendação da Torno. Ilustração original Torno Studio, 2026.*

Os prazos abaixo são sugestões, em dias úteis contados da apresentação. Ajuste ao seu volume.

| Diferença | Primeira pergunta | Dono e prazo | Decisões possíveis | Prova |
|---|---|---|---|---|
| Só na Receita | A compra ou venda existiu? | Fiscal, 2 dias | Lançar no ERP, contestar com o emitente ou levar ao contador | Documento, pedido e recebimento |
| Só no ERP | Foi autorizado? É deste período? | Fiscal com TI, 2 dias | Corrigir a integração, aguardar processamento ou propor ajuste | Protocolo de autorização e data da consulta |
| Valor ou alíquota | O ERP usou a regra vigente na data? | Fiscal, 3 dias | Corrigir o ERP, pedir documento de correção ou propor ajuste | Cálculo dos dois lados |
| Período | Qual data levou o documento a outro mês? | Fiscal, 3 dias | Reclassificar no ERP ou propor ajuste | Datas e eventos |
| Cancelamento ou devolução | O evento foi autorizado e está ligado à nota original? | Faturamento, 2 dias | Completar o evento, aguardar ou propor ajuste | Evento e documento vinculado |
| Crédito a apropriar | O débito do fornecedor foi extinto? | Compras e financeiro, 5 dias | Acompanhar, cobrar informação ou levar ao contador | Situação na Receita e comprovante |

**"Aguardar" é decisão com data de volta.** Sem isso, a fila esvazia na tela e reaparece no último dia.

Algumas linhas não terão nota correspondente. O crédito de PIS e Cofins reconhecido em pedido de utilização, por exemplo, [aparece na apuração assistida](https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/restituicao-ressarcimento-reembolso-e-compensacao/puc-pedido-de-utilizacao-de-credito.pdf). O sistema deve reconhecer esse tipo em vez de abrir uma busca por documento perdido.

### Crédito que depende do fornecedor

A regra geral da [LC 214, art. 47](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html), libera o crédito quando o débito da operação é extinto. O pagamento do tributo pelo fornecedor é uma das formas. Por isso, uma nota conferida, recebida e paga por você pode continuar com crédito a apropriar.

Existe exceção. O art. 48 dispensa esse requisito só enquanto nenhuma de duas modalidades estiver implementada: o split payment, que separa o tributo no pagamento, e o recolhimento pelo próprio comprador. Nesse caso, vale o destaque correto no documento. A Receita já liberou [geração de DARF para recolhimento pelo adquirente, em ambiente de teste e beta](https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/liberadas-novas-apis-para-apuracao-de-cbs). Isso basta para encerrar a exceção? Há leituras opostas. Um [artigo na ConJur, de novembro](https://conjur.com.br/2026-nov-09/sem-split-payment-o-credito-nao-pode-esperar-pelo-pagamento/), sustenta que basta uma das modalidades e que o recolhimento pelo comprador, já declarado operacional para janeiro, esvazia a dispensa. Um [parecer privado de novembro](https://piraciadv.blog/2026/11/11/rad-conheca-o-mecanismo-pois-podera-ser-aplicavel-desde-o-reveillon-do-apocalipse/) dizia que o ato que marcaria o fim da transição não havia sido publicado, e eu também não localizei esse ato até 22/12/2026.

A resposta muda o caixa e cabe ao contador. **Para o sistema, a regra de apropriação é um parâmetro com vigência, e a tela separa crédito esperado, a apropriar e apropriado.** Se a regra mudar, a equipe troca o parâmetro e compara os cenários.

Também convém separar dois aceites. A [conferência da nota de entrada](https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/) libera o pagamento ao fornecedor. A apropriação do crédito é outro estado, informado pela Receita.

### Cancelamentos e devoluções

Na devolução, a [lei, art. 47, § 12](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html), trata do comprador que também está no regime regular e prevê efeitos dos dois lados, a detalhar no regulamento: débito ou estorno de crédito para quem comprou, crédito ou estorno de débito para quem vendeu. O sistema precisa ligar a devolução à venda original, aceitar devolução parcial e mostrar o efeito no período em que ela entrou.

Nem toda correção tem caminho aberto. A [Inventti](https://inventti.com.br/reforma-tributaria-nt-2025-002-v1-60-cria-novos-campos-na-nf-e-e-nfc-e-e-define-cronograma-em-tres-etapas/) e a [Omie](https://www.omie.com.br/blog/nf-e-versao-1-60-cronograma-reforma-tributaria/), fornecedoras de software, informam que a versão 1.60 da nota técnica da NF-e bloqueou em 14/12/2026 a nota de débito do tipo 03, voltada a notas não processadas na apuração. É a leitura delas; confirme na nota técnica vigente. Antes de aceitar um botão "gerar nota de débito", peça ao fornecedor a versão da nota técnica que ele segue e uma emissão em homologação.

## A API da Receita: o que ela entrega e o que não faz

A [documentação pública](https://docs.receitafederal.gov.br/apuracao-cbs/) lista consultas de débitos, créditos, pagamentos e recolhimentos como adquirente, além da geração de DARF. **Na consulta de 22/12/2026, não localizamos nela serviço para confirmar nem para ajustar a apuração.** A Fazenda [previu para novembro o leiaute do módulo de ajuste e para dezembro o protótipo](https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/novembro/receita-federal-e-orgaos-parceiros-detalham-proximos-passos-da-reforma-tributaria); não encontrei o leiaute publicado até 22/12/2026. Se o fornecedor oferece "ajuste automático pela API", peça o endereço da documentação.

As APIs estão em [produção restrita, usada para testes, e produção beta](https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/dezembro/liberadas-novas-apis-para-apuracao-de-cbs). A [Senior, fornecedora de ERP](https://documentacao.senior.com.br/exigenciaslegais/em-alta/apuracao-assistida/), registra que não há data para a produção definitiva. O contrato deve dizer quem adapta a integração quando ela mudar e em quanto tempo.

Estes limites entram na especificação:

| Regra publicada | Consequência para o sistema |
|---|---|
| [4 solicitações por dia, por API e credencial](https://docs.receitafederal.gov.br/apuracao-cbs/faq.html); acima disso, erro 429 | Agendar as cargas e reservar uma para o fim do prazo |
| [Até 4 horas de processamento](https://docs.receitafederal.gov.br/apuracao-cbs/guiaapiassincrona.html) | Mostrar "em processamento"; não prometer dado imediato |
| [Arquivo disponível por 48 horas](https://docs.receitafederal.gov.br/apuracao-cbs/guiaapiassincrona.html); depois, erro 404 | Baixar e guardar o original logo que ficar pronto |
| [Consulta traz mudanças desde a última concluída, limitadas aos últimos 8 dias](https://docs.receitafederal.gov.br/apuracao-cbs/faq.html) | Alertar no quinto dia sem carga e registrar lacuna a partir do oitavo |
| [Sem consulta em 3 meses, a busca parte do dia 1º do mês corrente](https://docs.receitafederal.gov.br/apuracao-cbs/faq.html) | Iniciar a carga durante o próprio período |
| [Aviso por webhook sem autenticação nem assinatura](https://docs.receitafederal.gov.br/apuracao-cbs/faq.html) | Usar o aviso só para disparar a consulta oficial |

As duas regras de janela merecem atenção. **Na minha leitura, quem fizer a primeira consulta em 16 de abril pode não receber documentos de março que não mudaram em abril.** E uma integração parada por oito dias ou mais pode perder alterações: no exemplo da Receita, o pedido feito em 29/09 busca só o que mudou desde o início de 22/09. A documentação consultada não explica como recuperar esse intervalo, e a [consulta de créditos](https://docs.receitafederal.gov.br/apuracao-cbs/credito.html) não oferece escolha de período. Teste isso no beta e combine um plano B com o portal.

O comportamento geral diante de cota está em [limites de API](https://tornostudio.com/blog/limites-api-integracao-cota/). Para cargas repetidas, vale a regra de [evento duplicado](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/): processar o mesmo arquivo duas vezes não muda o saldo.

A credencial é gerada [pelo contribuinte ou por procurador digital](https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/receita-federal-libera-acesso-as-novas-apis-de-apuracao-da-cbs). Ela deve ficar em cofre, fora de planilha e de e-mail, com dono e procedimento de troca.

**O IBS é outra integração.** O [manual do Comitê Gestor](https://www.cgibs.gov.br/upload/arquivos/202609/23171119-moc-api-apuracao-assistida-ibs-v1-10-23092026.pdf), de setembro, prevê credencial própria, limite de duas solicitações manuais por dia e produção como etapa futura. Contratar "apuração assistida" sem nomear o tributo deixa metade do escopo em discussão.

## Quem confirma, quem ajusta e quem só consulta

Confirmar tem efeito de confissão de dívida. Merece mais controle que um botão de "marcar como lido". Matriz de partida, para adaptar com a [lógica de permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/) da empresa:

| Ação | Analista fiscal | Coordenação fiscal | Controller | TI | Contador |
|---|---|---|---|---|---|
| Classificar diferença | Executa | Revisa | Consulta | Não | Consulta |
| Propor ajuste | Executa | Revisa | Consulta | Não | Orienta |
| Aprovar ajuste | Não | Até a alçada | Acima da alçada | Não | Opina |
| Autorizar confirmação | Não | Propõe | Aprova | Não | Opina |
| Mudar vigência ou alíquota | Não | Propõe | Aprova | Carrega | Valida |
| Reprocessar carga | Solicita | Solicita | Não | Executa | Não |

Regras que recomendo escrever no contrato:

- quem propõe não aprova o próprio ajuste;
- a confirmação nunca é automática, nem quando a diferença é zero;
- a tela de aprovação mostra o saldo, a data da carga e as diferenças abertas, e o sistema guarda essa fotografia;
- se uma carga nova altera o saldo depois da aprovação, a aprovação cai;
- há [substituto definido](https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/) para a última semana do mês.

Enquanto não houver API de confirmação documentada, planeje o ato final fora do sistema, no canal que a Receita disponibilizar. O módulo registra a autorização, e a pessoa anexa o comprovante. Sem comprovante, o estado é "autorizado, não enviado". O artigo sobre [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/) trata de recusa e retorno; o de [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/), do conteúdo de cada registro.

## Exemplo fictício: cinco documentos explicam R$ 6.260

A **Exemplo Componentes Ltda.** confere a competência março de 2027. O exemplo supõe início em 01/03, alíquota de 10,4% e a regra geral de crédito, com extinção do débito exigida. Ele compara a apuração assistida; não calcula o valor da estimativa.

Na quinta, 15/04, o quadro é este:

| Em R$ | ERP | Apuração assistida | Receita menos ERP |
|---|---|---|---|
| Débitos | 104.000 | 106.080 | +2.080 |
| Créditos | 62.420 | 58.240 | −4.180 |
| **Saldo** | **41.580** | **47.840** | **+6.260** |

O sistema abre a diferença por documento:

| NF-e | O que aconteceu | Efeito no saldo da Receita, em R$ |
|---|---|---|
| 4512, venda | Base de 30.000, cancelada no ERP; o débito ainda aparece na Receita | +3.120 |
| 4533, venda | Base de 10.000, só no ERP | −1.040 |
| 881, compra | Base de 45.000, crédito a apropriar | +4.680 |
| 207, compra | Base de 5.000, recebida e não lançada no ERP | −520 |
| 990, compra | Base de 20.000, lançada com 10,5% no ERP: 2.100 em vez de 2.080 | +20 |

![Gráfico de cascata com o selo exemplo fictício, intitulado De R$ 41.580 a R$ 47.840: o que explica a diferença. A barra inicial é o saldo no ERP, R$ 41.580. Cinco degraus: NF-e 4512, cancelada, mais R$ 3.120; NF-e 4533, só no ERP, menos R$ 1.040; NF-e 881, crédito a apropriar, mais R$ 4.680; NF-e 207, só na Receita, menos R$ 520; NF-e 990, alíquota errada, mais R$ 20. A barra final é o saldo na apuração assistida, R$ 47.840. Diferença total: R$ 6.260.](./torno-cbs-cascata-diferencas.svg)

*Exemplo fictício: empresa, documentos e valores inventados. Ilustração original Torno Studio, 2026.*

**Quarta, 28/04.** O fiscal lança a 207 e corrige a 990 no ERP. O crédito esperado passa a R$ 62.920. No exemplo, o cancelamento da 4512 e a inclusão da 4533 já constam na apuração, por caminho definido com o contador. Os débitos dos dois lados fecham em R$ 104.000.

O saldo na Receita é de R$ 45.760. No ERP, com todo o crédito esperado, seria de R$ 41.080. Sobram **R$ 4.680**, exatamente o crédito da nota 881, que continua a apropriar. A diferença não zerou, mas está explicada, com dono e data de nova checagem.

É esse o resultado a exigir do módulo. O controller autoriza a confirmação sabendo que R$ 4.680 seguem pendentes. Se o contador concluir que vale a dispensa do art. 48, a troca do parâmetro mostra o cenário de R$ 41.080, e a diferença vira proposta de ajuste.

*Fim do exemplo fictício. Os tratamentos não são orientação tributária.*

## Critérios de aceite

Rode os casos em ambiente de teste, com dados fictícios ou mascarados. O método para escrever outros está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Caso de teste | Resultado esperado | Evidência |
|---|---|---|
| Carregar os cinco documentos do exemplo | Diferença de 6.260, toda explicada | Relatório por documento |
| Somar as filiais | Total igual ao do CNPJ base no portal, ou diferença listada | Relatório e tela do portal |
| Nota só na Receita e nota só no ERP | Duas causas distintas, cada uma com dono e prazo | Fila |
| Nota cancelada depois da primeira carga | A linha é atualizada, sem duplicar | Antes e depois |
| Devolução parcial de venda do mês anterior | Ligada à nota original; efeito no período informado pela Receita | Ficha do documento |
| Crédito passa de a apropriar para apropriado, com o campo antigo omitido | Pendente vai a zero; o histórico permanece | Duas cargas |
| Processar o mesmo arquivo duas vezes | Saldo igual | Trilha |
| Quinta solicitação do dia | Trata o erro 429 e reagenda, sem repetir em laço | Log |
| Baixar arquivo após 48 horas | Trata o erro 404 e pede nova carga | Log |
| Nove dias sem consulta concluída | Lacuna visível; o período não aparece como conferido | Painel |
| Webhook falso | Nenhum valor alterado | Log |
| Início muda de 01/03 para 01/01/2027 | Prazos recalculados só por parâmetro, com aprovação | Trilha |
| Alíquota errada, 10,5%, com vigência corrigida para 10,4% | Recalcula e mostra as notas afetadas | Comparativo |
| Feriado municipal no último dia útil | Prazo interno antecipado | Agenda |
| Analista tenta confirmar | Negado e registrado | Trilha |
| Carga nova após a aprovação | Aprovação cancelada e aprovador avisado | Trilha |
| Prazo próximo sem decisão | Avisos escalam; nada é confirmado sozinho | Notificações |
| Reabrir a conferência de 28/04 meses depois | Mesmos números, regra, arquivo e autor | Exportação |

Defina também a tolerância de centavos. Ela pode agrupar diferenças pequenas, mas o total agrupado fica visível. Cem notas com um centavo a mais somam um real; uma regra errada em todas elas pede correção.

## O que perguntar ao fornecedor

1. Quais serviços da Receita o módulo usa hoje, e em que ambiente?
2. Como vocês registram a confirmação e o ajuste, se a documentação pública da API não traz essas operações?
3. O que acontece após nove dias sem carga? Mostre na tela.
4. A data de início, a alíquota e a regra de crédito mudam por parâmetro? Quem aprova?
5. O arquivo original da Receita fica guardado por quanto tempo, e eu consigo exportá-lo?
6. O IBS está no preço ou é outro projeto?
7. Se o leiaute mudar durante o beta, quem paga a adaptação e qual é o prazo?
8. Quais usuários seus acessam nossa credencial e nossos documentos?

Peça a resposta em demonstração, com um arquivo do beta. Promessa sobre serviço ainda não publicado vai para o contrato como condição, com data de revisão.

## O que fica com o contador

O sistema compara, calcula com a regra aprovada e guarda prova. Estas decisões são do contador ou da assessoria tributária:

- se a dispensa do art. 48 vale para a empresa e até quando;
- quais créditos entram no saldo estimado;
- se uma diferença deve virar ajuste, documento de correção ou espera;
- o tratamento de devolução, regime específico e fornecedor do Simples;
- a leitura da decisão do STF e o que fazer com janeiro e fevereiro;
- se o saldo pode ser confirmado com pendências abertas.

Registre cada orientação com data, autor e alcance. Quando a regra mudar, você saberá quais períodos usaram a anterior.

## Perguntas frequentes

### O que acontece se a empresa não conferir a apuração assistida da CBS?

Passado o prazo, o saldo é presumido correto e o crédito tributário é considerado constituído, pela [LC 214, art. 46, § 4º](https://www2.camara.leg.br/legin/fed/leicom/2025/leicomplementar-214-16-janeiro-2025-796905-normaatualizada-pl.html). O fisco ainda pode lançar diferenças que verificar depois.

### Posso enviar minha própria apuração no lugar da assistida?

Não, quando a assistida é apresentada. O caminho previsto é ajustar sobre ela, até o último dia útil do mês seguinte ([regulamento, art. 46](https://legis.senado.leg.br/norma/43106091/publicacao/43105497)).

### Preciso de API ou o portal basta?

Depende do volume. O portal permite consultar; a API ajuda a comparar muitos documentos e a guardar histórico. Com poucos documentos, exportar e conferir pode bastar. Dono, prazo e prova continuam necessários.

### O que fazer antes do início da cobrança?

Comece as consultas no beta, monte o espelho por documento e rode os testes de lacuna e cancelamento. Trate os números como ensaio e acompanhe o STF. A data de início, como parâmetro, atende aos dois cenários.

## Próximo passo

Separe um mês de documentos, o relatório de apuração do ERP, um arquivo do beta e a lista de quem aprova o quê. Com isso, a [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar a conferência em regras escritas, dados a integrar e testes de aceite. A decisão tributária continua com o seu contador.

*Fontes consultadas em 22 de dezembro de 2026: LC 214/2025, em texto atualizado da Câmara; Decreto 12.955/2026, na publicação original, e Decreto 13.194/2026, que o alterou; Ato Conjunto RFB/CGIBS nº 15/2026; Resolução do Senado nº 61/2026; documentação das APIs, notícias e orientação da Receita Federal; notícia e cartilha do Ministério da Fazenda; manual da API do Comitê Gestor do IBS; notícias da AGU, do Migalhas e da ConJur sobre a decisão do STF; textos da ConJur sobre estimativa e crédito; páginas da Senior, da Inventti, da Omie e do blog Piraci. Confirme o texto vigente com o contador. As datas podem mudar com o julgamento do STF.*
