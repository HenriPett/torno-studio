---
content_id: torno-artigo-pt-20261225-edi-automotivo
intent_id: buyer-automotive-edi-delivery-schedule-asn-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'EDI automotivo: programação de entregas, firme e previsto, acumulado, material em trânsito, substituição do programa, reset, ASN, etiqueta, nota, confirmação, reenvio, contingência e critérios de aceite'
h1: 'EDI automotivo: o que exigir do sistema e como testar antes de aceitar'
seo_title: 'EDI automotivo: o que exigir e testar no sistema | Torno'
seo_description: 'EDI automotivo no ERP: como tratar programação de entregas, acumulado, material em trânsito, ASN, erros e contingência, e o que testar antes do aceite.'
summary: 'Roteiro para logística, PCP, comercial e TI de fornecedores de autopeças definirem o EDI integrado ao ERP antes de contratar ou aceitar: mensagem e versão por cliente, firme e previsto, acumulado e nota em trânsito, programa novo, reset, ASN, etiqueta e nota, confirmação e reenvio, contingência e testes com resultado esperado.'
primary_question: 'O que o EDI automotivo integrado ao ERP precisa fazer, e como testá-lo antes de aceitar?'
proposed_path: /blog/edi-automotivo-programacao-entregas-sistema-aceite/
canonical_url: https://tornostudio.com/blog/edi-automotivo-programacao-entregas-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: Logística, PCP, comercial e TI de fornecedores de autopeças que contratam, configuram ou aceitam EDI integrado ao ERP.
buyer_stage: Especificação, contratação e aceite da integração EDI com montadoras e sistemistas.
scope: 'Mensagens RND, EDIFACT, VDA e X12; faixas firme, material e previsto; acumulado recebido e embarcado; nota em trânsito; substituição e alteração do programa; reset; ASN, etiqueta e nota; confirmação, erro e reenvio; contingência; contratação; exemplo fictício; aceite; planilha, portal, produto pronto ou sob medida.'
not_scope: 'Leiaute campo a campo das mensagens; versão ou formato usado hoje por cada montadora no Brasil; parecer fiscal ou contratual; prazos e multas de montadora brasileira; escolha ou comparação de software.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-25T21:13:52Z'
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
  - path: https://tornostudio.com/blog/estrutura-produto-bom-sistema-aceite/
    reason: 'Trata código, revisão e estrutura do produto; aqui a ligação entre o código do cliente e o interno.'
  - path: https://tornostudio.com/blog/mrp-calculo-necessidade-materiais-sistema-aceite/
    reason: 'Trata o cálculo de materiais; aqui o programa do cliente que alimenta a necessidade.'
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: 'Trata a mensagem repetida em qualquer integração; aqui o programa e o ASN reenviados.'
  - path: https://tornostudio.com/blog/integracao-eventos-fora-ordem/
    reason: 'Trata a ordem de chegada; aqui a versão antiga do programa que chega depois da nova.'
  - path: https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/
    reason: 'Trata a conferência física; aqui o aviso e a etiqueta que saem dela.'
  - path: https://tornostudio.com/blog/agendamento-docas-recebimento-sistema-aceite/
    reason: 'Trata o aviso de embarque pelo lado de quem recebe; aqui o lado de quem expede.'
  - path: https://tornostudio.com/blog/controle-paletes-vale-palete-saldo-sistema-aceite/
    reason: 'Trata o saldo de embalagem retornável; aqui a embalagem identificada no ASN.'
  - path: https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/
    reason: 'Trata as mudanças fiscais da NF-e; aqui a nota como chave de conciliação do programa.'
  - path: https://tornostudio.com/blog/otif-calculo-entregas-prazo-completas-sistema-aceite/
    reason: 'Trata o indicador de entrega; aqui os dados do embarque que explicam a diferença para o cliente.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar programas e embarques recentes em regras e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'O módulo Anfavea-RND do catálogo lista 001 V10 (programação de entregas), 004 em versões de V15 a V23, sem V16 (aviso de embarque), 006 (resposta da programação), 012 (programação diária), 013 (protocolo de recebimento de arquivo), 016 (cancelamento de aviso de embarques) e 019 (confirmação de recebimento de material).'
    reference: 'https://www.gefeg.com/wp-content/uploads/2023/07/Standards-Automotive-datapackages-GEFEG.pdf'
    entity: 'GEFEG, catálogo Standards Automotive datapackages'
    source_date: '2023-07'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Catálogo de fornecedor de ferramentas EDI, não da Anfavea. Prova existência e nome das mensagens, não quais montadoras as usam hoje.'
  - classification: FATO
    claim: 'O layout da transação 001, versão 10, traz programa atual e anterior, última nota com número, série e data, acumulado entregue ou embarcado e necessidade acumulada, além de códigos para firme, aquisição de material e previsto.'
    reference: 'https://www.edi.volvogroup.com/content/dam/volvo-group/markets/edi/specifications-and-guidelines/delivery-schedule-and-mrl/anfavea-layout-itp001-v10.pdf'
    entity: 'Volvo Group, layout Anfavea/Sindipeças da transação 001'
    source_date: '2008-04-09'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Cópia publicada pela Volvo. O texto usa ITP e 001, não RND 001; a ligação vem do catálogo da GEFEG e do mapa RND do subset DELFOR.'
  - classification: FATO
    claim: 'A Volvo lista o layout entre versões antigas de mensagens e informa que as especificações RND servem só ao fornecimento doméstico brasileiro.'
    reference: 'https://www.edi.volvogroup.com/en-en/specifications-and-guidelines/old-message-versions.html'
    entity: 'Volvo Group, página de versões antigas de mensagens'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Página sem data verificada. Regra de um cliente; não descreve o uso por outras montadoras.'
  - classification: FATO
    claim: 'O subset DELFOR com mapa RND distingue acumulado embarcado pelo fornecedor, recebido até a emissão do programa e planejado até uma data; também separa status firme e planejado.'
    reference: 'https://www.edi.volvogroup.com/content/dam/volvo-group/markets/edi/specifications-and-guidelines/delivery-schedule-and-mrl/anfavea-edifact-delfor-v101-with-rnd-map.pdf'
    entity: 'Anfavea/Sindipeças, subset DELFOR v1.01, cópia da Volvo Group'
    source_date: '2003-06-27'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Documento antigo; o uso atual não foi verificado.'
  - classification: FATO
    claim: 'A lista da VDA aponta a 4984 como substituta da 4905 (programa), a 4985 para JIT, a 4987 no lugar da 4913 (aviso) e a 4994 no lugar da etiqueta 4902, que ainda é usada na operação.'
    reference: 'https://vda.de/dam/jcr:0f97444c-dc98-4216-8b5d-51ff7a3e9258/ListeDer%20EmpfehlungenEDIundWarenbegleitendePapiere-2024-08.pdf'
    entity: 'VDA, lista de recomendações EDI'
    source_date: '2024-08'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Lista de agosto de 2024; versões posteriores das recomendações não foram verificadas.'
  - classification: FATO
    claim: 'Nomes oficiais no diretório D.01A: DELFOR (programa de entregas), DELJIT (entrega just in time), DESADV (aviso de despacho) e APERAK (erro de aplicação e confirmação).'
    reference: 'https://digitallibrary.un.org/record/433163/files/%5EE_ECE_%5ETRADE_CEFACT_2001_33-EN.pdf'
    entity: 'UN/CEFACT, diretório D.01A'
    source_date: '2001-02-14'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Usado só para os nomes das mensagens.'
  - classification: FATO
    claim: 'No documento da Hyundai Alabama, a 862 traz o firme e a 830 traz previsão, que não serve para embarcar nem faturar; o ASN sai quando o caminhão sai; a 997 acusa e a 824 informa erro de conteúdo e aceite ou rejeição.'
    reference: 'https://docs.infor.com/autorelease/current/en-us/useradminlist/Hyundai%20Motor%20Manufacturing%20-%20HI_6712.pdf'
    entity: 'Infor, documentação da Hyundai Motor Manufacturing Alabama (HI 6712)'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Regra de um cliente, nos Estados Unidos. Documento sem data verificada.'
  - classification: FATO
    claim: 'A 997 confirma o recebimento e que a transação é utilizável.'
    reference: 'https://x12.org/flow/supply-chain'
    entity: 'X12, fluxo da cadeia de suprimentos'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Página sem data verificada; não descreve a 830 nem a 862.'
  - classification: FATO
    claim: 'O OFTP2 é protocolo de transporte de arquivo; a EERP informa a entrega do arquivo ao destino final e a NERP informa que ele não pôde ser entregue ou processado.'
    reference: 'https://www.rfc-editor.org/rfc/rfc5024.html'
    entity: 'IETF, RFC 5024'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. A conclusão de que a EERP não prova o aceite do conteúdo pelo ERP é interpretação do artigo.'
  - classification: FATO
    claim: 'Na Forvia, o programa cancela e substitui o anterior e distingue firme, fabricação e material, material e previsão; a data de início do acumulado vem após o reset, que pode ocorrer no fim do ano fiscal, conforme a entidade; no processo LISA, os campos de acumulado não são enviados.'
    reference: 'https://forvia.com/sites/default/files/2025-01/Faurecia%20EDI%20Guideline%20DELFOR%20D96A%20V3R1%20New.pdf'
    entity: 'Forvia/Faurecia, guia DELFOR D96A v3.1'
    source_date: '2022-03-23'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Regra de um cliente.'
  - classification: FATO
    claim: 'Na Dräxlmaier, o recebido conta desde data de reset acordada entre as partes, mas o campo de data inicial traz sempre 2005-01-01; a liberação diária substitui os itens aplicáveis.'
    reference: 'https://www.draexlmaier.com/fileadmin/Supplier/Dokumente/Datenaustausch/Draexlmaier_Implementation_Guidelines_for_DELFOR_D97.A_v1.8.3.pdf'
    entity: 'Dräxlmaier, guia DELFOR D97.A v1.8.3'
    source_date: '2016-01-12'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Regra de um cliente, em guia de 2016.'
  - classification: FATO
    claim: 'Na Cummins, o acumulado é o total recebido pelo cliente e zera em 31/12, com exceções; a orientação é não usar o acumulado para decidir o embarque e, se aparecer atraso, conciliar com o que está em trânsito antes de embarcar.'
    reference: 'https://supplier-stg.cummins.com/sites/supplier-portal/files/SiteCollectionDocuments/Cummins_Cumulative_Quantities_Instructions.doc'
    entity: 'Cummins, instruções de quantidades acumuladas'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Regra de um cliente. Documento lido no host supplier-stg, que parece ser ambiente de homologação; sem data e sem URL de produção confirmada.'
  - classification: FATO
    claim: 'Na Cummins, o tipo Replace apaga o programa anterior e carrega o novo, sem envio de quantidade zero; o Change altera só a peça; APERAK de ASN significa DESADV não recebido e pede resposta imediata, sem necessidade de mudar o ID do embarque, salvo erro de ID duplicado.'
    reference: 'https://supplier-prod.cummins.com/edi-faqs'
    entity: 'Cummins, perguntas frequentes de EDI'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Regra de um cliente. Página sem data verificada.'
  - classification: FATO
    claim: 'Na Adient, o ASN deve ser recebido em até uma hora da saída, com possível cobrança por atraso ou erro; os acumulados são conciliados a cada programa; o reset pode ser anual, com aviso; a autorização da liberação representa compromisso financeiro com o material liberado; e todo fornecedor precisa de plano de contingência para o EDI.'
    reference: 'https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf'
    entity: 'Adient, Supply Chain Manual, rev. 10.0'
    source_date: '2023-04-01'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Regra de um cliente. Manual global; o prazo não foi confirmado para plantas no Brasil.'
  - classification: FATO
    claim: 'Manual de produto: o Infor LN separa acumulado enviado, recebido e faturado e gera disputa quando recebido e expedido diferem na aprovação da programação.'
    reference: 'https://docs.infor.com/ln/10.5/pt-br/lnolh/docs/ln_10.5_crossautug__pt-br.pdf'
    entity: 'Infor, guia automotivo do LN 10.5 em português'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Afirmação de fornecedor de software. Lido parcialmente, sem data verificada; nenhuma função foi testada.'
  - classification: FATO
    claim: 'Manual de produto: a rotina de importação do layout Anfavea, em boletim de 2015, considera a quantidade do último item quando há o mesmo produto com a mesma data de entrega; os campos de última nota e de acumulados aparecem como N/A na coluna de destino.'
    reference: 'https://tdn.totvs.com.br/download/attachments/184781463/MOV_BT_Importacao_LayoutAnfavea.pdf?api=v2'
    entity: 'TOTVS, boletim técnico de importação do layout Anfavea'
    source_date: '2015-02-04'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Afirmação de fornecedor de software, em versão antiga. Não descreve o comportamento do produto atual.'
  - classification: FATO
    claim: 'Na MAHLE, o ASN deve sair em até 30 minutos após a saída da mercadoria, trazer a identificação das unidades de manuseio, bater com a etiqueta e usar identificador igual ao número do documento de entrega, único em 12 meses; em falha, aciona-se o controlador de MRP da planta.'
    reference: 'https://br.mahle.com/media/global/purchasing/guidelines-&-documents/global-logistics/mahle-advance-shipping-notice-asn-guideline.pdf'
    entity: 'MAHLE, ASN Guideline v1.0'
    source_date: '2025-01'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Regra de um cliente. O guia não menciona Brasil nem NF-e.'
  - classification: FATO
    claim: 'No perfil Odette da etiqueta GTL, quem expede atribui o identificador único da embalagem, a etiqueta e o DESADV partem da mesma base e o identificador aparece no aviso.'
    reference: 'https://www.odette.org/uploads/resources/document/LL08_GTL-Odette-Profile_v2.3-2025.pdf'
    entity: 'Odette, LL08, GTL v2.3'
    source_date: '2025-05'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Versão 2.3 de dezembro de 2024, corrigida em maio de 2025. O uso pelo seu cliente depende do manual dele.'
  - classification: FATO
    claim: 'A mensagem CONTRL informa o resultado no nível da sintaxe do intercâmbio, não do conteúdo de negócio.'
    reference: 'https://gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/contrl/intro.htm'
    entity: 'GS1, EANCOM 2002 S3, CONTRL'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Perfil GS1, não automotivo; usado como conceito geral. Página sem data verificada.'
  - classification: FATO
    claim: 'A mensagem APERAK deve ser gerada pela aplicação, não pelo tradutor EDI, e não serve para acusar o recebimento do intercâmbio.'
    reference: 'https://gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/aperak/intro.htm'
    entity: 'GS1, EANCOM 2002 S3, APERAK'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Perfil GS1, não automotivo; usado como conceito geral. Página sem data verificada.'
  - classification: FATO
    claim: 'A NF-e continua em mudança, com lotes de alterações previstos para produção em 22/03/2027 e 26/04/2027.'
    reference: 'https://www.cgibs.gov.br/upload/arquivos/202612/18063654-acesse-a-nt-2025-002-v1-61-rtc-nf-e-ibs-cbs-is-atc-16-cgibs-e-rfb-1.pdf'
    entity: 'CGIBS e Receita Federal, NT 2025.002 v1.61'
    source_date: '2026-12'
    checked_at: '2026-12-25T21:15:00Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Datas de lotes da versão 1.60, citadas na 1.61. O conteúdo das mudanças não é tratado no artigo.'
  - classification: HIPÓTESE
    claim: 'A Fornecedor Exemplo Ltda., a Montadora Exemplo, o suporte SP-40, os programas V1 e V2, as notas 4101 a 4104, as quantidades, as datas e os testes são modelo editorial.'
    reference: 'Modelo editorial; contas conferidas em Python em 25/12/2026. Embarcado: 48.000 + 600 + 400 = 49.000. Em trânsito: 49.000 − 48.600 = 400. V1 acumulada: 48.600, 49.400, 50.000 e 50.800. V2 acumulada: 49.600, 50.200, 50.800 e 51.600. A embarcar: 49.600 − 49.000 = 600 em 09/03; depois 600, 600 e 800. Erro sem trânsito: 1.000, com sobra de 400. Erro de soma: 800 + 1.000 = 1.800. Divergência: 48.600 + 380 = 48.980; 49.000 − 48.980 = 20. Reset: 49.000 − 48.600 = 400 embarcadas; 1.000 − 400 = 600.'
    entity: 'Torno'
    limit: 'Não representam cliente, produto, sistema entregue nem resultado real. A fórmula do saldo vale para as premissas do exemplo e não substitui o manual do cliente.'
---

*Leitura estimada: 14 minutos.*

**O EDI automotivo integrado ao ERP precisa fazer quatro coisas: ler o programa de entregas de cada cliente pela regra daquele cliente, descontar o que já saiu e ainda não foi contado, enviar o aviso de embarque igual à carga e à nota, e mostrar quando uma mensagem foi recusada.**

**Antes do aceite, peça três provas:** um programa novo que substitui o anterior sem somar, uma nota em trânsito que não vira embarque repetido e um aviso rejeitado que aparece para alguém ainda dentro do prazo.

EDI é a troca eletrônica de dados entre empresas, em formato combinado; ERP é o sistema de gestão. Este roteiro serve para logística, PCP (planejamento e controle da produção), comercial e TI de autopeças. O que é sugestão minha aparece como "recomendo". Regra citada de Cummins, MAHLE, Adient ou outra empresa vale para aquele cliente, não para o setor. A empresa e os números do exemplo são inventados.

## RND, EDIFACT, VDA ou X12: qual mensagem e qual versão

O escopo começa com o nome da mensagem, a versão e a planta do cliente.

RND é a família de mensagens ligada à Anfavea, usada no fornecimento dentro do Brasil. EDIFACT é o padrão das Nações Unidas. VDA é a associação alemã da indústria automotiva, e X12 é o padrão americano.

| Função | RND | EDIFACT | VDA | X12 |
|---|---|---|---|---|
| Programa de entregas | 001 | DELFOR | 4984 | 830 |
| Chamada de curto prazo | 012 | DELJIT | 4985 | 862 |
| Aviso de embarque (ASN) | 004 | DESADV | 4987 | 856 |
| Retorno sobre a mensagem | 006 e 013 | CONTRL e APERAK | Ver manual do cliente | 997 e 824 |

Os nomes da coluna RND vêm do [catálogo da GEFEG](https://www.gefeg.com/wp-content/uploads/2023/07/Standards-Automotive-datapackages-GEFEG.pdf), que vende ferramentas de EDI. Os de EDIFACT estão no [diretório da UN/CEFACT](https://digitallibrary.un.org/record/433163/files/%5EE_ECE_%5ETRADE_CEFACT_2001_33-EN.pdf), e os da VDA, na [lista de agosto de 2024](https://vda.de/dam/jcr:0f97444c-dc98-4216-8b5d-51ff7a3e9258/ListeDer%20EmpfehlungenEDIundWarenbegleitendePapiere-2024-08.pdf). Os códigos X12 aparecem em manuais de clientes como a [Adient](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf) e a [Hyundai Alabama](https://docs.infor.com/autorelease/current/en-us/useradminlist/Hyundai%20Motor%20Manufacturing%20-%20HI_6712.pdf). As linhas só aproximam funções. Pergunte:

- **Qual versão?** O catálogo da GEFEG lista oito versões do RND 004, entre a 15 e a 23.
- **O formato antigo ainda está em uso?** A VDA substituiu a etiqueta 4902 pela 4994, mas registra que [a antiga continua na operação](https://vda.de/dam/jcr:0f97444c-dc98-4216-8b5d-51ff7a3e9258/ListeDer%20EmpfehlungenEDIundWarenbegleitendePapiere-2024-08.pdf). A Volvo mantém o layout da Anfavea em uma página de [versões antigas](https://www.edi.volvogroup.com/en-en/specifications-and-guidelines/old-message-versions.html) e informa que o RND atende só ao fornecimento doméstico brasileiro.

Não confirmei qual formato cada montadora usa hoje no Brasil. Peça o manual vigente a cada cliente e planta.

O arquivo traz o código de peça do cliente, e a fábrica usa o interno. Recomendo que a ligação entre os dois tenha revisão e vigência, como na [estrutura de produto](https://tornostudio.com/blog/estrutura-produto-bom-sistema-aceite/). Peça sem ligação fica pendente, com dono, e não derruba o resto do arquivo.

## Firme, material e previsto: o que cada faixa autoriza

No [layout 001 publicado pela Volvo](https://www.edi.volvogroup.com/content/dam/volvo-group/markets/edi/specifications-and-guidelines/delivery-schedule-and-mrl/anfavea-layout-itp001-v10.pdf), há códigos distintos para firme, aquisição de material e previsto. O [guia da Forvia](https://forvia.com/sites/default/files/2025-01/Faurecia%20EDI%20Guideline%20DELFOR%20D96A%20V3R1%20New.pdf) separa quatro faixas: firme, fabricação e material, só material, e previsão.

| Faixa | Uso típico | O que perguntar ao cliente |
|---|---|---|
| Firme | Produzir e embarcar | Quantos dias o firme cobre? Pode mudar? |
| Fabricação e material | Produzir, sem embarcar ainda | Quem paga se a peça não for chamada? |
| Material | Comprar matéria-prima | Qual quantidade está coberta? |
| Previsto | Planejar capacidade | Há algum compromisso? |

O efeito financeiro depende do contrato. No [manual da Adient](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf), a autorização da liberação representa compromisso financeiro com o material liberado. No [documento da Hyundai Alabama](https://docs.infor.com/autorelease/current/en-us/useradminlist/Hyundai%20Motor%20Manufacturing%20-%20HI_6712.pdf), a mensagem 830 traz previsão e não serve para embarcar nem faturar; o firme vem na 862.

Recomendo gravar a faixa em cada linha e impedir que o previsto gere ordem de embarque. O firme do cliente também difere da zona firme da sua fábrica, que é uma regra interna do [cálculo de necessidade de materiais (MRP)](https://tornostudio.com/blog/mrp-calculo-necessidade-materiais-sistema-aceite/).

## O acumulado e a nota que a montadora ainda não contou

O acumulado, também chamado de CUM, é a soma das peças desde uma data de início. O [subset DELFOR da Anfavea e do Sindipeças](https://www.edi.volvogroup.com/content/dam/volvo-group/markets/edi/specifications-and-guidelines/delivery-schedule-and-mrl/anfavea-edifact-delfor-v101-with-rnd-map.pdf), de 2003, já distinguia três: embarcado pelo fornecedor, recebido até a emissão do programa e planejado até uma data.

Pergunte qual vem no arquivo e guarde o recebido do cliente e o seu embarcado em campos próprios.

### O exemplo: suporte SP-40

A **Fornecedor Exemplo Ltda.** fabrica o suporte SP-40, em embalagens de 100, para a **Montadora Exemplo**. As entregas são às terças de março de 2027. O acumulado do cliente é o **recebido**.

- **01/03, programa V1.** Recebido de 48.000, com a nota fiscal (NF) 4101 como última contada. O fornecedor também soma 48.000 embarcadas.
- **02/03.** A NF 4102 entrega 600.
- **05/03.** A NF 4103 sai com 400 e antecipa parte da entrega de 09/03. O embarcado chega a 48.000 + 600 + 400 = **49.000**.
- **05/03, programa V2, que substitui o V1.** Recebido de 48.600, com a NF 4102 como última contada.

A diferença é 49.000 − 48.600 = **400**, exatamente a NF 4103, em trânsito.

| Entrega | Faixa no V2 | V1: quantidade e acumulado | V2: quantidade e acumulado | A embarcar para a data |
|---|---|---|---|---|
| 02/03 | já entregue | 600 / 48.600 | - | - |
| 09/03 | Firme | 800 / 49.400 | 1.000 / 49.600 | **600** |
| 16/03 | Firme | 600 / 50.000 | 600 / 50.200 | 600 |
| 23/03 | Material | 800 / 50.800 | 600 / 50.800 | 600 |
| 30/03 | Previsto | - | 800 / 51.600 | 800 |

A última coluna supõe que o saldo anterior já embarcou. Em material e previsto, ela é só planejamento.

A conta, neste exemplo, é:

```text
a embarcar até a data = máximo entre 0 e (necessário acumulado − embarcado acumulado)
09/03: 49.600 − 49.000 = 600
```

![Exemplo fictício, intitulado Pedido de 1.000, embarque de 600. Régua vertical do acumulado do suporte SP-40, graduada de 48.000 a 49.800 peças, com três marcas. Em 48.600, recebido pela montadora, última nota contada 4102. Em 49.000, embarcado pelo fornecedor, que inclui a NF 4103: um caminhão entre as duas marcas leva 400 peças em trânsito. Em 49.600, necessário até 09/03. A chave entre 49.000 e 49.600 indica embarcar 600. Rodapé: 49.600 menos 49.000 são 600 a embarcar; sem contar o trânsito seriam 1.000, com sobra de 400.](./torno-edi-regua-acumulado.svg)

*Exemplo fictício: o que falta embarcar sai do acumulado embarcado, que já conta a nota a caminho. Ilustração original Torno Studio, 2026.*

Quando a NF 4104 sair com 600, o embarcado será 49.600, igual ao necessário para 09/03. Como a data é de entrega, desconte o tempo de transporte para achar a de saída.

Se o sistema ignorar o trânsito, embarca 1.000 e sobram **400** peças no cliente. Se somar V1 e V2, programa 1.800 para 09/03 em vez de 1.000.

O V2 antecipou 200 peças, mas o total até 23/03 continua em 50.800.

### Quando essa conta não pode ser usada

A fórmula exige a mesma base, a mesma data de início e nenhuma perda ou devolução pendente. O cliente também precisa aceitá-la.

A Cummins é um contraexemplo. Nas [instruções de quantidades acumuladas](https://supplier-stg.cummins.com/sites/supplier-portal/files/SiteCollectionDocuments/Cummins_Cumulative_Quantities_Instructions.doc), o acumulado é o que ela recebeu, e a orientação é **não usar esse número para decidir o embarque**. Se o programa mostrar atraso, o fornecedor deve primeiro conciliar com o que está em trânsito. Nesse caso, o acumulado só serve de conferência.

Há ainda programa sem acumulado, como no [processo LISA da Forvia](https://forvia.com/sites/default/files/2025-01/Faurecia%20EDI%20Guideline%20DELFOR%20D96A%20V3R1%20New.pdf). Recomendo cadastrar a regra de cálculo por cliente.

## Programa novo: substituir, alterar ou somar

O destino do programa anterior varia por cliente:

- **Cummins:** no tipo Replace, [o programa anterior é apagado e o novo é carregado](https://supplier-prod.cummins.com/edi-faqs). Como ela não envia quantidade zero, a data que sumiu do arquivo tem de sumir também no fornecedor. O tipo Change altera só a peça informada.
- **Forvia:** o programa [cancela e substitui](https://forvia.com/sites/default/files/2025-01/Faurecia%20EDI%20Guideline%20DELFOR%20D96A%20V3R1%20New.pdf) o anterior.
- **Dräxlmaier:** a liberação diária [substitui os itens aplicáveis](https://www.draexlmaier.com/fileadmin/Supplier/Dokumente/Datenaustausch/Draexlmaier_Implementation_Guidelines_for_DELFOR_D97.A_v1.8.3.pdf), não o programa inteiro.

Recomendo guardar cada versão recebida, com o arquivo original, e mostrar a diferença por peça e data.

O arquivo pode chegar repetido ou atrasado. Um V2 reenviado não deve mudar nada: veja [evento duplicado](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/). Um V1 que chega depois do V2 não pode desfazê-lo: veja [eventos fora de ordem](https://tornostudio.com/blog/integracao-eventos-fora-ordem/). O layout 001 identifica o [programa atual e o anterior](https://www.edi.volvogroup.com/content/dam/volvo-group/markets/edi/specifications-and-guidelines/delivery-schedule-and-mrl/anfavea-layout-itp001-v10.pdf), o que ajuda.

### Duas linhas para a mesma peça e data

Defina se o sistema soma ou fica com a última. Um [boletim da TOTVS de 2015](https://tdn.totvs.com.br/download/attachments/184781463/MOV_BT_Importacao_LayoutAnfavea.pdf?api=v2) sobre o layout da Anfavea adotava a última: linhas de 300, 400 e 500 resultavam em 500. A soma daria 1.200. O boletim não descreve o produto atual, mas mostra por que a regra precisa estar escrita.

## Quando o acumulado zera ou não bate

### Reset: zere uma base, preserve o trânsito

A data de recomeço também muda por cliente. A Cummins zera [em 31 de dezembro, com exceções](https://supplier-stg.cummins.com/sites/supplier-portal/files/SiteCollectionDocuments/Cummins_Cumulative_Quantities_Instructions.doc). Na Forvia, isso pode ocorrer [no fim do ano fiscal, conforme a entidade](https://forvia.com/sites/default/files/2025-01/Faurecia%20EDI%20Guideline%20DELFOR%20D96A%20V3R1%20New.pdf). Na Adient, o reset [pode ser anual, com aviso](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf).

Suponha que a Montadora Exemplo zere o acumulado no V2, com 48.600 recebidas. O seu embarcado passa a ser 49.000 − 48.600 = **400**, porque a NF 4103 ainda está na estrada. O necessário para 09/03 vira 1.000, e o saldo continua em 1.000 − 400 = **600**. Se alguém zerar os dois lados, o sistema manda 1.000, com 400 a mais.

Campo preenchido também pode enganar. A Dräxlmaier combina a data de reset com cada fornecedor, mas o campo de data inicial [traz sempre 2005-01-01](https://www.draexlmaier.com/fileadmin/Supplier/Dokumente/Datenaustausch/Draexlmaier_Implementation_Guidelines_for_DELFOR_D97.A_v1.8.3.pdf).

### Divergência que o trânsito não explica

Imagine que o programa seguinte conte a NF 4103 com 380 peças. O recebido vai a 48.600 + 380 = 48.980. Até essa nota, o fornecedor embarcou 49.000. Faltam **20**, e nenhum caminhão as explica.

Recomendo abrir uma pendência com nota, quantidade, prova de entrega e responsável. O sistema não deve ajustar o embarcado sozinho para as contas fecharem.

A Adient pede que o fornecedor [concilie os acumulados a cada programa recebido](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf).

## ASN: o aviso acompanha o caminhão, a etiqueta e a nota

ASN é o aviso de embarque: diz ao cliente o que saiu, em quais embalagens e quando deve chegar. O uso dele por quem recebe está em [agendamento de docas](https://tornostudio.com/blog/agendamento-docas-recebimento-sistema-aceite/).

Cada cliente define o prazo:

| Cliente | Quando o ASN deve sair ou chegar |
|---|---|
| [MAHLE](https://br.mahle.com/media/global/purchasing/guidelines-&-documents/global-logistics/mahle-advance-shipping-notice-asn-guideline.pdf) | Até 30 minutos depois de a mercadoria deixar a doca |
| [Adient](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf) | Recebido em até 1 hora após a saída |
| [Hyundai Alabama](https://docs.infor.com/autorelease/current/en-us/useradminlist/Hyundai%20Motor%20Manufacturing%20-%20HI_6712.pdf) | Quando o caminhão sai |

Atraso ou erro pode gerar cobrança na Adient, e a MAHLE prevê repassar custos extras. Não encontrei prazo público de montadora no Brasil; obtenha o seu por escrito e configure o alarme antes dele.

### Os três documentos contam a mesma carga

No embarque da NF 4103, a etiqueta, o ASN e a nota precisam concordar: peça SP-40, 400 unidades, 4 embalagens de 100. Cada embalagem tem um identificador próprio, e os quatro aparecem no aviso.

![Exemplo fictício do embarque de 05/03/2027, intitulado Um embarque, três documentos. Um palete leva 4 embalagens do SP-40 com 100 peças cada, de IDs V-701 a V-704. Abaixo, quatro etiquetas com código de barras desenhado, cada uma com SP-40, NF 4103, 100 peças e um ID. Depois, o ASN e a NF 4103 lado a lado. Precisa bater, com marcadores numerados: 1, a peça SP-40; 2, a quantidade de 400 peças; 3, o número da nota 4103; 4, os IDs das embalagens, que aparecem na etiqueta e no ASN, não na nota.](./torno-edi-mesmo-embarque-tres-documentos.svg)

*Exemplo fictício: leia a etiqueta e procure o mesmo ID no ASN antes de o caminhão sair. Ilustração original Torno Studio, 2026.*

No [perfil Odette da etiqueta GTL](https://www.odette.org/uploads/resources/document/LL08_GTL-Odette-Profile_v2.3-2025.pdf), quem expede atribui o identificador, e etiqueta e aviso saem da mesma base de dados. A [MAHLE](https://br.mahle.com/media/global/purchasing/guidelines-&-documents/global-logistics/mahle-advance-shipping-notice-asn-guideline.pdf) exige que o ASN bata com a etiqueta e que o número do ASN seja igual ao do documento de entrega, sem repetição em 12 meses.

Recomendo gerar o aviso a partir da [conferência de expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/), com o que foi lido, nunca com o que estava planejado. Se a embalagem é retornável, o mesmo movimento alimenta o [saldo de paletes](https://tornostudio.com/blog/controle-paletes-vale-palete-saldo-sistema-aceite/).

### O ASN não substitui a nota fiscal

O ASN é uma mensagem logística; a NF-e é o documento fiscal. Os dois se encontram na conciliação: o layout 001 devolve [número, série e data da última nota considerada](https://www.edi.volvogroup.com/content/dam/volvo-group/markets/edi/specifications-and-guidelines/delivery-schedule-and-mrl/anfavea-layout-itp001-v10.pdf). Guarde esses três dados no embarque.

A NF-e segue em mudança, com [novos lotes de alterações previstos para março e abril de 2027](https://www.cgibs.gov.br/upload/arquivos/202612/18063654-acesse-a-nt-2025-002-v1-61-rtc-nf-e-ibs-cbs-is-atc-16-cgibs-e-rfb-1.pdf). Repita os testes da nota e do aviso após cada atualização; o tema está em [IBS e CBS na NF-e](https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/).

Se a nota for cancelada depois do ASN, o cliente continua esperando a carga. O catálogo da GEFEG lista um [RND 016 para cancelar aviso de embarque](https://www.gefeg.com/wp-content/uploads/2023/07/Standards-Automotive-datapackages-GEFEG.pdf); confirme se o seu cliente o usa.

## Transmitido não significa aceito

Recomendo que a tela separe quatro estados:

| Estado | Quem informa | O que ainda não prova |
|---|---|---|
| Transmitida | Protocolo de transporte; no OFTP2, a confirmação EERP | Que o arquivo pôde ser lido |
| Sintaxe aceita | CONTRL ou 997 | Que peça, pedido e quantidade estão certos |
| Aplicação aceitou | APERAK ou 824 com aceite, ou retorno combinado | Que o material foi contado |
| Material contado | Última nota e acumulado do programa seguinte | Que todas as notas anteriores bateram |

![Esquema intitulado Transmitido ainda não é aceito: um caminho tracejado vai do fornecedor ao cliente passando por quatro marcos numerados, e cada um pode falhar. 1, transmitida: recibo de transporte, por exemplo o EERP do OFTP2; falha se não chegou e não há recibo. 2, sintaxe aceita: CONTRL ou 997; pode ser rejeitada por erro de formato. 3, aplicação aceitou: APERAK ou 824, quando o cliente usa; pode ser recusada por erro de conteúdo. 4, material contado: a nota aparece no programa seguinte; pode não aparecer ou vir com outra quantidade. Um passo confirmado não garante o seguinte.](./torno-edi-quatro-estados.svg)

*Cada confirmação responde a uma pergunta diferente, e o aviso só se fecha quando o material é contado. Ilustração original Torno Studio, 2026.*

O OFTP2 é um protocolo de transporte de arquivos. Sua [confirmação EERP](https://www.rfc-editor.org/rfc/rfc5024.html) informa que o arquivo chegou ao destino. A [CONTRL](https://gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/contrl/intro.htm) trata da sintaxe, e a [APERAK](https://gs1.org/sites/gs1/files/docs/eancom/ean02s3/part2/aperak/intro.htm) deve vir da aplicação, não do tradutor de EDI. As duas definições são da GS1, em perfil não automotivo; uso só o conceito. No X12, a [997](https://x12.org/flow/supply-chain) confirma que a transação chegou e é utilizável, enquanto a Hyundai Alabama usa a [824 para erro de conteúdo, aceite ou rejeição](https://docs.infor.com/autorelease/current/en-us/useradminlist/Hyundai%20Motor%20Manufacturing%20-%20HI_6712.pdf).

Pergunte quais retornos o cliente envia e o que o silêncio significa. Na Cummins, uma [APERAK sobre o ASN](https://supplier-prod.cummins.com/edi-faqs) indica que o aviso não foi recebido e pede ação imediata.

### Reenviar sem criar outro embarque

A Cummins informa que [não é preciso mudar o ID do embarque](https://supplier-prod.cummins.com/edi-faqs), salvo quando o erro for justamente ID duplicado.

Recomendo um painel com os avisos sem aceite, o tempo restante e o responsável. O histórico de tentativas e recusas também ajuda a explicar por que o [OTIF, indicador de entregas no prazo e completas](https://tornostudio.com/blog/otif-calculo-entregas-prazo-completas-sistema-aceite/), difere entre você e o cliente.

## Se o EDI cair: contingência com volta conferida

A Adient exige de todos os fornecedores um [plano de contingência para o EDI principal](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf). A MAHLE manda [acionar o controlador de MRP da planta](https://br.mahle.com/media/global/purchasing/guidelines-&-documents/global-logistics/mahle-advance-shipping-notice-asn-guideline.pdf) quando o ASN falha. Recomendo escrever cinco pontos:

1. **Gatilho.** Quantos minutos sem confirmação acionam o plano.
2. **Canal.** Contato por planta, inclusive de madrugada, e meio aceito: portal, planilha ou e-mail.
3. **Programa em uso.** Última versão válida, com hora e aviso visível de que pode estar velha.
4. **Registro.** O embarque manual entra no ERP com nota, embalagens e identificador, e soma no embarcado.
5. **Volta.** Quem confere o que o cliente já lançou antes de liberar a fila represada.

Se o ASN da NF 4104 foi informado pelo portal, recomendo que o sistema só o reenvie se o cliente pedir.

## O que pedir na contratação

Recomendo levar à proposta:

- **Clientes, plantas e mensagens**, com versão, direção e manual vigente anexado.
- **Arquivos reais anonimizados**: ao menos um programa normal, um com atraso, um que substitui outro e um retorno de erro.
- **Regra de cada cliente** para acumulado, reset, substituição, linha repetida e reenvio, com o nome de quem a confirmou.
- **Divisão de responsabilidade** entre provedor de EDI, fornecedor do ERP e sua equipe, inclusive de madrugada.
- **Mudança de versão**: quem acompanha, paga e homologa.
- **Guarda e saída**: arquivos originais, versões e retornos exportáveis sem ajuda do fornecedor.

A homologação do cliente pode provar só que a mensagem foi aceita. O embarque que o seu ERP calculou exige outro aceite.

## Testes de aceite do EDI automotivo

Rode em homologação, com o método de [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/), a partir do exemplo: V1 carregado, NFs 4102 e 4103 embarcadas e NF 4104 ainda não emitida. Do teste 2 em diante, volte sempre ao estado do fim do teste 1. Para os testes 5 e 7, inclua no arquivo ao menos mais uma peça já cadastrada. Onde o manual do seu cliente disser outra coisa, troque o resultado esperado.

| Nº | Teste | Resultado esperado |
|---|---|---|
| 1 | Carregar o V2 | 600 a embarcar para 09/03; 400 em trânsito, ligadas à NF 4103 |
| 2 | Carregar o V2 outra vez | Nada muda; repetição registrada |
| 3 | Reenviar o V1 depois do V2 | V2 continua valendo; V1 fica no histórico |
| 4 | Enviar V3 que substitui tudo e não traz 23/03 | A data some da necessidade; diferença visível |
| 5 | Enviar alteração de uma só peça | As demais peças ficam intactas |
| 6 | Mesma peça e data em linhas de 300, 400 e 500 | 500 ou 1.200, conforme a regra escrita do cliente |
| 7 | Incluir uma peça desconhecida | Ela fica pendente, com dono; as outras são processadas |
| 8 | Zerar o acumulado do cliente em 48.600, com o necessário de 09/03 em 1.000 | Embarcado em 400; saldo de 09/03 continua 600 |
| 9 | Enviar programa que conta a NF 4103 com 380 (recebido de 48.980) | Pendência de 20 peças; nenhum ajuste automático |
| 10 | Tentar embarcar a linha prevista de 30/03 | Bloqueio ou autorização registrada |
| 11 | Ler as 4 etiquetas da NF 4103 | Os mesmos 4 identificadores no ASN; 400 peças na soma das etiquetas, no aviso e na nota |
| 12 | Receber recusa do ASN; depois, nenhum retorno | Alerta antes do prazo nos dois casos; reenvio com o ID que o cliente manda |
| 13 | Emitir a NF 4104, de 600, enviar o ASN e cancelar a nota antes da saída | Cancelamento combinado é acionado; embarcado volta de 49.600 para 49.000 |
| 14 | Derrubar o EDI, embarcar a NF 4104 à mão e religar | Embarcado em 49.600, contado uma vez; nenhum aviso em dobro |

**Eu reprovaria o aceite** com programas somados sem regra, trânsito ignorado, acumulado ajustado em silêncio ou recusa de ASN que só aparece quando o cliente liga.

## Planilha/portal, produto pronto ou sob medida

**Planilha e portal** podem atender quem tem um cliente, poucas peças e poucos embarques por semana, se o cliente aceitar. O ponto fraco é a digitação dupla.

**Produto pronto** é o primeiro caminho a avaliar. O manual do [Infor LN](https://docs.infor.com/ln/10.5/pt-br/lnolh/docs/ln_10.5_crossautug__pt-br.pdf), por exemplo, descreve acumulados separados para enviado, recebido e faturado e abre disputa quando recebido e expedido diferem. O [boletim da TOTVS](https://tdn.totvs.com.br/download/attachments/184781463/MOV_BT_Importacao_LayoutAnfavea.pdf?api=v2) importa o layout da Anfavea, mas marca última nota e acumulados como “N/A” na coluna de destino: pergunte o que a versão atual faz com esses campos. Não testei os produtos. Leve os 14 testes à demonstração, com os seus arquivos.

**Sob medida** faz sentido quando o tradutor de EDI funciona, mas o cálculo do embarque, a conferência e as recusas vivem em planilhas. Recomendo manter o tradutor e construir a camada de regras por cliente, a conciliação e o painel de pendências.

## Perguntas frequentes

### O ASN substitui a NF-e?

Não. O ASN avisa o cliente sobre a carga; a NF-e é o documento fiscal, e os dois precisam concordar.

### Por que o acumulado do cliente não bate com o meu?

Primeiro procure notas em trânsito. Depois confira a data de início, o reset, as devoluções e se o cliente conta o recebido ou o embarcado. O que sobrar vira pendência, nota por nota.

### Posso produzir com base no previsto?

Depende do contrato. Verifique nele e no manual qual faixa autoriza fabricação ou compra de material.

## Próximo passo

Escolha o cliente com mais mudanças de programa e separe os dois últimos arquivos, as notas emitidas entre eles e os retornos do ASN. Refaça a conta de uma peça à mão e compare com o que o sistema mandou embarcar. Com essa diferença, a [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar as falhas em regras, integrações e testes de aceite.

*Fontes da pesquisa de 25 de dezembro de 2026, lidas em parte por cópias guardadas e com ferramenta que extrai e resume: layouts da Anfavea e do Sindipeças em cópias da Volvo; padrões e catálogos (GEFEG, UN/CEFACT, VDA, X12, RFC 5024, Odette, GS1); NT 2025.002; manuais dos clientes citados; e documentos das fornecedoras Infor e TOTVS. As instruções da Cummins sobre acumulado foram lidas em um endereço que parece ser de homologação. Não li documento publicado pela própria Anfavea nem confirmei os campos e a versão em uso do RND 004.*
