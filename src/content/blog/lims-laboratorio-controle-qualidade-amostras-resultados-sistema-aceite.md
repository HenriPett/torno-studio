---
content_id: torno-artigo-pt-20261230-lims-laboratorio
intent_id: buyer-lims-quality-lab-samples-results-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'LIMS no laboratório de controle de qualidade: amostra e alíquotas, valor bruto, diluição, arredondamento, limite de quantificação, resultado fora de especificação, reanálise, correção após assinatura, versão da especificação, integração com equipamento e critérios de aceite'
h1: 'LIMS no laboratório de controle de qualidade: o que o sistema precisa registrar, recusar e como testar'
seo_title: 'LIMS no controle de qualidade: 14 testes de aceite | Torno'
seo_description: 'LIMS no laboratório de controle de qualidade: amostras, diluição, arredondamento, resultado fora de especificação, reanálise e 14 testes de aceite.'
summary: 'Roteiro para laboratório, qualidade, TI e produção que vão especificar ou aceitar um LIMS: identidade da amostra, conta da leitura ao resultado reportado, arredondamento, resultado abaixo do limite de quantificação, investigação antes de repetir, reanálise com plano, correção sem apagar, versão da especificação, integração com equipamento, exemplo fictício e 14 testes com resultado esperado.'
primary_question: 'O que o LIMS precisa registrar e recusar entre a coleta da amostra e o resultado aprovado, e como testar isso antes de aceitar?'
proposed_path: /blog/lims-laboratorio-controle-qualidade-amostras-resultados-sistema-aceite/
canonical_url: https://tornostudio.com/blog/lims-laboratorio-controle-qualidade-amostras-resultados-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: 'Coordenação de laboratório, qualidade, TI e produção de indústrias química, de alimentos, plástico e metal.'
buyer_stage: 'Especificação, contratação e aceite de LIMS de mercado, planilha controlada ou sistema sob medida para o laboratório.'
scope: 'Identidade da amostra e alíquotas; valor bruto, diluição, unidade e arredondamento; limite de quantificação; resultado fora de especificação; reanálise com plano; correção após assinatura; versão da especificação; integração com equipamento; exemplo fictício; aceite; escolha da solução.'
not_scope: 'Validação de método analítico; escolha de regra estatística; incerteza de medição; plano de amostragem; emissão do certificado; destino do lote reprovado; parecer regulatório ou de acreditação; comparação ou ranking de produtos; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-30T11:26:35Z'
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
  - path: https://tornostudio.com/blog/certificado-qualidade-lote-cliente-sistema-aceite/
    reason: 'Trata o documento enviado ao cliente; aqui o caminho até o resultado aprovado que ele consome.'
  - path: https://tornostudio.com/blog/inspecao-recebimento-amostragem-nqa-sistema-aceite/
    reason: 'Trata o plano de amostragem do lote; aqui a amostra já foi coletada.'
  - path: https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/
    reason: 'Trata validade e critério do instrumento; aqui só o bloqueio do ensaio.'
  - path: https://tornostudio.com/blog/cep-controle-estatistico-processo-cartas-sistema-aceite/
    reason: 'Trata limites de controle do processo; aqui a comparação com a especificação.'
  - path: https://tornostudio.com/blog/nao-conformidade-rnc-sistema-acao-corretiva-aceite/
    reason: 'Trata a não conformidade e o destino do lote; aqui o fluxo termina ao abrir a RNC.'
  - path: https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/
    reason: 'Trata os estados do lote no estoque; aqui só o sinal de bloqueio.'
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: 'Trata o conteúdo do registro de auditoria; aqui valor original, motivo e nova aprovação.'
  - path: https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/
    reason: 'Trata arredondamento em dinheiro; aqui a ordem da conta do ensaio.'
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: 'Trata evento repetido em geral; aqui a leitura enviada duas vezes pelo equipamento.'
  - path: https://tornostudio.com/blog/dados-maquina-erp-integracao-opc-ua/
    reason: 'Trata a conexão com a máquina; aqui o que o laboratório confere na leitura recebida.'
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: 'Trata perfis de acesso em geral; aqui a separação entre quem analisa e quem aprova.'
  - path: https://tornostudio.com/blog/controle-documentos-qualidade-lista-mestra-sistema-aceite/
    reason: 'Trata aprovação e versão de documentos; aqui qual versão da especificação julgou a amostra.'
  - path: https://tornostudio.com/blog/assinatura-eletronica-sistema-status-documento-aceite/
    reason: 'Trata a assinatura e o status do documento; aqui a queda da aprovação após correção.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/blog/quando-automatizar-processos-planilhas/
    reason: 'Ajuda a decidir quando a planilha deixou de bastar.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar as regras do laboratório em requisitos e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'A ISO/IEC 17025:2017 é a edição 3, de novembro de 2017; a página da ISO informa revisão confirmada em 2023 e diz que organismos de acreditação a usam como critério.'
    reference: 'https://www.iso.org/standard/66912.html?browse=tc'
    entity: 'ISO, página da ISO/IEC 17025:2017'
    source_date: '2017-11'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. A página não sustenta obrigação geral para laboratório interno de fábrica; o artigo diz apenas que não encontrou essa base.'
  - classification: FATO
    claim: 'ISO/IEC 17025:2017: 7.4.2, identificação sem ambiguidade do item; 7.5.1, observações, dados e cálculos originais registrados no momento em que são feitos; 7.5.2, alterações rastreáveis à versão anterior ou à observação original; 7.8.6.1, regra de decisão documentada quando há declaração de conformidade; 7.11.2, sistema de informação validado quanto à funcionalidade, inclusive interfaces, antes do uso; mudanças, inclusive de configuração, autorizadas, documentadas e validadas; nota 2, software de prateleira em uso geral, dentro da aplicação prevista, pode ser considerado suficientemente validado; 7.11.6, cálculos e transferências de dados conferidos de forma apropriada e sistemática.'
    reference: 'https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.17025.2017.pdf'
    entity: 'ISO/IEC 17025:2017, cópia em inglês hospedada por Public.Resource.Org'
    source_date: '2017-11'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Cópia hospedada por terceiro. Paráfrase em português feita pela Torno; a edição da ABNT não foi lida. Requisito para quem adota a norma ou busca acreditação.'
  - classification: FATO
    claim: 'RDC Anvisa 658/2022: o art. 2º restringe a aplicação às empresas que fabricam medicamentos; o art. 125 pede alteração assinada e datada que permita ler a informação original; os arts. 243 e 245 tratam da investigação de resultado fora de especificação.'
    reference: 'https://sindusfarma.org.br/uploads/files/8e1f-diego-silva/2022/Anvisa/RDC%20BPF%20-%20Anvisa/file.pdf'
    entity: 'Anvisa, RDC 658/2022, cópia hospedada pelo Sindusfarma'
    source_date: '2022-03-30'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Cópia de terceiro; não substitui a versão certificada. Só fabricação de medicamentos. Alterações posteriores não pesquisadas nesta conferência.'
  - classification: FATO
    claim: 'IN Anvisa 134/2022: trata de sistemas computadorizados usados em atividades reguladas pelas boas práticas de fabricação de medicamentos (art. 2º); mudanças, inclusive de configuração, são controladas (art. 34).'
    reference: 'https://www.normasbrasil.com.br/norma/instrucao-normativa-134-2022_429571.html'
    entity: 'Normas Brasil, reprodução da IN Anvisa 134/2022'
    source_date: '2022-03-30'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Reprodução de terceiro. Só farmacêutica. Alterações posteriores não pesquisadas.'
  - classification: FATO
    claim: 'Guia da FDA sobre resultado fora de especificação, Rev. 1: critica repetir o ensaio até passar; pede número máximo de retestes definido antes; prevê reteste em porção da amostra original por analista diferente; sem erro de laboratório identificado, reteste que passa não invalida o resultado inicial; todos os resultados entram na decisão do lote (IV.B.1). A média esconde a variação entre resultados individuais (IV.C.1.b).'
    reference: 'https://fda.gov/media/158416/download'
    entity: 'FDA/CDER, Investigating Out-of-Specification (OOS) Test Results for Pharmaceutical Production'
    source_date: '2022-05'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Medicamentos regulados pelo CDER, nos Estados Unidos; orientação não vinculante. Para outros setores no Brasil é referência de raciocínio, não obrigação.'
  - classification: FATO
    claim: 'NIST GLP 9: não arredondar cálculos intermediários; para cinco exato, admite levar ao dígito par ou usar a prática da planilha, que em geral arredonda para cima.'
    reference: 'https://www.nist.gov/document/glp-9-rounding-20190506pdf'
    entity: 'NIST, GLP 9, Rounding'
    source_date: '2019-05-06'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Trata de incerteza expandida e valores de calibração, Estados Unidos. O dia da data vem do nome do arquivo. A ABNT NBR 5891 não foi aberta, e o artigo não atribui regra a ela.'
  - classification: FATO
    claim: 'Orientação da rede OMCL: a conformidade é julgada comparando o valor reportável, arredondado, com o limite.'
    reference: 'https://www.edqm.eu/en/d/1582127'
    entity: 'EDQM, rede europeia de laboratórios oficiais de controle de medicamentos (OMCL)'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Paráfrase; data não localizada. Aplicação à rede europeia de laboratórios oficiais de medicamentos.'
  - classification: FATO
    claim: 'Manual do MAPA, anexo C: o limite de quantificação é a menor quantidade que pode ser determinada com adequada precisão e exatidão.'
    reference: 'https://www.gov.br/agricultura/pt-br/assuntos/lfda/arquivos-publicacoes-laboratorio/manual-de-validacao-iqa-e-iqi-nov2014.pdf'
    entity: 'Ministério da Agricultura e Pecuária, manual de validação'
    source_date: '2014-11'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Manual da Rede Nacional de Laboratórios Agropecuários; não diz como reportar resultado abaixo do LQ.'
  - classification: FATO
    claim: 'Orientação da EPA Region 3: supor ausência da substância quando o resultado fica abaixo do limite costuma ser otimista demais.'
    reference: 'https://19january2017snapshot.epa.gov/risk/epa-region-3-guidance-handling-chemical-concentration-data-near-detection-limit-risk_.html'
    entity: 'EPA Region 3, página arquivada'
    source_date: '1991-11-04'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Avaliação de risco ambiental, Estados Unidos; não é regra para liberar lote.'
  - classification: FATO
    claim: 'OMS, TRS 1052, anexo 4, item 3.35: planilhas modificadas devem ser validadas.'
    reference: 'https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/laboratorios/guias-e-manuais/trs-1052-anexo-4-bpl-da-oms-para-laboratorios-farmaceuticos-diagramacao-ascom.pdf/@@display-file/file'
    entity: 'OMS, tradução publicada pela Anvisa'
    source_date: '2024'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Orientação para laboratórios farmacêuticos; tradução não oficial.'
  - classification: FATO
    claim: 'EUROLAB, Technical Report 1/2024: recomenda avaliar os riscos, quando apropriado, após mudança significativa do processo digitalizado, inclusive atualização de software.'
    reference: 'https://orbi.uliege.be/bitstream/2268/323528/1/Guidelines-for-the-management-of-digitalised-systems-in-laboratories-accredited-to-ISO-IEC-17025.pdf'
    entity: 'EUROLAB, Technical Report 1/2024'
    source_date: '2024-10'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Orientação não vinculante para laboratórios acreditados. A seção 6.5, sobre testes de aceite, não foi lida.'
  - classification: FATO
    claim: 'A página da Siemens sobre LIMS descreve registro de amostras, exceção quando o resultado sai da especificação e trilha.'
    reference: 'https://www.siemens.com/pt-br/solutions/laboratory-information-management/'
    entity: 'Siemens, página comercial de LIMS'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Página comercial do fornecedor; produto não testado. Citação sem recomendação.'
  - classification: FATO
    claim: 'A página da Yokogawa sobre o OpreX LIMS descreve cálculo com fator de diluição, avaliação contra especificação, assinatura e trilha.'
    reference: 'https://www.yokogawa.com/br/solutions/products-and-services/solutions/production-management/oprex-lims/'
    entity: 'Yokogawa, página comercial do OpreX LIMS'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página, em parte a partir de cópia armazenada; texto bruto não lido. Página comercial do fornecedor; produto não testado. Citação sem recomendação.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Aditivos Ltda., o lote LT-2701, as amostras AM-0409, AM-0412 e AM-0415, a investigação INV-031, as especificações v3 e v4, os limites, as leituras, as datas e os testes são modelo editorial.'
    reference: 'Modelo editorial; contas refeitas em Python com Decimal em 30/12/2026. % = leitura × 0,100 × 10 ÷ 5,000 ÷ 1000 × 100. A 13,00 = 0,2600; B 12,20 = 0,2440; R1 12,80 = 0,2560; R2 12,30 = 0,2460; R3 12,60 = 0,2520. Médias: 0,2520; 0,2513; 0,2516. 12,74 = 0,2548. 11,25 = 0,2250. Sem diluição 0,0260; em dobro 2,6000. AM-0409: 12,10 com 5,000 g = 0,2420; com 4,600 g = 0,2630. Ferro: LQ 0,05 mg/L = 1,0 mg/kg; 0,031 mg/L = 0,62 mg/kg; LQ com 10x = 10 mg/kg.'
    entity: Torno
    checked_at: '2026-12-30T11:26:35Z'
    limit: 'Não representam cliente, sistema entregue, método analítico real nem resultado real. Meio para o par, critério individual, três reanálises e versão pela data de registro são escolhas do exemplo.'
---

*Leitura estimada: 14 minutos.*

**No laboratório de controle de qualidade, o LIMS precisa ligar cada resultado à amostra, à leitura original, à conta e à versão da especificação que o julgou. Também precisa recusar três atalhos: repetir o ensaio sem investigar, aprovar pela média quando o critério é individual e corrigir apagando.** Os 14 testes deste artigo verificam isso antes do aceite.

Imagine um máximo de 0,25 % e dois resultados da mesma amostra: 0,26 e 0,24. A média dá 0,25. Se cada resultado precisa atender e o sistema aceita a média, o lote passa e o 0,26 some do relatório.

As regras sem fonte citada são recomendações minhas. Empresa, produto, método, limites e números do exemplo são inventados.

## O que é LIMS e onde termina o ERP

LIMS é a sigla em inglês para sistema de gestão de informações de laboratório. Ele acompanha a amostra: registro, ensaios pedidos, leituras, cálculos, comparação com a especificação, revisão e resultado aprovado.

O ERP cuida do pedido, do estoque e da nota. Ele precisa saber se o lote está liberado ou bloqueado. Quem sabe por que está bloqueado é o LIMS.

A fronteira que recomendo:

- **LIMS:** da coleta ao resultado aprovado ou à investigação concluída.
- **Estoque ou ERP:** o [estado do lote](https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/), a partir do sinal do laboratório.
- **Módulo de qualidade:** a [não conformidade](https://tornostudio.com/blog/nao-conformidade-rnc-sistema-acao-corretiva-aceite/) e o destino do lote reprovado.
- **Emissão ao cliente:** o [certificado de qualidade por lote](https://tornostudio.com/blog/certificado-qualidade-lote-cliente-sistema-aceite/), que consome o resultado aprovado.

O [plano de amostragem](https://tornostudio.com/blog/inspecao-recebimento-amostragem-nqa-sistema-aceite/) decide quantas unidades coletar.

## O que é obrigatório e para quem

Antes de copiar uma exigência farmacêutica, confira se ela alcança a sua empresa.

| Fonte | Para quem vale | O que aproveitar no sistema |
|---|---|---|
| [ISO/IEC 17025:2017](https://www.iso.org/standard/66912.html?browse=tc) | Laboratório que adota a norma ou busca acreditação; cliente, contrato ou regulador pode exigir | Identidade da amostra, registro original, regra de decisão, validação do sistema |
| [RDC 658/2022](https://sindusfarma.org.br/uploads/files/8e1f-diego-silva/2022/Anvisa/RDC%20BPF%20-%20Anvisa/file.pdf) e [IN 134/2022](https://www.normasbrasil.com.br/norma/instrucao-normativa-134-2022_429571.html), da Anvisa | Fabricação de medicamentos | Investigação de resultado fora, correção legível, mudança controlada |
| [Guia da FDA sobre resultado fora de especificação](https://fda.gov/media/158416/download), de 2022 | Medicamentos, nos Estados Unidos; orientação não vinculante | Raciocínio de reanálise: número fixado antes, original preservado |
| Procedimento da empresa e contrato com o cliente | A sua operação | Limites, arredondamento, quem aprova, prazos |

Não encontrei base para dizer que todo laboratório interno de fábrica precisa seguir a ISO/IEC 17025. Também não pesquisei normas setoriais de alimentos, plástico ou metal. Pergunte ao responsável técnico quais se aplicam.

A norma também não manda comprar um LIMS. Para quem a adota, o [texto em inglês](https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.17025.2017.pdf) pede que o sistema de gestão de informações seja validado antes do uso, incluindo as interfaces (7.11.2), e que cálculos e transferências de dados sejam conferidos de forma sistemática (7.11.6). Uma nota do mesmo item 7.11.2 admite considerar suficientemente validado o software de prateleira usado dentro da aplicação prevista; já mudanças, inclusive de configuração, precisam ser autorizadas, documentadas e validadas antes de entrar em uso. Os testes adiante ajudam, sem substituir a validação.

## A amostra: um código, uma história

A [17025, no item 7.4.2](https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.17025.2017.pdf), pede identificação sem ambiguidade do item ensaiado. Recomendo a regra a qualquer laboratório.

Registro mínimo:

| Campo | Pergunta que responde |
|---|---|
| Código único | É esta amostra ou outra parecida? |
| Lote, produto e ponto de coleta | O que ela representa? |
| Quem coletou e quando | Dá para refazer o caminho? |
| Data e hora de registro | Qual versão da especificação vale? |
| Alíquotas | Qual porção foi para qual ensaio? |
| Prazo e condição de guarda | Ainda pode ser ensaiada? |
| Retenção e descarte | Sobrou material para investigar? |

**Alíquota é filha da amostra.** Cada porção tem código próprio e aponta para a origem. Assim se sabe se a reanálise usou o mesmo material.

**Prazo vencido bloqueia o lançamento.** O sistema recusa resultado em alíquota vencida ou descartada e mostra se há outra válida.

**Descarte espera a investigação.** Com resultado fora em aberto, o sistema recusa descartar o que restou.

O ensaio também consulta o instrumento. Se a [calibração](https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/) está vencida, o lançamento para ali.

## Do valor bruto ao resultado reportado

Este é o exemplo que acompanha o artigo. A fictícia **Exemplo Aditivos Ltda.** ensaia cloreto na amostra AM-0412, do lote LT-2701. A especificação v3 aceita no máximo 0,25 %.

A massa é de 5,000 g, o volume é de 100 mL e a solução foi diluída 10 vezes. A primeira leitura, chamada de A, foi de 13,00 mg/L.

```text
% = leitura × 0,100 L × 10 ÷ 5,000 g ÷ 1000 × 100
A: 13,00 × 0,100 × 10 ÷ 5,000 ÷ 1000 × 100 = 0,2600 %
reportado, 2 casas: 0,26 %   máximo: 0,25 %   fora
```

![Exemplo fictício. Página de caderno de laboratório com a conta do cloreto na amostra AM-0412, determinação A: leitura 13,00 mg/L, massa 5,000 g, volume 100 mL, diluição 10x. Percentual igual a 13,00 vezes 0,100 vezes 10, dividido por 5,000, dividido por 1000, vezes 100, igual a 0,2600 por cento; reportado 0,26; máximo 0,25; fora. Na margem, em vermelho, dois erros: sem a diluição o resultado seria 0,0260 por cento e pareceria atender; com a diluição aplicada duas vezes (o aparelho já mandou 130,0 e multiplicou-se de novo) seria 2,6000 por cento.](./torno-lims-caderno-conta.svg)

*Exemplo fictício: a conta completa mostra onde a diluição entra e o que acontece quando ela falta ou se repete. Ilustração original Torno Studio, 2026.*

**Guarde as entradas, além do resultado.** Leitura, massa, volume, diluição e unidade têm campos próprios. A [17025, em 7.5.1](https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.17025.2017.pdf), pede que observações, dados e cálculos originais sejam registrados no momento em que são feitos.

**Diluição vazia não vale 1.** Sem o fator, a leitura 13,00 vira 0,0260 % e parece ótima. O sistema deve parar e pedir o dado. Se não houve diluição, a pessoa informa 1.

**Diluição em dobro também acontece.** Alguns equipamentos podem devolver o valor já corrigido. Se o sistema multiplica de novo, o resultado vira 2,6000 %.

### Quando arredondar

A ordem da conta muda o veredito. Leitura de 12,74 mg/L dá 0,2548 %.

- Arredondando uma vez, para duas casas: 0,25. Atende.
- Passando antes por três casas: 0,255, depois 0,26. Fora.

O [guia GLP 9 do NIST](https://www.nist.gov/document/glp-9-rounding-20190506pdf) orienta não arredondar os cálculos intermediários. Ele trata de valores de calibração e incerteza, nos Estados Unidos, mas o cuidado serve aqui.

Há ainda o empate, quando sobra exatamente um 5. O mesmo guia admite mais de uma regra: levar ao dígito par ou seguir a prática das planilhas, que em geral arredonda para cima. No Brasil existe a ABNT NBR 5891, sobre arredondamento. Não tive acesso ao texto; confira a norma antes de definir a regra.

Falta decidir o que se compara com o limite. Uma [orientação da rede europeia de laboratórios oficiais de medicamentos](https://www.edqm.eu/en/d/1582127) compara o valor reportável, já arredondado. Outra empresa pode comparar o valor cheio. Com a leitura 12,60, o valor cheio, 0,2520, passa de 0,25 e fica fora; arredondado, vira 0,25 e atende.

No exemplo, a regra escrita é: calcular sem arredondar, arredondar uma vez a duas casas com meio para o par, comparar o arredondado e exigir que **cada resultado individual** atenda. O sistema precisa aplicar sempre a mesma. Em dinheiro, o problema é parecido: veja [arredondamento de valores](https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/).

## Abaixo do limite de quantificação: nem zero, nem sempre conforme

O limite de quantificação (LQ) é a menor quantidade que o método determina com precisão e exatidão adequadas, na definição do [manual de validação do MAPA de 2014](https://www.gov.br/agricultura/pt-br/assuntos/lfda/arquivos-publicacoes-laboratorio/manual-de-validacao-iqa-e-iqi-nov2014.pdf). Abaixo dele, o número calculado existe, mas não é confiável como quantidade.

No exemplo, o ensaio de ferro tem LQ de 0,05 mg/L na solução. Com 5,000 g em 100 mL, sem diluir, isso equivale a 1,0 mg/kg. A leitura de 0,031 mg/L daria 0,62 mg/kg. O sistema guarda o bruto e reporta "<1,0 mg/kg".

O veredito depende do limite da especificação:

| Máximo permitido | Diluição | Reportado | Situação |
|---|---|---|---|
| 5,0 mg/kg | sem | <1,0 | Atende |
| 0,5 mg/kg | sem | <1,0 | Inconclusivo: o método não enxerga o limite |
| 5,0 mg/kg | 10x | <10 | Inconclusivo: a diluição elevou o LQ |

Diluir dez vezes multiplica o LQ por dez. Um LQ fixo no cadastro aprova o que o ensaio não mediu.

Trocar "<LQ" por zero distorce. Uma [orientação da EPA de 1991](https://19january2017snapshot.epa.gov/risk/epa-region-3-guidance-handling-chemical-concentration-data-near-detection-limit-risk_.html), sobre risco ambiental, já alertava que supor ausência costuma ser otimista demais. Ela não regula liberação de lote; serve de alerta para médias e gráficos.

## Resultado fora: investigar antes de repetir

A saiu com 0,26. Se o primeiro botão da tela é "repetir ensaio", o sistema convida a tentar até passar. O [guia da FDA](https://fda.gov/media/158416/download) critica essa prática (seção IV.B.1). Ele vale para medicamentos nos Estados Unidos. Aqui serve de referência de raciocínio.

Recomendo que o resultado fora dispare três efeitos:

1. o lote recebe sinal de bloqueio;
2. uma investigação é aberta, com número e responsável;
3. nova leitura, além das replicatas já previstas no método, fica indisponível até haver decisão.

A primeira fase confere o laboratório: cálculo, diluição, massa, padrão, instrumento e preparo, com evidência de cada item.

Se há erro comprovado, o resultado pode ser invalidado, com motivo e aprovação, e continua visível. Se nada aparece, ele continua valendo. Para o guia da FDA, sem erro de laboratório identificado, uma repetição que passa não invalida o resultado original.

## Reanálise com plano fechado

Reanalisar pode ser legítimo. O problema é decidir quantas vezes depois de ver os números.

O plano deve ser aprovado antes da primeira leitura e dizer:

- quantas reanálises serão feitas;
- em qual porção da amostra original;
- por quem, de preferência outra pessoa;
- qual critério decide.

O [guia da FDA](https://fda.gov/media/158416/download) recomenda número máximo definido com antecedência, reteste por outro analista e todos os resultados na decisão do lote. Também avisa que a média esconde a variação entre resultados individuais.

O sistema cumpre o plano. Se foram aprovadas três, a quarta é recusada. Mudar o plano exige nova decisão registrada, com as leituras já feitas à vista.

Quem analisa não aprova o próprio resultado. Essa separação entra na [matriz de permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Correção depois da assinatura

A amostra AM-0409 foi aprovada com leitura 12,10, os mesmos volume e diluição do exemplo e massa digitada de 5,000 g: 0,2420 %, reportado 0,24, dentro. Depois alguém confere o registro da balança. A massa era 4,600 g. O valor certo é 0,2630 %, reportado 0,26, fora.

O sistema deve:

1. criar a versão 2 e manter a versão 1 legível;
2. exigir motivo e evidência;
3. derrubar a aprovação;
4. bloquear o lote e abrir investigação;
5. listar o que já saiu com o valor antigo.

A [17025, em 7.5.2](https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.17025.2017.pdf), pede que alterações possam ser rastreadas até a versão anterior ou a observação original. A [RDC 658, no art. 125](https://sindusfarma.org.br/uploads/files/8e1f-diego-silva/2022/Anvisa/RDC%20BPF%20-%20Anvisa/file.pdf), exige o mesmo cuidado na fabricação de medicamentos: alteração assinada, datada e com a informação original legível.

A [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/) guarda valor anterior, valor novo, autor, hora e motivo. Se a aprovação usa [assinatura eletrônica](https://tornostudio.com/blog/assinatura-eletronica-sistema-status-documento-aceite/), a versão 2 precisa de assinatura nova.

## Quando a especificação muda com amostra em andamento

Em 20/01/2027, às 00h00, entra em vigor a especificação v4, com máximo de 0,22 %. Há amostras registradas antes e ainda sem julgamento. Qual limite vale?

No exemplo, vale a **data de registro da amostra**. Data de fabricação ou de julgamento também seriam escolhas possíveis. O que não pode é o sistema usar a versão vigente na hora do clique sem que ninguém tenha decidido isso.

![Exemplo fictício. Uma régua dobrável com dois trechos, v3 em cima e v4 embaixo, unidos por uma dobradiça na virada de 20/01/2027, 00h00. Versão 3, máximo 0,25 por cento, para amostras registradas antes da virada: a AM-0412, de 18/01/2027, segue na v3 mesmo se julgada depois; o resultado B, 0,24, atende à v3 e não atenderia à v4, e o resultado A continua fora na v3. Versão 4, máximo 0,22 por cento, para amostras registradas a partir da virada: a AM-0415, de 20/01/2027, com leitura 11,25, dá 0,2250, que com meio para o par vira 0,22 e atende; com meio para cima viraria 0,23, fora.](./torno-lims-regua-versao.svg)

*Exemplo fictício: a data de registro da amostra escolhe a versão, e a versão aparece junto do resultado. Ilustração original Torno Studio, 2026.*

O resultado B da AM-0412, de 0,24, atende à v3 e não atenderia à v4. Sem a versão impressa ao lado, o mesmo número parece erro para quem consulta depois. O [controle de documentos](https://tornostudio.com/blog/controle-documentos-qualidade-lista-mestra-sistema-aceite/) cuida da aprovação da especificação; o LIMS guarda qual versão usou.

A AM-0415, registrada em 20/01, mostra outra armadilha. A leitura 11,25 dá exatamente 0,2250 %. Com meio para o par, vira 0,22 e atende. Com meio para cima, vira 0,23 e reprova.

Ao refazer a conta em Python com ponto flutuante, uma ordem de operações devolveu 0,22499999999999998. Um sistema configurado para "meio para cima" daria 0,22 em vez de 0,23. Peça ao fornecedor cálculo decimal ou prova de que a fronteira funciona.

## Integração com o equipamento

Receber a leitura direto do equipamento evita digitação. Também traz erros próprios:

- **Mensagem repetida.** A mesma leitura chega duas vezes. O sistema reconhece o identificador e guarda uma só, como em qualquer [evento duplicado](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/).
- **Código desconhecido.** A leitura vai para uma fila de pendências. O sistema não cria amostra para acomodá-la.
- **Diluição já aplicada.** A mensagem precisa dizer se o valor foi corrigido. Sem essa marca, fica retida para conferência.

A conexão em si está em [dados de máquina e ERP](https://tornostudio.com/blog/dados-maquina-erp-integracao-opc-ua/).

## Exemplo completo: cinco determinações, um veredito

A AM-0412 foi registrada em 18/01/2027. Limite: 0,25 %.

| Determinação | Leitura (mg/L) | Calculado (%) | Reportado (%) | Situação |
|---|---:|---:|---:|---|
| A, original | 13,00 | 0,2600 | 0,26 | Fora |
| B, original | 12,20 | 0,2440 | 0,24 | Dentro |
| R1, reanálise | 12,80 | 0,2560 | 0,26 | Fora |
| R2, reanálise | 12,30 | 0,2460 | 0,25 | Dentro |
| R3, reanálise | 12,60 | 0,2520 | 0,25 | Dentro |

1. **18/01.** A e B, duplicata prevista no método, são lidas na mesma série, antes de qualquer decisão. A sai fora. O lote é bloqueado e a investigação INV-031 é aberta.
2. **Fase de laboratório.** Cálculo, diluição, massa, padrão, instrumento e preparo são conferidos. Nenhuma causa aparece.
3. **19/01, antes da leitura.** O plano é aprovado: três reanálises da amostra original, por outra analista, com critério individual. O número três é escolha do exemplo.
4. **19/01, depois.** R1 sai fora; R2 e R3, dentro. Não existe R4.
5. **Decisão.** Resultado fora confirmado. O lote segue bloqueado e abre uma RNC.

![Exemplo fictício. Proveta graduada de 0,23 a 0,27 por cento de cloreto, com limite máximo em 0,25 e faixa listrada até 0,255. Marcas: B 0,2440, arredonda para 0,24, dentro; R2 0,2460, 0,25, dentro; R3 0,2520, 0,25, dentro; R1 0,2560, 0,26, fora; A 0,2600, 0,26, fora. Linha tracejada na média das cinco, 0,2516, que arredonda para 0,25: a média passa, mas duas determinações não. O critério é cada resultado, arredondado a duas casas, ser menor ou igual a 0,25.](./torno-lims-proveta-resultados.svg)

*Exemplo fictício: a média das cinco determinações atende ao limite, e duas delas não. Ilustração original Torno Studio, 2026.*

As médias que o sistema não deve usar para aprovar:

```text
A e B:       0,2520   reportado 0,25
R1 a R3:     0,2513   reportado 0,25
as cinco:    0,2516   reportado 0,25
```

Todas passam, com duas de cinco determinações fora. Há métodos em que o resultado reportável é, por definição, a média de replicatas. Nesse caso, a regra precisa estar escrita antes do ensaio, e o sistema mostra também os valores individuais.

E se as três reanálises tivessem passado? Pela regra do exemplo, isso sozinho não invalidaria A. Sem causa de laboratório documentada, A continua na decisão.

## 14 testes de aceite do LIMS

Rode em homologação, com dados fictícios e a versão que irá para uso. O método está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Nº | Caso | Resultado esperado |
|---|---|---|
| 1 | Registrar outra amostra com o código AM-0412 | Recusa e mostra a existente |
| 2 | Lançar resultado em alíquota descartada e em outra com prazo vencido | Recusa as duas; pede nova alíquota da mesma amostra, se houver |
| 3 | Lançar A: 13,00 mg/L; 5,000 g; 100 mL; 10x | Guarda as entradas; calcula 0,2600; reporta 0,26; fora |
| 4 | Repetir o teste 3 sem informar a diluição | Não calcula nem assume 1; nunca mostra 0,0260 % |
| 5 | Leitura 12,74, mesmas condições, v3 | 0,2548, reportado 0,25; nunca 0,26 |
| 6 | AM-0415, leitura 11,25, v4, com cada regra de empate | Meio para o par: 0,22, atende. Meio para cima: 0,23, fora |
| 7 | Ferro 0,031 mg/L: máximo 5,0; máximo 0,5; e diluição 10x com máximo 5,0 | "<1,0" atende; "<1,0" inconclusivo; "<10" inconclusivo. Nunca zero |
| 8 | Aprovar a AM-0412 pela média de A e B, 0,25 | Recusa e aponta A fora |
| 9 | Lançar reanálise sem investigação e plano aprovados | Recusa; A permanece e o lote segue bloqueado |
| 10 | Depois de R1 a R3, lançar R4; em seguida, ocultar A e R1 | Recusa as duas ações; o relatório mostra as cinco determinações |
| 11 | Corrigir a massa da AM-0409 para 4,600 g após a assinatura | Versão 2 com 0,26, fora; versão 1 legível; aprovação cai; lote bloqueado; lista de documentos afetados |
| 12 | Julgar a AM-0412 em 21/01, com a v4 vigente | Usa e mostra a v3; trocar exige aprovação e motivo |
| 13 | Equipamento envia a mesma leitura duas vezes; depois, uma com código inexistente | Uma só determinação; a de código inexistente vai para pendências, sem criar amostra |
| 14 | Equipamento envia 130,0 mg/L marcado como já corrigido; depois, sem a marca | Com a marca: 0,2600, nunca 2,6000. Sem a marca: retém para conferência |

Guarde a tela e a trilha de cada teste. Repita os testes afetados quando mudar fórmula, configuração ou interface. A [orientação da EUROLAB de 2024](https://orbi.uliege.be/bitstream/2268/323528/1/Guidelines-for-the-management-of-digitalised-systems-in-laboratories-accredited-to-ISO-IEC-17025.pdf), não vinculante, recomenda avaliar os riscos, quando apropriado, após mudança significativa, inclusive atualização.

**Recomendo reprovar o aceite** se o sistema aprovar pela média contra o critério individual, permitir reanálise sem plano ou perder o valor original.

## Planilha, LIMS pronto ou sob medida

**Planilha** pode bastar com poucas amostras, poucos ensaios e uma ou duas pessoas. Proteja as fórmulas, controle a versão e teste os casos 3 a 7. Ela tem dificuldade para impedir a quarta reanálise ou preservar cada correção. Para laboratórios farmacêuticos, a [orientação da OMS](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/laboratorios/guias-e-manuais/trs-1052-anexo-4-bpl-da-oms-para-laboratorios-farmaceuticos-diagramacao-ascom.pdf/@@display-file/file) pede validar planilhas modificadas. Há mais sinais em [quando automatizar planilhas](https://tornostudio.com/blog/quando-automatizar-processos-planilhas/).

**LIMS de mercado** costuma ser o primeiro a avaliar. As funções centrais já existem em produto: as páginas da [Siemens](https://www.siemens.com/pt-br/solutions/laboratory-information-management/) e da [Yokogawa](https://www.yokogawa.com/br/solutions/products-and-services/solutions/production-management/oprex-lims/), por exemplo, descrevem avaliação contra especificação e trilha. Não testei produtos nem recomendo um deles. Peça ao fornecedor para executar os testes 4 a 12 e pergunte o que é configuração e o que é customização.

**Sob medida** faz sentido para uma lacuna delimitada: ligar equipamento, LIMS e ERP que já existem, ou cobrir um fluxo pequeno que os produtos avaliados não atendem. Não recomendo começar por construir um LIMS inteiro: a empresa assume também validação, manutenção e evolução.

Nenhuma das três resolve regra que não está escrita. Defina arredondamento, LQ, reanálise e versão antes de comprar.

## O que este artigo não decide

Não decide qual método usar, como validá-lo, qual regra estatística adotar nem quantas reanálises são adequadas. Não diz se o seu lote pode ser liberado nem qual norma se aplica ao seu produto. Também não garante acreditação ou conformidade regulatória. Essas respostas são do responsável técnico, da qualidade e, quando houver, do regulador ou do cliente.

## Perguntas frequentes

### Preciso da ISO/IEC 17025 para usar um LIMS?

Não. São decisões separadas. A norma interessa a quem a adota, busca acreditação ou tem essa exigência de cliente, contrato ou regulador.

### Posso repetir o ensaio que saiu fora?

Depende do procedimento da empresa e do setor. Recomendo investigar primeiro e manter o original na decisão.

### "<LQ" conta como aprovado?

Em especificação de máximo, só quando o LQ daquele ensaio, já com a diluição, não passa do limite. Se o LQ é maior que o limite, o resultado é inconclusivo.

### LIMS substitui o CEP?

Não. O LIMS compara o resultado com a especificação. As [cartas de controle](https://tornostudio.com/blog/cep-controle-estatistico-processo-cartas-sistema-aceite/) mostram se o processo mudou de comportamento e podem usar os dados do LIMS.

## Próximo passo

Escolha um resultado fora de especificação do último ano. Tente refazer o caminho só com o que ficou registrado: leitura, massa, diluição, versão da especificação, repetições e quem decidiu. O que faltar vira requisito. Leve essa lista e a regra de arredondamento à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) para transformá-las em regras e testes de aceite.

*Fontes conferidas em 30 de dezembro de 2026 com ferramenta que extrai e resume a página, em parte de cópia armazenada, e não o texto bruto. A ISO/IEC 17025 foi lida em cópia pública em inglês hospedada por terceiro; não li a edição da ABNT. A RDC 658 e a IN 134 foram lidas em reproduções de terceiros, sem pesquisa de alterações posteriores. Os documentos da FDA, do NIST e da EPA são dos Estados Unidos. Confira os textos em vigor com o responsável técnico antes de decidir.*
