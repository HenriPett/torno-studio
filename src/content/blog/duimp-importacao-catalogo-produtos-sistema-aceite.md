---
content_id: torno-artigo-pt-20261216-duimp-importacao
intent_id: buyer-duimp-import-declaration-system-integration-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Duimp (Declaração Única de Importação, Portal Único Siscomex) num sistema interno ou ERP sob medida, do lado da indústria ou empresa média ou grande (200 pessoas ou mais) que importa e especifica, contrata ou aceita o sistema (comércio exterior, compras internacionais, fiscal, controladoria, recebimento e TI): o estado da migração da DI para a Duimp em dezembro de 2026 e o que ainda está em transição; catálogo de produtos do Portal Único (código, versão, NCM, atributos, situação, código interno, gestor do catálogo); operador estrangeiro (fabricante ou exportador, TIN, país, fabricante desconhecido); atributos por NCM e desativação de ofício; tratamento administrativo e LPCO (situações, vinculação ao item, saldo, validade, retificação, fim da LI); dados que o sistema precisa ter antes do registro; integração por API com o Portal Único (certificado ICP-Brasil, perfis, tokens, ambiente de validação, limites de acesso por hora, releases que mudam a API, reenvio sem duplicar); diagnóstico, registro e versões; acompanhamento de canal único e situação; retificação; custo de importação, rateio e entrada da nota; IBS e CBS na Duimp em 2027; permissões; trilha; exemplo fictício e critérios de aceite'
h1: 'Duimp e catálogo de produtos: o que o sistema precisa ter pronto, integrar e conferir antes do aceite'
seo_title: 'Duimp no sistema: catálogo, LPCO e integração | Torno'
seo_description: 'Duimp no sistema interno ou ERP: catálogo de produtos, operador estrangeiro, LPCO, integração por API com o Portal Único, canal, custo e critérios de aceite.'
summary: 'Roteiro para comércio exterior, compras internacionais, fiscal, controladoria, recebimento e TI de indústrias e empresas médias e grandes que importam e vão especificar, contratar ou aceitar um sistema interno ou sob medida (ou um módulo de ERP adaptado) que prepare a Duimp, converse com o Portal Único Siscomex e leve o resultado ao custo e à nota de entrada: o estado da migração da DI para a Duimp em dezembro de 2026, segundo o cronograma oficial (desligamento final da DI e da DSI-Eletrônica em 10/12/2026, com exceções declaradas), e o que é fato, anúncio, interpretação ou recomendação; o catálogo de produtos do Portal Único, com código e versão, NCM, atributos, situação e código interno; o operador estrangeiro; atributos que mudam e desativam produtos de ofício; tratamento administrativo e LPCO, com situação, saldo, validade e o fim da LI; uma checagem de prontidão por item do pedido antes do registro; a integração por API (certificado ICP-Brasil, perfis, tokens de 60 minutos, ambiente de validação, limites por hora com bloqueio crescente, releases que mudam a API, reenvio sem duplicar); diagnóstico, registro e versões; canal único e situação; retificação; custo de importação com rateio e entrada da nota; IBS e CBS na Duimp em 2027; permissões; trilha; quem decide cada regra; e critérios de aceite com um exemplo fictício de novembro de 2026 conferido em Python. Sem parecer aduaneiro nem tributário, sem recomendar software nem despachante.'
primary_question: 'O que uma indústria ou empresa média ou grande que importa precisa especificar e testar num sistema interno ou sob medida para que cada item de um pedido de compra internacional chegue ao registro da Duimp com produto ativo no catálogo do Portal Único, operador estrangeiro vinculado, atributos vigentes e LPCO deferido com saldo; para que a integração por API com o Portal Único autentique, respeite os limites de acesso, não duplique declarações e acompanhe canal, situação, versões e retificações; e para que os valores da Duimp cheguem ao custo de importação e à nota de entrada com trilha e permissões, antes de aceitar o sistema?'
proposed_path: /blog/duimp-importacao-catalogo-produtos-sistema-aceite/
canonical_url: https://tornostudio.com/blog/duimp-importacao-catalogo-produtos-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Comércio exterior, compras internacionais, fiscal, controladoria, recebimento e TI de indústrias e empresas médias e grandes (200 pessoas ou mais) que importam e especificam, contratam ou aceitam um sistema interno ou sob medida (ou um módulo de ERP adaptado) para preparar a Duimp, integrar com o Portal Único Siscomex e levar os valores ao custo e à nota de entrada.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a planilha de importação e a troca de e-mails com o despachante por cadastro e acompanhamento dentro do sistema, ao integrar o ERP ao catálogo de produtos ou à Duimp por API, ao migrar de sistema, ao preparar a virada de 2027, ou depois de uma carga parada porque um produto foi desativado no catálogo, um LPCO não tinha saldo ou o custo de um item não fechou com a Duimp.'
scope: 'Duimp no despacho de importação comum, do lado do importador; estado do cronograma de desligamento da DI e da DSI-Eletrônica em dezembro de 2026, com as exceções declaradas na página oficial (Siafi, Siscomex Internação da ZFM, DI já registrada); catálogo de produtos do Portal Único (código, versão, situação, NCM, denominação, atributos, código interno, fabricante, perfil de gestor, tela, carga em lote e API); operador estrangeiro; atributos por NCM e desativação de ofício; tratamento administrativo e LPCO (situações, vinculação ao item, saldo, validade, retificação, prorrogação, exigência) e o fim da LI; checagem de prontidão por item; integração por API (autenticação com certificado ICP-Brasil, role-type, tokens, ambiente de validação, limites de acesso, releases); diagnóstico, registro e versões; canal único e situação; retificação; custo de importação, rateio de despesas e entrada da nota em termos de requisito; IBS e CBS na Duimp só onde há fonte oficial lida; permissões; trilha; quem decide; critérios de aceite com dados fictícios.'
not_scope: 'Parecer aduaneiro, tributário, cambial ou jurídico, inclusive classificação fiscal (NCM) de um produto concreto, valoração aduaneira, base de cálculo e alíquotas de qualquer tributo, regime aduaneiro especial (drawback, Recof, entreposto, admissão temporária), ex-tarifário, câmbio e taxa aplicável, ICMS na importação e regras estaduais, crédito de tributos e composição contábil do custo num caso concreto; exigências de um órgão anuente específico; exportação (DU-E); Siscomex Remessa e importação por pessoa física; demurrage, detention e custos de contêiner (outro tema); leiaute detalhado da NF-e de importação (nota técnica não lida); texto da Portaria Coana nº 165/2024 (não lido no texto oficial); especificação Swagger das APIs (não lida); escolha, recomendação ou comparação de ERP, software de comércio exterior ou despachante; preço de sistema; qualquer resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-16T15:20:00Z'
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
  - path: https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/
    reason: Trata requisição, cotação e pedido de compra; aqui o pedido internacional só como origem dos itens que precisam estar prontos para a Duimp.
  - path: https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/
    reason: Trata a NF-e de fornecedor nacional contra pedido e recebimento; aqui a nota de entrada de importação, que nasce da Duimp e é emitida pela própria importadora.
  - path: https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/
    reason: Trata IBS e CBS na NF-e e cita a Duimp como data de obrigatoriedade; aqui só o que muda na Duimp e na API em 2027.
  - path: https://tornostudio.com/blog/certificado-digital-a1-vencimento-sistema-aceite/
    reason: Trata o certificado A1 que vence; aqui só a fronteira, porque a API do Portal Único autentica com certificado ICP-Brasil.
  - path: https://tornostudio.com/blog/limites-api-integracao-cota/
    reason: Trata cotas e limites de API em geral; aqui o limite por hora do Portal Único e o bloqueio crescente por reincidência.
  - path: https://tornostudio.com/blog/versionamento-api-integracao-aceite/
    reason: Trata mudanças de versão em APIs de terceiros; aqui as releases do Portal Único que acrescentam valores e campos.
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: Trata o evento que chega duas vezes; aqui o registro reenviado depois de um tempo esgotado, que não pode virar duas declarações.
  - path: https://tornostudio.com/blog/integracao-eventos-fora-ordem/
    reason: Trata eventos que chegam fora de ordem; aqui a situação e o canal da Duimp lidos por consulta e por notificação.
  - path: https://tornostudio.com/blog/ambiente-homologacao-conferir-antes-testar-sistema/
    reason: Trata o ambiente de homologação; aqui o ambiente de validação do Portal Único, que tem atributos que produção ainda não tem.
  - path: https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/
    reason: Trata cadastros duplicados; aqui o mesmo fabricante estrangeiro cadastrado duas vezes no catálogo.
  - path: https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/
    reason: Trata o arredondamento de valores monetários; aqui o centavo que sobra no rateio das despesas de importação.
  - path: https://tornostudio.com/blog/cnpj-alfanumerico-sistema-adaptar-testar/
    reason: Trata o CNPJ alfanumérico; aqui só a fronteira, porque a documentação da release Canoas já cita a conversão para maiúsculas.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Trata a matriz geral de perfis; aqui a matriz de partida para catálogo, LPCO, registro e custo.
  - path: https://tornostudio.com/blog/revisao-acessos-usuarios-segregacao-funcoes-sistema-aceite/
    reason: Trata a revisão periódica de acessos; aqui o perfil de gestor do catálogo e o certificado de quem sai da empresa.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui as versões de produto, LPCO, Duimp e custo.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a planilha de importação e a troca de e-mails com o despachante em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'A página "Cronograma de Desligamento de novas operações nos sistemas DI e DSI" do Siscomex (publicada em 07/10/2025, atualizada em 01/12/2026, histórico na versão 32, de 01/12/2026) traz o desligamento final da DI e da DSI-Eletrônica em 10/12/2026; diz que "qualquer LI que não tenha sido vinculada a uma DI até o dia 10/12/2026 não poderá mais ser utilizada"; que, após essa data, a exceção é para DIs já registradas e em curso de despacho; que entidades do Grupo 1 (Administração Pública) que pagam pelo Siafi registram por DI e que "o ligamento para esse grupo atuar na Duimp se dará em 06/12/2026"; e que o desligamento do Siscomex Internação da ZFM, em 27/03/2027, não faz parte desse cronograma. O histórico registra adiamentos (por exemplo, granel marítimo de 31/08 para 11/10/2026; datas de março para abril de 2026; processos judiciais e declarações preliminares para 10/12/2026).'
    reference: https://www.gov.br/siscomex/pt-br/programa-portal-unico/cronograma-de-desligamento-di
    entity: 'Siscomex, Programa Portal Único, cronograma de desligamento da DI e da DSI'
    source_date: '2026-12-01'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lida por ferramenta que resume, a partir de cópia armazenada de 16/12/2026. A tabela por data, modal e operação é imagem e não foi lida no texto; o detalhamento veio da tabela em PDF da mesma página (desligamento.pdf), sem título, versão nem data, cuja estrutura a ferramenta leu como ambígua em alguns pontos. A versão 32 do histórico (01/12/2026) diz "alteração da data de desligamento da DSI-Eletrônica" sem a nova data no texto; a tabela em PDF ainda lista a DSI-Eletrônica em 10/12/2026. Revisão independente reabriu a página em 16/12/2026 (cópia armazenada de 16/12/2026, 09:58 UTC).'
  - classification: FATO
    claim: 'A tabela em PDF do cronograma lista como já desligadas na DI em 01/12/2026, entre outras, operações de Radar limitado, carga projeto, meios próprios e em mãos, duto e energia e nacionalização com admissão por DI ou LI; e, em 10/12/2026, operações amparadas por processo judicial ou declaração preliminar, órgãos que usam o Siafi, a DSI-Eletrônica e "todas as demais operações" ainda ligadas.'
    reference: https://www.gov.br/siscomex/pt-br/programa-portal-unico/desligamento.pdf
    entity: 'Siscomex, tabela do cronograma de desligamento (PDF, sem título nem data)'
    source_date: null
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lida por ferramenta a partir de cópia armazenada de 16/12/2026; a ferramenta avisou que a associação de modal e controle administrativo a cada data é ambígua no texto extraído. Usada só para exemplos de operações, não para a lista completa.'
  - classification: FATO
    claim: 'A página "Migração da DI para Duimp" da Receita Federal (atualizada em 10/08/2026) diz que a Portaria Coana nº 165/2024 define a utilização obrigatória da Duimp e o desligamento faseado da DI, com cronograma no anexo e ajustes comunicados por Notícias Siscomex; que DI registrada em operação que exige Duimp é cancelada pela fiscalização aduaneira; e indica um simulador de desligamento.'
    reference: https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/despacho-de-importacao/sistemas/duimp/migracao-da-di-para-duimp
    entity: 'Receita Federal, Manual de Importação, "Migração da DI para Duimp"'
    source_date: '2026-08-10'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lida por ferramenta a partir de cópia armazenada de 02/10/2026. O texto da Portaria Coana nº 165/2024 não foi lido: o endereço do sistema de normas da Receita não estava disponível à ferramenta.'
  - classification: FATO
    claim: 'Os comunicados Siscomex Importação nº 020/2026 (20/03/2026) e nº 092/2026 (27/08/2026) adiaram datas de desligamento da DI (de 23 e 30/03 para 22 e 27/04/2026; granel de 31/08 para 11/10/2026), este último recomendando que importadores, despachantes e demais usuários ajustem sistemas e procedimentos internos; o nº 033/2026 (28/04/2026) manteve, em caráter excepcional, o registro de DI em duas situações de drawback ainda não disponíveis na Duimp; o nº 018/2026 (15/03/2026) permitiu desembaraço sobre águas para importações marítimas por Duimp, exceto em unidades de São Paulo até o desligamento da DI no modal marítimo, com revelação do canal após o tempo de análise de riscos para quem não é OEA.'
    reference: https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados/importacao-no-2026-020
    entity: 'Siscomex, Notícias Siscomex Importação nº 020/2026, nº 092/2026 (https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados/importacao-no-2026-092), nº 033/2026 (https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados/importacao-no-2026-033) e nº 018/2026 (https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados/importacao-no-2026-018)'
    source_date: '2026-08-27'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lidos por ferramenta a partir de cópias armazenadas de 19/11 a 14/12/2026. Não verifiquei se as duas situações de drawback do nº 033/2026 já foram atendidas pela Duimp; a tabela do cronograma cita operações de drawback em 10/12/2026.'
  - classification: FATO
    claim: 'A lista de comunicados Siscomex Importação registra, em 10/12/2026, o nº 113/2026, com o resumo "Comunica o desligamento da DI, DSI e Visão Integrada", e o nº 114/2026, "Procedimento para importações sujeitas a manifestação pelo Mapa após desligamento da DI".'
    reference: https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados
    entity: 'Siscomex, lista de Notícias Siscomex Importação (comunicados)'
    source_date: '2026-12-10'
    checked_at: '2026-12-16T15:25:00Z'
    limit: 'Lida por ferramenta a partir de cópia armazenada de 15/12/2026. Só título, número, data e resumo; o texto integral dos comunicados nº 113/2026 e nº 114/2026 não foi lido (endereço não acessível à ferramenta nesta revisão).'
  - classification: FATO
    claim: 'O MDIC anunciou, em 26/11/2026 (atualizado em 27/11/2026), que a implantação do Portal Único de Comércio Exterior seria concluída em 10/12/2026, coordenada pela Secex/MDIC e pela Receita Federal, com Duimp, DU-E e LPCO entre as entregas; e o Serpro noticiou, em 09/12/2026, que o país "conclui nesta semana a migração das importações para o Portal Único".'
    reference: https://www.gov.br/mdic/pt-br/assuntos/noticias/2026/novembro/governo-federal-conclui-implantacao-do-portal-unico-de-comercio-exterior-em-dezembro
    entity: 'MDIC, notícia de 26/11/2026; Serpro, notícia de 09/12/2026 (https://www.serpro.gov.br/menu/noticias/noticias-2026/portal-unico-serpro)'
    source_date: '2026-11-26'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Anúncios oficiais, não norma. A notícia do MDIC foi lida a partir de cópia armazenada de 08/12/2026. As duas notícias trazem números de prazo médio que não batem entre si; o artigo não os usa.'
  - classification: FATO
    claim: 'O manual do importador sobre operador estrangeiro, catálogo de produtos e Classif (versão 17; capa com "Versão de 21/08/2025 (produção)" e "Versão do manual de 02/07/2026") diz que o catálogo mantém produtos e operadores estrangeiros por empresa e não serve para classificação fiscal, que continua sob responsabilidade do importador; que o produto tem código sequencial de 10 dígitos por CNPJ raiz, versão, situação (Ativado, Desativado ou Rascunho, este excluído em 90 dias), modalidade, NCM, denominação de até 100 caracteres, complementação, atributos que variam pela NCM, código interno da empresa (um produto pode ter vários) e fabricante ou produtor; que o produto vale para todas as filiais do CNPJ raiz, mas não para outras empresas do grupo; que o país de origem é obrigatório com fabricante conhecido ou desconhecido ("nos dois casos"); que o operador estrangeiro tem país e nome obrigatórios e TIN opcional, que deve ser único; que há "Gerar Nova Versão", "Retificar" e "Desativar"; que o cadastro pode ser feito por tela, carga em lote em JSON ou API; que incluir e editar exige o perfil Gestor, concedido pelo responsável legal; que incluir atributo obrigatório numa NCM pode desativar produtos de ofício; e que "é obrigatório que um item da Duimp corresponda a um item de Catálogo da empresa".'
    reference: https://www.gov.br/siscomex/pt-br/informacoes/manual-importador-catalogo-oper-estrang-classif-v17.pdf
    entity: 'Siscomex, Manual do Importador, Operador Estrangeiro, Catálogo de Produtos e Classif, versão 17'
    source_date: '2026-07-02'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lido por ferramenta que resume; data da cópia armazenada desconhecida. A capa traz duas datas (release de 21/08/2025 e manual de 02/07/2026); uso a segunda como data da fonte.'
  - classification: FATO
    claim: 'As perguntas e respostas do catálogo de produtos (outubro de 2024) dizem que a Duimp obtém as informações dos produtos diretamente do catálogo; que a Duimp permite cadastrar durante a elaboração, com menos agilidade; que a Duimp vincula o código mais a versão vigente no registro e que retificações posteriores do produto não alteram Duimps já registradas; que produto não rascunho não é excluído, só desativado, o que impede o uso em novas Duimps sem afetar as registradas; que não há botão de reativar, mas é possível gerar nova versão a partir de produto desativado; que a desativação pode ser de ofício, com aviso na caixa de mensagens; que só os atributos marcados com asterisco são obrigatórios; que há documentação Swagger do webservice do catálogo; e que o arquivo exportado em JSON precisa de adaptação para ser importado.'
    reference: https://www.gov.br/siscomex/pt-br/informacoes/perguntas-frequentes/PRCatlogodeProdutos.pdf
    entity: 'Siscomex, Perguntas e Respostas, Catálogo de Produtos (outubro de 2024)'
    source_date: '2024-10-01'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lido por ferramenta a partir de cópia armazenada de 15/12/2026. O próprio documento avisa que pode ficar desatualizado em versões futuras do sistema. Mês de outubro de 2024; dia SEM DADO.'
  - classification: FATO
    claim: 'A página de atributos do Novo Processo de Importação publica, para produção e para o ambiente de treinamento, arquivos com os detalhes dos atributos e os vínculos de atributos com NCM, "substituídos toda meia-noite"; o ambiente de treinamento tem atributos adicionais ainda "em fase de avaliação pelos órgãos anuentes".'
    reference: https://www.gov.br/siscomex/pt-br/programa-portal-unico/atributos-novo-processo-de-importacao-npi
    entity: 'Siscomex, Atributos do Novo Processo de Importação'
    source_date: '2025-04-15'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lida por ferramenta a partir de cópia armazenada de 27/11/2026. A página foi atualizada em 15/04/2025; os arquivos listados trazem data de atualização de 31/07/2026. A página chama o segundo ambiente de "Ambiente de treinamento" (endereço val.portalunico), não de validação. Não descreve regra formal de aviso prévio de mudança.'
  - classification: FATO
    claim: 'O manual de preenchimento do módulo TA/LPCO na importação (Release Paraná; versão do manual de 23/07/2026) diz que o LPCO "constitui o instrumento eletrônico utilizado para a operacionalização do controle administrativo do tipo autorização"; que o tratamento administrativo pode ser consultado no simulador de TA ou no Classif; cita situações como Rascunho, Para análise, Em análise, Em exigência, Resposta de exigência, Deferido, Recurso de indeferimento e Vencido; que, para vincular ao item da Duimp, o LPCO precisa estar deferido, aparece para o item pelo CNPJ e pela NCM e precisa coincidir em código e versão do produto, e que saldo insuficiente gera a mensagem "não possui saldo para o(s) campo(s)"; que a vigência nunca começa antes do deferimento; que o uso em mais de uma Duimp depende do modelo; que retificação aceita gera nova versão; que prorrogação só vale para LPCO deferido antes do fim da vigência; e que LPCO em exigência por mais de 90 dias é cancelado automaticamente.'
    reference: https://www.gov.br/siscomex/pt-br/informacoes/manual-lpco-importacao-v12.pdf
    entity: 'Siscomex, Manual de Preenchimento do Módulo TA/LPCO, importação, v12'
    source_date: '2026-07-23'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lido por ferramenta que resume (em inglês, com citações em português), a partir de cópia armazenada de 14/12/2026. O manual cita 18 situações; nem todas foram listadas.'
  - classification: FATO
    claim: 'O Informativo nº 001/2026 da Diretoria de Fiscalização de Produtos Controlados (31/03/2026), publicado no site do Siscomex, informou a migração para o "Novo Catálogo de Produtos" nos LPCOs desse órgão e que LPCOs para análise, em análise, em exigência ou deferidos não vinculados a uma Duimp até 10/04/2026 "perderão automaticamente a validade".'
    reference: https://www.gov.br/siscomex/pt-br/arquivos-e-imagens/transicao-para-o-novo-catalogo-de-produtos-e-prazos-para-lpco.pdf
    entity: 'DFPC, Informativo nº 001/2026, publicado no site do Siscomex'
    source_date: '2026-03-31'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lido por ferramenta a partir de cópia armazenada de 10/12/2026. Usado só como exemplo de mudança de um anuente que afeta LPCOs já deferidos; não generalizado a outros órgãos.'
  - classification: FATO
    claim: 'A introdução da API pública do Portal Único diz que a autenticação usa certificado digital ("O serviço suporta certificados A1 e A3, do padrão ICP-Brasil") em POST /portal/api/autenticar; que o cabeçalho Set-Token traz um JWT e o X-CSRF-Token "possui um tempo de vida de 60 minutos"; que há ambiente de Validação das Empresas (val.portalunico.siscomex.gov.br) e de produção; que intervenientes privados informam um Role-Type, entre eles IMPEXP (declarante importador ou exportador, somente e-CPF), TERCEIROS (somente e-CNPJ), DEPOSIT e TRANSPORT (e-CPF ou e-CNPJ); e lista APIs da Duimp, do catálogo de produtos, do tratamento administrativo e LPCO e do pagamento centralizado, além de notas de release. A página de limites de acesso diz que há limites de execuções por usuário numa janela de 1 hora, com bloqueio até a próxima janela na primeira vez, mais 6 horas na segunda e 24 horas a partir da terceira, e erro PUCX-ER1001.'
    reference: https://docs.portalunico.siscomex.gov.br/introducao-api-publica/
    entity: 'Portal Único Siscomex, documentação da API, Introdução e Limites de Acesso (https://docs.portalunico.siscomex.gov.br/pages/limites-acesso/)'
    source_date: null
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lidas por ferramenta a partir de cópias armazenadas de 15 e 16/12/2026; as páginas não têm data (SEM DADO). Os valores numéricos dos limites por serviço não estão na página. A especificação Swagger das operações da Duimp não foi lida (a página do importador só tem o link, e o arquivo não estava disponível à ferramenta).'
  - classification: FATO
    claim: 'O manual da release Canoas do Portal Único (treinamento em 04/12/2026, produção em 06/12/2026) trata CBS e IBS na Duimp registrada após a vigência da reforma; acrescenta CBS, IBS_ESTADUAL e IBS_MUNICIPAL como valores de tipo de tributo nos pagamentos da API, com alerta de possível quebra de compatibilidade; cria a notificação webhook dimp-desemb-aguarda-entrega-sefaz e o evento "Entrega antecipada autorizada"; e cita a conversão do CNPJ alfanumérico para maiúsculas antes da validação no pagamento centralizado.'
    reference: https://www.gov.br/siscomex/pt-br/informacoes/manual_release_canoas.pdf
    entity: 'Siscomex, Manual da Release Canoas'
    source_date: '2026-12-06'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lido por ferramenta a partir de cópia armazenada de 14/12/2026. O documento diz que se refere à próxima release e deve ser confirmado após a implantação; não verifiquei se a release entrou em produção na data prevista.'
  - classification: FATO
    claim: 'O Ato Técnico Conjunto RFB/Suana/CGIBS/Diretoria-Executiva nº 11, de 10/11/2026, aprova o "Layout da Duimp - Atributos Duimp - versão 77.0.0, de 31 de outubro de 2026", aplicável a CBS e IBS, e ratifica as versões 75.0.0 e 75.1.0.'
    reference: https://cgibs.gov.br/upload/arquivos/202611/12145422-ato-tecnico-conjunto-11-duimp.pdf
    entity: 'Receita Federal e Comitê Gestor do IBS, Ato Técnico Conjunto nº 11/2026'
    source_date: '2026-11-10'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lido por ferramenta a partir de cópia armazenada de 15/12/2026. O leiaute e a nota referenciados não foram lidos. A data de obrigatoriedade de IBS e CBS na Duimp (01/01/2027) vem do Ato Conjunto RFB/CGIBS nº 4/2026, conferido no artigo da Torno sobre a reforma na NF-e, e não foi reaberta nesta execução.'
  - classification: FATO
    claim: 'A página "Elaboração da Duimp" do manual de importação da Receita (atualizada em 06/11/2026) cita as abas Identificação, Carga, Documentos, Item, Tratamento Administrativo, Resumo e Tributos; diz que "Diagnosticar" lista erros impeditivos e não impeditivos e que, havendo erro impeditivo, o registro não é feito; que a Duimp recebe a versão 0000 na primeira gravação e 0001 no registro; e que a retificação é feita pelo importador, durante a conferência ou após o desembaraço. A página "Consultar Duimp" (atualizada em 07/04/2026) mostra situações como "em conferência", "desembaraçada" e "desembaraçada carga entregue", o canal único, o resultado da análise de risco, a situação do licenciamento, os valores pagos por tributo e versão, as solicitações de retificação pré e pós desembaraço e o histórico com data, responsável e órgão.'
    reference: https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/despacho-de-importacao/sistemas/duimp/elaboracao-da-duimp
    entity: 'Receita Federal, Manual de Importação, "Elaboração da Duimp" e "Consultar Duimp" (https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/despacho-de-importacao/sistemas/duimp/consultar-duimp)'
    source_date: '2026-11-06'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lidas por ferramenta a partir de cópias armazenadas de 19/11 e 03/11/2026; a página de consulta foi lida até 100 mil de 105 mil caracteres e diz que a lista de situações não é exaustiva.'
  - classification: FATO
    claim: 'A página "Gerenciamento de riscos" do manual de importação da Receita (atualizada em 21/10/2026) descreve os canais verde, amarelo, vermelho e cinza (art. 21 da IN SRF nº 680/2006) e, na seção "Canal Único na DUIMP", diz que o canal único integra as análises da Receita e dos órgãos anuentes, que a Duimp recebe o canal mais gravoso entre os atribuídos e que só é desembaraçada após concluídas as conferências aduaneira e do anuente.'
    reference: https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/despacho-de-importacao/topicos-1/despacho-de-importacao/etapas-do-despacho-aduaneiro-de-importacao/parametricao
    entity: 'Receita Federal, Manual de Importação, "Gerenciamento de riscos"'
    source_date: '2026-10-21'
    checked_at: '2026-12-16T13:00:00Z'
    limit: 'Lida por ferramenta a partir de cópia armazenada de 28/11/2026. A IN SRF nº 680/2006 não foi lida no texto oficial.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Equipamentos Industriais S.A., os fornecedores Exemplo Antriebstechnik GmbH e Exemplo Motion Co. Ltd., as pessoas Clara M., Otávio R., Beatriz L. e Sérgio N., o pedido PC-4471, os produtos P1 a P5, o LPCO, as datas, os valores, a taxa de câmbio, as alíquotas e o critério de rateio são modelo editorial, não empresa, pessoa, documento, alíquota ou sistema reais.'
    reference: 'Modelo editorial deste artigo; conferido em Python (decimal, arredondamento meio para cima a centavos) em 16/12/2026: dias da semana (ter 03/11/2026, qui 05/11, sex 06/11, seg 09/11, qui 12/11, seg 16/11, ter 17/11, qua 18/11, qui 19/11, sex 20/11, seg 23/11); FOB P1 12 × 1.450,00 = 17.400,00, P2 40 × 85,00 = 3.400,00, P3 6 × 2.300,00 = 13.800,00, P4 200 × 12,50 = 2.500,00, P5 10 × 640,00 = 6.400,00, total EUR 43.500,00; frete 2.175,00 + seguro 217,50 = 2.392,50 = 5,5% do FOB; valor aduaneiro EUR = FOB × 1,055: 18.357,00, 3.587,00, 14.559,00, 2.637,50, 6.752,00, total 45.892,50; × 6,2000: R$ 113.813,40, 22.239,40, 90.265,80, 16.352,50, 41.862,40, total 284.533,50; II do exemplo 14%, 18%, 0%, 16%, 12%: 15.933,88, 4.003,09, 0,00, 2.616,40, 5.023,49, total 27.576,86; despesas locais 10.000,00 rateadas pelo valor aduaneiro: 4.000,00, 781,61, 3.172,41, 574,71, 1.471,26, soma 9.999,99, centavo residual em P1 (4.000,01); custo P1 133.747,29 (unitário 11.145,61), P2 27.024,10 (675,60), P3 93.438,21 (15.573,04), P4 19.543,61 (97,72), P5 48.357,15 (4.835,72); total 322.110,36 = 284.533,50 + 27.576,86 + 10.000,00.'
    entity: Torno
    limit: 'Alíquotas, taxa de câmbio, critério de rateio e composição do custo são escolhas do exemplo, não orientação aduaneira, tributária ou contábil nem comportamento padrão de software; os demais tributos da importação foram deixados fora da conta de propósito.'
---

*Leitura estimada: 25 minutos.*

**Um sistema que prepara a Duimp e conversa com o Portal Único precisa garantir cinco coisas: que cada item do pedido de compra internacional esteja ligado a um produto ativo no catálogo de produtos do Portal Único, com a versão certa, o operador estrangeiro vinculado e os atributos da NCM em dia; que o tratamento administrativo de cada item seja conhecido e que o LPCO, quando exigido, esteja deferido, dentro da validade e com saldo antes do registro; que a integração por API autentique com certificado, respeite os limites de acesso, não registre a mesma declaração duas vezes e sobreviva às mudanças de release; que canal, situação, versões e retificações da Duimp fiquem visíveis no sistema sem alguém consultar o portal; e que os valores da Duimp cheguem ao custo de importação e à nota de entrada, item por item, com rateio escrito. Antes de aceitar, refaça no ambiente de teste duas ou três importações reais recentes, incluindo um item com fabricante desconhecido, um produto desativado de ofício, um LPCO sem saldo e uma retificação depois do desembaraço.**

**Este artigo não é parecer aduaneiro nem tributário e não recomenda ERP, software de comércio exterior nem despachante.** Qual é a NCM de um produto, quais tributos incidem, como se calcula o valor aduaneiro, que regime usar e o que entra no custo são decisões da empresa com o despachante, a área fiscal e a contabilidade. Aqui está o que o sistema precisa fazer para que essas decisões valham para todos os itens e deixem rastro. A empresa, os produtos e os números do exemplo são inventados.

## O que a planilha de importação faz e o sistema precisa fazer melhor

Um formato comum: compras emite o pedido internacional no ERP; o comércio exterior mantém uma planilha por processo, com fatura, conhecimento de carga, NCM, LPCO e prazos; o despachante registra a declaração no sistema dele ou no portal e manda por e-mail o número, o canal e o extrato de tributos; quando a carga chega, alguém digita a nota de entrada e a controladoria fecha o custo semanas depois.

Funciona até alguém perguntar:

- O produto P3 foi desativado no catálogo do Portal Único na semana passada. Quem viu, e quantos pedidos em trânsito usam ele?
- O LPCO do item 5 tinha saldo para 6 unidades, e o pedido é de 10. Quem soube antes de a carga atracar?
- A Duimp foi retificada depois do desembaraço. O custo já fechado mudou?
- O integrador reenviou o registro depois de um erro de tempo esgotado. Existe uma Duimp ou duas?

O sistema precisa responder com registro, não com a caixa de e-mails de quem acompanha o processo.

### Norma, manual e anúncio do governo, interpretação e recomendação

- **Norma.** A Portaria Coana nº 165/2024, que segundo a Receita define o uso obrigatório da Duimp e o desligamento faseado da DI, e a IN SRF nº 680/2006, citada nos canais de conferência. Não consegui ler nenhuma das duas no texto oficial; cito o que as páginas da Receita dizem sobre elas.
- **Manual, cronograma e anúncio do governo.** Os manuais do catálogo de produtos e do LPCO, as páginas do manual de importação da Receita, o cronograma de desligamento, a documentação da API do Portal Único e as notas de release. Dizem como o sistema público funciona; não são lei, e várias mudam com frequência.
- **Interpretação e recomendação.** "Na minha leitura" é interpretação; "recomendação da Torno" e "o sistema precisa" são sugestão de especificação, não norma nem padrão de mercado.

A lista completa, com o que não consegui ler, está no fim.

## Onde este artigo termina e começam os outros

Aqui o assunto é **o que o sistema interno da importadora precisa ter, integrar e conferir para que cada item chegue à Duimp pronto e saia dela com custo e nota de entrada**. Os vizinhos:

- **Antes**: a requisição, a cotação e o pedido estão em [requisição, cotação e pedido de compra](https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/). Aqui o pedido só importa como origem dos itens.
- **A nota**: a nota de fornecedor nacional contra pedido e recebimento está em [conferência de NF-e de entrada](https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/); IBS e CBS na nota, em [NF-e e reforma tributária](https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/).
- **Infraestrutura da integração**: [certificado digital](https://tornostudio.com/blog/certificado-digital-a1-vencimento-sistema-aceite/), [limites de API](https://tornostudio.com/blog/limites-api-integracao-cota/), [versionamento de API](https://tornostudio.com/blog/versionamento-api-integracao-aceite/), [evento duplicado](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/), [eventos fora de ordem](https://tornostudio.com/blog/integracao-eventos-fora-ordem/) e [ambiente de homologação](https://tornostudio.com/blog/ambiente-homologacao-conferir-antes-testar-sistema/).

Ficam fora: classificação fiscal, valoração aduaneira, alíquotas, regimes especiais, câmbio, ICMS na importação, exportação (DU-E), remessas expressas, custos de contêiner e a escolha de software ou despachante.

## Duimp em uma página

A **Duimp** (Declaração Única de Importação) é a declaração do despacho de importação no Portal Único Siscomex, que substitui a DI e a DSI. Três diferenças importam para quem especifica o sistema:

- **O item da Duimp vem do catálogo.** O [manual do catálogo](https://www.gov.br/siscomex/pt-br/informacoes/manual-importador-catalogo-oper-estrang-classif-v17.pdf) diz que "é obrigatório que um item da Duimp corresponda a um item de Catálogo da empresa". Quem antes descrevia a mercadoria a cada declaração agora mantém um cadastro no portal, com versão.
- **A licença virou LPCO.** O controle administrativo dos órgãos anuentes passa pelo LPCO (licenças, permissões, certificados e outros documentos), vinculado ao item da Duimp, com saldo e validade.
- **O canal é único.** Segundo a [página de gerenciamento de riscos da Receita](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/despacho-de-importacao/topicos-1/despacho-de-importacao/etapas-do-despacho-aduaneiro-de-importacao/parametricao), a Duimp recebe o canal mais gravoso entre os atribuídos pela Receita e pelos anuentes e só é desembaraçada depois de concluídas as duas conferências.

### O estado em dezembro de 2026

**Fato (cronograma oficial).** A página do [cronograma de desligamento da DI e da DSI](https://www.gov.br/siscomex/pt-br/programa-portal-unico/cronograma-de-desligamento-di), atualizada em 01/12/2026 (versão 32 do histórico), traz o **desligamento final da DI e da DSI-Eletrônica em 10/12/2026**. Diz também:

- que "qualquer LI que não tenha sido vinculada a uma DI até o dia 10/12/2026 não poderá mais ser utilizada";
- que, depois dessa data, a exceção é a DI já registrada e em curso de despacho;
- que órgãos da Administração Pública que pagam pelo Siafi registravam por DI e passariam a atuar na Duimp em 06/12/2026;
- que o Siscomex Internação da Zona Franca de Manaus será desligado em 27/03/2027, fora desse cronograma.

A [tabela em PDF da mesma página](https://www.gov.br/siscomex/pt-br/programa-portal-unico/desligamento.pdf) mostra o caminho por etapas: desde novembro de 2025, modal por modal e com ou sem controle administrativo; em 01/12/2026, entre outras, operações de Radar limitado, carga projeto e duto e energia; em 10/12/2026, as operações com processo judicial ou declaração preliminar, a DSI-Eletrônica e "todas as demais".

**Fato (Receita).** A página de [migração da DI para a Duimp](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/despacho-de-importacao/sistemas/duimp/migracao-da-di-para-duimp) diz que a DI registrada em operação que já exige Duimp é cancelada pela fiscalização.

**Anúncio.** O [MDIC anunciou](https://www.gov.br/mdic/pt-br/assuntos/noticias/2026/novembro/governo-federal-conclui-implantacao-do-portal-unico-de-comercio-exterior-em-dezembro), em 26/11/2026, a conclusão da implantação do Portal Único para 10/12/2026, e o [Serpro noticiou](https://www.serpro.gov.br/menu/noticias/noticias-2026/portal-unico-serpro), em 09/12/2026, que a migração das importações se concluía naquela semana.

**Fato (comunicado oficial).** A [lista de comunicados Siscomex Importação](https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados) registra, em 10/12/2026, o comunicado nº 113/2026, com o resumo "Comunica o desligamento da DI, DSI e Visão Integrada", e o nº 114/2026, sobre importações sujeitas a manifestação do Mapa "após desligamento da DI".

**O que não consegui verificar.** O texto integral do comunicado nº 113/2026 (li só o título e o resumo na lista), e portanto os detalhes do desligamento e se todas as exceções foram resolvidas. A versão 32 do histórico do cronograma (01/12/2026) registra uma "alteração da data de desligamento da DSI-Eletrônica" sem dizer a nova data no texto; a tabela em PDF ainda a lista em 10/12/2026. O histórico do cronograma mostra adiamentos ao longo de 2026 (por exemplo, o granel marítimo passou de 31/08 para 11/10/2026, segundo o [comunicado nº 092/2026](https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados/importacao-no-2026-092)), e o [comunicado nº 033/2026](https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados/importacao-no-2026-033) manteve DI em caráter excepcional para duas situações de drawback ainda não atendidas pela Duimp em abril.

Na minha leitura, para quem especifica um sistema agora, a pergunta deixou de ser "quando migrar" e passou a ser "o sistema trata a Duimp como fluxo principal, e a DI só como histórico?". Recomendação da Torno: **processos antigos por DI continuam consultáveis e com custo fechado**, mas nenhuma tela nova, regra ou integração é construída em cima da DI. E, se a empresa tem operações em regime especial, alguém confirma no cronograma e com o despachante como cada uma ficou, porque o sistema precisa refletir isso.

## Catálogo de produtos: o produto do Portal Único não é o item do ERP

O catálogo de produtos do Portal Único é um cadastro público da empresa, mantido no portal, por CNPJ raiz. Pelo [manual](https://www.gov.br/siscomex/pt-br/informacoes/manual-importador-catalogo-oper-estrang-classif-v17.pdf) e pelas [perguntas e respostas do catálogo](https://www.gov.br/siscomex/pt-br/informacoes/perguntas-frequentes/PRCatlogodeProdutos.pdf), um produto tem:

- **código** de 10 dígitos, gerado pelo portal, e **versão**;
- **situação**: Ativado, Desativado ou Rascunho (o rascunho é excluído em 90 dias);
- **NCM**, denominação (até 100 caracteres), complementação e **atributos**, que variam pela NCM;
- **código interno** da empresa (um produto pode ter vários);
- **fabricante ou produtor**, ligado ao cadastro de operadores estrangeiros.

E quatro regras que mudam o desenho do sistema:

- **A Duimp grava código e versão.** A Duimp vincula o produto pela versão vigente no registro, e retificações posteriores do produto não alteram Duimps já registradas.
- **Produto não se exclui, se desativa.** Desativado não entra em Duimp nova; as registradas não mudam.
- **A desativação pode ser de ofício.** Quando um atributo obrigatório é incluído numa NCM, produtos podem ser desativados, com aviso na caixa de mensagens do portal.
- **O catálogo não classifica.** O manual diz que a classificação fiscal continua sob responsabilidade do importador.

Mais duas, de escopo: o produto vale para todas as filiais do CNPJ raiz, mas não para outras empresas do mesmo grupo; e só quem tem o perfil **Gestor** do catálogo, concedido pelo responsável legal no cadastro de intervenientes, inclui e altera produtos. O cadastro pode ser feito por tela, por carga em lote (JSON) ou por API.

Recomendação da Torno:

- **Relação explícita entre o item do ERP e o produto do catálogo**, com código e versão do portal guardados no item. Um item do ERP pode corresponder a mais de um produto do catálogo (por exemplo, por fabricante diferente) e um produto do catálogo pode ter vários códigos internos; a tabela de relação aceita os dois sentidos.
- **O sistema lê o catálogo, não o recria de cabeça.** Depois de cada inclusão, nova versão ou retificação, o sistema consulta o portal e guarda o que voltou: código, versão, situação, data.
- **Desativação vira alerta com impacto.** Produto desativado (por alguém ou de ofício) gera aviso ao comércio exterior com a lista de pedidos abertos e cargas em trânsito que dependem dele.
- **Rascunho com prazo.** Rascunho no portal tem 90 dias; o sistema mostra a idade de cada rascunho e quem o abriu.
- **A NCM é decisão registrada.** Quem escolheu a NCM, com que base e quando, fica no sistema; o sistema não sugere NCM como se fosse certa.

## Operador estrangeiro: quem fabrica e quem vende

O mesmo catálogo mantém os **operadores estrangeiros**: fabricantes, produtores e exportadores. Pelo manual, país e nome são obrigatórios, e o TIN (número de identificação do operador no país dele) é opcional, mas deve ser único. Um produto pode ter vários fabricantes; o país de origem é obrigatório com fabricante conhecido ou desconhecido e, quando o fabricante é desconhecido, é o mínimo a informar. Vincular ou desvincular fabricante não gera nova versão do produto; desativar o operador desvincula os produtos.

Recomendação da Torno:

- **O fornecedor do ERP e o operador estrangeiro do portal são cadastros diferentes**, ligados por uma relação. O exportador que fatura pode não ser o fabricante; o sistema guarda os dois papéis por pedido.
- **Um fabricante, um operador.** Antes de criar operador novo, o sistema procura por TIN, nome e país, porque o mesmo fabricante cadastrado duas vezes divide histórico e vínculos. O problema geral está em [cadastro duplicado](https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/).
- **"Fabricante desconhecido" é estado explícito**, com país de origem obrigatório, e não um campo vazio.

## Atributos, tratamento administrativo e LPCO

### Atributos que mudam

Cada NCM pode ter atributos (tipos como texto, lista, número, data, booleano; alguns condicionados a outros, alguns compostos). Só os marcados como obrigatórios são exigidos. A [página de atributos do Novo Processo de Importação](https://www.gov.br/siscomex/pt-br/programa-portal-unico/atributos-novo-processo-de-importacao-npi) publica os detalhes dos atributos e os vínculos com NCM em arquivos "substituídos toda meia-noite", para produção e para o ambiente de treinamento (o endereço val.portalunico, que a documentação da API chama de Validação das Empresas), e avisa que lá há atributos ainda "em fase de avaliação pelos órgãos anuentes".

Recomendação da Torno: **o sistema compara, todo dia, os atributos exigidos para as NCMs que a empresa usa com o que cada produto tem preenchido**, e mostra a diferença antes de a desativação de ofício acontecer ou logo depois dela. E o teste de aceite no ambiente de validação lembra que lá pode haver atributo que produção ainda não tem, e vice-versa.

### Tratamento administrativo e LPCO

O **tratamento administrativo** diz se um item precisa da anuência de algum órgão (por NCM, atributos, país, operação). Quando precisa, o documento é o **LPCO**. Pelo [manual do módulo TA/LPCO na importação](https://www.gov.br/siscomex/pt-br/informacoes/manual-lpco-importacao-v12.pdf) (versão de 23/07/2026):

- o tratamento pode ser consultado num simulador ou no Classif, por NCM;
- o LPCO passa por situações como Rascunho, Para análise, Em análise, Em exigência, Deferido e Vencido, entre outras (o manual cita 18);
- para entrar no item da Duimp, o LPCO precisa estar **deferido**, aparece para o item pelo CNPJ e pela NCM e precisa coincidir em **código e versão do produto**; saldo insuficiente gera a mensagem "não possui saldo para o(s) campo(s)";
- a validade nunca começa antes do deferimento; o uso em mais de uma Duimp depende do modelo do órgão;
- retificação aceita gera nova versão; prorrogação só para LPCO deferido e ainda válido;
- LPCO em exigência por mais de 90 dias é cancelado automaticamente.

E o fim da LI: pelo cronograma, LI não vinculada a uma DI até 10/12/2026 não pode mais ser usada. Um exemplo de por que isso é dado vivo: em março de 2026, a [Diretoria de Fiscalização de Produtos Controlados informou](https://www.gov.br/siscomex/pt-br/arquivos-e-imagens/transicao-para-o-novo-catalogo-de-produtos-e-prazos-para-lpco.pdf) que LPCOs seus não vinculados a uma Duimp até 10/04/2026, inclusive os deferidos, "perderão automaticamente a validade" por causa da migração para um novo catálogo.

Recomendação da Torno:

- **LPCO é registro no sistema**, ligado ao produto e à versão, com situação, validade, saldo por campo e Duimps que o consumiram.
- **Saldo por pedido, não só por LPCO.** O sistema mostra o saldo comprometido com pedidos abertos, para que dois pedidos não contem com o mesmo saldo.
- **Nova versão de produto pode desencontrar o LPCO.** Se o LPCO foi deferido para a versão 2 e o produto foi para a versão 3, o sistema avisa antes do registro.
- **Exigência tem prazo visível**, com a contagem dos 90 dias e um responsável.
- **Comunicado de anuente vira tarefa**: quando um órgão muda regra, alguém registra o efeito nos LPCOs abertos.

![Mapa de dependências com o selo ilustração, intitulado O que precisa existir antes do registro, com o subtítulo cadastros e documentos de que cada item da Duimp depende. No topo, habilitação da empresa, que vale para todos os itens, em três blocos: Siscomex, habilitação e responsável legal; catálogo, perfil de gestor no portal; API, certificado ICP-Brasil e perfil. Abaixo, a cadeia do item: operador estrangeiro, fabricante ou exportador, com país, nome e TIN, e atributos da NCM, em laranja, que mudam e, quando um atributo obrigatório novo aparece, podem desativar o produto de ofício, apontam para o produto do catálogo, com código, versão, NCM e situação ativado, ligado ao item do pedido no sistema. Do produto, uma seta leva ao tratamento administrativo, pelo produto e pela NCM: precisa de anuência? Se precisa, segue para o LPCO, deferido, na mesma versão do produto, dentro da validade e com saldo. Uma seta tracejada laranja liga o produto ao LPCO, e um quadro tracejado laranja diz: a dependência que mais quebra, nova versão do produto desencontra o LPCO deferido para a versão anterior. Mais abaixo, pedido e carga: pedido e fatura, com Incoterm, quantidade, preço e unidade; carga, com conhecimento, peso e presença de carga. Uma linha à esquerda leva a habilitação e o LPCO, e setas levam o pedido e a carga, ao diagnóstico sem erro impeditivo, que diz que erro impeditivo impede o registro; dele, ao bloco escuro Registro da Duimp, versão 0001. Rodapé: simplificação para especificação de sistema; regimes especiais e exigências de cada órgão anuente ficam fora.](./torno-duimp-mapa-dependencias.svg)

*Ilustração: simplificação das dependências descritas nos manuais do catálogo de produtos e do LPCO e no manual de importação da Receita, para especificação de sistema; não substitui o despachante nem as regras de cada órgão anuente. Ilustração original Torno, 2026.*

## O que o sistema precisa ter antes do registro

Na planilha, a prontidão é a memória de quem acompanha. No sistema, é uma checagem por item do pedido, que roda quando o pedido é emitido, de novo quando a carga embarca e de novo antes do registro. Recomendação da Torno, como lista de partida:

| Verificação | Onde está a verdade | O que bloqueia |
|---|---|---|
| Item do ERP ligado a produto do catálogo | Relação no sistema, confirmada no portal | Item sem produto |
| Produto ativo, na versão esperada | Consulta ao catálogo | Produto desativado ou em rascunho |
| Atributos obrigatórios da NCM preenchidos | Arquivo de atributos do dia × produto | Atributo obrigatório vazio |
| Operador estrangeiro vinculado ou fabricante desconhecido com país de origem | Catálogo | Fabricante sem decisão |
| Tratamento administrativo conhecido | Simulador ou Classif, registrado no item | Item sem consulta registrada |
| LPCO deferido, válido, na mesma versão do produto, com saldo | Módulo LPCO e saldo comprometido no sistema | Saldo menor que a quantidade do pedido |
| Dados comerciais: Incoterm, preço, quantidade, unidade, peso | Pedido e fatura | Campo vazio ou divergente da fatura |
| Quem registra e com que perfil | Cadastro de representantes e certificados | Sem representante com perfil e certificado válido |

Duas regras de desenho:

- **Pendência tem dono e data.** "Atributo obrigatório vazio" vai para o gestor do catálogo; "LPCO sem saldo", para o comércio exterior; "peso divergente", para quem recebe a fatura.
- **O despachante enxerga o que precisa.** Se ele registra no sistema dele, recebe do seu os dados já conferidos (produto e versão, LPCO, dados comerciais), e não uma planilha montada à mão.

## Integração por API com o Portal Único

A [documentação da API pública do Portal Único](https://docs.portalunico.siscomex.gov.br/introducao-api-publica/) traz o que um contrato de integração precisa citar:

- **Autenticação com certificado digital**: "O serviço suporta certificados A1 e A3, do padrão ICP-Brasil". A resposta traz um token de sessão e um X-CSRF-Token que "possui um tempo de vida de 60 minutos".
- **Perfil de quem chama**: o cabeçalho Role-Type diz em nome de quem a chamada é feita; o perfil IMPEXP (importador ou exportador) aceita **somente e-CPF**, e TERCEIROS, somente e-CNPJ.
- **Dois ambientes**: Validação das Empresas e produção.
- **APIs separadas**: Duimp, catálogo de produtos, tratamento administrativo e LPCO, pagamento centralizado.
- **Limites de acesso**: a [página de limites](https://docs.portalunico.siscomex.gov.br/pages/limites-acesso/) diz que há um máximo de execuções por usuário numa janela de 1 hora. Na primeira vez que o limite é passado, o bloqueio vai até a próxima janela; na segunda, mais 6 horas; a partir da terceira, 24 horas. Os valores por serviço não estão na página.
- **Releases**: a documentação lista notas de release. A da [release Canoas](https://www.gov.br/siscomex/pt-br/informacoes/manual_release_canoas.pdf) (produção prevista para 06/12/2026) acrescenta CBS, IBS_ESTADUAL e IBS_MUNICIPAL como tipos de tributo nos pagamentos e alerta para possível quebra de compatibilidade; cria também uma notificação webhook nova.

Pelo [manual de importação da Receita](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/despacho-de-importacao/sistemas/duimp/elaboracao-da-duimp), a Duimp é gravada como versão 0000, passa por um **diagnóstico** que separa erros impeditivos de não impeditivos (com erro impeditivo, não há registro) e recebe a versão 0001 no registro. Não li a especificação das operações da API da Duimp (o arquivo de especificação não estava disponível à ferramenta); o fluxo abaixo segue o manual e a documentação geral, e os nomes exatos de operações e campos ficam com quem implementa.

Recomendação da Torno:

- **Certificado de pessoa é risco de continuidade.** Na minha leitura, se a integração autentica como importador com e-CPF, ela depende do certificado de uma pessoa: quando a pessoa sai ou o certificado vence, a integração para. O sistema mostra de quem é cada certificado, quando vence e quem substitui. O tema geral está em [certificado digital](https://tornostudio.com/blog/certificado-digital-a1-vencimento-sistema-aceite/) e na [revisão de acessos](https://tornostudio.com/blog/revisao-acessos-usuarios-segregacao-funcoes-sistema-aceite/).
- **Ninguém faz polling de minuto em minuto.** Com bloqueio crescente por hora, consultar a situação de cada Duimp a cada minuto é a forma mais rápida de deixar a empresa 24 horas sem acesso. O sistema usa notificações quando houver, consulta com intervalo crescente e um contador de chamadas por funcionalidade visível à TI. Mais em [limites de API](https://tornostudio.com/blog/limites-api-integracao-cota/).
- **Registro reenviado não vira segunda declaração.** Se o registro deu tempo esgotado, o sistema consulta antes de repetir; cada tentativa leva o identificador do processo no sistema e guarda a resposta. O padrão geral está em [evento duplicado](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/).
- **Diagnóstico guardado.** O resultado do diagnóstico, com os erros impeditivos e não impeditivos, fica no processo, e quem registrou com alerta não impeditivo deixa motivo.
- **Release é evento de teste.** Cada nota de release do Portal Único gera uma verificação no ambiente de validação antes da data de produção, com atenção a valores novos em listas (como os tipos de tributo da Canoas), que quebram código que só esperava os antigos. Mais em [versionamento de API](https://tornostudio.com/blog/versionamento-api-integracao-aceite/).
- **Validação não é produção.** O ambiente de validação tem atributos que produção ainda não tem; o roteiro de teste anota em qual ambiente cada caso foi feito. Mais em [ambiente de homologação](https://tornostudio.com/blog/ambiente-homologacao-conferir-antes-testar-sistema/).
- **CNPJ como texto.** A release Canoas já cita a conversão do CNPJ alfanumérico para maiúsculas; o tema está em [CNPJ alfanumérico](https://tornostudio.com/blog/cnpj-alfanumerico-sistema-adaptar-testar/).

![Diagrama de sequência com o selo ilustração, intitulado Uma Duimp, do sistema ao Portal Único, com o subtítulo mensagens entre o sistema interno e o Portal Único, de cima para baixo. Duas linhas verticais: sistema interno, à esquerda, e Portal Único, à direita. Oito mensagens numeradas, cada uma com uma resposta tracejada em azul. 1, autenticar, com certificado ICP-Brasil e perfil; volta token e X-CSRF de 60 minutos. 2, consultar produto, código e versão no catálogo; volta ativado, versão 3. 3, consultar LPCO do item, situação e saldo; volta deferido, saldo 10. 4, gravar Duimp, dados conferidos; volta versão 0000. 5, diagnosticar, antes de registrar; volta sem erro impeditivo. 6, registrar, uma vez só; volta número e versão 0001. Quadro tracejado laranja: tempo esgotado no registro? Consultar antes de repetir; nunca registrar de novo às cegas. 7, notificação ou consulta, com intervalo crescente; volta canal amarelo, em conferência. 8, consulta, situação e valores; volta desembaraçada, carga entregue, tributos por versão. Abaixo, em verde, no sistema: custo de importação e nota de entrada. Quadro de limite de acessos por hora: primeira vez, bloqueio até a próxima hora; segunda vez, mais 6 horas; terceira vez em diante, 24 horas. Rodapé: nomes de operações simplificados; a especificação da API não foi lida para este texto.](./torno-duimp-sequencia-portal.svg)

*Ilustração: fluxo simplificado a partir do manual de importação da Receita e da documentação geral da API do Portal Único; nomes de operações e campos não são os da especificação, que não foi lida para este texto. Ilustração original Torno, 2026.*

## Canal, situação e o que acompanhar

Pela página de [gerenciamento de riscos](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/despacho-de-importacao/topicos-1/despacho-de-importacao/etapas-do-despacho-aduaneiro-de-importacao/parametricao), os canais são verde (desembaraço sem exame), amarelo (exame documental), vermelho (exame documental e verificação da mercadoria) e cinza (com apuração de indícios de fraude). Na Duimp, o canal é único e vale o mais gravoso entre Receita e anuentes. Pela página de [consulta da Duimp](https://www.gov.br/receitafederal/pt-br/assuntos/aduana-e-comercio-exterior/manuais/despacho-de-importacao/sistemas/duimp/consultar-duimp), o portal mostra situações como "em conferência", "desembaraçada" e "desembaraçada carga entregue", o resultado da análise de risco, a situação do licenciamento, os valores pagos por tributo e por versão, as solicitações de retificação e um histórico com data, responsável e órgão. E o [comunicado nº 018/2026](https://www.gov.br/siscomex/pt-br/noticias/noticias-siscomex-importacao/Comunicados/importacao-no-2026-018) diz que, no desembaraço sobre águas da importação marítima, para quem não é OEA, a revelação do canal ocorre depois do tempo de análise de risco.

Recomendação da Torno:

- **O processo de importação no sistema tem a situação da Duimp, o canal e a data de cada mudança**, lidos do portal, com a hora da leitura. Ninguém digita canal.
- **Mudança relevante avisa quem age**: canal amarelo ou vermelho, exigência, desembaraço, carga entregue. A lista de quem recebe cada aviso é configuração.
- **Ordem das mudanças não é ordem de chegada.** Uma consulta pode trazer uma situação mais antiga que a notificação anterior; o sistema compara a data da mudança, não a hora em que soube dela. O problema geral está em [eventos fora de ordem](https://tornostudio.com/blog/integracao-eventos-fora-ordem/).
- **Tempo por etapa**: do embarque à presença de carga, do registro ao canal, do canal ao desembaraço, do desembaraço à entrega. É esse relatório que mostra onde o processo para.

## Retificação

Pelo manual da Receita, a retificação é feita pelo importador, durante a conferência ou depois do desembaraço, e o portal mostra solicitações de retificação pré e pós desembaraço, com estado. A versão da Duimp avança a cada retificação.

Recomendação da Torno:

- **Retificação tem motivo, versão e efeito.** O sistema guarda o motivo, a versão anterior e a nova, e mostra o que mudou em valores e tributos.
- **Retificação depois do custo fechado reabre a conta.** Se o custo já foi apurado e a nota de entrada emitida, o sistema cria a tarefa de revisar custo e nota, e a controladoria decide como tratar a diferença.
- **Produto retificado no catálogo não muda a Duimp registrada.** O sistema não "atualiza" a Duimp antiga quando o produto muda de versão; mostra as duas.

## Custo de importação e entrada da nota

É aqui que a planilha pesa mais, porque o custo de cada item junta valores de muitos documentos: fatura, frete e seguro internacionais, tributos da Duimp, despesas no Brasil (armazenagem, honorários, frete interno), cada um com moeda, data e critério de rateio. O que compõe o custo e o que é crédito tributário é decisão da área fiscal e da contabilidade; o sistema aplica e mostra a conta.

Recomendação da Torno:

- **Tributos vêm da Duimp, não de recálculo.** O sistema lê os valores calculados e pagos, por item e por versão, e pode ter uma estimativa própria para conferência; diferença vai para análise, nunca sobrescreve o valor da declaração.
- **Taxa de câmbio da declaração.** A taxa usada para converter o valor no custo é a que a área fiscal definir (em regra, a da própria declaração), guardada com data e origem.
- **Rateio com critério escrito**: por valor aduaneiro, por peso, por quantidade; um critério por tipo de despesa, com regra para o centavo que sobra. Arredondamento é tema do [artigo sobre valores monetários](https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/).
- **Despesas que chegam depois** (uma fatura de armazenagem semanas mais tarde) entram no mesmo processo e mostram se o custo já foi fechado.
- **Nota de entrada a partir da Duimp desembaraçada**, item por item, com o número da declaração e os valores dela. Não li a nota técnica da NF-e que trata da referência à Duimp; como a nota é preenchida é pergunta para a área fiscal e para quem implementa, e o critério de aceite é que nenhum valor seja redigitado. A conferência de NF-e de fornecedor nacional é outro fluxo, tratado em [conferência de NF-e de entrada](https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/).
- **Do custo ao pedido**: o custo final de cada item volta ao pedido e ao cadastro, para a próxima cotação comparar preço importado com preço nacional em base igual.

## Reforma tributária: IBS e CBS na Duimp

O que se sabe por fonte oficial lida:

- O [Ato Técnico Conjunto nº 11/2026](https://cgibs.gov.br/upload/arquivos/202611/12145422-ato-tecnico-conjunto-11-duimp.pdf), da Receita e do Comitê Gestor do IBS, de 10/11/2026, aprova o leiaute de atributos da Duimp na versão 77.0.0, de 31/10/2026, aplicável a CBS e IBS.
- A [release Canoas](https://www.gov.br/siscomex/pt-br/informacoes/manual_release_canoas.pdf) trata CBS e IBS na Duimp registrada depois da vigência da reforma e acrescenta os tipos de tributo CBS, IBS_ESTADUAL e IBS_MUNICIPAL na API de pagamentos.
- A obrigatoriedade de IBS e CBS na importação por Duimp a partir de 01/01/2027 vem do Ato Conjunto RFB/CGIBS nº 4/2026, conferido no [artigo da Torno sobre a reforma na NF-e](https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/) e não reaberto aqui.

Na minha leitura, isso pede do sistema três coisas: **tipos de tributo como lista aberta** (um valor novo não pode derrubar a leitura dos pagamentos), **vigência por data de registro** (uma Duimp de dezembro de 2026 e outra de janeiro de 2027 têm regras diferentes) e **teste da virada** com um processo que embarca em dezembro e é registrado em janeiro. Como os novos tributos entram no custo é decisão da área fiscal.

## Permissões

Como recomendação da Torno, uma matriz de partida para discutir com cada área (a matriz geral de perfis está em [permissões de acesso](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/)):

| Ação | Compras | Comércio exterior | Fiscal | Controladoria | Recebimento | TI |
|---|---|---|---|---|---|---|
| Emitir pedido internacional | Sim | Consulta | Não | Não | Não | Não |
| Ligar item do ERP a produto do catálogo | Propõe | Sim | Consulta | Não | Não | Não |
| Incluir, versionar ou desativar produto no portal (gestor do catálogo) | Não | Sim | Aprova NCM | Não | Não | Não |
| Cadastrar operador estrangeiro | Propõe | Sim | Não | Não | Não | Não |
| Registrar e acompanhar LPCO | Não | Sim | Consulta | Não | Não | Não |
| Liberar pendência de prontidão | Não | Sim, com motivo | Sim, nas fiscais | Não | Não | Não |
| Registrar ou retificar Duimp pelo sistema | Não | Sim | Consulta | Não | Não | Não |
| Fechar custo de importação | Não | Consulta | Consulta | Sim | Não | Não |
| Emitir nota de entrada de importação | Não | Não | Sim | Não | Consulta | Não |
| Confirmar recebimento físico | Não | Consulta | Não | Não | Sim | Não |
| Trocar certificado e configurar integração | Não | Aprova | Não | Não | Não | Executa |

Quem liga o item ao produto do catálogo não aprova sozinho a NCM, e quem fecha o custo não altera os valores lidos da Duimp. O perfil de gestor do catálogo no portal e os certificados usados pela integração entram na [revisão periódica de acessos](https://tornostudio.com/blog/revisao-acessos-usuarios-segregacao-funcoes-sistema-aceite/).

## Trilha

A trilha responde: cada relação entre item do ERP e produto do catálogo, com código, versão e quem fez; cada inclusão, nova versão, retificação e desativação de produto e de operador, inclusive as de ofício; cada leitura do arquivo de atributos e cada diferença encontrada; cada LPCO, com situação, saldo e consumo; cada checagem de prontidão e cada pendência liberada com motivo; cada chamada ao portal que muda estado (gravar, diagnosticar, registrar, retificar), com resposta e certificado usado; cada mudança de canal e situação, com a data da mudança e a hora da leitura; cada valor de custo e rateio; cada nota de entrada. O que um bom registro precisa conter está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| NCM de cada produto | Fiscal e comércio exterior, com o despachante | Registra quem decidiu e quando; não sugere como certa | Produto sem NCM aprovada não vai ao portal |
| Relação item do ERP × produto do catálogo | Comércio exterior | Guarda código e versão; alerta desativação | Produto desativado de ofício gera aviso com pedidos afetados |
| Fabricante conhecido ou desconhecido | Comércio exterior | Exige operador ou país de origem | Item sem decisão bloqueia a prontidão |
| Quando consultar a situação no portal | TI, dentro dos limites do portal | Notificação, intervalo crescente, contador | Simulação de excesso não leva ao bloqueio |
| Registro com alerta não impeditivo | Comércio exterior | Exige motivo | Registro com alerta sem motivo é negado |
| Taxa de câmbio e critério de rateio | Fiscal e controladoria | Aplica o cadastro; guarda origem | Centavo residual tem destino definido |
| O que compõe o custo | Controladoria e contabilidade | Aplica a composição cadastrada | Custo bate com a soma dos componentes |
| Retificação depois do custo fechado | Controladoria | Cria tarefa de revisão | Custo revisado guarda a versão anterior |
| Tributos novos em 2027 | Fiscal | Lê lista aberta; vigência por data de registro | Pagamento com tipo de tributo novo é lido sem erro |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A **Exemplo Equipamentos Industriais S.A.**, indústria com cerca de 800 empregados, importa componentes para montagem. Tem um **sistema interno de compras e importação**, feito sob medida e integrado ao ERP e ao Portal Único por API. **Clara M.**, analista de comércio exterior, é gestora do catálogo e acompanha os processos; **Otávio R.**, do fiscal, aprova NCMs e emite as notas de entrada; **Beatriz L.**, controller, fecha o custo; **Sérgio N.**, da TI, cuida da integração e dos certificados. O despachante contratado revisa os dados e acompanha a conferência; o registro é feito pelo sistema, por API, com o certificado e o perfil de representante de Clara. Datas, dias da semana e contas foram conferidos em Python.

Regras da empresa fictícia (escolhas do exemplo, não orientação): o valor aduaneiro de cada item é o FOB mais frete e seguro internacionais rateados pelo FOB; a taxa de câmbio é a da declaração (6,2000 no exemplo); as alíquotas de II abaixo são inventadas; as despesas locais são rateadas pelo valor aduaneiro, com o centavo residual no item de maior valor; o custo do exemplo soma valor aduaneiro, II e despesas locais, e os demais tributos ficam fora desta conta de propósito.

### O pedido PC-4471

Pedido emitido na **terça, 03/11/2026**, a dois fornecedores estrangeiros inventados (Exemplo Antriebstechnik GmbH e Exemplo Motion Co. Ltd.), com frete marítimo. Fatura total de EUR 43.500,00; frete de EUR 2.175,00 e seguro de EUR 217,50 (juntos, 5,5% do FOB).

| Item | Quantidade × preço (EUR) | FOB (EUR) | Valor aduaneiro (R$) | II do exemplo | II (R$) |
|---|---|---|---|---|---|
| P1, redutor | 12 × 1.450,00 | 17.400,00 | 113.813,40 | 14% | 15.933,88 |
| P2, acoplamento | 40 × 85,00 | 3.400,00 | 22.239,40 | 18% | 4.003,09 |
| P3, servomotor | 6 × 2.300,00 | 13.800,00 | 90.265,80 | 0% | 0,00 |
| P4, rolamento | 200 × 12,50 | 2.500,00 | 16.352,50 | 16% | 2.616,40 |
| P5, sensor com anuência | 10 × 640,00 | 6.400,00 | 41.862,40 | 12% | 5.023,49 |
| Total | | 43.500,00 | 284.533,50 | | 27.576,86 |

O valor aduaneiro de cada item é o FOB × 1,055 × 6,2000 (por exemplo, P1: 17.400,00 × 1,055 = 18.357,00 euros; × 6,2000 = R$ 113.813,40).

![Matriz de prontidão com o selo exemplo fictício, intitulada Prontidão do pedido PC-4471, com o subtítulo checagem por item na terça 03/11/2026, antes do embarque. Colunas: produto ativo, atributos da NCM, operador estrangeiro, LPCO e dados comerciais. Uma linha por item, com o responsável abaixo. P1, redutor: pronto nas cinco colunas, exceto LPCO, que não se aplica; pronto para o registro. P2, acoplamento: operador estrangeiro em laranja, falta país de origem; LPCO não se aplica; demais prontos; responsável, comércio exterior. P3, servomotor: produto em vermelho, desativado de ofício, e atributos em vermelho, atributo novo vazio; LPCO não se aplica; demais prontos; responsável, gestor do catálogo. P4, rolamento: dados comerciais em laranja, peso ausente; LPCO não se aplica; demais prontos; responsável, compras, com o fornecedor. P5, sensor: LPCO em vermelho, saldo 6 de 10; demais prontos; responsável, comércio exterior e anuente. Legenda: verde, pronto; laranja, dado a completar antes do registro; vermelho, bloqueio no catálogo ou no LPCO; cinza, não se aplica. Rodapé: empresa, itens, situações e saldos inventados; não substitui o despachante nem o órgão anuente.](./torno-duimp-matriz-prontidao.svg)

*Exemplo fictício: empresa, itens, situações do catálogo e saldo de LPCO inventados; a checagem resume as regras dos manuais citados no texto e não substitui o despachante nem o órgão anuente. Ilustração original Torno, 2026.*

### O que aconteceu

- **Terça, 03/11.** A checagem de prontidão roda na emissão do pedido e acha quatro pendências: P2 com fabricante desconhecido e sem país de origem; P3 com o produto **desativado de ofício** dias antes, porque um atributo obrigatório foi incluído na NCM (o aviso chegou à caixa de mensagens do portal e o sistema o leu na comparação diária de atributos); P4 sem peso líquido na fatura proforma; P5 com LPCO deferido e **saldo de 6 unidades** para um pedido de 10.
- **Quinta, 05/11.** Clara registra o país de origem de P2. Otávio confere o atributo novo de P3; Clara gera a **versão 3** do produto, e o sistema lê do portal: ativado, versão 3. O fornecedor de P4 manda a fatura com peso.
- **Sexta, 06/11.** Clara pede a retificação do LPCO de P5 para 10 unidades. O sistema avisa que o LPCO foi deferido para a versão 2 do produto de P5 e que o produto continua na versão 2: sem desencontro.
- **Quinta, 12/11.** O anuente defere a retificação: LPCO em nova versão, saldo 10. A prontidão fica verde nos cinco itens.
- **Terça, 17/11.** Com a carga presente e os dados revisados pelo despachante, o sistema grava a Duimp e pede o diagnóstico, que volta sem erro impeditivo; a Duimp é registrada, versão 0001. Na primeira tentativa, a resposta do registro não chegou (tempo esgotado); o sistema consultou, encontrou a declaração registrada e não repetiu o envio.
- **Quarta, 18/11.** O canal é revelado depois da análise de risco: **amarelo**. O sistema avisa Clara e o despachante; a situação passa a "em conferência".
- **Quinta, 19/11.** Desembaraço. **Sexta, 20/11**: carga entregue e recebida; Otávio emite a nota de entrada a partir da Duimp, com os valores dela.
- **Segunda, 23/11.** Chegam as despesas locais: R$ 10.000,00 (armazenagem, honorários e frete interno). Beatriz fecha o custo.

### O custo

| Item | Valor aduaneiro | II | Despesas rateadas | Custo | Custo unitário |
|---|---|---|---|---|---|
| P1 | 113.813,40 | 15.933,88 | 4.000,01 | 133.747,29 | 11.145,61 |
| P2 | 22.239,40 | 4.003,09 | 781,61 | 27.024,10 | 675,60 |
| P3 | 90.265,80 | 0,00 | 3.172,41 | 93.438,21 | 15.573,04 |
| P4 | 16.352,50 | 2.616,40 | 574,71 | 19.543,61 | 97,72 |
| P5 | 41.862,40 | 5.023,49 | 1.471,26 | 48.357,15 | 4.835,72 |
| Total | 284.533,50 | 27.576,86 | 10.000,00 | 322.110,36 | |

O rateio das despesas pelo valor aduaneiro, arredondado a centavos item a item, soma R$ 9.999,99; o centavo que falta vai para P1, o item de maior valor, pela regra escrita da empresa fictícia.

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Item do pedido sem produto do catálogo | Prontidão vermelha; pedido pode ser emitido, Duimp não | Tela de prontidão |
| P3 desativado de ofício | Aviso com os pedidos e cargas afetados; prontidão vermelha até nova versão ativa | Aviso, trilha e leitura do portal |
| P2 com fabricante desconhecido | País de origem obrigatório antes do registro | Tela de prontidão |
| P5 com saldo 6 e pedido de 10 | Prontidão vermelha; saldo comprometido visível | Tela do LPCO |
| Simulação: dois pedidos contam com o mesmo saldo de LPCO | O segundo pedido mostra saldo insuficiente | Saldo comprometido |
| Simulação: produto vai para a versão 3 com LPCO deferido para a versão 2 | Aviso de desencontro antes do registro | Tela de prontidão |
| Simulação: LPCO em exigência há 80 dias | Alerta com a contagem até 90 dias e responsável | Fila do comércio exterior |
| Registro com tempo esgotado | Consulta antes de repetir; uma só Duimp | Trilha da integração |
| Simulação: consulta de situação a cada minuto | Bloqueada pela configuração; intervalo crescente; contador abaixo do limite | Painel da TI |
| Canal amarelo em 18/11 | Aviso a quem age; situação e canal com data da mudança | Processo e trilha |
| Simulação: consulta traz situação mais antiga que a notificação | Situação mais recente mantida | Trilha |
| Simulação: certificado de quem registra vence em 15 dias | Aviso à TI e ao comércio exterior | Painel de certificados |
| Nota de entrada | Valores da Duimp, item por item, sem redigitação | Nota e trilha |
| Rateio de R$ 10.000,00 | Soma 10.000,00; centavo residual em P1 | Relatório de custo |
| Custo total | 322.110,36 = valor aduaneiro + II + despesas | Relatório de custo |
| Simulação: retificação pós-desembaraço que muda o II de P2 | Tarefa de revisão do custo; versão anterior guardada | Tarefa e trilha |
| Simulação: pagamento lido com tipo de tributo novo (CBS) | Lido sem erro; vai para a regra que o fiscal cadastrar | Log da integração |
| Simulação: Clara tenta alterar o valor do II lido da Duimp | Negado | Trilha |

*Fim do exemplo fictício. Empresa, pessoas, fornecedores, pedido, produtos, LPCO, datas, valores, taxa de câmbio e alíquotas são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo não são orientação aduaneira, tributária ou contábil nem comportamento padrão de software.*

Antes de aceitar, copie para o ambiente de teste duas ou três importações reais recentes e refaça cada uma pelo sistema, do pedido à nota de entrada, comparando com o que foi registrado no portal e com o custo que a controladoria fechou. Cada item sem produto do catálogo, produto desativado que ninguém viu, LPCO sem saldo descoberto tarde, consulta que esbarrou no limite, valor redigitado e retificação que não reabriu o custo é um requisito. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é a Duimp?

É a Declaração Única de Importação, registrada no Portal Único Siscomex, que substitui a DI e a DSI no despacho de importação. Os itens vêm do catálogo de produtos da empresa no portal, a anuência dos órgãos passa pelo LPCO e o canal de conferência é único para a Receita e os anuentes.

### A DI ainda pode ser usada em dezembro de 2026?

Segundo o cronograma oficial, atualizado em 01/12/2026, o desligamento final da DI e da DSI-Eletrônica foi marcado para 10/12/2026; depois disso, a exceção é a DI já registrada e em curso de despacho. LI não vinculada a uma DI até essa data não pode mais ser usada. Em 10/12/2026, o Siscomex publicou o comunicado de importação nº 113/2026, cujo resumo é "Comunica o desligamento da DI, DSI e Visão Integrada". Situações especiais devem ser conferidas no cronograma e com o despachante.

### O que é o catálogo de produtos do Portal Único?

É o cadastro dos produtos que a empresa importa, mantido no portal por CNPJ raiz, com código, versão, NCM, atributos e fabricante. A Duimp exige que cada item corresponda a um produto do catálogo e grava a versão vigente no registro.

### O que é LPCO?

É o documento eletrônico de licenças, permissões, certificados e outros documentos dos órgãos anuentes. Quando o item exige anuência, o LPCO precisa estar deferido, dentro da validade, ligado ao mesmo produto e versão e com saldo para entrar na Duimp.

### O sistema precisa se integrar por API ao Portal Único?

Não necessariamente. O despachante pode registrar no sistema dele ou no portal. O que o sistema da empresa precisa é ter os dados conferidos antes do registro e o resultado depois (situação, canal, versões, tributos). A integração por API é uma forma de fazer isso sem digitação; ela exige certificado ICP-Brasil, respeito aos limites de acesso e testes a cada release.

Para transformar a planilha de importação em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) a planilha de dois ou três processos recentes, a lista de produtos do catálogo com seus códigos internos, os LPCOs em uso e o último processo em que uma carga parou por cadastro, licença ou custo que não fechou.

*Fontes consultadas em 16 de dezembro de 2026: Siscomex, cronograma de desligamento da DI e da DSI (atualizado em 01/12/2026, versão 32) e tabela em PDF da mesma página (sem data); Siscomex, comunicados de importação nº 018/2026 (15/03/2026), nº 020/2026 (20/03/2026), nº 033/2026 (28/04/2026) e nº 092/2026 (27/08/2026), e lista de comunicados com os títulos dos nº 113/2026 e nº 114/2026 (10/12/2026); Receita Federal, manual de importação: "Migração da DI para Duimp" (atualizada em 10/08/2026), "Elaboração da Duimp" (06/11/2026), "Consultar Duimp" (07/04/2026) e "Gerenciamento de riscos" (21/10/2026); MDIC, notícia de 26/11/2026; Serpro, notícia de 09/12/2026; Siscomex, manual do importador, operador estrangeiro, catálogo de produtos e Classif, versão 17 (manual de 02/07/2026); Siscomex, perguntas e respostas do catálogo de produtos (outubro de 2024); Siscomex, atributos do Novo Processo de Importação (página atualizada em 15/04/2025; arquivos com data de 31/07/2026); Siscomex, manual do módulo TA/LPCO na importação, v12 (23/07/2026); DFPC, Informativo nº 001/2026 (31/03/2026); Portal Único, documentação da API, introdução e limites de acesso (sem data); Siscomex, manual da release Canoas (produção prevista para 06/12/2026); Receita Federal e CGIBS, Ato Técnico Conjunto nº 11/2026 (10/11/2026). Não lidos: o texto oficial da Portaria Coana nº 165/2024 e da IN SRF nº 680/2006; a especificação Swagger das APIs da Duimp, do catálogo e do LPCO; os valores numéricos dos limites de acesso por serviço; o leiaute de atributos da Duimp 77.0.0; a nota técnica da NF-e sobre a referência à Duimp; o texto integral dos comunicados nº 113/2026 e nº 114/2026; a confirmação, depois de 06/12/2026, de que a release Canoas entrou em produção como previsto.*
