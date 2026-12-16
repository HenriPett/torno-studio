---
content_id: torno-artigo-pt-20261127-controle-documentos-sistema
intent_id: buyer-document-control-quality-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Controle de documentos: o que testar no sistema antes de aceitar'
h1: 'Controle de documentos: o que testar no sistema antes de aceitar'
seo_title: 'Controle de documentos: o que testar no sistema | Torno'
seo_description: 'Lista mestra, revisão, vigência, cópias, obsoletos e registros: as regras para escrever e os cenários para testar antes de aceitar o sistema.'
summary: 'As regras de revisão, vigência, acesso e guarda que o sistema precisa cumprir, e como testar cada uma com um documento fictício.'
primary_question: 'O que uma empresa precisa definir e testar num sistema de controle de documentos da qualidade, próprio, sob medida ou integrado, para que só a revisão vigente e aprovada chegue a quem usa, cada mudança tenha autor, verificação, aprovação e data de vigência, quem opera seja treinado na revisão nova antes de usá-la, cópias impressas e documentos externos não escapem do controle, revisões obsoletas fiquem retidas e bloqueadas pelo prazo decidido, registros sejam guardados e eliminados com prova, e o histórico resista a uma auditoria ou inspeção, antes de aceitar o sistema?'
proposed_path: /blog/controle-documentos-qualidade-lista-mestra-sistema-aceite/
canonical_url: https://tornostudio.com/blog/controle-documentos-qualidade-lista-mestra-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Coordenadores e analistas da qualidade, engenheiros de processos e de produto, gerentes de produção, responsáveis por assuntos regulatórios, jurídico e TI de indústrias e fabricantes regulados que controlam procedimentos, instruções, formulários e registros numa pasta da rede com uma planilha de lista mestra e vão contratar, construir, integrar ou aceitar um sistema, e quem vai implementá-lo.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a pasta da rede e a planilha de lista mestra por um sistema, ao encomendar um módulo de documentos sob medida, ou ao ligar o controle de documentos ao treinamento, à não conformidade, ao chão de fábrica ou à assinatura eletrônica.'
scope: 'Informação documentada pela ISO 9001 no que é público (páginas da ISO, guia do ISO/TC 176/SC2, reprodução de terceiro das cláusulas 7.5.2 e 7.5.3 da edição de 2015); artigos de documentação da RDC 665/2022 (arts. 28 a 37) e da RDC 658/2022 (arts. 114 a 127) da Anvisa como exemplos regulados; lista mestra e seus campos; codificação e numeração de revisão; estados do documento; elaboração, verificação e aprovação, recusa e registro da alteração; data de vigência separada da aprovação; treinamento ligado à revisão; distribuição e acesso por função; cópia impressa controlada e não controlada, marca d''água e recolhimento; revisão obsoleta retida, bloqueada e encontrável; documentos de origem externa e análise de impacto; registros, prazo de guarda, cópia de segurança e eliminação com termo; digitalização pelo Decreto 10.278/2020; análise crítica periódica; assinatura eletrônica (MP 2.200-2/2001, Lei 14.063/2020); trilha de auditoria; LGPD; migração da pasta e da planilha; quem decide; critérios de aceite com dados fictícios.'
not_scope: 'Parecer de certificação, de auditoria ou regulatório; interpretação do texto da ISO 9001 (edições 2015 e 2026), da ISO 13485, da ISO 10013 ou de outras normas pagas não lidas; requisitos de 21 CFR Part 11, do Anexo 11 europeu ou da IN 134/2022 da Anvisa (sistemas computadorizados), não lidos; validação de sistema computadorizado; gestão arquivística pública e tabelas de temporalidade; prazos de guarda trabalhistas, fiscais ou contábeis; conteúdo de procedimentos e instruções; escolha, recomendação ou comparação de software de GED, de gestão da qualidade ou de assinatura eletrônica; preço de sistema.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-11-27T15:20:00Z'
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
  - path: https://tornostudio.com/blog/assinatura-eletronica-sistema-status-documento-aceite/
    reason: Trata a integração com um serviço de assinatura e o status do documento assinado; aqui a assinatura de quem elabora, verifica e aprova uma revisão.
  - path: https://tornostudio.com/blog/controle-treinamentos-nr-validade-reciclagem-sistema-aceite/
    reason: Trata a matriz e a validade de treinamentos de segurança; aqui só o treinamento na revisão nova de um documento, ligado à vigência.
  - path: https://tornostudio.com/blog/assistente-ia-documentos-internos-testar-respostas/
    reason: Trata um assistente de IA que responde a partir do acervo; aqui o controle que decide qual revisão o acervo tem.
  - path: https://tornostudio.com/blog/arquivar-excluir-registros-sistema/
    reason: Trata arquivar e excluir registros em geral; aqui a retenção e a eliminação de documentos e registros da qualidade com termo.
  - path: https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/
    reason: Trata fluxos de aprovação em geral; aqui a verificação e a aprovação de uma revisão.
  - path: https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/
    reason: Trata a delegação durante ausência; aqui quem pode aprovar no lugar do aprovador de função equivalente.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso; aqui quem vê rascunho, vigente e obsoleto.
  - path: https://tornostudio.com/blog/prova-restauracao-backup-software/
    reason: Trata como provar que o backup restaura; aqui a cópia de segurança dos documentos arquivados digitalmente.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a lista mestra e a pasta da rede em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'A página da ISO sobre a ISO 9001 informa que a edição de 2026 é a sexta e a vigente, publicada em 16/09/2026, com 36 páginas, que organizações certificadas terão de fazer a transição no prazo do seu ciclo de certificação, consultando o organismo certificador, e cita "communication and documented information" entre os temas da seção de suporte. O comunicado de imprensa da ISO, de 16/09/2026, descreve "targeted updates" e a adoção da versão mais recente da estrutura harmonizada (Harmonized Structure), sem mencionar informação documentada.'
    reference: https://www.iso.org/standard/9001
    entity: 'ISO, página da norma ISO 9001; comunicado de imprensa de 16/09/2026 (https://committee.iso.org/files/live/sites/isoorg/files/news/News_archive/2026/09/MediaRelease_9001-2026-en.pdf)'
    source_date: '2026-09-16'
    checked_at: '2026-11-27T15:06:00Z'
    limit: 'O texto da edição de 2026 é pago e não foi lido; não verifiquei se a numeração ou o conteúdo da cláusula de informação documentada mudaram. A página "ISO 9001: what businesses need to know" (iso.org/quality-management/iso-9001-2026) não abriu.'
  - classification: FATO
    claim: 'A página "ISO 9001 explained", da ISO, lista a informação documentada entre os requisitos-chave e cita "create or update documented information" como ação prática, sem detalhar requisitos; a página se refere à edição de 2015 e não traz data.'
    reference: https://www.iso.org/home/insights-news/resources/iso-9001-explained.html
    entity: 'ISO, "ISO 9001 explained"'
    source_date: SEM DADO
    checked_at: '2026-11-27T15:05:00Z'
    limit: 'Página sem data visível; não traz texto de cláusula.'
  - classification: FATO
    claim: 'O guia "Guidance on the requirements for Documented Information of ISO 9001:2015", do ISO/TC 176/SC2 (© ISO 2017), diz que a ISO 9001 exige um sistema de gestão da qualidade documentado, e não um "system of documents"; que a informação documentada pode estar em qualquer formato e meio (papel, meio eletrônico, fotografias, amostras-padrão); separa a informação documentada mantida ("maintain") para apoiar a operação dos processos da retida ("retain") como evidência, isto é, registros; diz que a extensão da informação documentada pode variar de uma organização para outra conforme porte, tipo de atividade, complexidade dos processos e competência das pessoas (nota da 7.5.1); que toda a informação documentada que faz parte do sistema, inclusive registros que a organização decida criar, é controlada conforme a cláusula 7.5; que uma organização que adapta um sistema existente "should not need to rewrite all of its documented information"; e que a evidência objetiva "does not necessarily depend on the existence of documented information".'
    reference: https://ma.iaqg.org/wp-content/uploads/2019/11/ISO9001_2015_Guidance_on_Documented_Information.docx
    entity: 'ISO/TC 176/SC2, "Guidance on the requirements for Documented Information of ISO 9001:2015" (© ISO 2017), cópia publicada no site de uma seção do IAQG (International Aerospace Quality Group)'
    source_date: '2017'
    checked_at: '2026-11-27T15:09:00Z'
    limit: 'Os dois endereços do guia no site da ISO (iso.org/files/.../iso_9001_2015_guidance_documented_information.pdf e iso.org/iso/documented_information.pdf) não abriram; li a cópia do IAQG, que traz cabeçalho e © ISO 2017, sem número de documento N nem o nome do comitê; a atribuição ao ISO/TC 176/SC2 (documento N1286) vem de outras cópias públicas do mesmo guia, não conferidas no site da ISO. Lido por ferramenta que devolve trechos e resumo; tradução livre. Refere-se à edição de 2015.'
  - classification: FATO
    claim: 'Segundo a reprodução publicada pela Auditor Training Online, a cláusula 7.5.2 da ISO 9001:2015 pede que, ao criar e atualizar informação documentada, a organização assegure identificação e descrição apropriadas (por exemplo, título, data, autor ou número de referência), formato (por exemplo, idioma, versão de software, gráficos) e meio (por exemplo, papel, eletrônico), e análise crítica e aprovação quanto à adequação ("review and approval for suitability and adequacy").'
    reference: https://blog.auditortrainingonline.com/blog/understanding-iso-9001-clause-7.5.2
    entity: 'Auditor Training Online, "Understanding ISO 9001 Clause 7.5.2 Creating and updating (Documented information)" (Jackie Stapleton, 19/03/2023)'
    source_date: '2023-03-19'
    checked_at: '2026-11-27T15:12:00Z'
    limit: 'Reprodução de terceiro, em inglês, de trechos da norma paga; o texto da ABNT NBR ISO 9001:2015 não foi lido. Tradução livre da Torno. Não é interpretação de auditoria ou de certificação. A edição de 2026 não foi lida.'
  - classification: FATO
    claim: 'Segundo a reprodução publicada pela Auditor Training Online, a cláusula 7.5.3 da ISO 9001:2015 pede que a informação documentada esteja "available and suitable for use where and when it is needed" e "adequately protected (e.g. from loss of confidentiality, improper use, or loss of integrity)"; que a organização trate, conforme aplicável, de "distribution, access, retrieval, and use", "storage and preservation, including preservation of legibility", "control of changes (e.g. version control)" e "retention and disposition"; que a informação documentada de origem externa necessária ao sistema "shall be identified as appropriate and be controlled"; que a informação documentada retida como evidência de conformidade "shall be protected from unintended alterations"; e, em nota, que "access can imply a decision regarding the permission to view the documented information only", ou também para alterá-la. A autora recomenda atualizar a data de análise mesmo quando nada muda e manter uma tabela de retenção.'
    reference: https://blog.auditortrainingonline.com/blog/explaining-iso-9001-clause-7.5.3-control-of-documented-information
    entity: 'Auditor Training Online, "Explaining ISO 9001 Clause 7.5.3 Control of Documented Information" (Jackie Stapleton, 01/04/2023)'
    source_date: '2023-04-01'
    checked_at: '2026-11-27T15:11:00Z'
    limit: 'Reprodução de terceiro, em inglês, de trechos da norma paga; o texto da ABNT NBR ISO 9001:2015 não foi lido. As recomendações da autora são opinião dela, não requisito. Tradução livre da Torno. A edição de 2026 não foi lida.'
  - classification: FATO
    claim: 'A RDC Anvisa nº 665, de 30/03/2022 (boas práticas de fabricação de produtos médicos e produtos para diagnóstico in vitro), no capítulo de documentos e registros da qualidade, manda o fabricante "estabelecer e manter procedimentos de controles de documentos" (art. 28); exige que os documentos sejam avaliados e aprovados por pessoas designadas antes da emissão, com a aprovação, "incluindo data e assinatura manual ou eletrônica do responsável pela aprovação dos documentos", documentada (art. 29); que "todos os documentos estejam atualizados e disponíveis nos locais de aplicação e que todos os documentos desnecessários ou obsoletos sejam retirados de uso, ou protegidos do uso não intencional" (art. 30); que alterações sejam "avaliadas, documentadas, revisadas e aprovadas por pessoas, cuja função e nível de responsabilidade sejam equivalentes às que executaram a revisão e a aprovação original" (art. 31); que os registros de alteração incluam a descrição da alteração, a identificação dos documentos alterados e dos afetados, a pessoa responsável, "a data de aprovação da alteração" e "a data em que a alteração entra em vigor" (art. 32, I a VI); que "deve ser mantida relação de documentos vigentes" para que só documentos atuais e aprovados sejam usados (art. 33); que documentos e registros sejam legíveis e guardados de forma a minimizar danos e perdas e permitir recuperação rápida (art. 34); que "todos os documentos e registros arquivados digitalmente devem ter cópia de segurança" (art. 35); e que os documentos e registros necessários relativos a um produto sejam mantidos por período equivalente à vida útil do produto, contado da data de distribuição, nunca inferior a dois anos (art. 37). A resolução entrou em vigor em 02/05/2022 (art. 138) e revogou a RDC 16/2013 (art. 137).'
    reference: https://saude.campinas.sp.gov.br/saude/lista_legislacoes/legis_2022/U_RS-MS-ANVISA-RDC-665_300322.pdf
    entity: 'Anvisa, RDC nº 665, de 30/03/2022 (DOU de 31/03/2022), cópia publicada pela Secretaria Municipal de Saúde de Campinas'
    source_date: '2022-03-30'
    checked_at: '2026-11-27T15:02:00Z'
    limit: 'Vale para fabricantes de produtos médicos e para diagnóstico in vitro; citada como exemplo regulado, não como obrigação de outros setores. Cópia de secretaria municipal, não texto consolidado da Anvisa; a retificação de 25/05/2022 não foi relida para este artigo. Lido por ferramenta que devolve trechos curtos; trechos entre aspas conferidos como literais, o resto é paráfrase. O texto não usa a expressão "lista mestra". Não é parecer regulatório.'
  - classification: FATO
    claim: 'A RDC Anvisa nº 658, de 30/03/2022 (diretrizes gerais de boas práticas de fabricação de medicamentos), no capítulo de documentação (arts. 114 a 151), diz que a documentação "constitui parte essencial do Sistema de Gestão da Qualidade Farmacêutica" (art. 114); exige controles para garantir "a precisão, integridade, disponibilidade" e a legibilidade dos documentos (art. 116); controles "para documentos eletrônicos, como modelos, formulários e documentos mestre" (art. 117, § 5º) e, "durante todo o período de retenção", controles "para garantir a integridade do registro" (art. 117, § 6º); que documentos com instruções sejam "aprovados, assinados e datados por pessoas apropriadas" (art. 119) e que "a data de efetividade dos documentos deve ser definida" (art. 119, § 2º); que os documentos do sistema "devem ser revisados regularmente e mantidos atualizados" (art. 121) e que, "quando um documento for revisado, os sistemas devem operar de forma a impedir o uso inadvertido de documentos obsoletos" (art. 121, parágrafo único); que toda alteração num registro seja assinada e datada, "devendo permitir a leitura da informação original" (art. 125); e que a documentação do lote seja mantida por um ano após a expiração do lote ou por pelo menos cinco anos após a certificação do lote, o que for mais longo (art. 127).'
    reference: https://ses.sp.bvs.br/wp-content/uploads/2022/03/U_RS-MS-ANVISA-RDC-658_300322.pdf
    entity: 'Anvisa, RDC nº 658, de 30/03/2022 (DOU de 31/03/2022), cópia publicada na Biblioteca Virtual em Saúde da Secretaria de Estado da Saúde de São Paulo'
    source_date: '2022-03-30'
    checked_at: '2026-11-27T15:04:00Z'
    limit: 'Vale para fabricantes de medicamentos; citada como exemplo regulado. Cópia de terceiro; a ferramenta leu até o art. 218 e não alcançou os artigos de revogação e vigência. Os arts. 128 a 151 não foram conferidos um a um. A IN 134/2022 (sistemas computadorizados) não foi lida. Não é parecer regulatório.'
  - classification: FATO
    claim: 'A página "Regulation of companies" da Anvisa (atualizada em 08/03/2026) lista a RDC 658/2022 como diretrizes gerais de boas práticas de fabricação de medicamentos e a RDC 665/2022 como regra geral de boas práticas de fabricação de dispositivos médicos, sem indicar revogação ou substituição dessas duas resoluções.'
    reference: https://www.gov.br/anvisa/en/regulation-of-companies
    entity: 'Anvisa, página "Regulation of companies" (em inglês)'
    source_date: '2026-03-08'
    checked_at: '2026-11-27T15:05:00Z'
    limit: 'Indício de vigência, não texto consolidado; alterações posteriores a 08/03/2026 não foram pesquisadas. O fabricante confere a versão vigente no portal de legislação da Anvisa.'
  - classification: FATO
    claim: 'A Medida Provisória nº 2.200-2/2001 diz, no art. 10, § 1º, que as declarações em documentos eletrônicos produzidos com certificação da ICP-Brasil presumem-se verdadeiras em relação aos signatários, e, no § 2º, que ela "não obsta a utilização de outro meio de comprovação da autoria e integridade de documentos em forma eletrônica, inclusive os que utilizem certificados não emitidos pela ICP-Brasil, desde que admitido pelas partes como válido ou aceito pela pessoa a quem for oposto o documento".'
    reference: https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm
    entity: 'Presidência da República, Medida Provisória nº 2.200-2, de 24/08/2001'
    source_date: '2001-08-24'
    checked_at: '2026-11-27T15:14:00Z'
    limit: 'Texto do Planalto. A consequência jurídica para cada documento é assunto do jurídico.'
  - classification: FATO
    claim: 'A Lei nº 14.063/2020 trata do uso de assinaturas eletrônicas "em interações com entes públicos, em atos de pessoas jurídicas e em questões de saúde" (art. 1º) e classifica a assinatura eletrônica em simples, avançada e qualificada (art. 4º), sendo a qualificada a que usa certificado digital nos termos do § 1º do art. 10 da MP 2.200-2/2001; o art. 2º, parágrafo único, II, afasta do capítulo de interações com entes públicos, entre outras, a interação entre pessoas naturais ou entre pessoas jurídicas de direito privado (alínea a), a interação em que seja permitido o anonimato (alínea b) e aquela em que seja dispensada a identificação do particular (alínea c); o texto do Planalto marca o art. 17-A como incluído pela Lei nº 14.620/2023.'
    reference: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm
    entity: 'Presidência da República, Lei nº 14.063, de 23/09/2020'
    source_date: '2020-09-23'
    checked_at: '2026-11-27T15:13:00Z'
    limit: 'Lido por ferramenta que devolve trechos e resumo; se a classificação da lei se aplica a uma assinatura interna de documento da qualidade é leitura do jurídico.'
  - classification: FATO
    claim: 'O Decreto nº 10.278/2020 estabelece a técnica e os requisitos para a digitalização de documentos "a fim de que os documentos digitalizados produzam os mesmos efeitos legais dos documentos originais" (art. 1º); aplica-se, entre outros, a documentos físicos de pessoas jurídicas de direito privado digitalizados para comprovação perante entes públicos ou particulares (art. 2º, II), excluídos documentos nato-digitais e outros listados (parágrafo único); exige procedimentos que assegurem a integridade e a confiabilidade do documento digitalizado (art. 4º); para equiparação perante ente público, assinatura com certificado ICP-Brasil, padrões técnicos do Anexo I e metadados mínimos do Anexo II (art. 5º); entre particulares, admite meio de comprovação acordado pelas partes (art. 6º); permite descartar o original depois da digitalização, ressalvado o de valor histórico (art. 9º); e manda preservar o digitalizado sem valor histórico, no mínimo, até o fim dos prazos de prescrição ou decadência dos direitos a que se refere (art. 11).'
    reference: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10278.htm
    entity: 'Presidência da República, Decreto nº 10.278, de 18/03/2020'
    source_date: '2020-03-18'
    checked_at: '2026-11-27T15:14:00Z'
    limit: 'Lido por ferramenta que devolve trechos e resumo; alterações posteriores não foram pesquisadas. Se o descarte do papel é aceitável diante de uma norma setorial (como as RDCs) é decisão do jurídico e do regulatório.'
  - classification: FATO
    claim: 'A LGPD limita o tratamento "ao mínimo necessário para a realização de suas finalidades" (art. 6º, III); admite o tratamento "para o cumprimento de obrigação legal ou regulatória pelo controlador" (art. 7º, II); manda eliminar os dados pessoais após o término do tratamento (art. 16), autorizada a conservação para cumprimento de obrigação legal ou regulatória (art. 16, I); exige que controlador e operador mantenham registro das operações de tratamento (art. 37); exige medidas de segurança técnicas e administrativas (art. 46); define dado referente à saúde como dado pessoal sensível (art. 5º, II); e admite o tratamento de dado sensível, sem consentimento, para cumprimento de obrigação legal ou regulatória (art. 11, II, a).'
    reference: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
    entity: 'Presidência da República (Planalto), Lei nº 13.709, de 14/08/2018 (LGPD), texto compilado'
    source_date: '2018-08-14'
    checked_at: '2026-11-27T15:15:00Z'
    limit: 'Base legal e prazo de conservação de cada dado são decisões do encarregado e do jurídico.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Instrumentais Cirúrgicos Ltda., as pessoas Sônia F., Tiago S., Renata M., Marcos A., Cláudio R., Juliana P. e Wagner L., os documentos IT-USI-014, IT-MON-003, PR-QUA-002, PR-QUA-005, FR-QUA-031, DES-CLI-4471, RNC-2026-118 e TE-2026-04, os lotes, a vida útil declarada, as datas, os prazos, as regras de vigência, de treinamento, de cópia, de retenção e de assinatura e as decisões do exemplo são modelo editorial fictício e recomendação de modelagem da Torno, não requisito normativo, interpretação regulatória nem comportamento padrão de ferramenta.'
    reference: Modelo editorial deste artigo; datas, dias da semana, alertas e prazos refeitos em Python (datetime) em 27/11/2026.
    entity: Torno
    limit: Não representam empresa, pessoa, documento, produto, lote ou sistema reais.
---

**Antes de aceitar um sistema de controle de documentos, escreva sete regras: o que entra no controle e como é codificado, quem elabora, verifica e aprova, quando a revisão passa a valer, quem vê o quê, como a cópia impressa é recolhida, por quanto tempo guardar e de quanto em quanto tempo reanalisar.** Depois teste com um documento fictício cujas revisões você já desenhou à mão.

Este texto não é parecer de certificação nem regulatório. O texto da ISO 9001 é pago e não foi lido; o que aparece dele vem de páginas públicas da ISO e de uma reprodução de terceiro.

## O que o sistema precisa fazer que a pasta da rede não faz?

A pasta com subpasta "Obsoletos" e uma planilha chamada "Lista mestra" funciona enquanto uma pessoa cuida de tudo. Falha quando alguém edita o arquivo vigente para corrigir só uma cota, quando a revisão é trocada antes do treinamento, quando a cópia impressa de um posto não volta ou quando a auditoria pede a revisão que valia numa data.

O sistema precisa saber o estado de cada revisão, quem pode mudá-lo, quando ela vale, onde estão as cópias e por quanto tempo guardar o que saiu de uso.

## O que a ISO 9001 pede?

A ISO informa que a [ISO 9001:2026 foi publicada em 16/09/2026](https://www.iso.org/standard/9001) e lista a [informação documentada entre os requisitos-chave](https://www.iso.org/home/insights-news/resources/iso-9001-explained.html). Não verifiquei se essa cláusula mudou na nova edição; a transição é assunto da sua qualidade com o organismo certificador.

Pelas reproduções públicas da [cláusula 7.5.2](https://blog.auditortrainingonline.com/blog/understanding-iso-9001-clause-7.5.2) e da [7.5.3](https://blog.auditortrainingonline.com/blog/explaining-iso-9001-clause-7.5.3-control-of-documented-information), a informação documentada precisa de identificação, análise e aprovação, disponibilidade, proteção, controle de alterações, retenção e disposição, e os documentos externos são identificados e controlados. Nenhuma dessas fontes diz qual software usar, quantos níveis de aprovação ter ou por quanto tempo guardar cada registro.

## O que muda para quem é regulado pela Anvisa?

Para produtos médicos, a [RDC 665/2022](https://saude.campinas.sp.gov.br/saude/lista_legislacoes/legis_2022/U_RS-MS-ANVISA-RDC-665_300322.pdf) pede aprovação com data e assinatura antes da emissão (art. 29), documentos atualizados no local de uso e obsoletos retirados ou protegidos (art. 30), alteração aprovada por função equivalente (art. 31), registro da alteração com data de vigência (art. 32), relação de documentos vigentes (art. 33) e guarda pela vida útil do produto, nunca menos de dois anos (art. 37).

Para medicamentos, a [RDC 658/2022](https://ses.sp.bvs.br/wp-content/uploads/2022/03/U_RS-MS-ANVISA-RDC-658_300322.pdf) pede data de efetividade definida (art. 119, § 2º), revisão regular e bloqueio do uso de obsoletos (art. 121), alteração em registro que deixe ler o original (art. 125) e guarda da documentação do lote (art. 127).

Quem não fabrica produto médico nem medicamento não está sujeito a elas. Os campos que pedem ainda são um bom ponto de partida. Confira a versão vigente antes de usar este resumo.

## O que cada linha da lista mestra precisa ter?

A lista mestra é um relatório que o sistema gera, sem digitação. Minha recomendação para cada documento:

- código, título, tipo, área dona e idioma;
- revisão vigente, datas de aprovação e de vigência, quem elaborou, verificou e aprovou;
- próxima análise crítica;
- cópias impressas e perfis com acesso;
- documentos citados, externos usados e afetados por uma mudança;
- treinamento exigido e regra de guarda.

Ela precisa responder o que valia numa data passada. O código não se repete, não muda com o título e não é reaproveitado. O número da revisão só avança na aprovação; rascunho tem identificação própria.

## Quem elabora, verifica e aprova?

Cada revisão fica num estado só, e toda mudança de estado tem autor, data e motivo: em elaboração, em verificação, aprovada aguardando vigência, vigente, obsoleta ou cancelada.

Se a empresa decidir que quem elabora não aprova, o sistema impede, em vez de só avisar. O formulário registra o que mudou, documentos alterados e afetados, responsável, data de aprovação e data de vigência. Revisão aprovada não se edita, nem o anexo. Para aprovador ausente, veja [substituto de aprovador](https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/); para o desenho dos passos, [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/).

![Ilustração, com o selo exemplo fictício, da árvore de revisões da IT-USI-014 da Exemplo Instrumentais Cirúrgicos Ltda.: rev. 00 e rev. 01 obsoletas, retidas e bloqueadas até 08/08/2030 e 04/12/2031; motivo da revisão 02, a RNC-2026-118 de 03/11/2026; rascunho 02-A recusado em 16/11 por usar a cota da revisão C do desenho do cliente DES-CLI-4471, que passou à revisão D em 13/11, ramo encerrado sem número de revisão; rascunho 02-B verificado em 23/11 e aprovado em 25/11; rev. 02 vigente desde terça 01/12/2026, com 5 de 6 operadores treinados até 30/11 e Wagner L., de férias, treinado em 07/12 antes de operar.](./torno-documentos-arvore-revisoes.svg)

*Exemplo fictício: empresa, pessoas, documentos, desenho do cliente, datas e prazos de guarda inventados; não é orientação regulatória nem de certificação. A árvore mostra uma revisão vigente por vez, as obsoletas retidas e bloqueadas e o rascunho recusado guardado no histórico, sem número de revisão. Ilustração original Torno, 2026.*

## Quando a revisão passa a valer?

Aprovar e pôr em vigor são momentos diferentes. Entre eles, a equipe é treinada, as cópias são preparadas e os documentos afetados são revistos. Na data de vigência, a nova passa a valer e a anterior vira obsoleta no mesmo instante, com hora e fuso definidos.

Escreva o que acontece se alguém não foi treinado até lá: adiar a vigência, impedir que a pessoa assuma a tarefa ou só avisar. Cada opção tem um custo, e a decisão é da empresa. Treinamentos de segurança com validade são outro assunto, em [controle de treinamentos NR](https://tornostudio.com/blog/controle-treinamentos-nr-validade-reciclagem-sistema-aceite/).

## Quem vê cada estado?

- **Rascunho e verificação:** autor, verificador, aprovador e qualidade.
- **Aguardando vigência:** os mesmos e quem precisa de treinamento.
- **Vigente:** quem usa, conforme a função.
- **Obsoleto:** qualidade e quem investiga, só para leitura e marcado.

No terminal do posto, abra só a revisão vigente. A busca por um obsoleto avisa que foi substituído e leva à vigente. Veja [permissões de acesso](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Como controlar a cópia impressa?

A **cópia controlada** é numerada, tem local registrado e é trocada a cada revisão, com a devolução da antiga anotada; o que não voltou no prazo vira pendência visível. A **cópia não controlada** sai com essa marca em todas as páginas, com quem imprimiu, quando e qual revisão.

![Ilustração, com o selo exemplo fictício, de três folhas da IT-USI-014 com carimbos: cópia controlada nº 2 da rev. 02, entregue no torno CNC-07 na terça 01/12/2026 às 07:40; cópia não controlada da rev. 01, impressa por Juliana P. na sexta 27/11/2026 às 14:05 para reunião; e cópia controlada nº 1 da rev. 01, do CNC-05, carimbada obsoleto e retida, devolvida na quarta 02/12/2026 às 09:15 depois do aviso das 08:00 de 01/12 ao supervisor e à qualidade.](./torno-documentos-carimbos-copias.svg)

*Exemplo fictício: empresa, pessoas, postos, cópias, horários e prazos inventados; as regras de impressão e de recolhimento são da empresa fictícia, não requisito de norma nem comportamento padrão de ferramenta. Ilustração original Torno, 2026.*

## O que fazer com a revisão obsoleta?

Reter, bloquear e manter encontrável. Ela não é apagada nem sobrescrita, não aparece para quem usa e pode ser achada pela data, para ligar um lote ou um registro à instrução que valia naquele dia. O prazo de guarda segue a regra da empresa e do setor.

## Como tratar documentos que vêm de fora?

Desenho do cliente, norma, manual de fabricante: registre origem, revisão do emissor, data de recebimento, responsável e onde é usado. Quando chega revisão nova, a anterior fica como substituída e abre uma análise de impacto. Mesmo a conclusão "sem impacto" fica registrada com autor e data.

## Como guardar e eliminar registros?

Registro é evidência: não tem revisão, tem integridade, guarda e eliminação. Correção é um evento novo, com motivo, que mantém o valor antigo legível. O prazo vem de cada exigência aplicável, definida com o jurídico e a qualidade. Cópia de segurança só vale se [restaurar de verdade](https://tornostudio.com/blog/prova-restauracao-backup-software/). Vencido o prazo, alguém autorizado aprova a eliminação e fica um termo do que saiu, quando e por qual regra. Veja [arquivar ou excluir registros](https://tornostudio.com/blog/arquivar-excluir-registros-sistema/).

Para papel digitalizado, o [Decreto 10.278/2020](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10278.htm) define requisitos para o digitalizado ter os mesmos efeitos legais do original: confira com o jurídico antes de descartar. Como há nomes e assinaturas, a [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) também se aplica. Para assinatura eletrônica, vale olhar a [MP 2.200-2/2001](https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm), a [Lei 14.063/2020](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm) e o que está em [assinatura eletrônica integrada](https://tornostudio.com/blog/assinatura-eletronica-sistema-status-documento-aceite/).

## E a análise crítica e a migração?

Cada tipo de documento tem um intervalo de reanálise, e o sistema avisa antes do vencimento. O resultado (mantido ou revisado) fica registrado. Na migração da pasta, confira qual arquivo é o vigente, quem aprovou e o que não tem prova, sem inventar data nem assinatura para completar o histórico.

## Como testar antes de aceitar?

Use um documento fictício com três revisões, dois postos e uma pessoa de férias.

| Cenário | Resultado esperado |
|---|---|
| Mesma pessoa tenta elaborar e aprovar (se a regra proíbe) | Sistema impede |
| Editar o anexo de uma revisão aprovada | Bloqueado; só com revisão nova |
| Antes da data de vigência | Quem usa vê a revisão anterior |
| Na data de vigência | Troca automática e lista de cópias a recolher |
| Pessoa sem treinamento na data | Vale a regra escrita |
| Operador busca revisão obsoleta | Vê o aviso e o link para a vigente |
| Consulta por data passada | Mostra a revisão que valia |
| Impressão pela tela | Marca de cópia não controlada em toda página |
| Cópia não devolvida | Pendência para supervisor e qualidade |
| Eliminação antes do prazo | Bloqueada |

![Ilustração, com o selo exemplo fictício, de um arquivo de aço com seis gavetas, uma por estado do documento, na segunda 07/12/2026: em elaboração (IT-MON-003), em verificação (FR-QUA-031), aprovado aguardando vigência (PR-QUA-005, vigência em 15/12), vigente, a única que o chão de fábrica abre (IT-USI-014 rev. 02 e PR-QUA-002 rev. 01), obsoleto, retido e bloqueado, com cadeado, só a qualidade abre (IT-USI-014 rev. 01 e rev. 00), e eliminado, onde só fica o termo TE-2026-04 de 09/11/2026.](./torno-documentos-gaveteiro-estados.svg)

*Exemplo fictício: empresa, documentos, pessoas, datas e prazos inventados; os estados e os perfis que abrem cada gaveta são escolhas da empresa fictícia, não requisito de norma nem comportamento padrão de ferramenta. Ilustração original Torno, 2026.*

## Perguntas frequentes

### O que é lista mestra de documentos?

É a relação dos documentos controlados com a revisão vigente de cada um. No sistema, sai pronta a partir dos próprios documentos.

### Posso apagar um documento obsoleto?

Só depois do prazo de guarda, com aprovação e termo. Até lá, fica retido e bloqueado para uso.

### E quem usa IA sobre esses documentos?

O acervo precisa separar vigente de obsoleto. Veja [como testar um assistente de IA com documentos internos](https://tornostudio.com/blog/assistente-ia-documentos-internos-testar-respostas/).

Para transformar o controle de documentos da sua empresa em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) a planilha de lista mestra, a estrutura da pasta da rede, um documento com duas ou três revisões e o histórico dele, e a lista de cópias impressas que existem hoje.

*A empresa, as pessoas, os documentos e as datas dos exemplos são inventados.*
