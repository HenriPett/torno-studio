---
content_id: torno-artigo-pt-20261223-eudr-rastreabilidade
intent_id: buyer-eudr-traceability-geolocation-due-diligence-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'EUDR rastreabilidade do lado do exportador: papel de cada parte, dados por lote, ponto ou polígono, GeoJSON, mistura de lotes, data de corte, bases brasileiras, versões, permissões e critérios de aceite'
h1: 'EUDR rastreabilidade: que dados guardar por lote e o que testar antes do aceite'
seo_title: 'EUDR rastreabilidade: dados por lote e testes | Torno'
seo_description: Que dados guardar por lote, quando usar ponto ou polígono, como tratar mistura de origens e o que testar no sistema antes de exportar à UE.
summary: 'Roteiro para exportação, compras, qualidade e TI: quem responde pela EUDR, dados por lote, ponto ou polígono, arquivo GeoJSON, mistura de lotes, diferença entre legal e livre de desmatamento, limites das bases brasileiras, versões, permissões e testes de aceite.'
primary_question: Que dados de rastreabilidade o exportador brasileiro precisa guardar por lote para atender o importador sob a EUDR, e que testes fazer no sistema antes do aceite?
proposed_path: /blog/eudr-rastreabilidade-geolocalizacao-exportacao-sistema-aceite/
canonical_url: https://tornostudio.com/blog/eudr-rastreabilidade-geolocalizacao-exportacao-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: Exportação, compras, qualidade e TI de indústrias e exportadores brasileiros que vendem à União Europeia produtos cobertos pela EUDR.
buyer_stage: Especificação, contratação e aceite do sistema de rastreabilidade de origem.
scope: Datas e produtos em dezembro de 2026; papéis; dados por lote; ponto e polígono; GeoJSON; data de corte e legalidade; bases brasileiras; mistura; versões; permissões; trilha; exemplo fictício; aceite.
not_scope: Parecer jurídico; classificação fiscal; avaliação de risco e DDS do importador; medição em campo; análise de imagem de satélite; escolha de software; regras próprias de transição da madeira.
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-23T15:15:19Z'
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
  - path: https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/
    reason: Trata lote, validade e recolhimento no estoque; aqui a ligação de cada entrada com o talhão.
  - path: https://tornostudio.com/blog/estrutura-produto-bom-sistema-aceite/
    reason: Trata a lista de materiais; aqui os componentes com origens diferentes em móveis e papel.
  - path: https://tornostudio.com/blog/avaliacao-fornecedores-iqf-homologacao-sistema-aceite/
    reason: Trata a situação do fornecedor; aqui a aprovação separada do talhão.
  - path: https://tornostudio.com/blog/importacao-planilhas-sistema-tratar-erros/
    reason: Trata validação e reenvio em importações; aqui os erros de coordenada e geometria.
  - path: https://tornostudio.com/blog/licencas-ambientais-condicionantes-prazos-sistema-aceite/
    reason: Trata as licenças da própria planta; aqui a legalidade da área de origem.
  - path: https://tornostudio.com/blog/anexos-sistema-envio-consulta-arquivos/
    reason: Trata envio e substituição de arquivos; aqui os relatórios das bases consultadas.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Trata a matriz geral de perfis; aqui a separação entre compras, qualidade, exportação e TI.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo do registro; aqui os eventos de origem, mistura e envio.
  - path: https://tornostudio.com/blog/arquivar-excluir-registros-sistema/
    reason: Trata arquivamento e exclusão; aqui a retenção contada da apresentação da DDS e da colocação no mercado.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios verificáveis.
  - path: https://tornostudio.com/blog/certificado-qualidade-lote-cliente-sistema-aceite/
    reason: Trata o certificado de qualidade; aqui o código de lote comum aos dois pacotes.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a rastreabilidade de origem em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: Aplicação em 30/12/2026, 30/06/2027 e 30/12/2027, conforme porte da empresa e produto.
    reference: https://green-forum.ec.europa.eu/deforestation-regulation-implementation_en
    entity: Comissão Europeia
    source_date: '2026-12-09'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Cópia de 18/12/2026. Ausência de novo adiamento é resultado de busca, coerente com o comunicado da Comissão de 21/12/2026.
  - classification: FATO
    claim: Em 21/12/2026 a Comissão reafirmou a aplicação da versão simplificada em 30/12/2026.
    reference: https://ieu-monitoring.com/editorial/simplified-eu-deforestation-regulation-to-apply-from-30-december-2026/1257093
    entity: Insight EU Monitoring, reprodução de comunicado da Comissão Europeia
    source_date: '2026-12-21'
    checked_at: '2026-12-23T15:19:00Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Mesmo fato no resumo do Daily News da Comissão de 21/12/2026, na Agence Europe de 21/12/2026 e na Eunews de 22/12/2026.
  - classification: FATO
    claim: 'Regulamento (UE) 2025/2650: impressos (ex 49) retirados da lista; data de 30/06/2027 para quem já era micro ou pequena empresa em 31/12/2024, salvo produtos do antigo regulamento da madeira.'
    reference: https://boe.es/doue/2025/2650/L00001-00019.pdf
    entity: Jornal Oficial da União Europeia, reproduzido pelo BOE
    source_date: '2025-12-23'
    checked_at: '2026-12-23T15:19:00Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Versão em espanhol.
  - classification: FATO
    claim: 'Regulamento Delegado (UE) 2026/2102: couros e peles bovinos retirados da lista; extratos de café (2101 11 00) incluídos a partir de 30/12/2027; café 0901 mantido; correias (4010) e outros artigos de borracha vulcanizada (4016) retirados.'
    reference: https://eur-lex.europa.eu/eli/reg_del/2026/2102/oj/eng/pdf
    entity: União Europeia, EUR-Lex
    source_date: '2026-09-17'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Cópia de 27/11/2026. Vigor no dia seguinte à publicação. A lista resumida de produtos do artigo não substitui a conferência por código.
  - classification: FATO
    claim: Empresas de fora da União em geral não têm obrigação direta, mas podem ser chamadas a dar informação; quem importa em livre circulação em geral é operador, e a primeira empresa da União que revende também.
    reference: https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation/traceability-and-geolocation-commodities-subject-eudr_en
    entity: Comissão Europeia
    source_date: '2026-12-09'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Cópia de 18/12/2026. A aplicação a venda com impostos pagos, estoque próprio e filial é alerta da Torno.
  - classification: FATO
    claim: 'Regulamento (UE) 2023/1115: definições de desmatamento, floresta, parcela, geolocalização e operador (art. 2); três condições (art. 3); informações do operador e guarda por cinco anos desde a colocação no mercado (art. 9); risco (arts. 10 a 13).'
    reference: https://lawplayer.com/eu/act/32023R1115
    entity: Lawplayer, reprodução não oficial
    source_date: SEM DADO
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Texto consolidado do EUR-Lex não abriu. Leitura parcial. A divisão em blocos de dados e a coluna do exportador são da Torno.
  - classification: FATO
    claim: Brasil é risco padrão, por não constar das listas de risco baixo e alto do Regulamento de Execução (UE) 2025/1093.
    reference: https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL_202501093
    entity: União Europeia, EUR-Lex
    source_date: '2025-05-22'
    checked_at: '2026-12-23T15:19:00Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Data da adoção. Cópia de 08/11/2026; confirmado na lista de países da Comissão (https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation/eudr-cooperation-and-partnerships/country-classification-list_en), cópia de 20/12/2026. Ausência de revisão em 2026 é resultado de busca.
  - classification: FATO
    claim: 'FAQ v5: ponto ou polígono abaixo de 4 ha e polígono acima; ponto único no gado; raio não aceito; balanço de massa vedado; parte não conforme separável ou lote inteiro barrado; silo desde o último esvaziamento ou, em silo contínuo por ordem de entrada, no mínimo 200% da capacidade; declaração em excesso limitada; período de colheita.'
    reference: https://transition-pathways.europa.eu/system/files/media/document/2026-08/FAQ-UPDATE-5th-Iteration-EN.pdf
    entity: Comissão Europeia
    source_date: '2026-08-21'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Cópia de 01/12/2026, truncada na resposta 3.7. Não trata expressamente da área exata de 4,00 ha; pedir polígono nesse caso é recomendação da Torno.
  - classification: FATO
    claim: 'GeoJSON: WGS 84, longitude antes da latitude, tipos aceitos, polígono fechado sem furo ou cruzamento, 25 MB por DDS, corte em 6 casas e área padrão de 4 ha para ponto.'
    reference: https://eudr.webcloud.ec.europa.eu/tracesnt/help/eudr-documentation/operator/geojson-description.html
    entity: Comissão Europeia
    source_date: '2026-08-17'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Cópia de 17/11/2026. O descritivo v1.5, mais antigo, fala em arredondar as casas; prevaleceu a ajuda mais recente.
  - classification: FATO
    claim: O nome do produtor é propriedade opcional no GeoJSON.
    reference: https://circabc.europa.eu/rest/download/adebc1da-4e60-4479-83dd-ee344607c6f9
    entity: Comissão Europeia
    source_date: '2025-05-05'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Descritivo v1.5. A leitura sobre dado pessoal é da Torno e precisa de validação jurídica.
  - classification: FATO
    claim: Existem ambientes de produção e de aceitação; o de aceitação não tem valor legal.
    reference: https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation/information-system-deforestation-regulation_en
    entity: Comissão Europeia
    source_date: '2026-12-09'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Cópia de 19/12/2026. Acesso de exportador brasileiro ao ambiente não verificado.
  - classification: FATO
    claim: Guarda da DDS pelo operador por cinco anos, contada da apresentação da declaração.
    reference: https://data.consilium.europa.eu/doc/document/PE-60-2025-INIT/en/pdf
    entity: Conselho da União Europeia
    source_date: '2025-12'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Texto PE-60-2025 da emenda que virou o Regulamento (UE) 2025/2650. Dia do documento não anotado.
  - classification: FATO
    claim: A DDS pode ser alterada ou retirada em até 72 horas após a disponibilização do número, salvo se antes disso houver aviso de fiscalização, colocação no mercado, exportação ou informação do número à aduana.
    reference: https://lawplayer.com/eu/act/32024R3084
    entity: Lawplayer, reprodução não oficial do Regulamento de Execução (UE) 2024/3084
    source_date: SEM DADO
    checked_at: '2026-12-23T15:19:00Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Art. 5. Há outra vedação para DDS já agrupada e extensão excepcional pela autoridade, não detalhadas no artigo.
  - classification: FATO
    claim: O regulamento não distingue desmatamento legal de ilegal; o CAR é autodeclaratório e sujeito a análise.
    reference: https://www.climatepolicyinitiative.org/wp-content/uploads/2023/10/Politicas-Ambientais-Brasileiras-e-o-Novo-EUDR.pdf
    entity: CPI/PUC-Rio
    source_date: '2023-10'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Anterior às emendas; a regra de corte foi mantida no texto consultado. Dia não informado.
  - classification: FATO
    claim: O CAR não é título de propriedade.
    reference: https://www.mg.gov.br/system/files/media/agricultura/documento_detalhado/2026/seloverde_mg_guia_legalidade_dd_eudr_2026-pt_1.pdf
    entity: Governo de Minas Gerais, SeloVerde MG
    source_date: '2026-06'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Guia estadual; usado só para esse ponto.
  - classification: FATO
    claim: A API do SICAR no Conecta é voltada a órgãos públicos.
    reference: https://www.gov.br/conecta/catalogo/apis/sicar-imovel
    entity: Governo Federal, Conecta
    source_date: SEM DADO
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Não exclui outros meios de consulta ao CAR.
  - classification: FATO
    claim: 'PRODES: ano de 1º de agosto a 31 de julho, 6,25 ha na floresta amazônica e área mínima mapeada de 1 ha em outros biomas, sem avaliar legalidade; Marco UE em 31/12/2020 com 0,5 ha.'
    reference: https://data.inpe.br/wp-content/uploads/sites/3/2026/03/Uso-de-dados-Prodes-para-avaliar-conformidade-ambiental.pdf
    entity: INPE
    source_date: '2026-03'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Cópia de 22/12/2026. A necessidade de comparar o Marco UE com imagens posteriores é leitura da Torno.
  - classification: FATO
    claim: 'AgroBrasil+Sustentável: adaptação lançada em 16/12/2026, bases cruzadas, relatório oficial por operação, sem substituir a diligência devida.'
    reference: https://cnnbrasil.com.br/agro/governo-adapta-plataforma-de-exportacoes-do-agro-para-atender-ue
    entity: CNN Brasil
    source_date: '2026-12-16'
    checked_at: '2026-12-23T15:15:19Z'
    limit: Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Imprensa, fonte secundária. Portaria do Ministério da Agricultura não lida.
  - classification: HIPÓTESE
    claim: A Exportadora Exemplo, os imóveis, os talhões, o lote EX-014, as quantidades, a coordenada, os testes e as regras internas são modelo editorial.
    reference: 'Modelo editorial; contas conferidas em Python em 23/12/2026: 9.000 + 6.000 + 6.600 + 2.400 = 24.000 kg = 400 sacas de 60 kg; 14,20 + 3,80 + 4,60 + 5,10 = 27,70 ha; 2.400 / 24.000 = 10%; 24.000 − 2.400 = 21.600 kg = 360 sacas; 9.000 + 6.000 = 15.000 kg; 10.000 + 14.000 = 24.000 kg; 24.000 − 23.700 − 200 = 100 kg; distância entre [-45,43; -21,55] e [-21,55; -45,43] = 3.430 km (haversine, raio de 6.371 km); 0,000001 grau de latitude = 0,11 m.'
    entity: Torno
    limit: Não representam cliente, sistema entregue nem orientação jurídica. O exemplo supõe as regras consultadas em dezembro de 2026 ainda válidas em 2027.
---

*Leitura estimada: 12 minutos.*

**A EUDR pede rastreabilidade até o talhão: para cada lote vendido à União Europeia, o importador precisa receber a localização de todas as áreas de produção, a data da colheita e provas separadas de que não houve desmatamento e de que a produção é legal.** O sistema do exportador deve ligar esses dados ao lote físico e impedir o envio quando falta uma origem ou quando uma delas foi reprovada.

EUDR é o regulamento europeu sobre produtos livres de desmatamento, o Regulamento (UE) 2023/1115. Pela [página da Comissão Europeia](https://green-forum.ec.europa.eu/deforestation-regulation-implementation_en), atualizada em 09/12/2026 e consultada em 23/12/2026, ele passa a ser aplicado em **30/12/2026** para empresas médias e grandes.

**Antes do aceite, faça três provas:** um lote com um talhão sem geometria, uma coordenada com latitude e longitude trocadas e um talhão reprovado depois da mistura.

Este artigo não é parecer jurídico nem recomenda software. As empresas, os talhões e as quantidades do exemplo são inventados.

## O que vale em dezembro de 2026

As datas dependem do produto e do porte de quem o coloca no mercado europeu, não do porte do exportador que só vende ao importador:

| Data de aplicação | Para quem |
|---|---|
| 30/12/2026 | Empresas médias e grandes; micro e pequenas que já estavam sob o antigo regulamento da madeira |
| 30/06/2027 | Demais micro e pequenas empresas |
| 30/12/2027 | Produtos acrescentados à lista em 2026 |

As três datas constam da [mesma página da Comissão](https://green-forum.ec.europa.eu/deforestation-regulation-implementation_en). Para a faixa de 30/06/2027, o [Regulamento (UE) 2025/2650](https://boe.es/doue/2025/2650/L00001-00019.pdf) exige que a empresa já fosse micro ou pequena em 31/12/2024. Em 21/12/2026, a Comissão reafirmou o início em 30/12/2026, segundo [reprodução do comunicado](https://ieu-monitoring.com/editorial/simplified-eu-deforestation-regulation-to-apply-from-30-december-2026/1257093). Na consulta de 23/12/2026, não encontrei novo adiamento aprovado. Páginas do primeiro adiamento ainda circulam, com datas superadas. Confira a página oficial antes de fechar um embarque.

A lista de produtos também mudou. O [Regulamento Delegado (UE) 2026/2102](https://eur-lex.europa.eu/eli/reg_del/2026/2102/oj/eng/pdf), publicado em 17/09/2026, traz dois efeitos importantes para o Brasil:

- **couros e peles bovinos saíram** da lista. Quem exporta só esses produtos não está mais no escopo;
- **café solúvel e outros extratos de café entram** em 30/12/2027. O café em grão, cru ou torrado, já estava.

Seguem na lista, com recortes por código, produtos de madeira, celulose, papel, móveis de madeira, café, cacau, soja, borracha, palma e carne bovina. Alguns artefatos de borracha saíram em 2026, e livros e outros impressos já tinham saído pelo [Regulamento (UE) 2025/2650](https://boe.es/doue/2025/2650/L00001-00019.pdf). A classificação fiscal decide. Recomendo que o sistema guarde a NCM, o código usado na Europa e a versão da lista aplicada em cada lote.

## Quem responde: importador e exportador

O dever de apresentar a declaração de diligência devida, a DDS, é do operador. Na venda comum, ele é o importador europeu. A [Comissão informa](https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation/traceability-and-geolocation-commodities-subject-eudr_en) que empresas de fora da União, em geral, não têm obrigação legal direta, mas podem ser chamadas a fornecer dados como o local de produção.

| Tema | Exportador brasileiro, em geral | Importador, como operador |
|---|---|---|
| Origem e geolocalização | Coleta e entrega por contrato | Reúne, confere e declara |
| Avaliação de risco | Fornece evidências | Avalia e decide |
| DDS | Não apresenta | Apresenta no sistema da União |
| Guarda por 5 anos | Exigência contratual provável | Obrigação do regulamento |

A última coluna resume os arts. 3, 4 e 9 a 12, lidos em [reprodução não oficial do regulamento](https://lawplayer.com/eu/act/32023R1115). A coluna do exportador é leitura minha.

**Há uma exceção que muda o projeto.** Quem importa em nome próprio na União, mesmo sediado fora dela, em geral é operador, segundo a mesma página da Comissão. Nesse caso, a primeira empresa estabelecida na União que revende o produto também é tratada como operadora. Venda com entrega e impostos pagos, estoque próprio na Europa e filial merecem análise jurídica antes da especificação.

O Brasil é risco padrão. O [Regulamento de Execução (UE) 2025/1093](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL_202501093) lista só os países de risco baixo e alto; quem não aparece, como o Brasil, fica no padrão. A [lista da Comissão](https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation/eudr-cooperation-and-partnerships/country-classification-list_en), em cópia de 20/12/2026, confirma. Havia revisão prevista para 2026, mas não localizei mudança publicada. Nessa condição, o importador não usa o caminho simplificado dos países de risco baixo e tende a pedir o pacote completo.

## EUDR rastreabilidade: os dados que cada lote precisa ter

O [art. 9 do regulamento](https://lawplayer.com/eu/act/32023R1115) lista o que o operador deve reunir. Traduzi essa lista em campos. A divisão em blocos é recomendação minha.

| Bloco | O que guardar |
|---|---|
| Lote e embarque | Código, produto, NCM, código europeu, quilos líquidos; na madeira, nome comum e científico |
| Origem | Fornecedor, imóvel, código do CAR, talhão, área em hectares |
| Geometria | Arquivo recebido, arquivo exportado, sistema de coordenadas, método e data da coleta |
| Produção | Data ou período da colheita |
| Genealogia | Entradas, misturas, transformações, perdas e saídas, em quilos |
| Evidências | Sem desmatamento e legalidade, em campos separados |
| Entrega | Comprador, versão do pacote, data de envio e número da DDS, quando devolvido |

**Imóvel, CAR e talhão são três coisas.** O CAR é o cadastro ambiental do imóvel rural. O regulamento define a parcela como terra dentro de um único imóvel, com condições homogêneas. Uma fazenda pode ter vários talhões, e só alguns abastecem o seu lote.

Quando a data exata da colheita não existe, a [versão 5 das perguntas frequentes da Comissão](https://transition-pathways.europa.eu/system/files/media/document/2026-08/FAQ-UPDATE-5th-Iteration-EN.pdf) admite o ano-safra ou a estação. No gado, o período vai do nascimento ao abate.

O [controle de estoque por lote](https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/) já mostra o que entrou e o que saiu. Falta ligar cada entrada ao talhão. Em móveis e papel, a ligação passa pela [estrutura do produto](https://tornostudio.com/blog/estrutura-produto-bom-sistema-aceite/): um único item pode reunir painel, lâmina e madeira serrada de origens diferentes.

O código do fornecedor, a situação e os documentos exigidos ficam na [homologação de fornecedores](https://tornostudio.com/blog/avaliacao-fornecedores-iqf-homologacao-sistema-aceite/). Mas fornecedor aprovado não significa talhão aprovado. São decisões separadas.

## Ponto ou polígono

O regulamento pede latitude e longitude com pelo menos seis casas decimais. O formato depende da área:

- **mais de 4 hectares:** polígono com o contorno do talhão;
- **menos de 4 hectares:** ponto ou polígono;
- **gado:** um ponto por estabelecimento, qualquer que seja a área.

Um ponto central com raio não substitui o polígono, segundo as [perguntas frequentes](https://transition-pathways.europa.eu/system/files/media/document/2026-08/FAQ-UPDATE-5th-Iteration-EN.pdf).

E o talhão com exatamente 4,00 hectares? O texto do regulamento exige polígono acima de 4. As perguntas frequentes oferecem o ponto para áreas abaixo de 4. Minha recomendação é pedir polígono já a partir de 4,00, porque ele é aceito nos dois casos.

![Mapa ilustrativo com o selo exemplo fictício, intitulado Ponto ou polígono: quem decide é a área do talhão. Dois imóveis separados por uma estrada. Imóvel A, com perímetro do CAR de 31,00 hectares em linha tracejada: talhão T1, de 14,20 hectares, desenhado como polígono verde, correto; talhão T2, de 3,80 hectares, marcado com um ponto verde, correto. Imóvel B, com perímetro do CAR de 24,00 hectares: talhão T3, de 4,60 hectares, marcado só com um ponto laranja, com o aviso falta o polígono; talhão T4, de 5,10 hectares, desenhado como polígono vermelho hachurado, com o aviso floresta suprimida em 2021, com licença. Legenda: menos de 4 hectares, ponto ou polígono; mais de 4 hectares, polígono; o perímetro do CAR não é o talhão.](./torno-eudr-mapa-talhoes.svg)

*Exemplo fictício: imóveis, áreas e situações inventados; regra de área do art. 2 do Regulamento (UE) 2023/1115. Ilustração original Torno Studio, 2026.*

## O arquivo GeoJSON que o importador vai enviar

GeoJSON é um formato de texto para mapas. O sistema da União aceita esse arquivo, e a [ajuda oficial](https://eudr.webcloud.ec.europa.eu/tracesnt/help/eudr-documentation/operator/geojson-description.html), atualizada em 17/08/2026, define as regras principais:

- coordenadas em WGS 84, em graus decimais. Outro sistema precisa ser convertido antes;
- **longitude primeiro, latitude depois**;
- ponto, vários pontos, polígono ou vários polígonos. Linha é recusada;
- polígono fechado, com o primeiro ponto igual ao último, sem furo e sem cruzamento;
- até 25 MB por DDS, somando todos os arquivos;
- coordenadas cortadas na sexta casa decimal ao gravar;
- campo de área em hectares para pontos. **Se ele faltar, o sistema assume 4 hectares.**

Esse último item cria um erro silencioso. Um ponto de 3,80 hectares sem a área informada entra como 4. O arquivo passa, mas a declaração fica errada.

A sexta casa vale cerca de 11 centímetros no terreno, em conta minha. O corte é pequeno, mas pode encostar dois vértices muito próximos e invalidar um polígono. Por isso, valide o arquivo **depois** de reduzir as casas, não antes.

### O erro que passa na validação simples

O costume é dizer "latitude e longitude", nessa ordem. O GeoJSON quer o contrário. Veja um ponto arbitrário na região de Varginha (MG):

- certo: `[-45.430000, -21.550000]`;
- invertido: `[-21.550000, -45.430000]`.

O segundo par cai no Atlântico Sul, a cerca de 3.430 km do primeiro. Mesmo assim, é uma coordenada possível: a latitude pode ir de −90 a 90, e −45,43 está dentro dessa faixa.

![Mapa do Atlântico Sul com o selo exemplo fictício, intitulado Coordenada invertida: o café foi parar no oceano. Grade de latitude e longitude, com o contorno simplificado do Brasil à esquerda. Marcador verde em Minas Gerais: certo, longitude −45,43 e latitude −21,55. Marcador vermelho em alto-mar, a sudeste: invertido, longitude −21,55 e latitude −45,43. Uma linha tracejada liga os dois, com a medida cerca de 3.430 km. Quadro de conferência: teste de faixa, de −90 a 90 e de −180 a 180, passa e não pega o erro; teste dentro do Brasil, reprova e pega o erro. Nota: no GeoJSON, longitude vem primeiro.](./torno-eudr-coordenada-invertida.svg)

*Exemplo fictício: ponto arbitrário, sem relação com produtor real; contorno do Brasil simplificado. Ilustração original Torno Studio, 2026.*

Isso acontece com todo o Brasil continental, porque nenhuma longitude do país passa de 90 em módulo. O teste de faixa não basta. Exija que o sistema confira se o ponto está dentro do país e do município declarado.

O lugar para barrar esses erros é a entrada do dado. As regras de retorno por linha, reenvio e correção estão em [importação de planilhas](https://tornostudio.com/blog/importacao-planilhas-sistema-tratar-erros/).

## Legal não é o mesmo que livre de desmatamento

O regulamento impõe duas condições sobre a origem, e as duas precisam ser cumpridas:

1. **Livre de desmatamento:** a área não foi desmatada depois de **31/12/2020**. Na madeira, a colheita também não pode ter causado degradação florestal depois dessa data.
2. **Legal:** a produção seguiu as leis do país de origem, como as de uso da terra, ambientais, trabalhistas e de direitos de terceiros.

Uma supressão autorizada pelo órgão ambiental em 2021 pode estar regular no Brasil e ainda reprovar o produto. O [CPI/PUC-Rio](https://www.climatepolicyinitiative.org/wp-content/uploads/2023/10/Politicas-Ambientais-Brasileiras-e-o-Novo-EUDR.pdf) explica que o regulamento não distingue desmatamento legal de ilegal.

**A palavra "desmatamento" tem definição própria.** Pelo [art. 2](https://lawplayer.com/eu/act/32023R1115), é a conversão de floresta em uso agropecuário. Floresta tem critérios de área, altura e copa. Supressão de vegetação que talvez não seja floresta pede análise técnica, não resposta automática do sistema.

Por isso, recomendo dois campos independentes, cada um com situação, evidência, data da consulta e responsável. Um único campo "ambiental OK" esconde qual condição falhou. As licenças da sua própria planta seguem outro controle, descrito em [licenças e condicionantes](https://tornostudio.com/blog/licencas-ambientais-condicionantes-prazos-sistema-aceite/).

## O que as bases brasileiras cobrem e o que não cobrem

| Base | Ajuda em quê | Não resolve |
|---|---|---|
| CAR | Identifica o imóvel e seu perímetro | É autodeclarado e sujeito a análise; não é título de propriedade nem mostra, por si, o talhão usado |
| PRODES | Mapeia desmatamento por ano | Não avalia legalidade; tem área mínima e calendário próprios |
| Marco UE, do INPE | Retrata a situação em 31/12/2020, com área mínima de 0,5 hectare | Não informa, sozinho, o que ocorreu depois |
| AgroBrasil+Sustentável | Cruza CAR, embargos, terras indígenas, unidades de conservação, bases trabalhistas e vegetação | Não substitui a diligência devida |

**CAR.** A natureza autodeclaratória está descrita pelo [CPI/PUC-Rio](https://www.climatepolicyinitiative.org/wp-content/uploads/2023/10/Politicas-Ambientais-Brasileiras-e-o-Novo-EUDR.pdf). O [guia do SeloVerde MG](https://www.mg.gov.br/system/files/media/agricultura/documento_detalhado/2026/seloverde_mg_guia_legalidade_dd_eudr_2026-pt_1.pdf) lembra que ele não prova propriedade. A [API do SICAR no Conecta](https://www.gov.br/conecta/catalogo/apis/sicar-imovel) é voltada a órgãos públicos. Se um fornecedor de software prometer consulta automática ao CAR, peça para ver por qual caminho.

**PRODES.** O [documento do INPE de março de 2026](https://data.inpe.br/wp-content/uploads/sites/3/2026/03/Uso-de-dados-Prodes-para-avaliar-conformidade-ambiental.pdf) informa que o ano vai de 1º de agosto a 31 de julho. Na floresta amazônica, o uso para conformidade começa em 6,25 hectares; em outros biomas, a área mínima mapeada é de 1 hectare. O corte europeu é 31 de dezembro. "PRODES limpo", portanto, é indício útil, não prova completa. Para a data europeia, o INPE criou a camada Marco UE. O limite que apontei na tabela é leitura minha: uma fotografia de 2020 precisa ser comparada com imagens posteriores.

**AgroBrasil+Sustentável.** Segundo a [CNN Brasil](https://cnnbrasil.com.br/agro/governo-adapta-plataforma-de-exportacoes-do-agro-para-atender-ue), o governo lançou em 16/12/2026 uma adaptação para exportação, com relatório oficial por operação. A reportagem afirma que ele não substitui as obrigações do operador europeu. É uma evidência a anexar, com data e versão. Não li a portaria do Ministério da Agricultura.

Para cada consulta, guarde base, data, versão, geometria usada e resultado. O arquivo devolvido entra como [anexo com regra de substituição](https://tornostudio.com/blog/anexos-sistema-envio-consulta-arquivos/), e não como uma imagem solta no e-mail.

## Mistura de lotes: a conta não limpa a carga

As [perguntas frequentes da Comissão](https://transition-pathways.europa.eu/system/files/media/document/2026-08/FAQ-UPDATE-5th-Iteration-EN.pdf) trazem quatro regras que decidem o desenho do estoque:

- misturar cargas conformes e rastreadas é permitido;
- misturar com origem desconhecida ou não conforme não é;
- balanço de massa, em que se vende como conforme uma quantidade equivalente, não é aceito;
- se a parte ruim puder ser identificada e separada, só ela fica de fora. Se já foi misturada, **o lote inteiro** fica não conforme.

No silo, a declaração precisa cobrir tudo o que entrou desde o último esvaziamento, não só o peso embarcado. Para silo que não é esvaziado com regularidade, o documento descreve uma alternativa: se o primeiro produto a entrar é o primeiro a sair, declaram-se as entradas anteriores até somar no mínimo 200% da capacidade. O sistema precisa, então, de um evento "silo vazio", com data, responsável e evidência.

Declarar mais talhões do que os embarcados também tem limite: vale para granel totalmente rastreado, e o operador responde por todos os declarados. Declarar uma região inteira, em geral, não é aceito.

## Exemplo fictício: 24.000 kg, quatro talhões e um reprovado

A **Exportadora Exemplo** monta o lote EX-014 com café em grão colhido entre maio e agosto de 2026. O embarque está previsto para fevereiro de 2027.

| Talhão | Área | Geometria recebida | Quantidade | Situação |
|---|---|---|---|---|
| T1 | 14,20 ha | Polígono | 9.000 kg | Completo |
| T2 | 3,80 ha | Ponto com área | 6.000 kg | Completo |
| T3 | 4,60 ha | Ponto | 6.600 kg | Pendente: falta polígono |
| T4 | 5,10 ha | Polígono | 2.400 kg | Reprovado: floresta suprimida em 2021 para plantar café, com licença |
| **Total** | **27,70 ha** | | **24.000 kg** | 400 sacas de 60 kg |

T3 e T4 impedem a liberação por motivos diferentes. **T3 tem conserto:** alguém mede o contorno e o dado fica completo. **T4 não tem:** a licença não muda a data do desmatamento.

O T4 representa 10% do peso. O que acontece depende do café físico:

- **T4 ainda separado.** Sai do lote. Restam 21.600 kg, ou 360 sacas, liberados para envio dos dados quando chegar o polígono do T3. Sem ele, só T1 e T2 estão completos: 15.000 kg.
- **T4 já misturado no silo.** Os 24.000 kg ficam bloqueados. Se o silo já abasteceu dois embarques, um de 10.000 kg e outro de 14.000 kg, os dois são alcançados.

![Diagrama em árvore com o selo exemplo fictício, intitulado A conta dá 21.600 kg nos dois casos. Só um deles pode seguir. No topo, quatro origens do lote EX-014: T1, 9.000 kg, completo; T2, 6.000 kg, completo; T3, 6.600 kg, falta polígono; T4, 2.400 kg, reprovado, em vermelho. Dois ramos descem. Ramo esquerdo, T4 separado antes da mistura: T4 fica fora, 2.400 kg; seguem 21.600 kg, depois do polígono do T3. Ramo direito, T4 já misturado no silo: 24.000 kg bloqueados; abaixo, embarque 1, 10.000 kg, bloqueado, e embarque 2, 14.000 kg, bloqueado. Faixa inferior: descontar 10% no papel não separa o café.](./torno-eudr-lote-misto.svg)

*Exemplo fictício: lote, origens e quantidades inventados; regra de mistura das perguntas frequentes da Comissão, versão 5. Ilustração original Torno Studio, 2026.*

**O erro provável é descontar 10% no sistema.** A subtração também resulta em 21.600 kg, mas o café reprovado continua espalhado na carga. O número é igual; a situação física, não. Por isso, a liberação deve exigir o registro da segregação, com local, peso e responsável, antes do evento de mistura.

## Versões, correções e permissões

Talhão muda. O produtor refaz a medição, divide uma área ou corrige um vértice. Se a correção sobrescreve o desenho antigo, você perde a prova do que enviou.

Recomendo cinco regras:

1. Geometria enviada nunca é editada. A correção cria versão nova, com motivo e autor.
2. O lote aponta para a versão usada, não para "o talhão atual".
3. O pacote enviado tem data, destinatário e uma impressão digital do arquivo, o hash. Qualquer alteração posterior aparece.
4. Uma correção lista os lotes e embarques afetados e abre tarefa para avisar o importador.
5. A lista de produtos e as regras têm início de vigência.

O número da DDS volta do importador e entra no embarque. Combine em contrato quem avisa quem quando um dado muda. A correção tem prazo curto: o importador pode alterar ou retirar a DDS em até 72 horas depois de receber o número, e perde essa opção antes disso se, por exemplo, o produto já foi colocado no mercado ou o número já foi informado à aduana. É o que diz o art. 5 do Regulamento de Execução (UE) 2024/3084, lido em [reprodução não oficial](https://lawplayer.com/eu/act/32024R3084).

Nas [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/), separe quatro papéis:

- **compras** cadastra a origem e não aprova a evidência;
- **qualidade** aprova ou reprova o talhão e não altera quilos;
- **exportação** monta e envia o pacote e não libera talhão reprovado;
- **TI** cuida da integração e não muda situação de lote.

Nome e localização de produtor pessoa física são dados pessoais, na minha leitura. O nome do produtor é opcional no arquivo, segundo o [descritivo técnico da Comissão](https://circabc.europa.eu/rest/download/adebc1da-4e60-4479-83dd-ee344607c6f9). Não envie CPF por padrão, e valide o compartilhamento com o jurídico.

A [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/) registra consulta, aprovação, reprovação, mistura, segregação e envio. O operador guarda a DDS por 5 anos a partir da apresentação, segundo o [texto da emenda de 2025](https://data.consilium.europa.eu/doc/document/PE-60-2025-INIT/en/pdf). Para as informações e provas do [art. 9](https://lawplayer.com/eu/act/32023R1115), os 5 anos contam da colocação no mercado. Você só conhece essas datas se o importador informar, e "cinco anos da nota fiscal" pode vencer antes. Defina o prazo em contrato e aplique-o também à regra de [arquivamento e exclusão](https://tornostudio.com/blog/arquivar-excluir-registros-sistema/).

## Critérios de aceite

Os testes abaixo são desenho meu, a partir das regras citadas. Não são lista oficial. Rode-os em homologação, com dados fictícios. O método está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Caso de teste | Resultado esperado | Evidência |
|---|---|---|
| Café, 3,80 ha, ponto com área | Aceita | Ficha do talhão |
| Café, 4,60 ha, só ponto | Fica pendente e pede polígono | Mensagem |
| Café, 4,00 ha, só ponto | Segue a regra que a empresa aprovou | Regra e registro |
| Gado, 200 ha, ponto do estabelecimento | Aceita | Ficha da origem |
| Ponto de 3,80 ha sem o campo de área | Não exporta; avisa que a União assumiria 4 ha | Alerta |
| Par `[-21.55, -45.43]` para Varginha | Reprova: fora do Brasil | Mensagem com mapa |
| Polígono aberto, com furo ou cruzado | Reprova e indica o talhão | Relatório de erros |
| Vértices iguais após o corte na sexta casa | Acusa antes de exportar | Relatório de erros |
| Pacote com arquivos que somam mais de 25 MB | Bloqueia e propõe divisão | Tela do pacote |
| Lote com 4 origens e 3 geometrias | Não libera; mostra talhão e quilos faltantes | Lista de pendências |
| T4 com licença válida e supressão em 2021 | Legalidade pode passar; desmatamento reprova; lote bloqueia | Dois campos |
| T4 segregado antes da mistura | Libera 21.600 kg depois do polígono do T3 | Registro de segregação |
| T4 reprovado após a mistura | Bloqueia 24.000 kg e os dois embarques | Genealogia |
| Entram 24.000 kg, saem 23.700 kg, perda registrada de 200 kg | Acusa 100 kg sem explicação | Balanço do lote |
| Silo recebe A, B e C e embarca só parte | Lista A, B e C | Pacote gerado |
| Entrada nova após "silo vazio" | Não carrega as origens anteriores | Linha do silo |
| T1 redesenhado em março de 2027 | EX-014 mantém o desenho enviado | Comparativo de versões |
| Exportação tenta liberar talhão reprovado | Nega e registra a tentativa | Trilha |
| Couro bovino e café solúvel, em 15/01/2027 | Ambos fora da lista; o solúvel entra em 30/12/2027 | Regra por vigência |

Depois dos testes internos, peça ao importador uma carga de prova. A Comissão mantém um [ambiente de aceitação](https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation/information-system-deforestation-regulation_en) separado, sem valor legal. Arquivo aceito ali prova o formato, não a verdade do dado.

Use uma palavra honesta na tela final. "Dados completos para envio" descreve o que o seu sistema sabe. "Conforme com a EUDR" é uma conclusão do operador.

## O que fica fora do sistema

O software organiza dados e bloqueios. Ele não resolve:

- a interpretação do regulamento e do seu papel em cada venda;
- a avaliação de risco e a decisão do importador;
- a visita a campo e a medição do talhão;
- a análise técnica de imagem quando a vegetação é duvidosa;
- a confirmação de que o café entregue saiu mesmo daquele talhão.

Para o último ponto, recomendo um controle simples: compare a quantidade entregue com a produtividade plausível da área. O limite por cultura deve vir de quem conhece a lavoura.

## O que decidir antes de contratar

1. Quais produtos e códigos vão para a União, e em que papel você vende?
2. Que formato de pacote cada importador exige?
3. Quem mede o talhão, e quem confere?
4. Em que ponto do processo as origens se misturam?
5. Como se comprova que o silo, a pilha ou o tanque esvaziou?
6. Quem reprova um talhão, e quem pode rever a decisão?
7. O que acontece com embarque já em trânsito quando uma origem cai?
8. Por quanto tempo guardar, e a partir de qual evento?

Comece pela quarta. Se a mistura acontece antes da conferência da origem, o sistema só vai registrar um problema que já não tem separação.

## Perguntas frequentes

### Exporto só couro bovino. Preciso me adequar à EUDR?

Pelo [Regulamento Delegado 2026/2102](https://eur-lex.europa.eu/eli/reg_del/2026/2102/oj/eng/pdf), couros e peles bovinos saíram da lista. O comprador ainda pode pedir rastreabilidade por contrato. Carne bovina continua coberta.

### O CAR do fornecedor basta como geolocalização?

Em geral, não. O perímetro do CAR é do imóvel. O regulamento pede a parcela onde o produto foi cultivado.

### O certificado de qualidade do lote serve de prova?

Ele responde a outra pergunta: se o produto atende à especificação. O [certificado por lote](https://tornostudio.com/blog/certificado-qualidade-lote-cliente-sistema-aceite/) e o pacote de origem devem usar o mesmo código de lote. Se os códigos divergem, a rastreabilidade quebra na expedição.

## Próximo passo

Escolha um lote já exportado e tente reconstruí-lo: talhões, geometrias, datas de colheita, misturas, evidências e embarques. Anote onde a resposta depende de planilha, mensagem ou memória de alguém. Com essa lista, a [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar o fluxo em regras escritas, integrações e testes de aceite. A interpretação do regulamento continua com o seu jurídico e com o importador.

*Fontes consultadas em 23 de dezembro de 2026, em parte por cópias guardadas desde outubro: páginas da Comissão Europeia sobre aplicação, rastreabilidade e sistema de informação; ajuda oficial e descritivo técnico do GeoJSON; perguntas frequentes da Comissão, versão 5; texto da emenda de 2025, no Conselho e no BOE; reprodução do comunicado da Comissão de 21/12/2026; Regulamento Delegado (UE) 2026/2102, no EUR-Lex; Regulamento (UE) 2023/1115, e Regulamento de Execução (UE) 2024/3084, em reproduções não oficiais; Regulamento de Execução (UE) 2025/1093, no EUR-Lex, e lista de países da Comissão; documentos do INPE, do CPI/PUC-Rio e do SeloVerde MG; catálogo Conecta; reportagem da CNN Brasil. O texto consolidado no EUR-Lex e a portaria do Ministério da Agricultura não foram lidos no original. Confirme datas, lista de produtos e regras do arquivo antes de usar.*
