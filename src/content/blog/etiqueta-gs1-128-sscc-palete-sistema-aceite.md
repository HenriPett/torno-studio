---
content_id: torno-artigo-pt-20261230-etiqueta-gs1-128-sscc
intent_id: buyer-gs1-128-sscc-logistic-label-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Etiqueta GS1-128 com SSCC no palete: numeração, dígito verificador, combinação de identificadores, separador de campo, datas, tamanho do símbolo, reimpressão, remontagem, aviso de embarque e critérios de aceite'
h1: 'Etiqueta GS1-128 com SSCC no palete: o que o sistema precisa gerar, recusar e como testar'
seo_title: 'Etiqueta GS1-128 e SSCC: 14 testes de aceite | Torno'
seo_description: 'Etiqueta GS1-128 no palete: como montar o SSCC, calcular o dígito verificador, separar lote e quantidade, reimprimir e testar o sistema em 14 casos.'
summary: 'Roteiro para logística, expedição e TI que vão especificar ou aceitar a etiqueta logística de palete: montagem do SSCC e conta do dígito, escolha dos identificadores, combinações recusadas, separador depois do lote, validade com dia 00, tamanho do símbolo no papel, numeração concorrente, reimpressão, remontagem, aviso de embarque, exemplo fictício e 14 testes com resultado esperado.'
primary_question: 'O que o sistema precisa gerar e recusar na etiqueta GS1-128 com SSCC do palete, e como testar isso antes de aceitar?'
proposed_path: /blog/etiqueta-gs1-128-sscc-palete-sistema-aceite/
canonical_url: https://tornostudio.com/blog/etiqueta-gs1-128-sscc-palete-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: 'Logística, expedição, TI e qualidade de indústrias e distribuidoras que expedem paletes identificados.'
buyer_stage: 'Especificação, contratação e aceite de etiquetador pronto, módulo de ERP ou WMS, ou desenvolvimento sob medida.'
scope: 'Estrutura do SSCC e dígito verificador; identificadores 00, 01, 02, 10, 17 e 37; combinações recusadas; separador de campo; datas; tamanho, posição e qualidade do símbolo; numeração concorrente; reimpressão; remontagem; reutilização; aviso de embarque; exemplo fictício; aceite; escolha da solução.'
not_scope: 'Contratação do prefixo de empresa GS1; exigências particulares de varejistas; formato da mensagem eletrônica do aviso; preenchimento da NF-e; endereçamento no armazém; separação e romaneio; saldo de paletes vazios; comparação ou ranking de produtos; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-30T15:13:08Z'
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
  - path: https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/
    reason: 'Trata separação, conferência e romaneio; aqui a etiqueta gerada depois que o palete fecha.'
  - path: https://tornostudio.com/blog/enderecamento-estoque-armazem-sistema-aceite/
    reason: 'Trata onde o palete está guardado; aqui a identificação do próprio palete.'
  - path: https://tornostudio.com/blog/controle-paletes-vale-palete-saldo-sistema-aceite/
    reason: 'Trata o saldo do palete vazio entre empresas; aqui a carga montada.'
  - path: https://tornostudio.com/blog/leitor-codigo-barras-sistema-requisitos-aceite/
    reason: 'Trata o ensaio do leitor com o aplicativo; aqui o separador que ele precisa entregar.'
  - path: https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/
    reason: 'Trata o controle do lote e da validade no estoque; aqui a codificação dos dois na etiqueta.'
  - path: https://tornostudio.com/blog/edi-automotivo-programacao-entregas-sistema-aceite/
    reason: 'Trata o aviso de embarque no setor automotivo; aqui a relação entre SSCC e conteúdo.'
  - path: https://tornostudio.com/blog/edicao-simultanea-sistema-conflitos/
    reason: 'Trata conflitos de edição em geral; aqui duas estações pedindo número ao mesmo tempo.'
  - path: https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/
    reason: 'Trata o uso sem rede; aqui a reserva de faixas de numeração.'
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: 'Trata o conteúdo do registro de auditoria; aqui a reimpressão com motivo.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar as regras da etiqueta em requisitos e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'GS1 Logistic Label Guideline, Release 1.3: estrutura e atribuição do SSCC (3.1, 3-2); SSCC existente não é substituído nem alterado (2.3); uso dos identificadores 01, 02 e 37 (4-1 a 4-4, 4-14); datas (4-22); mais de um lote (4-24); ordem, tamanho e disposição dos códigos (6-11 a 6-25); formatos de etiqueta (7); posição no palete (8-1 a 8-3); remontagem (9.1); aviso de embarque (9-19).'
    reference: 'https://ref.gs1.org/guidelines/logistic-label/'
    entity: 'GS1, GS1 Logistic Label Guideline, Release 1.3'
    source_date: '2019-07'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Guia de 2019, anterior à versão 26.0 das General Specifications. Não trata de etiqueta danificada: manter o SSCC na reimpressão é inferência da Torno. A regra 4-20 admite um só valor de data na etiqueta; não detalhada no artigo.'
  - classification: FATO
    claim: 'A página oficial das GS1 General Specifications indica a Release 26.0, de janeiro de 2026.'
    reference: 'https://ref.gs1.org/standards/genspecs/'
    entity: 'GS1, GS1 General Specifications, página da versão'
    source_date: '2026-01'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página. Usada só para a versão; o PDF oficial não foi aberto.'
  - classification: FATO
    claim: 'GS1 General Specifications 26.0, capítulo 3: formato dos identificadores 00, 01, 02, 10, 11, 15, 17, 37, 310n, 330n e 400; datas em AAMMDD; dia 00 lido como último dia do mês e admitido em 11, 12, 13, 15, 16 e 17.'
    reference: 'https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-03'
    entity: 'GS1 General Specifications 26.0, capítulo 3, cópia hospedada por terceiro'
    source_date: '2026-01'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Cópia de terceiro, não comparada com o PDF oficial. A regra do dia 00 mudou em 01/01/2025 para produtos de saúde regulados.'
  - classification: FATO
    claim: 'GS1 General Specifications 26.0, capítulo 4: associações obrigatórias e inválidas entre identificadores (Tabela 4-5); SSCC permanece durante a vida da unidade e não é realocado dentro de um ano da data de expedição (4.3.1.1); hierarquia de unidades logísticas (4.3.2).'
    reference: 'https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-04'
    entity: 'GS1 General Specifications 26.0, capítulo 4, cópia hospedada por terceiro'
    source_date: '2026-01'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Cópia de terceiro, não comparada com o PDF oficial. Exigência setorial ou regulatória pode ampliar o prazo de um ano. A tabela também admite o identificador 8026 no lugar do 02, caso não tratado no artigo.'
  - classification: FATO
    claim: 'GS1 General Specifications 26.0, item 5.4.1: máximo de 48 caracteres de dados e 165,10 mm de comprimento, com zonas de silêncio, no símbolo GS1-128.'
    reference: 'https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-05'
    entity: 'GS1 General Specifications 26.0, capítulo 5, cópia hospedada por terceiro'
    source_date: '2026-01'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Cópia de terceiro. O trecho lido não diz se o separador entra na contagem de 48; a GS1 Nova Zelândia (support.gs1nz.org, GS1-128 Barcode Specifications) diz que entra, e o artigo conta assim.'
  - classification: FATO
    claim: 'GS1 General Specifications 26.0, capítulo 7: FNC1 preferido e ASCII 29 como alternativa (7.8.4); prefixos de tamanho predefinido (7.8.5); separador depois de campo predefinido não recomendado (7.8.6.1) e obrigatório depois dos demais, salvo no último (7.8.6.2).'
    reference: 'https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-07'
    entity: 'GS1 General Specifications 26.0, capítulo 7, cópia hospedada por terceiro'
    source_date: '2026-01'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página; texto bruto não lido. Cópia de terceiro, não comparada com o PDF oficial.'
  - classification: FATO
    claim: 'O leitor transmite o separador como o caractere GS.'
    reference: 'https://www.gs1.org/docs/barcodes/GSCN_16_477_FNC1.pdf'
    entity: 'GS1, GSCN 16-477'
    source_date: '2016'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume o documento; texto bruto não lido. Nota de mudança de 2016.'
  - classification: FATO
    claim: 'Cálculo manual do dígito verificador: pesos 3 e 1 alternados e subtração a partir do múltiplo de dez igual ou superior.'
    reference: 'https://gs1.org/how-calculate-check-digit-manually'
    entity: 'GS1, How to calculate a check digit manually'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página; data não localizada. As contas do artigo foram refeitas em Python.'
  - classification: FATO
    claim: 'A GS1 Brasil define o SSCC como identificador de unidade logística e o relaciona à troca eletrônica de dados e ao aviso de embarque.'
    reference: 'https://gs1br.org/sscc'
    entity: 'GS1 Brasil, página do SSCC'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página. Página institucional; os PDFs técnicos da GS1 Brasil não foram lidos.'
  - classification: FATO
    claim: 'Especificação de qualidade 1.5/10/660 para o GS1-128 em unidade logística; X máximo alcançável de 0,940 mm no símbolo com SSCC.'
    reference: 'https://ref.gs1.org/standards/genspecs/gscn/2016/GSCN_16-434_Table2and5.pdf'
    entity: 'GS1, GSCN 16-434'
    source_date: '2016'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume o documento. Nota de 2016. Não cita a ISO/IEC 15416.'
  - classification: FATO
    claim: 'A tabela de qualidade reproduzida na nota de 2026 indica, para o GS1-128 com SSCC, grau 1.5, abertura 10 e comprimento de onda 660 nm.'
    reference: 'https://ref.gs1.org/standards/genspecs/gscn/2026/GSCN-26-081-ExtPackApp.pdf'
    entity: 'GS1, GSCN 26-081, Tabela 5-43'
    source_date: '2026-05'
    checked_at: '2026-12-30T15:18:33Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume o documento. A nota trata de outro tema e reproduz a tabela da versão 26.0.'
  - classification: FATO
    claim: 'O modelo de relatório de verificação de códigos lineares usa o grau de qualidade da ISO/IEC 15416.'
    reference: 'https://ref.gs1.org/standards/genspecs/gscn/2025/GSCN-25-266-Verification.pdf'
    entity: 'GS1, GSCN 25-266'
    source_date: '2025-12'
    checked_at: '2026-12-30T15:18:33Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume o documento. A ISO/IEC 15416 não foi lida.'
  - classification: FATO
    claim: 'Um símbolo 2D pode acompanhar o GS1-128 na etiqueta logística e deve conter todos os elementos dele; se a unidade só comporta etiqueta A6, 4 x 6 polegadas ou menor, o 2D pode ser usado sozinho, com o GS1-128 ainda recomendado.'
    reference: 'https://www.gs1.org/docs/barcodes/GSCN_18-207_Scan4Transport.pdf'
    entity: 'GS1, GSCN 18-207, Scan4Transport'
    source_date: '2020'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume o documento. Vigência da redação não confirmada na versão 26.0.'
  - classification: FATO
    claim: 'O guia da GS1 sobre 2D no varejo exclui as unidades lidas na distribuição.'
    reference: 'https://ref.gs1.org/guidelines/2d-in-retail/'
    entity: 'GS1, guia 2D in Retail, versão 1.2.0'
    source_date: '2026-12'
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai e resume a página. Exigências próprias de varejistas não pesquisadas.'
  - classification: FATO
    claim: 'A tabela de prefixos da GS1 indica o 952 como usado para demonstrações e exemplos do sistema GS1.'
    reference: 'https://www.gs1.org/standards/id-keys/company-prefix'
    entity: 'GS1, GS1 Company Prefix'
    source_date: 'SEM DADO'
    checked_at: '2026-12-30T15:14:35Z'
    limit: 'Conferido em 2026-12-30 com ferramenta que extrai a página, a partir de cópia armazenada sem data. Sustenta a faixa 952; a sequência 9521234 foi composta para o artigo.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Molhos Ltda., o prefixo 9521234, o GTIN 19521234560019, o lote MT2612A, os SSCC, as quantidades, as datas e os testes são modelo editorial.'
    reference: 'Modelo editorial; contas refeitas em Python em 30/12/2026. SSCC: seriais 1, 2, 3 e 4 têm somas 47, 50, 53 e 56 e dígitos 3, 0, 7 e 4. GTIN-14: soma 71, dígito 9. Módulos com zonas de silêncio: SSCC 176; 02+37 176; 17+10 209; 02+17+37+10 com separador 330. Com X de 0,495 mm: 87,12; 87,12; 103,46; 163,35 mm. Com X de 0,94 mm: SSCC 165,44 mm; 17+10 196,46 mm.'
    entity: Torno
    checked_at: '2026-12-30T15:13:08Z'
    limit: 'Não representam cliente, produto, prefixo contratado nem sistema entregue. A contagem de módulos supõe a codificação mais curta entre os conjuntos B e C do Code 128; a impressora pode codificar de outro modo.'
---

*Leitura estimada: 12 minutos.*

**Para aceitar a etiqueta GS1-128 de palete, confira se o sistema gera um SSCC único com dígito verificador correto, codifica só combinações válidas de dados, separa os campos de tamanho variável e mantém o mesmo número até o fim da vida daquele palete.** Os 14 testes deste artigo verificam isso antes da primeira carga.

Uma etiqueta pode ler bem e estar errada. Se falta um separador depois do lote e o sistema não valida a combinação, o leitor apita, o lote é gravado como `MT2612A3760` e a quantidade de 60 caixas desaparece.

As regras sem fonte citada são recomendações minhas. Empresa, produto, números e datas do exemplo são inventados. O prefixo 9521234 também é inventado, dentro da faixa 952, que a GS1 [reserva para demonstrações e exemplos](https://www.gs1.org/standards/id-keys/company-prefix). Não use esses códigos em carga real.

## O que é SSCC e onde ele entra

O SSCC identifica uma unidade logística, como um palete montado para transporte. A [GS1 Brasil](https://gs1br.org/sscc) o relaciona também à troca eletrônica de dados e ao aviso de embarque. O GTIN diz qual é o produto; o SSCC diz qual é aquele palete.

A etiqueta GS1-128 leva o código de barras que carrega esses dados. Cada dado vem depois de um identificador de aplicação, chamado de AI: (00) para o SSCC, (10) para o lote e assim por diante.

A fronteira que recomendo:

- **WMS ou expedição:** decide o que vai no palete, na [separação e conferência](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/).
- **Módulo de etiqueta:** recebe o conteúdo fechado, gera o SSCC, valida os dados e imprime.
- **Armazém:** registra [em que endereço](https://tornostudio.com/blog/enderecamento-estoque-armazem-sistema-aceite/) o palete está.
- **Conta-corrente de paletes:** cuida do [estrado vazio](https://tornostudio.com/blog/controle-paletes-vale-palete-saldo-sistema-aceite/), que tem outra história.

Uso duas fontes principais. O [guia da etiqueta logística da GS1](https://ref.gs1.org/guidelines/logistic-label/), versão 1.3, de julho de 2019, é oficial. As [General Specifications estão na versão 26.0](https://ref.gs1.org/standards/genspecs/), de janeiro de 2026, mas eu li os capítulos em uma **cópia hospedada por terceiro**, sem comparar com o PDF oficial. Quando cito "especificação 26.0", é essa cópia.

## Montar o SSCC e calcular o dígito verificador

O exemplo é um só. A fictícia **Exemplo Molhos Ltda.** fecha um palete com 60 caixas iguais. GTIN da caixa: 19521234560019. Lote: MT2612A. Validade: 31/08/2027.

O SSCC tem [18 dígitos](https://ref.gs1.org/guidelines/logistic-label/): extensão, prefixo de empresa GS1, referência serial e dígito verificador.

| Parte | Valor | Quem define |
|---|---|---|
| Extensão | 0 | A empresa, de 0 a 9 |
| Prefixo de empresa | 9521234 | GS1; aqui, da faixa de exemplos |
| Referência serial | 000000001 | O sistema |
| Dígito verificador | 3 | A conta |

A [conta publicada pela GS1](https://gs1.org/how-calculate-check-digit-manually) usa pesos 3 e 1, alternados. No SSCC, o primeiro dígito tem peso 3.

```text
dígito  0  9  5  2  1  2  3  4  0  0  0  0  0  0  0  0  1
peso    3  1  3  1  3  1  3  1  3  1  3  1  3  1  3  1  3
produto 0  9 15  2  3  2  9  4  0  0  0  0  0  0  0  0  3

soma = 47   múltiplo de dez igual ou superior = 50
dígito = 50 - 47 = 3
SSCC = 095212340000000013
```

Teste também a soma que já termina em zero. Com o serial 000000002, a soma é 50 e o dígito é 0. Um programa que calcula "10 menos o resto" sem tratar esse caso devolve 10 e estraga o número.

**Guarde o SSCC como texto.** Em campo numérico, o zero inicial some e sobram 17 dígitos.

Quem cria a unidade logística atribui o número, [com o próprio prefixo](https://ref.gs1.org/guidelines/logistic-label/). Se o palete chega sem SSCC, a parte seguinte pode atribuir um.

## Quais dados entram na etiqueta

A primeira pergunta é se o palete, inteiro, é vendido como um item com GTIN próprio. O [guia da GS1](https://ref.gs1.org/guidelines/logistic-label/) separa três situações (itens 4-1 a 4-3):

| Palete | O que codificar |
|---|---|
| É ele próprio um item comercial | (00); o GTIN do palete pode ir em (01) |
| Tem itens iguais e não é item comercial | (00); o conteúdo pode ir em (02), com o GTIN da caixa, sempre junto de (37), com a quantidade |
| É misto e não é item comercial | (00), sem GTIN nem dados de item |

O palete do exemplo cai na segunda linha. O (37) vale 60 porque conta as caixas identificadas no (02).

![Exemplo fictício. Etiqueta logística em papel A5 em pé, com 148 mm de largura, vista de frente, ao lado do desenho pequeno de um palete. No topo, texto comum: Exemplo Molhos Ltda., 60 caixas, lote MT2612A, validade 31/08/2027. Abaixo, três códigos de barras empilhados, com barras verticais e a leitura humana sob cada um. Primeiro: (02)19521234560019(37)60, com 87,12 mm. Segundo: (17)270831(10)MT2612A, com 103,46 mm. Terceiro, o mais baixo: (00)095212340000000013, com 87,12 mm. Chamadas em azul nomeiam cada parte: 02, GTIN da caixa contida; 37, quantidade de caixas; 17, validade; 10, lote; 00, SSCC. O SSCC aparece dividido em extensão 0, prefixo 9521234 de demonstração, serial 000000001 e dígito verificador 3. No palete, cotas mostram os códigos entre 400 e 800 mm da base e a pelo menos 50 mm da borda vertical. Nota: medidas dos códigos com X de 0,495 mm, incluindo zonas de silêncio; os parênteses são impressos, não codificados.](./torno-gs1-etiqueta-anatomia.svg)

*Exemplo fictício: três códigos na mesma etiqueta, com o SSCC no mais baixo. Ilustração original Torno Studio, 2026.*

### O que o sistema precisa recusar

A checagem deve olhar a **etiqueta inteira**, porque os dados podem estar divididos em mais de um código.

| Combinação | Por que recusar | Base |
|---|---|---|
| Etiqueta sem (00) | O SSCC é obrigatório | Guia, 6-13 |
| (01) com (02) | Palete vendido como item e conteúdo ao mesmo tempo | Guia, 4-4 |
| (01) com (37) | Quantidade sem o item contido | Guia, 4-14 |
| (02) sem (00) e (37), ou (37) sem (00) e (02) | Informação pela metade | Especificação 26.0, Tabela 4-5 |
| (10), (11), (15) ou (17) sem GTIN associado | Lote ou data de produto desconhecido | Especificação 26.0, Tabela 4-5 |
| GTIN iniciado em 9 sem nenhum dos complementos previstos | Item de medida variável precisa de contagem variável (30), de medida comercial, como o peso (310n), ou das dimensões de bobina (8001); item feito sob encomenda precisa do (242) | Especificação 26.0, Tabela 4-5 |
| Dois lotes, ou o mesmo AI repetido | O destino não sabe qual vale | Guia, 4-24 e 6-23 |

A [Tabela 4-5](https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-04) tem outras associações, inclusive o AI 8026 no lugar do (02). Peça ao fornecedor a lista que ele valida.

## O separador que impede o lote de engolir a quantidade

Alguns campos têm tamanho predefinido: (00), (01), (02), as datas e os pesos (310n) e (330n). O sistema sabe onde terminam. O lote (10) vai até 20 caracteres, a quantidade (37) até 8 dígitos e o pedido do cliente (400) até 30 caracteres. São [formatos do capítulo 3](https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-03) da especificação 26.0.

Depois desses três, é preciso um separador, salvo se o campo for o último do código. No GS1-128, o preferido é o FNC1, segundo o [capítulo 7](https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-07). O leitor o entrega ao sistema como o [caractere GS](https://www.gs1.org/docs/barcodes/GSCN_16_477_FNC1.pdf).

Imagine que a etiqueta leve validade, lote e quantidade no mesmo código:

```text
com separador:  1727083110MT2612A<GS>3760
  validade 270831 | lote MT2612A | quantidade 60

sem separador:  1727083110MT2612A3760
  validade 270831 | lote MT2612A3760 | quantidade ausente
```

`MT2612A3760` tem 11 caracteres. É um lote válido no formato, então nenhum erro aparece no campo. A regra de combinação salva o caso: há (02) na etiqueta e falta (37), logo o sistema recusa.

![Exemplo fictício. Dois trilhos horizontais comparam a mesma leitura, como vagões engatados. Trilho de cima, com separador: vagão 17, validade 270831; vagão 10, lote MT2612A; um engate destacado com as letras GS; vagão 37, quantidade 60. Resultado: três campos, lote MT2612A, 60 caixas. Trilho de baixo, sem separador: vagão 17, validade 270831; um único vagão comprido, em vermelho, 10, lote MT2612A3760, com 11 caracteres, que engoliu o 37 e o 60. Resultado: dois campos, quantidade ausente; como a etiqueta tem o 02, o sistema recusa. Nota no rodapé: o lote aceita até 20 caracteres, por isso 11 não gera erro de tamanho.](./torno-gs1-separador-lote.svg)

*Exemplo fictício: sem o separador, o lote absorve o campo seguinte e continua parecendo válido. Ilustração original Torno Studio, 2026.*

O [guia](https://ref.gs1.org/guidelines/logistic-label/) sugere pôr os campos fixos antes dos variáveis (6-11), sem obrigar. Na etiqueta do exemplo, cada código tem só um campo variável, no fim, e dispensa separador.

O sistema ainda precisa tratar o GS em etiquetas de terceiros. Verifique se a configuração do [leitor](https://tornostudio.com/blog/leitor-codigo-barras-sistema-requisitos-aceite/) preserva esse caractere até o aplicativo.

## Datas e o dia 00

As datas vão em AAMMDD: 31/08/2027 vira `270831`. Se a empresa só controla mês e ano, a validade pode sair como `270800`. O [capítulo 3](https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-03) manda ler o dia 00 como o último dia do mês, ou seja, 31/08/2027. Em ano bissexto, `280200` vira 29/02/2028.

O guia de 2019 só cita a omissão do dia em (15) e (17), consumo preferencial e validade (4-22). A especificação 26.0 é mais ampla e a admite também em (11), (12), (13) e (16). A regra mudou em 1º de janeiro de 2025 para produtos de saúde regulados; confirme se é o seu caso. O uso do lote e da validade depois da leitura está em [estoque por lote e FEFO](https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/).

## O código cabe no papel?

O símbolo GS1-128 aceita até [48 caracteres de dados e 165,10 mm de comprimento](https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-05), já com as zonas de silêncio, as margens em branco dos dois lados. O módulo X, a largura da barra mais fina, vai de [0,495 a 0,94 mm](https://ref.gs1.org/guidelines/logistic-label/) (6-15).

A conta do código que traz só o SSCC:

```text
início 11 + FNC1 11 + 10 pares x 11 + verificação 11 + fim 13 = 156
zonas de silêncio: 10 de cada lado                            =  20
total                                                         = 176 módulos

X = 0,495 mm:  176 x 0,495 =  87,12 mm
X = 0,94 mm:   176 x 0,94  = 165,44 mm   passa de 165,10
```

No X máximo, até o SSCC sozinho passa do limite na conta, por 0,34 mm. Mesmo assim, uma [nota da GS1 de 2016](https://ref.gs1.org/standards/genspecs/gscn/2016/GSCN_16-434_Table2and5.pdf) dá 0,940 mm como o X máximo alcançável no símbolo com SSCC. Não reprove o sistema por essa diferença; combine o critério com o fornecedor. Já o código com (17) e (10) do exemplo tem 209 módulos e chega a 196,46 mm com X de 0,94: esse não passa. O sistema precisa calcular o comprimento, além de conferir se X está na faixa.

Há também o papel. Juntar (02), (17), (37) e (10) em um código dá 38 caracteres, com o separador, e, na minha conta, 330 módulos: 163,35 mm com X de 0,495. Atende aos dois limites e não cabe em uma folha A5 em pé, de 148 mm. Por isso a etiqueta do exemplo tem três códigos.

### Posição e qualidade

Do [guia da GS1](https://ref.gs1.org/guidelines/logistic-label/), vale levar ao requisito:

- altura mínima das barras de 31,75 mm e barras na vertical (6-18 e 6-20);
- texto legível com pelo menos 3 mm, abaixo do código, com parênteses impressos e não codificados (6-21 e 6-22);
- SSCC no código mais baixo e, em etiqueta A6 ou 4 x 6 polegadas, sem outros dados junto dele (6-14 e 6-25);
- códigos entre 400 e 800 mm da base do palete e a 50 mm ou mais da borda vertical (8-1 e 8-2);
- em palete com menos de 400 mm, o mais alto possível;
- etiqueta em dois lados, como recomendação (8-3).

Para a impressão, uma [nota da GS1 de 2016](https://ref.gs1.org/standards/genspecs/gscn/2016/GSCN_16-434_Table2and5.pdf) indica a especificação de qualidade 1.5/10/660, e uma [nota de 2026](https://ref.gs1.org/standards/genspecs/gscn/2026/GSCN-26-081-ExtPackApp.pdf) repete os mesmos valores para o GS1-128 com SSCC. Para códigos lineares, o [modelo de verificação da GS1](https://ref.gs1.org/standards/genspecs/gscn/2025/GSCN-25-266-Verification.pdf) usa o grau da ISO/IEC 15416, norma que não li.

## A vida do SSCC: criar, reimprimir, remontar, encerrar

**Criar.** Duas estações podem fechar paletes no mesmo segundo. O número deve sair de um contador único, reservado antes da impressão, para evitar [conflito entre usuários](https://tornostudio.com/blog/edicao-simultanea-sistema-conflitos/). Se a doca trabalha [sem rede](https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/), cada estação recebe uma faixa própria. Buraco na sequência é aceitável; repetição, não.

**Reimprimir.** Ao tratar de acrescentar ou trocar um segmento da etiqueta, o guia diz que um SSCC já presente [nunca deve ser substituído ou alterado](https://ref.gs1.org/guidelines/logistic-label/) (2.3). Ele não trata de etiqueta rasgada. Minha inferência: a segunda via leva o mesmo SSCC, porque o palete é o mesmo. O sistema registra via, motivo e usuário na [trilha](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/). No palete recebido de fornecedor, guarde o número dele.

**Remontar.** Quando o consolidador desfaz paletes e monta outros, as etiquetas velhas saem e entram [novas](https://ref.gs1.org/guidelines/logistic-label/) (9.1). O sistema encerra o número antigo e guarda para onde foi cada caixa.

**Retirar parte.** Não achei regra para o palete que perde algumas caixas e segue viagem. Combine com o parceiro. Em qualquer caso, a quantidade impressa em (37) não pode continuar valendo 60.

**Empilhar unidades.** Se paletes menores formam uma unidade maior, ela recebe o próprio SSCC. A especificação 26.0 recomenda que [só o código do nível superior fique legível](https://cli.im/knowledge/compliance-labels/coding-systems/coding-systems/standards/group/gs1-general-specifications-standard-release26-chapter-04) (4.3.2); cubra os demais para o leitor não pegar o número errado.

**Reutilizar.** A especificação 26.0 proíbe realocar o número dentro de um ano da data de **expedição** (4.3.1.1), e o setor ou o regulador pode exigir mais. Recomendo nunca reutilizar.

![Exemplo fictício. Mapa de três linhas, como linhas de metrô, de 05/01/2027 a 12/01/2028, uma para cada SSCC. Linha azul, 095212340000000013: criado em 05/01/2027 com 60 caixas; 07/01/2027, etiqueta rasgada, segunda via com o mesmo número; 12/01/2027, expedido, com aviso de embarque; marca em 12/01/2028, um ano da expedição, com o texto antes disso a GS1 proíbe reutilizar; recomendação: nunca reutilizar. Linha laranja, 095212340000000020: criado em 05/01/2027 com 60 caixas; 11/01/2027, desmontado e encerrado, sem expedição; 20 caixas voltam ao estoque e 40 seguem por uma baldeação até a linha verde. Linha verde, 095212340000000037: criado em 11/01/2027, palete misto com as 40 caixas recebidas e 15 de outro produto, total 55 caixas; a etiqueta GS1-128 traz só o SSCC, sem GTIN, lote ou quantidade.](./torno-gs1-vida-sscc.svg)

*Exemplo fictício: a segunda via mantém o número, e a remontagem cria outro. Ilustração original Torno Studio, 2026.*

A linha laranja esconde um detalhe. O SSCC final 0020 nunca foi expedido, então não há data para contar um ano. O sistema não pode tratá-lo como livre.

### Aviso de embarque

O guia recomenda que o aviso informe [o SSCC e os itens de cada unidade](https://ref.gs1.org/guidelines/logistic-label/) (9-19). Assim o cliente encontra o conteúdo, inclusive do palete misto. O aviso deve sair da mesma base da etiqueta, depois do carregamento conferido. Veja um caso setorial em [EDI automotivo](https://tornostudio.com/blog/edi-automotivo-programacao-entregas-sistema-aceite/).

## E o código 2D em 2027?

A meta de 2027 trata do ponto de venda. O [guia da GS1 para 2D no varejo](https://ref.gs1.org/guidelines/2d-in-retail/) deixa fora as unidades lidas na distribuição, como o palete deste artigo. Uma [nota de 2020](https://www.gs1.org/docs/barcodes/GSCN_18-207_Scan4Transport.pdf) permite acrescentar um 2D à etiqueta logística, além do GS1-128 e com todos os dados dele. Se a unidade só comporta etiqueta A6, 4 x 6 polegadas ou menor, a nota admite o 2D sozinho, mas ainda recomenda o GS1-128. Não confirmei a redação vigente. Nada nessas fontes manda retirar o GS1-128 do palete.

## 14 testes de aceite da etiqueta

Rode em homologação, com a impressora, o papel e o leitor que irão para uso. O método está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Nº | Caso | Resultado esperado |
|---|---|---|
| 1 | Gerar SSCC com extensão 0, prefixo 9521234 e serial 000000001 | `095212340000000013`, 18 posições, com o zero inicial |
| 2 | Gerar com serial 000000002 | `095212340000000020`; o dígito é 0, nunca 10 |
| 3 | Último serial igual a 1; duas estações pedem número juntas | Uma recebe `095212340000000020`, a outra `095212340000000037` |
| 4 | Digitar `095212340000000018` | Recusa; informa dígito esperado 3; nada é gravado |
| 5 | Imprimir o palete do exemplo e ler os três códigos | `02195212345600193760`, `1727083110MT2612A` e `00095212340000000013`; sem parênteses nos dados |
| 6 | Em etiqueta com (00) e (02), ler `1727083110MT2612A<GS>3760`; depois, sem o GS | Com GS: lote MT2612A e 60 caixas. Sem GS: recusa por falta do (37); não grava o lote MT2612A3760 |
| 7 | Tentar (01) com (02); (01) com (37); (02) sem (37); (10) sem GTIN; etiqueta sem (00); (02) com GTIN iniciado em 9 e sem complemento | Seis recusas, cada uma com o motivo; nada é impresso |
| 8 | Incluir os lotes MT2612A e MT2612B na mesma etiqueta | Recusa o segundo (10) |
| 9 | Ler (17) com `270800`, `280200` e `270230` | 31/08/2027; 29/02/2028; recusa por data inexistente |
| 10 | (17) e (10) do exemplo com X de 0,94 mm; depois, (02), (17), (37) e lote de 20 caracteres em um só código | Recusa 196,46 mm; recusa 51 caracteres, com o separador, e propõe dividir |
| 11 | Reimprimir o SSCC final 0013 por etiqueta rasgada | Mesmo número, via 2, motivo e usuário; continua existindo um palete |
| 12 | Desmontar o final 0020: 40 caixas para o misto 0037, 20 para o estoque | 0020 encerrado e indisponível para expedição; 40 + 20 = 60; o misto sai só com (00) |
| 13 | Ler o final 0013 duas vezes no carregamento e gerar o aviso | Um palete carregado; aviso com SSCC, GTIN 19521234560019, lote MT2612A, validade 31/08/2027 e 60 caixas |
| 14 | Forçar o reuso do 0013 em 11/01/2028 e do 0020, nunca expedido | Recusa os dois; o serial seguinte continua do último emitido |

Guarde a etiqueta impressa, os dados brutos e a trilha de cada teste. Confira as medidas com régua e a qualidade com verificador.

**Recomendo reprovar o aceite** se o sistema repetir um SSCC, trocar o número na reimpressão ou gravar o lote do teste 6 sem separador.

## Etiquetador pronto, módulo do ERP ou WMS, ou sob medida

**Etiquetador pronto** pode bastar com poucos paletes, uma estação e conteúdo simples. Descubra quem controla a sequência se o computador for trocado.

**Módulo do ERP ou WMS** costuma ser o primeiro a avaliar quando esse sistema já conhece o conteúdo do palete. Peça para executar os testes 3, 6, 7, 11 e 12 na sua base e pergunte o que é configuração e o que é customização.

**Sob medida** faz sentido para uma lacuna delimitada: ligar a conferência existente à impressora, validar combinações ou guardar o histórico do SSCC. Se o WMS já emite números, não crie um segundo contador com o mesmo prefixo.

## O que este artigo não conferiu

- O PDF oficial da versão 26.0 e os PDFs técnicos da GS1 Brasil.
- O manual da NF-e, inclusive se há campo para o SSCC.
- As exigências de cada varejista, que podem ir além do padrão. Peça o manual do cliente.
- Produtos de etiquetagem, impressoras e leitores. Não recomendo nenhum.

## Próximo passo

Pegue uma etiqueta de palete da última carga. Refaça o dígito do SSCC, leia os dados brutos e procure o separador depois do lote. Pergunte à expedição o que acontece quando a etiqueta rasga e quando o palete é remontado. Leve as respostas e o manual do cliente à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) para transformá-las em regras e testes de aceite.

*Fontes conferidas em 30 de dezembro de 2026 com ferramenta que extrai e resume a página, e não o texto bruto. O guia da etiqueta logística é oficial, versão 1.3, de julho de 2019. Os capítulos 3, 4, 5 e 7 das General Specifications 26.0 foram lidos em cópia hospedada por terceiro. As notas de mudança da GS1 são de 2016, 2020, 2025 e 2026. Confira os textos em vigor com a GS1 Brasil e com o cliente antes de imprimir.*
