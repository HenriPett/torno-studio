---
content_id: torno-artigo-pt-20261230-fci-conteudo-importacao
intent_id: buyer-fci-import-content-calculation-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Ficha de conteúdo de importação no sistema: parcela importada, valor de saída, faixas de 40% e 70%, penúltimo período, reapresentação, número na NF-e, memória de cálculo e critérios de aceite'
h1: 'Ficha de conteúdo de importação: o que o sistema precisa calcular, recusar e guardar'
seo_title: 'Ficha de conteúdo de importação no sistema | Torno'
seo_description: 'Ficha de conteúdo de importação no sistema: o que calcular, o que recusar, o que guardar e como testar o cálculo da FCI antes do aceite do ERP.'
summary: 'Roteiro para fiscal, controladoria e TI que vão especificar ou aceitar o cálculo da FCI: parcela importada e valor de saída, insumo comprado no país, fronteiras de 40% e 70%, penúltimo período, diferença entre o convênio e São Paulo na reapresentação, número na NF-e, guarda da memória, pontos em aberto para 2027, exemplo fictício e 14 testes com resultado esperado.'
primary_question: 'O que o sistema precisa calcular, recusar e guardar na ficha de conteúdo de importação, e como testar isso antes de aceitar?'
proposed_path: /blog/fci-ficha-conteudo-importacao-calculo-sistema-aceite/
canonical_url: https://tornostudio.com/blog/fci-ficha-conteudo-importacao-calculo-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: 'Fiscal, controladoria, custos e TI de indústrias que usam insumos importados.'
buyer_stage: 'Especificação, contratação e aceite de módulo fiscal do ERP, ferramenta especializada ou desenvolvimento sob medida.'
scope: 'Fórmula do conteúdo de importação; insumo importado direto e comprado no país; faixas; arredondamento; período; reapresentação no convênio e em São Paulo; origem e número da FCI na NF-e; retorno do arquivo; guarda; IBS e CBS em aberto; exemplo fictício; aceite; escolha da solução.'
not_scope: 'Orientação tributária; leiaute oficial do arquivo; regras de reapresentação de outras UFs; enquadramento em bens sem similar, PPB ou gás natural; DIFAL; perdas e coprodutos na parcela importada; comparação ou ranking de produtos; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-30T21:14:26Z'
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
  - path: https://tornostudio.com/blog/duimp-importacao-catalogo-produtos-sistema-aceite/
    reason: 'Trata a declaração de importação e o catálogo; aqui o valor aduaneiro que ela documenta entra no cálculo da FCI.'
  - path: https://tornostudio.com/blog/estrutura-produto-bom-sistema-aceite/
    reason: 'Trata a lista de materiais e suas versões; aqui ela define quais insumos entram na parcela importada.'
  - path: https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/
    reason: 'Trata a apuração do custo; aqui a base da FCI, que exclui itens presentes no custo.'
  - path: https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/
    reason: 'Trata o confronto da nota com pedido e recebimento; aqui a origem e o número da FCI do fornecedor.'
  - path: https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/
    reason: 'Trata a regra geral de arredondamento; aqui a comparação do percentual com as faixas.'
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: 'Trata o conteúdo do registro de auditoria; aqui a memória do cálculo e as decisões do fiscal.'
  - path: https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/
    reason: 'Trata IBS e CBS na emissão da nota; aqui o efeito em aberto no denominador da FCI.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar as regras da FCI em requisitos e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'Convênio ICMS 38/2013: fórmula e bases do conteúdo de importação, faixas do insumo nacional e recálculo (cláusula 4ª); FCI por produto, média ponderada do penúltimo período de apuração, meses sem movimento, produto novo e reapresentação por mudança que altere a alíquota interestadual (5ª); recibo (6ª); número da FCI na NF-e (7ª); guarda (8ª).'
    reference: 'https://www.legisweb.com.br/legislacao/?id=254622'
    entity: 'CONFAZ, Convênio ICMS 38/2013, espelho LegisWeb'
    source_date: '2013-05-22'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Espelho de terceiro, não comparado com o texto oficial. Página oficial do CONFAZ não abriu. Lista completa de alterações não conferida.'
  - classification: FATO
    claim: 'Portaria CAT 64/2013, São Paulo: FCI em operações internas e interestaduais (art. 5º); nova FCI por mudança de faixa, histórico das fichas, meses sem movimento e produto novo com preço estimado (art. 6º); guarda (art. 9º).'
    reference: 'https://www.contabeis.com.br/legislacao/61113/portaria-cat-64-2013/'
    entity: 'SEFAZ-SP, Portaria CAT 64/2013, espelho Portal Contábeis'
    source_date: '2013-06-28'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Espelho de terceiro, não comparado com o texto oficial. Página da SEFAZ-SP não abriu. Regras de reapresentação de outras UFs não pesquisadas.'
  - classification: FATO
    claim: 'Resolução do Senado 13/2012: alíquota interestadual de 4% para importado não industrializado ou com conteúdo de importação superior a 40%, com exceções.'
    reference: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/congresso/rsf-13-2012.htm'
    entity: 'Senado Federal, Resolução 13/2012, página do Planalto'
    source_date: '2012-04-25'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Página oficial.'
  - classification: FATO
    claim: 'Convênio ICMS 88/2013: redação que manda informar o número da FCI em campo próprio da NF-e.'
    reference: 'https://www.contabeis.com.br/legislacao/61665/convenio-icms-88-2013/'
    entity: 'CONFAZ, Convênio ICMS 88/2013, espelho Portal Contábeis'
    source_date: '2013-07-26'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Espelho de terceiro, não comparado com o texto oficial.'
  - classification: FATO
    claim: 'Ajuste SINIEF 19/2012: exigia nova FCI em alteração superior a 5%; consta como revogado pelo Ajuste SINIEF 9/2013.'
    reference: 'https://www.normasbrasil.com.br/norma/ajuste-19-2012_246878.html'
    entity: 'CONFAZ, Ajuste SINIEF 19/2012, espelho Normas Brasil'
    source_date: '2012-11-07'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Espelho de terceiro, não comparado com o texto oficial. Norma revogada; citada só para afastar a regra dos 5%.'
  - classification: FATO
    claim: 'Resposta à Consulta 33527/2026, São Paulo: produto que passou a ter só insumos nacionais usa origem 0, sem FCI zerada.'
    reference: 'https://rotadajurisprudencia.com.br/wp-content/uploads/2026/07/RC_33527_2026.pdf'
    entity: 'SEFAZ-SP, RC 33527/2026, espelho Rota da Jurisprudência'
    source_date: '2026-07-24'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Espelho de terceiro, não comparado com o texto oficial. Resposta a um contribuinte paulista; não vale como norma nacional.'
  - classification: FATO
    claim: 'Média ponderada do penúltimo período de apuração; na parcela importada, só valores aduaneiros.'
    reference: 'https://tdn.totvs.com/download/attachments/118882478/Parecer%20Consultoria%20Tribut%C3%A1ria%20Segmentos%20%E2%80%93%20TIGGN1%20-%20Complemento%20de%20pre%C3%A7o%20e%20tratamento%20da%20apura%C3%A7%C3%A3o%20de%20FCI%20-%20SP.pdf?api=v2'
    entity: 'TOTVS, parecer da consultoria tributária'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Fonte secundária, de fornecedor de ERP. O artigo a usa só como apoio indireto à leitura sobre o Imposto de Importação; o parecer trata de notas complementares e não discute esse imposto na FCI.'
  - classification: FATO
    claim: 'Produto com insumo importado entrega FCI também quando o conteúdo de importação é menor que 40%.'
    reference: 'https://www.idealsoftwares.com.br/tabelas/tabela.php?id=947'
    entity: 'Ideal Softwares, tabela de apoio'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Fonte secundária; coerente com a cláusula 5ª do convênio, que não condiciona a entrega ao percentual.'
  - classification: FATO
    claim: 'Campo nFCI da NF-e: opcional no esquema, com algarismos, letras maiúsculas de A a F e hífen.'
    reference: 'https://share.linx.com.br/download/attachments/18561081/NT2013.005%28versao3.10NF-e%29.pdf?api=v2'
    entity: 'Nota Técnica 2013/005 da NF-e, cópia hospedada pela Linx'
    source_date: '2013'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Espelho de terceiro, não comparado com o texto oficial. Regras atuais da NF-e não conferidas no portal nacional.'
  - classification: FATO
    claim: 'Tabela de origem da mercadoria: códigos 0 a 8.'
    reference: 'https://www.sefaz.pe.gov.br/Legislacao/Tributaria/Documents/legislacao/14876/Anexos/Anexo15.htm'
    entity: 'SEFAZ-PE, Decreto 14.876, Anexo 15'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Página oficial estadual; códigos parafraseados.'
  - classification: FATO
    claim: 'A rejeição 465, para FCI inexistente no cadastro, consta como implementação futura, hoje não executada, com ativação facultativa por UF.'
    reference: 'https://buscadorncm.com.br/nfe/rejeicoes/465'
    entity: 'Buscador NCM, rejeição 465'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Fonte secundária. A situação pode mudar; confirmar na SEFAZ autorizadora.'
  - classification: FATO
    claim: 'Transmissão da FCI com programa validador, TED e certificado digital.'
    reference: 'https://goias.gov.br/economia/ficha-de-conteudo-de-importacao-fci/'
    entity: 'Secretaria da Economia de Goiás, página da FCI'
    source_date: '2013-07-24'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Página oficial antiga; versões e procedimento podem ter mudado.'
  - classification: FATO
    claim: 'O arquivo de retorno preenche, por item, o número da FCI e o indicador de validação; o fabricante orienta aguardar a resposta antes de novo envio.'
    reference: 'https://docs.oracle.com/cd/E59116_01/doc.94/e58814/obtain_fci.htm'
    entity: 'Oracle, documentação do JD Edwards'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Prática de um ERP, sem força de norma. Leiaute oficial, Manual da FCI e Ato COTEPE/ICMS 61/2012 não abertos.'
  - classification: FATO
    claim: 'O Conselho de Contribuintes de Minas Gerais manteve multa por FCI não entregue após intimação, no acórdão 22.185/16/1ª.'
    reference: 'https://www.fazenda.mg.gov.br/secretaria/conselho_contribuintes/acordaos/2016/1/22185161.pdf'
    entity: 'Conselho de Contribuintes de Minas Gerais'
    source_date: '2016'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Página oficial; caso concreto, sem extensão a outras situações.'
  - classification: FATO
    claim: 'Resolução Gecex 553/2024: lista de bens sem similar nacional, com requisitos além da presença da NCM.'
    reference: 'https://www.gov.br/mdic/pt-br/assuntos/camex/resolucoes/gecex/resolucoes-compiladas/resolucao-gecex-no-553-de-9-de-fevereiro-de-2024'
    entity: 'Gecex/Camex, Resolução 553/2024 compilada'
    source_date: '2024-02-09'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Página oficial. A lista não foi examinada item a item.'
  - classification: FATO
    claim: 'Emenda Constitucional 132/2023: redução das alíquotas do ICMS de 2029 a 2032 e extinção a partir de 2033.'
    reference: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm'
    entity: 'Emenda Constitucional 132/2023, página do Planalto'
    source_date: '2023-12-20'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Página oficial. Não trata da FCI.'
  - classification: FATO
    claim: 'SEFAZ-SP entende, em consulta noticiada, que IBS e CBS integram a base do ICMS a partir de 2027.'
    reference: 'https://www.reformatributaria.com/iva/sefaz-de-sp-confirma-novamente-ibs-cbs-no-calculo-do-icms-a-partir-de-2027/'
    entity: 'Portal Reforma Tributária'
    source_date: '2026-02-05'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Notícia; a consulta original não foi lida. Não trata do conteúdo de importação.'
  - classification: FATO
    claim: 'A reunião de 15/12/2026 sobre o PLP 16/2025 foi cancelada, e o projeto deve ficar para 2027.'
    reference: 'https://www.reformatributaria.com/iva/camara-cancela-reuniao-sobre-exclusao-de-ibs-cbs-da-base-de-outros-tributos-projeto-deve-ficar-para-2027/'
    entity: 'Portal Reforma Tributária'
    source_date: '2026-12'
    checked_at: '2026-12-30T21:10:50Z'
    limit: 'Consultado em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Notícia; tramitação oficial não conferida.'
  - classification: HIPÓTESE
    claim: 'A bomba dosadora BD-20, os insumos, preços, quantidades, tributos, meses e testes são modelo editorial.'
    reference: 'Modelo editorial; contas refeitas em Python/Decimal em 30/12/2026. Parcela 274,00 + 82,00 = 356,00. Saídas 910,00 e 880,00. CI: 39,1209%; 40,4545%. Erros: 48,1319%; 42,1319%; 41,6484%; 35,6000%; 38,8636%; 31,1364%. Preço de saída em que o CI é 40%: 890,00. Com 4%: 356/960 = 37,0833%. Com 10% hipotéticos no denominador: 356/968 = 36,7769%. Produto novo: 356/900 = 39,5556%.'
    entity: Torno
    checked_at: '2026-12-30T21:14:26Z'
    limit: 'Não representam cliente, produto nem sistema entregue. Alíquotas do exemplo são hipotéticas.'
---

*Leitura estimada: 11 minutos.*

**Para aceitar o cálculo da ficha de conteúdo de importação, confira se o sistema usa as bases da norma, compara as faixas sem arredondar, escolhe o período certo e guarda a memória de cada ficha.** Os 14 testes deste artigo verificam isso com números.

Uma bomba dosadora fictícia teve conteúdo de importação de 39,12% em um mês e de 40,45% no seguinte. A engenharia e os insumos ficaram iguais. O preço médio de venda caiu 3,3%, e isso bastou para mudar a origem do produto na nota.

**Limite das fontes.** Consultei as normas com uma ferramenta que extrai e resume páginas, sem ler o texto bruto. O convênio e a portaria paulista vieram de espelhos, como LegisWeb, Normas Brasil e Portal Contábeis. Seu fiscal ou contador deve confirmar cada regra no CONFAZ e na SEFAZ do estado. Este texto trata do sistema e não substitui orientação tributária.

## O que a ficha de conteúdo de importação decide

A FCI declara quanto de um produto industrializado no país vem de fora. O percentual se chama conteúdo de importação, ou CI.

A [Resolução do Senado 13/2012](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/congresso/rsf-13-2012.htm) fixa em 4% a alíquota interestadual do ICMS quando o CI é **superior** a 40%. Com 40% exatos, o produto fica fora dos 4%. Há exceções, como bens sem similar nacional, processo produtivo básico e gás natural.

O CI também define o código de origem na nota, conforme a [tabela publicada pela SEFAZ-PE](https://www.sefaz.pe.gov.br/Legislacao/Tributaria/Documents/legislacao/14876/Anexos/Anexo15.htm):

| CI do produto | Origem | Alíquota interestadual |
|---|---|---|
| Até 40% | 5 | 7% ou 12% |
| Acima de 40%, até 70% | 3 | 4% |
| Acima de 70% | 8 | 4% |

A terceira coluna não vem dessa tabela. Ela vale só para venda interestadual; na venda interna, aplica-se a alíquota do estado. Produto feito conforme processo produtivo básico usa a origem 4 e fica fora dos 4%.

A tabela vale para produto com insumo importado ou com conteúdo importado; o que leva só insumos nacionais usa a origem 0. Havendo conteúdo importado, o CI de até 40% não dispensa a ficha. A cláusula 5ª do [Convênio ICMS 38/2013](https://www.legisweb.com.br/legislacao/?id=254622) não condiciona a entrega ao percentual, e uma [fonte de apoio](https://www.idealsoftwares.com.br/tabelas/tabela.php?id=947) lê da mesma forma. O sistema que só gera FCI acima de 40% deixa produtos de fora.

Se o cadastro marca uma exceção, peça o motivo e a vigência. Na lista de bens sem similar, a [Resolução Gecex 553/2024](https://www.gov.br/mdic/pt-br/assuntos/camex/resolucoes/gecex/resolucoes-compiladas/resolucao-gecex-no-553-de-9-de-fevereiro-de-2024) exige requisitos além da NCM.

## Cálculo da FCI: o que entra e o que fica fora

A conta é uma divisão: parcela importada sobre valor de saída. O [convênio](https://www.legisweb.com.br/legislacao/?id=254622), na cláusula 4ª, define as duas bases.

| Parte | Base | Fica fora |
|---|---|---|
| Insumo importado direto | Valor aduaneiro: FOB, frete e seguro internacional | O que a norma não lista |
| Insumo comprado no país | Valor da nota do fornecedor | ICMS e IPI |
| Saída do produto | Valor na operação própria do remetente | ICMS e IPI |

O Imposto de Importação não aparece na lista do valor aduaneiro. Minha leitura é que ele fica fora da parcela, como as despesas aduaneiras. Um [parecer da TOTVS](https://tdn.totvs.com/download/attachments/118882478/Parecer%20Consultoria%20Tribut%C3%A1ria%20Segmentos%20%E2%80%93%20TIGGN1%20-%20Complemento%20de%20pre%C3%A7o%20e%20tratamento%20da%20apura%C3%A7%C3%A3o%20de%20FCI%20-%20SP.pdf?api=v2) diz que só valores aduaneiros são computados, mas não discute esse imposto. Peça ao fiscal que confirme.

Por isso, o [custo de produção](https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/) não serve direto como numerador. Ele pode trazer o imposto e as despesas de entrada. O sistema precisa buscar o valor aduaneiro na [declaração de importação](https://tornostudio.com/blog/duimp-importacao-catalogo-produtos-sistema-aceite/) e guardar cada componente em campo próprio.

A quantidade de cada insumo vem da [estrutura do produto](https://tornostudio.com/blog/estrutura-produto-bom-sistema-aceite/). Registre a versão usada. Não achei nas fontes como tratar perdas, sucata e coprodutos; essa decisão é do fiscal.

![Exemplo fictício. Vista explodida da bomba dosadora BD-20, com três peças separadas ao longo de um eixo. Motor importado direto: valor aduaneiro de 274,00, preenchido por inteiro, conta 100%, entra com 274,00. Placa comprada de fornecedor nacional, origem 3: base de 164,00, preenchida pela metade, conta 50%, entra com 82,00. Carcaça nacional, origem 0: valor de 140,00, sem preenchimento, entra com 0. Fora das peças, etiquetas soltas mostram os tributos que não entram: Imposto de Importação de 27,40 no motor, ICMS de 36,00 e IPI de 10,00 na placa. Total da parcela importada: 356,00. Dividido pela saída média de maio, 910,00, dá 39,12%, origem 5.](./torno-fci-bomba-explodida.svg)

*Exemplo fictício: cada insumo entra com um peso, e os tributos ficam fora. Ilustração original Torno Studio, 2026.*

## Faixas de 40% e 70% no insumo comprado no país

O fornecedor nacional também pode vender um insumo com conteúdo importado. A cláusula 4ª do [convênio](https://www.legisweb.com.br/legislacao/?id=254622) dá três pesos:

| CI do insumo | Quanto entra na parcela |
|---|---|
| Até 40% | 0% |
| Acima de 40%, até 70% | 50% |
| Acima de 70% | 100% |

Essa tabela vale para insumo industrializado no país. O importado que o fornecedor só revendeu, em geral origem 2, entra por 100% da base. Já os bens da cláusula 3ª, como os sem similar nacional, os de processo produtivo básico e o gás natural, não entram na parcela importada, segundo o § 4º.

O dado nasce na nota do fornecedor. Na [conferência da NF-e de entrada](https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/), capture a origem e o número da FCI. Se a origem faltar ou contradisser o cadastro, recomendo deixar o cálculo pendente. Assumir 0% em silêncio reduz o CI sem ninguém decidir.

### Arredondamento

Não encontrei regra de arredondamento no convênio. Minha recomendação: compare com a precisão inteira e arredonde só para exibir ou exportar.

Um CI de 40,0049% aparece na tela como 40,00%. Ele continua superior a 40%. Se o sistema arredonda antes de comparar, o produto recebe origem 5 em vez de 3. O fiscal deve aprovar o critério por escrito, como em qualquer [regra de arredondamento](https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/).

## Penúltimo período: de que mês saem os valores

A ficha é individual por produto e usa a média ponderada, diz a cláusula 5ª do [convênio](https://www.legisweb.com.br/legislacao/?id=254622). Os valores são os do penúltimo período de apuração. Com apuração mensal, a ficha de julho olha para maio e a de agosto olha para junho.

Há meses sem movimento. O sistema precisa seguir esta ordem:

- **Sem saída interestadual:** usa as saídas internas, sem ICMS e IPI.
- **Sem importação, ou também sem saída interna:** usa o último período anterior em que a operação ocorreu.
- **Produto novo:** usa o preço de venda, sem ICMS e IPI. Em São Paulo, a [Portaria CAT 64/2013](https://www.contabeis.com.br/legislacao/61113/portaria-cat-64-2013/) fala em preço estimado.

A tela deve mostrar o mês usado em cada insumo e na venda, com o motivo do desvio.

![Exemplo fictício. Calendário de 2026, de maio a agosto, com apuração mensal. Uma seta liga maio à ficha de julho: venda média de 910,00, parcela importada de 356,00, conteúdo de importação de 39,12%, origem 5. Outra seta liga junho à ficha de agosto: venda média de 880,00, parcela de 356,00, conteúdo de 40,45%, origem 3, nova FCI. As notas de julho continuam ligadas à ficha anterior, que a nova não substitui.](./torno-fci-calendario-penultimo.svg)

*Exemplo fictício: a queda de preço de junho só aparece na ficha de agosto. Ilustração original Torno Studio, 2026.*

## Quando apresentar uma nova FCI

A apresentação é mensal, com dispensa enquanto o percentual não muda de forma relevante. O que conta como relevante varia entre os textos que consultei:

- **Convênio:** a dispensa acaba quando a mudança altera a **alíquota interestadual**, segundo a [cláusula 5ª](https://www.legisweb.com.br/legislacao/?id=254622).
- **São Paulo:** a dispensa acaba quando muda a **faixa** do conteúdo de importação, segundo o [artigo 6º da portaria](https://www.contabeis.com.br/legislacao/61113/portaria-cat-64-2013/). A entrega deve ocorrer antes da operação com o produto.

Um produto que vai de 65% para 72% mostra a diferença. A origem passa de 3 para 8, e a alíquota segue em 4%. Pela letra do convênio, há dispensa. Pela letra paulista, há nova ficha. Trate isso como parâmetro por UF, com nome de quem decidiu. Não pesquisei as regras dos outros estados.

**A regra dos 5% ficou para trás.** Ela estava no [Ajuste SINIEF 19/2012](https://www.normasbrasil.com.br/norma/ajuste-19-2012_246878.html), que consta como revogado em 2013. Não a encontrei no convênio nem na portaria. Procure esse parâmetro em sistemas antigos.

A dispensa alcança a apresentação. O cálculo precisa rodar todo mês, porque sem ele ninguém sabe se a faixa mudou. Essa é uma inferência minha.

## FCI na nota fiscal: autorizada pode estar errada

O [Convênio ICMS 88/2013](https://www.contabeis.com.br/legislacao/61665/convenio-icms-88-2013/) manda informar o número da FCI em campo próprio da NF-e. Na revenda sem nova industrialização, transcreve-se o número da nota de entrada.

O campo é [opcional no esquema do XML](https://share.linx.com.br/download/attachments/18561081/NT2013.005%28versao3.10NF-e%29.pdf?api=v2). Isso não o torna opcional na norma. A rejeição para número inexistente no cadastro consta, em [fonte secundária](https://buscadorncm.com.br/nfe/rejeicoes/465), como implementação futura, que o autorizador ainda não executa. A ativação pode variar por estado. A autorização da nota, portanto, não prova que a FCI está certa.

O bloqueio precisa ocorrer antes do envio. Recomendo três checagens:

1. Produto que exige FCI está sem número.
2. O número tem formato inválido, como letras minúsculas.
3. O número pertence a outro produto ou a uma ficha anterior, que continua ligada às notas antigas, mas já não vale para a nota em emissão.

A falta da ficha tem custo. O [Conselho de Contribuintes de Minas Gerais](https://www.fazenda.mg.gov.br/secretaria/conselho_contribuintes/acordaos/2016/1/22185161.pdf) manteve, em 2016, multa por FCI não entregue após intimação.

## O que o sistema precisa guardar

O [convênio](https://www.legisweb.com.br/legislacao/?id=254622) manda guardar os documentos pelo prazo decadencial. Confirme com o fiscal quantos anos isso significa no seu caso. Em São Paulo, a ficha nova [não substitui a anterior](https://www.contabeis.com.br/legislacao/61113/portaria-cat-64-2013/). Um campo único no cadastro do produto, sobrescrito a cada entrega, perde esse histórico.

Para cada ficha, guarde:

- insumos com descrição, NCM, GTIN, quantidade, valor e nota de origem;
- período usado na venda e em cada compra;
- CI com a precisão inteira e a faixa resultante;
- arquivo enviado, recibo e número devolvido;
- versão da regra, decisões do fiscal e usuário, na [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

A transmissão usa [programa validador e certificado digital](https://goias.gov.br/economia/ficha-de-conteudo-de-importacao-fci/), segundo página de 2013 da Secretaria da Economia de Goiás. O recibo não atesta que os valores estão corretos. No retorno, cada item pode ter [situação própria](https://docs.oracle.com/cd/E59116_01/doc.94/e58814/obtain_fci.htm), como descreve a documentação de um ERP. O sistema grava o número só nos itens aceitos.

## Exemplo: a BD-20 e os erros que mudam a origem

Todos os dados são inventados e valem por unidade. A placa vem de compra interna, com ICMS hipotético de 18% já incluído nos 200,00.

| Insumo | Conta | Entra |
|---|---|---|
| Motor importado direto | FOB 260,00 + frete 11,00 + seguro 3,00 = 274,00 | 274,00 |
| Placa nacional, origem 3 | 200,00 - ICMS 36,00 = 164,00; peso 50% | 82,00 |
| Carcaça nacional, origem 0 | 140,00; peso 0% | 0,00 |
| **Parcela importada** | | **356,00** |

O motor pagou 27,40 de Imposto de Importação. A placa teve 10,00 de IPI, e a nota somou 210,00. Nada disso entra.

As vendas interestaduais, sem ICMS e IPI:

```text
maio:   (100 x 920 + 50 x 890) / 150 = 910,00
junho:  (120 x 890 + 30 x 840) / 150 = 880,00

ficha de julho:   356,00 / 910,00 = 39,12%   origem 5
ficha de agosto:  356,00 / 880,00 = 40,45%   origem 3, nova FCI
```

Com essa parcela, o CI chega a 40% quando o preço médio é 890,00. Abaixo disso, a faixa muda. Um alerta de proximidade avisa o comercial antes da próxima campanha de desconto.

Agora, os mesmos dados com um erro de cada vez:

| Erro | Conta | CI | Origem gerada | Correta |
|---|---|---|---|---|
| Placa pelo total da nota | 379,00 / 910,00 | 41,65% | 3 | 5 |
| Imposto de Importação somado | 383,40 / 910,00 | 42,13% | 3 | 5 |
| Placa contada a 100% | 438,00 / 910,00 | 48,13% | 3 | 5 |
| Saída com ICMS | 356,00 / 1.000,00 | 35,60% | 5 | 3 |
| Motor só pelo FOB | 342,00 / 880,00 | 38,86% | 5 | 3 |
| Placa ignorada | 274,00 / 880,00 | 31,14% | 5 | 3 |

![Exemplo fictício. Régua do conteúdo de importação, com uma cancela em 40%. Abaixo de 40%, o resultado correto da ficha de julho: 39,12%, 356,00 sobre 910,00, origem 5. Acima de 40%, três resultados errados, calculados com a mesma venda de 910,00: 41,65%, com a placa pelo total da nota; 42,13%, com o Imposto de Importação somado ao motor; 48,13%, com a placa contada a 100%. Os três gerariam origem 3. Nota: 40% exatos ficam do lado da origem 5, com 7% ou 12%.](./torno-fci-regua-quarenta.svg)

*Exemplo fictício: três erros comuns de base empurram o mesmo produto para além da linha. Ilustração original Torno Studio, 2026.*

Há ainda um efeito de retorno. Em junho, o preço bruto médio era 1.000,00, com ICMS de 12%. Se a alíquota cai para 4% e o bruto não muda, o valor sem ICMS sobe para 960,00 e o CI desce para 37,08%. O produto pode alternar de faixa meses depois. O sistema deve alertar e deixar a decisão com o fiscal.

## Regra, recomendação e ponto em aberto

Separe os três no documento de requisitos:

| Tema | Situação |
|---|---|
| Bases sem ICMS e IPI, faixas de 40% e 70%, média ponderada | Regra, a confirmar no texto oficial |
| Nova FCI por alíquota ou por faixa | Textos diferentes no convênio e em São Paulo |
| Imposto de Importação fora da parcela | Leitura minha, com apoio indireto de um parecer |
| Comparar sem arredondar; bloquear nota sem número | Recomendação minha |
| Insumo sem origem confiável | Sem regra expressa nas fontes lidas |
| IBS e CBS no valor de saída | Em aberto |

### O que muda em 2027

Não achei norma que extinga a FCI ou altere seu cálculo. Busca sem resultado não prova que ela não exista. O ICMS continua: a [Emenda Constitucional 132/2023](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm) reduz as alíquotas de 2029 a 2032 e o extingue a partir de 2033.

A dúvida está no denominador. O convênio manda excluir ICMS e IPI e não menciona IBS e CBS. A SEFAZ-SP entende, segundo [notícia de fevereiro de 2026](https://www.reformatributaria.com/iva/sefaz-de-sp-confirma-novamente-ibs-cbs-no-calculo-do-icms-a-partir-de-2027/), que os dois integram a base do ICMS a partir de 2027. Essa posição não trata do CI. O projeto que os excluiria da base [deve ficar para 2027](https://www.reformatributaria.com/iva/camara-cancela-reuniao-sobre-exclusao-de-ibs-cbs-da-base-de-outros-tributos-projeto-deve-ficar-para-2027/).

O efeito é grande. Com 10% hipotéticos somados aos 880,00, o CI de 40,45% cairia para 36,78%. Peça um parâmetro com vigência e responsável. Sem ele preenchido, o sistema deixa pendentes as fichas com vendas de 2027 em diante e avisa o fiscal. A emissão da nota está em [IBS e CBS na NF-e](https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/).

## 14 testes de aceite do cálculo da FCI

Rode em homologação, com o fiscal presente. O método está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Nº | Caso | Resultado esperado |
|---|---|---|
| 1 | Ficha de julho, com dados de maio | 356,00 / 910,00 = 39,12%; origem 5; FCI gerada mesmo abaixo de 40% |
| 2 | Ficha de agosto, com dados de junho | 356,00 / 880,00 = 40,45%; origem 3; alerta de mudança; nova FCI |
| 3 | Lançar 27,40 de Imposto de Importação no custo do motor | Parcela do motor continua 274,00; a memória mostra o imposto excluído |
| 4 | Placa com CI de 40%, 70% e 70,01% | Entra com 0,00; 82,00; 164,00 |
| 5 | Parcela de 4.000,00 e depois de 4.000,49, sobre 10.000,00 | 40% exatos: origem 5. 40,0049%: origem 3, mesmo exibido como 40,00% |
| 6 | Forçar média simples em maio: 905,00 | Recusa; usa a ponderada, 910,00 |
| 7 | Junho sem venda interestadual, com venda interna | Usa a venda interna sem ICMS e IPI; registra o motivo |
| 8 | Junho sem importação do motor; última em abril | Usa abril só para o motor; mostra a data |
| 9 | Produto novo, mesma parcela, preço estimado de 900,00 sem ICMS e IPI | 39,56%; origem 5; marca "produto novo"; recalcula quando houver histórico |
| 10 | CI de 65% para 72% | Origem de 3 para 8. São Paulo: nova FCI. Outra UF: segue o parâmetro assinado; sem parâmetro, fica pendente |
| 11 | CI de 45% para 52% | Mesma faixa e mesma alíquota: sem exigência de nova FCI; o cálculo fica gravado. Exigir pela regra dos 5% reprova |
| 12 | NF-e com origem 3: sem número; com letras minúsculas; com número de outro produto; com número de ficha anterior | Quatro bloqueios antes do envio, com mensagens distintas |
| 13 | Placa sem origem confiável na nota de entrada | Cálculo pendente; nunca assume 0%; o fiscal decide e assina |
| 14 | Retorno com um item aceito e outro recusado, importado duas vezes; depois, abrir uma nota de julho | Número só no aceito, sem duplicar; a nota de julho mantém a ficha antiga e abre a memória |

Os testes 3, 5, 12 e 13 seguem recomendações minhas. O fiscal aprova o resultado esperado antes da execução.

**Recomendo reprovar o aceite** se o sistema errar os testes 1 ou 2, arredondar antes de comparar ou apagar a ficha anterior.

## Módulo do ERP, ferramenta fiscal ou sob medida

**Módulo do ERP** costuma ser o primeiro a avaliar, porque já tem notas e estrutura. Peça os testes 3, 4, 10 e 14 na sua base.

**Ferramenta fiscal especializada** pode servir quando há muitos produtos ou mais de um ERP. Verifique de onde ela lê o valor aduaneiro e a origem do insumo.

**Sob medida** faz sentido para uma lacuna delimitada: montar a parcela importada, conferir o cálculo do ERP ou guardar a memória. Mantenha um só responsável pelo número que vai para a nota.

## Dúvidas frequentes

**Revenda precisa de FCI?** Sem nova industrialização, a nota leva o número recebido na entrada.

**O produto passou a ter só insumos nacionais. Envio ficha zerada?** Uma [resposta à consulta de São Paulo](https://rotadajurisprudencia.com.br/wp-content/uploads/2026/07/RC_33527_2026.pdf), de 2026, diz para usar origem 0, sem FCI zerada. Ela responde a um contribuinte paulista.

**A venda interna exige FCI?** O convênio deixa a critério do estado. A [portaria paulista](https://www.contabeis.com.br/legislacao/61113/portaria-cat-64-2013/) exige.

## O que este artigo não conferiu

- As páginas oficiais do convênio e da portaria não abriram. Onde conferir, em links que não abri: [Convênio 38/2013 no CONFAZ](https://www.confaz.fazenda.gov.br/legislacao/convenios/2013/CV038_13), [Portaria CAT 64/2013 na SEFAZ-SP](https://legislacao.fazenda.sp.gov.br/Paginas/pcat642013.aspx) e [portal da FCI](https://portal.fazenda.sp.gov.br/servicos/fci).
- O leiaute oficial do arquivo. Peça ao fornecedor a versão do manual que ele segue.
- As regras atuais da NF-e no portal nacional.

## Próximo passo

Escolha um produto com CI entre 35% e 45%. Refaça a conta com a nota do fornecedor, a declaração de importação e as vendas do penúltimo período. Compare com o número que o sistema gerou e anote cada diferença de base. Leve a conta e as dúvidas do fiscal à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) para transformá-las em regras e testes de aceite.

*Fontes consultadas em 30 de dezembro de 2026 com ferramenta que extrai e resume a página, e não o texto bruto. O convênio, o ajuste, a portaria paulista e a resposta à consulta foram lidos em espelhos de terceiros. Confirme os textos em vigor no CONFAZ e na SEFAZ do seu estado antes de configurar o sistema.*
