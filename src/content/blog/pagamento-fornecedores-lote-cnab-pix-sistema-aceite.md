---
content_id: torno-artigo-pt-20261202-pagamento-fornecedores-lote
intent_id: buyer-supplier-payment-batch-cnab-pix-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Pagamento a fornecedores em lote, do contas a pagar ao banco, para indústrias e empresas médias e grandes que contratam ou adaptam um sistema: programação de pagamentos; alçadas e dupla aprovação; segregação de funções entre quem cadastra o fornecedor e os dados bancários, quem monta o lote, quem aprova e quem envia; troca de dados bancários e golpe do boleto adulterado ou do e-mail falso; boleto e DDA; Pix por chave, por dados bancários e por QR Code; crédito em conta e TED; remessa de pagamentos CNAB 240 pelo padrão FEBRABAN e por manuais de bancos (segmentos A e B, J e J-52, Z), ou API do banco; retorno e ocorrências (agendado não é pago); comprovante; conciliação com o extrato; datas, corte e limites; permissões e trilha; LGPD quando o favorecido é pessoa física; integração com o ERP; quem decide e critérios de aceite'
h1: 'Pagamento a fornecedores em lote: o que o sistema precisa controlar e testar do contas a pagar até o retorno do banco'
seo_title: 'Pagamento a fornecedores em lote: o que testar | Torno'
seo_description: 'Pagamento a fornecedores em lote: alçadas, dupla aprovação, troca de dados bancários, boleto e DDA, Pix, remessa CNAB 240, retorno, extrato e aceite.'
summary: 'Roteiro para gestores financeiros, de contas a pagar, tesouraria, controladoria, auditoria interna, compras e TI de indústrias e empresas médias e grandes que pagam fornecedores em lote e querem um sistema próprio, sob medida ou adaptado: como o título vira pagamento programado; alçadas e dupla aprovação do lote; segregação de funções entre cadastro do fornecedor e dos dados bancários, montagem, aprovação e envio; troca de dados bancários com confirmação por outro canal; boleto, DDA e boleto adulterado; Pix por chave, por dados bancários e por QR Code; crédito em conta e TED; remessa CNAB 240 (padrão FEBRABAN e manuais de bancos) ou API do banco; retorno e ocorrências, com a diferença entre agendado e pago; comprovante; conciliação com o extrato; corte, limites e datas; permissões; trilha; LGPD; integração com o ERP; quem decide; e critérios de aceite (cenário, resultado esperado, evidência) com um exemplo fictício de dezembro de 2026, contas e dias da semana conferidos em Python.'
primary_question: 'O que uma indústria ou empresa média ou grande precisa definir e testar num sistema de pagamento a fornecedores em lote, próprio, sob medida ou adaptado ao ERP, para que só saia do banco o pagamento certo, ao favorecido certo, aprovado por quem pode aprovar, enviado por quem não montou nem aprovou, com dados bancários confirmados, sem pagar duas vezes, com cada ocorrência do retorno tratada, comprovante guardado e débito conciliado com o extrato, sem confundir norma, prática de mercado, decisão da empresa e recomendação, antes de aceitar o sistema?'
proposed_path: /blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/
canonical_url: https://tornostudio.com/blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Diretores e gerentes financeiros; contas a pagar e tesouraria; controladoria e auditoria interna; compras e cadastro de fornecedores; fiscal e contabilidade; jurídico e encarregado de dados; TI; e quem vai implementar o sistema, em indústrias e empresas médias e grandes que pagam fornecedores em lote por arquivo ou API do banco.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a montagem manual do lote no internet banking e a planilha de pagamentos por um fluxo no sistema, ao encomendar um módulo sob medida, ao adaptar o contas a pagar do ERP ou ao trocar de banco ou de layout.'
scope: 'Pagamento a fornecedores do lado de quem paga: programação de pagamentos a partir dos títulos liberados; alçadas e dupla aprovação; segregação de funções; cadastro e troca de dados bancários do fornecedor com confirmação; boleto, DDA e boleto adulterado; Pix por chave, por dados bancários e por QR Code; crédito em conta e TED; remessa CNAB 240 pelo que li no padrão FEBRABAN e em manuais de bancos, ou API do banco; retorno e ocorrências; comprovante; conciliação com o extrato; corte, limite diário e datas; permissões; trilha; LGPD quando o favorecido é pessoa física; integração com o ERP; quem decide; critérios de aceite com dados fictícios.'
not_scope: 'Parecer jurídico, contábil, tributário ou regulatório, inclusive responsabilidade por pagamento feito a fraudador num caso concreto, retenções de tributos e emissão de RPA; recomendação, comparação ou escolha de banco, instituição de pagamento, ERP, plataforma de pagamentos ou fornecedor (manuais de bancos aparecem só como exemplo de mercado); tutorial completo de leiaute CNAB 240 ou de API de banco; pagamento de tributos, folha de pagamento e reembolso de funcionários; cobrança e emissão de boleto pelo lado de quem recebe; conferência da nota de entrada contra o pedido e o recebimento, fluxo de aprovação em geral e conciliação bancária em geral (cobertos em outros artigos); câmbio e pagamento ao exterior; antecipação a fornecedores, risco sacado e confirming; cartão corporativo; preço de sistema.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-02T14:30:00Z'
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
    reason: Trata a conferência da nota de entrada contra o pedido e o recebimento, que libera o título; aqui o que acontece depois da liberação, até o dinheiro sair.
  - path: https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/
    reason: Trata a alçada do pedido de compra; aqui a alçada do pagamento, que é outra decisão.
  - path: https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/
    reason: Trata estados, devolução e rejeição de qualquer fluxo de aprovação; aqui só o que é próprio da aprovação de um lote de pagamentos.
  - path: https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/
    reason: Trata o aprovador ausente e a delegação; aqui o lote que vence com o diretor de férias.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso em geral; aqui a matriz de funções incompatíveis do contas a pagar.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui a troca de dados bancários, a aprovação e o envio do lote.
  - path: https://tornostudio.com/blog/avaliacao-fornecedores-iqf-homologacao-sistema-aceite/
    reason: Trata homologação e bloqueio de fornecedor por qualidade; aqui o cadastro bancário do fornecedor e o bloqueio de pagamento.
  - path: https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/
    reason: Trata cadastro duplicado e mesclagem; aqui o fornecedor cadastrado duas vezes como porta para pagamento em dobro.
  - path: https://tornostudio.com/blog/boleto-sistema-remessa-retorno-cnab-aceite/
    reason: Trata o boleto do lado de quem cobra, com remessa e retorno de cobrança; aqui o boleto do lado de quem paga, com remessa e retorno de pagamentos.
  - path: https://tornostudio.com/blog/pix-automatico-cobranca-recorrente-sistema-aceite/
    reason: Trata o Pix Automático para cobrar clientes; aqui o Pix enviado ao fornecedor.
  - path: https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/
    reason: Trata conciliação bancária em geral; aqui só o casamento do débito de cada pagamento com o título.
  - path: https://tornostudio.com/blog/acoes-lote-sistema-falhas-parciais/
    reason: Trata ações em lote com falha parcial em geral; aqui o lote de pagamentos em que um item é rejeitado e os outros seguem.
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: Trata o mesmo evento chegando duas vezes; aqui o arquivo de retorno importado duas vezes e a remessa reenviada.
  - path: https://tornostudio.com/blog/limites-api-integracao-cota/
    reason: Trata cota e indisponibilidade de API; aqui a API do banco no dia de pagamento.
  - path: https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/
    reason: Trata somas, centavos e arredondamento; aqui o total do lote e o valor com desconto ou encargo.
  - path: https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/
    reason: Trata datas e prazos em geral; aqui vencimento, data de pagamento, corte do banco e dia não útil.
  - path: https://tornostudio.com/blog/autenticacao-dois-fatores-sistema-requisitos-aceite/
    reason: Trata autenticação em dois fatores; aqui o segundo fator exigido para aprovar e enviar um lote.
  - path: https://tornostudio.com/blog/certificado-digital-a1-vencimento-sistema-aceite/
    reason: Trata certificado digital e vencimento; aqui o certificado ou a credencial que assina a troca de arquivos ou a chamada à API do banco.
  - path: https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/
    reason: Trata o pedido do titular na LGPD; aqui o fornecedor pessoa física e o CPF que é chave Pix.
  - path: https://tornostudio.com/blog/reembolso-despesas-funcionarios-sistema-aceite/
    reason: Trata o reembolso pago ao funcionário; aqui o pagamento a fornecedores, com outro cadastro e outras alçadas.
  - path: https://tornostudio.com/blog/migracao-dados-validacao-troca-sistema/
    reason: Trata a validação de dados na troca de sistema; aqui os dados bancários e os pagamentos agendados no dia da virada.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a rotina de pagamentos, as alçadas e a troca de dados bancários em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'O padrão FEBRABAN de 240 posições, "Intercâmbio de Informações entre Bancos e Empresas", versão 10.1 de 15/07/2016, descreve o arquivo com header, lotes e trailer; para pagamentos, o segmento A (obrigatório) com os segmentos B e C opcionais, e para pagamento de títulos de cobrança o segmento J (obrigatório) com o J-52 opcional, que traz dados do pagador e do beneficiário; o segmento Z, opcional no retorno, traz a "Autenticação do Pagamento"; o campo de ocorrências do retorno (G059) ocupa as posições 231 a 240; o header de arquivo tem o Número Sequencial do Arquivo (NSA); o retorno inclui aviso de efetivação do pagamento e aviso de rejeição por devolução pelo banco recebedor.'
    reference: https://documentacao.senior.com.br/gestaoempresarialerp/7.0.0/resources/executaveis%20zipados/layout_cnab_240_v10_1.pdf
    entity: 'FEBRABAN, Padrão 240 posições, versão 10.1, em cópia do PDF hospedada na documentação de uma empresa de ERP'
    source_date: '2016-07-15'
    checked_at: '2026-12-02T13:20:00Z'
    limit: 'Cópia hospedada por empresa privada; não abri o portal da FEBRABAN nem confirmei se há versão posterior do padrão. Lido por ferramenta que devolve paráfrase e trechos curtos; a tabela de códigos de ocorrência não apareceu no texto extraído. A versão 10.1 é anterior ao Pix.'
  - classification: FATO
    claim: 'Num manual de pagamento a fornecedores CNAB 240 de um banco (versão 11.7, 2026): Pix por chave ou por dados bancários vai nos segmentos A e B, e Pix por QR Code dinâmico nos segmentos J e J-52 Pix, com a chave ou URL; boletos vão nos segmentos J e J-52, e o CNPJ ou CPF do beneficiário passou a ser obrigatório no J-52, segundo a nota da versão de 2026; o retorno pode trazer até cinco ocorrências no mesmo registro; há ocorrências para limite diário excedido e hora de envio inválida; a captura de títulos do DDA vem no retorno, em segmentos próprios.'
    reference: https://cms.santander.com.br/sites/WPS/documentos/arq-layout-pagamento-fornecedores-set24/26-05-25_132828_pagamento-fornecedores-layout-cnab-240.pdf
    entity: 'Santander, Pagamento a Fornecedores, Manual de Troca de Arquivos, Layout CNAB 240 Posições, V.11.7'
    source_date: '2026-06-01'
    checked_at: '2026-12-02T13:10:00Z'
    limit: 'Exemplo de mercado, não recomendação de banco nem regra para outros bancos. Lido por paráfrase e trechos curtos; o mês da versão vem da capa, sem dia. A tabela completa de ocorrências não apareceu no texto extraído.'
  - classification: FATO
    claim: 'Num manual de pagamento a fornecedor CNAB 240 de uma cooperativa (versão 1.4): a ocorrência 00 é "Compromisso efetivamente pago/liquidado"; BD é "Pagamento agendado com sucesso", que pode estar autorizado ou desautorizado na base do banco; BE trata de autorização ou desautorização via arquivo; BB é compromisso em duplicidade; HA é lote não aceito por movimento já processado (duplicado) ou com registro ou segmento incorreto; AG e AN tratam de agência, conta ou dígito inválidos; PJ é "Chave não cadastrada no DICT"; HF é saldo insuficiente; o tipo de chave Pix vai no segmento B (telefone, e-mail, CPF/CNPJ, aleatória ou dados bancários).'
    reference: https://www.sicredi.com.br/media/produtos/filer_public/2024/04/18/manual-pagamentos1804.pdf
    entity: 'Banco Cooperativo Sicredi, Manual Pagamento a Fornecedor CNAB 240 FEBRABAN, versão 1.4'
    source_date: '2024-04-18'
    checked_at: '2026-12-02T13:30:00Z'
    limit: 'Exemplo de mercado; códigos valem para aquele manual. A data do manual não aparece no texto; uso a data do caminho do arquivo e da liberação do Pix QR Code citada nele (19/04/2024). O manual tem inconsistência nas posições da chave Pix.'
  - classification: FATO
    claim: 'Na página de DDA de um banco, o Débito Direto Autorizado substitui a emissão física do boleto pela apresentação eletrônica; o pagador passa a ser "Sacado Eletrônico" e vê os boletos registrados para o seu CNPJ em qualquer banco participante; a adesão é feita no canal do banco ou por termo na agência, e o banco diz que não faz o cadastramento por e-mail nem envia e-mails com links.'
    reference: https://banco.bradesco/html/corporate/solucoes-integradas/pagamentos/debito-direto-autorizado-dda.shtm
    entity: 'Bradesco, página de Débito Direto Autorizado (DDA) para empresas'
    source_date: '2014-01-15'
    checked_at: '2026-12-02T13:40:00Z'
    limit: 'Exemplo de mercado; a data vem do metadado da página. Não li regulamento da CIP ou da Nova Plataforma de Cobrança sobre o DDA.'
  - classification: FATO
    claim: 'Um post de banco sobre boleto falso orienta conferir o código do banco nos três primeiros dígitos, o valor no fim da linha, o nome e o CNPJ do beneficiário, o valor e o vencimento, e conferir na tela de pagamento, antes da senha, se o beneficiário e o valor são os mesmos do boleto; se algo não bater, não pagar e falar com o emissor.'
    reference: https://www.santander.com.br/blog/boleto-falso
    entity: 'Santander, blog, "Boleto falso: 5 dicas de como identificá-lo e como se prevenir"'
    source_date: '2022-08-16'
    checked_at: '2026-12-02T13:45:00Z'
    limit: 'Orientação de um banco ao público, não norma. Não li a orientação da FEBRABAN citada em notícia (a página da notícia não abriu).'
  - classification: FATO
    claim: 'O Regulamento Pix anexo à Resolução BCB nº 1, de 12/08/2020, no texto originalmente publicado, diz no art. 78 que o participante do Pix deve disponibilizar ao usuário pagador o nome empresarial do participante do recebedor, o nome completo do recebedor (nome de fantasia, se registrado no CNPJ, ou nome empresarial) e o número de inscrição no CPF ou no CNPJ do recebedor.'
    reference: https://www.normaslegais.com.br/legislacao/resolucao-dc-bacen-1-2020.htm
    entity: 'Banco Central do Brasil, Resolução BCB nº 1/2020 (Regulamento Pix), em reprodução do Normas Legais do texto publicado no DOU de 13/08/2020'
    source_date: '2020-08-12'
    checked_at: '2026-12-02T13:55:00Z'
    limit: 'Reprodução do texto original, sem as alterações posteriores; uma versão em inglês no site do Banco Central, sem data de consolidação, não trouxe o mesmo artigo na leitura da ferramenta. A numeração e a redação atuais não foram confirmadas. O artigo não diz o momento em que os dados são mostrados.'
  - classification: FATO
    claim: 'O Guia do Banco Central sobre devolução no Pix e o Mecanismo Especial de Devolução (versão 4.3) diz que o MED cobre fundada suspeita de fraude, inclusive golpe em que o pagador autorizou a transação, e falhas operacionais; a contestação é aberta pelo pagador na sua instituição, para transação de até 80 dias; a devolução só acontece se houver saldo na conta do recebedor; desacordo comercial não é motivo de contestação por fraude.'
    reference: https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf
    entity: 'Banco Central do Brasil, Guia de implementação dos procedimentos de devolução no Pix, com ênfase no Mecanismo Especial de Devolução, versão 4.3'
    checked_at: '2026-12-02T14:00:00Z'
    limit: 'Sem data de publicação no texto extraído, por isso sem source_date; a página indica uma versão 4.4 com vigências em 01/09/2026 e 26/10/2026 que não li. Guia operacional para participantes, não parecer sobre o caso da empresa.'
  - classification: FATO
    claim: 'O Código Civil diz que "O pagamento deve ser feito ao credor ou a quem de direito o represente, sob pena de só valer depois de por ele ratificado, ou tanto quanto reverter em seu proveito" (art. 308) e que "O pagamento feito de boa-fé ao credor putativo é válido, ainda provado depois que não era credor" (art. 309).'
    reference: https://www.projuris.com.br/ccc/cc-comentado-daqueles-a-quem-se-deve-pagar-art-308-ao-art-312/
    entity: 'Lei 10.406/2002 (Código Civil), arts. 308 e 309, em reprodução comentada da Projuris (página de 27/05/2024)'
    source_date: '2002-01-10'
    checked_at: '2026-12-02T14:05:00Z'
    limit: 'A página do Planalto não abriu pela ferramenta; li reprodução privada. Não li jurisprudência sobre pagamento a fraudador em boleto adulterado ou troca de conta por e-mail; quem responde num caso concreto é avaliação do jurídico.'
  - classification: FATO
    claim: 'A LGPD define dado pessoal como "informação relacionada a pessoa natural identificada ou identificável" (art. 5º, I), traz o princípio da necessidade (art. 6º, III), admite tratamento para cumprimento de obrigação legal ou regulatória (art. 7º, II) e para execução de contrato de que o titular seja parte (art. 7º, V) e exige medidas de segurança técnicas e administrativas (art. 46).'
    reference: https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
    entity: 'Presidência da República (Planalto), Lei 13.709/2018 (LGPD), texto compilado'
    source_date: '2018-08-14'
    checked_at: '2026-12-02T14:10:00Z'
    limit: 'Lido por ferramenta que devolve trechos curtos. A base legal de cada uso é avaliação do encarregado e do jurídico.'
  - classification: HIPÓTESE
    claim: 'A Indústria Exemplo de Autopeças Ltda., os fornecedores Aço Exemplo, Transportes Exemplo, Usinagem Exemplo, Embalagens Exemplo e Ferramentas Exemplo, o consultor Carlos M., as pessoas Diego R., Bruna F., Sílvia T., Helena V., Ricardo N. e Marcos L., os lotes LP-2026-1210 e LP-2026-1211, as notas, os valores, os CNPJs parciais, o NSA, as ocorrências do exemplo e as regras de alçada e de troca de dados bancários são modelo editorial fictício e recomendação de modelagem da Torno, não parecer, exigência legal, prática de mercado medida nem comportamento de banco, ERP ou sistema real.'
    reference: Modelo editorial deste artigo; datas, dias da semana, somas e totais dos lotes conferidos em Python (datetime e decimal) em 02/12/2026.
    entity: Torno
    limit: Não representam empresa, fornecedor, pessoa, banco, conta, chave Pix ou sistema reais.
---

*Leitura estimada: 20 minutos.*

**Antes de automatizar o pagamento a fornecedores em lote, escreva e aprove sete regras: o que libera um título para pagamento; quem aprova o lote e a partir de que valor são dois aprovadores; quais funções uma mesma pessoa não pode acumular (cadastrar dados bancários, montar o lote, aprovar, enviar ao banco); como uma troca de dados bancários é confirmada antes de valer; como o sistema confere o boleto e o Pix contra o cadastro do fornecedor; o que cada ocorrência do retorno do banco faz no título, sabendo que "agendado" não é "pago"; e quando um pagamento está encerrado (comprovante guardado e débito casado com o extrato). Depois, teste cada regra com um lote de exemplo que tenha pelo menos um boleto adulterado, uma troca de conta, um título duplicado, uma rejeição do banco e um item incluído depois da primeira aprovação.**

**Este artigo não é parecer jurídico, contábil, tributário nem regulatório.** Cito o que li do padrão FEBRABAN de 240 posições (numa cópia hospedada por empresa de ERP, porque não abri o portal da FEBRABAN), de manuais de pagamento a fornecedores de dois bancos, de páginas de bancos sobre DDA e boleto falso, do Regulamento Pix e do guia do Banco Central sobre devolução, do Código Civil e da LGPD, com a fonte e a data de leitura. Manuais de bancos aparecem só como exemplo de mercado: não recomendo banco, instituição de pagamento, ERP nem fornecedor. A indústria, os fornecedores, as pessoas e os valores do exemplo são inventados.

## O que o internet banking faz e o sistema precisa fazer melhor

Quando o processo vive no internet banking e em planilhas, ele costuma ser descrito mais ou menos assim: o contas a pagar exporta do ERP os títulos que vencem na semana, monta uma planilha, digita ou importa os pagamentos no internet banking, alguém com poder no banco aprova, e no dia seguinte outra pessoa dá baixa no ERP olhando o extrato. Funciona até o dia em que:

- um boleto chega por e-mail com o beneficiário trocado e é pago;
- o fornecedor "avisa" por e-mail que mudou de banco, e o e-mail não era dele;
- o mesmo título é pago duas vezes, uma pelo boleto do DDA e outra pelo PDF que veio anexado à nota;
- o banco rejeita um Pix porque a chave não existe mais, e ninguém vê até o fornecedor ligar cobrando;
- a pessoa que cadastrou a conta do fornecedor é a mesma que montou e aprovou o lote.

O sistema bom não é o que gera o arquivo do banco. É o que **impede que o pagamento errado chegue ao arquivo** e **não deixa um pagamento sem desfecho** depois dele.

### Norma, prática de mercado, decisão da empresa e recomendação

Ajuda separar quatro camadas:

- **Norma.** O Regulamento Pix trata dos dados do recebedor que o pagador recebe; o guia do Banco Central trata da devolução e do Mecanismo Especial de Devolução (MED); o Código Civil diz a quem se deve pagar; a LGPD trata dos dados de fornecedores pessoa física. Nas fontes que li, nenhuma norma diz quantos aprovadores um lote precisa, que valor exige segundo aprovador ou como confirmar uma troca de conta.
- **Padrão de mercado.** O leiaute de 240 posições é um padrão da FEBRABAN, e cada banco publica seu manual com variações; a FEBRABAN não é órgão regulador. Os códigos de ocorrência deste artigo vêm de manuais de bancos e valem para aquele manual.
- **Decisão da empresa.** Alçadas, funções incompatíveis, como confirmar dados bancários, que formas de pagamento aceitar, dias de pagamento, o que fazer com um título rejeitado, quanto atraso tolerar. Muitas dessas decisões são da diretoria com a controladoria e a auditoria interna.
- **Recomendação da Torno.** Onde escrevo "recomendo", "recomendação da Torno" ou descrevo o que "o sistema precisa" fazer, é sugestão de modelagem, não exigência legal nem comportamento padrão de banco ou ERP.

## Onde este artigo termina e começam os outros

Este artigo começa quando um título a pagar está liberado e termina quando o pagamento está comprovado e conciliado. Os vizinhos têm texto próprio:

- **Antes do título.** A alçada do pedido de compra está em [requisição, cotação e pedido](https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/); a conferência da nota de entrada contra o pedido e o recebimento, que bloqueia ou libera o título, em [conferência da NF-e de entrada](https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/). A homologação e o bloqueio de fornecedor por qualidade, em [avaliação de fornecedores](https://tornostudio.com/blog/avaliacao-fornecedores-iqf-homologacao-sistema-aceite/).
- **O lado de quem recebe.** Emitir boleto, remessa e retorno de cobrança estão em [boleto pelo sistema](https://tornostudio.com/blog/boleto-sistema-remessa-retorno-cnab-aceite/); cobrar por Pix recorrente, em [Pix Automático](https://tornostudio.com/blog/pix-automatico-cobranca-recorrente-sistema-aceite/). Aqui o boleto e o Pix são do lado de quem paga.
- **Peças gerais.** Fluxo de aprovação em qualquer processo, em [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/); aprovador ausente, em [substituto do aprovador](https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/); conciliação bancária completa, em [conciliação bancária](https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/); reembolso ao funcionário, em [reembolso de despesas](https://tornostudio.com/blog/reembolso-despesas-funcionarios-sistema-aceite/).
- **Fora do escopo.** Tributos e folha, retenções e RPA, câmbio, antecipação a fornecedores (risco sacado), cartão corporativo.

## Do título ao lote: a programação de pagamentos

Um título só deveria entrar num lote se estiver **liberado** (nota conferida, sem bloqueio de qualidade ou de divergência), **com forma de pagamento definida** (boleto, Pix, crédito em conta) e **com o favorecido conferido**. A programação é a lista de títulos que a empresa decidiu pagar num dia, numa conta. Recomendo que o sistema trate a programação como um objeto com estado próprio, e não como um filtro na tela do contas a pagar:

- **Proposta.** O sistema sugere os títulos pela regra da empresa (vencimento no dia de pagamento, dias fixos da semana, prioridade de fornecedor crítico) e pela conta que vai pagar.
- **Bloqueios automáticos antes de qualquer aprovação.** Título sem forma de pagamento; boleto sem correspondência no DDA ou com beneficiário diferente do fornecedor; dados bancários alterados e ainda não confirmados; possível duplicidade; fornecedor bloqueado. O título bloqueado aparece com o motivo, não some.
- **Fechamento.** Quem monta o lote fecha a proposta; a partir daí, incluir, retirar ou alterar um item **reinicia as aprovações**. Retirar um item é a exceção que pode ser permitida sem reiniciar, se a empresa decidir, porque reduz o risco; incluir nunca.
- **Total e contagem.** O lote mostra quantos títulos, quanto no total, por forma de pagamento e por fornecedor. Somas em centavos inteiros, como em [valores monetários](https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/).

Repare que existem dois "lotes" com o mesmo nome: o **lote da empresa** (a programação aprovada de um dia) e o **lote do arquivo CNAB**, que é uma divisão técnica do arquivo por tipo de serviço. Um lote da empresa com boletos e Pix vira um arquivo com vários lotes CNAB. O requisito precisa dizer de qual lote fala.

### Duplicidade: o mesmo título por dois caminhos

Pagar duas vezes o mesmo título é outro risco do lote, com causas conhecidas. O sistema precisa procurar todas antes da aprovação:

- **O mesmo boleto por dois canais:** o do DDA e o PDF anexo à nota. A linha digitável é a mesma; o sistema compara.
- **Dois boletos para a mesma nota:** o fornecedor reemitiu com novo vencimento. A linha digitável muda; o que bate é fornecedor, número da nota e valor.
- **Fornecedor cadastrado duas vezes**, com CNPJ formatado de dois jeitos. A raiz do problema está em [cadastro duplicado](https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/).
- **Título já pago em lote anterior** que voltou a aparecer porque o retorno não foi importado ou a baixa falhou.

O alerta de duplicidade não deveria ser ignorável com um clique: quem libera precisa registrar o motivo, e a liberação conta como alteração do lote.

## Alçadas e dupla aprovação

A alçada do pagamento não é a alçada da compra. O pedido de R$ 200 mil aprovado pelo diretor industrial em março não autoriza, por si, que o financeiro pague R$ 200 mil a uma conta qualquer em dezembro. Recomendo que a regra de aprovação do pagamento considere:

- **Valor do item e valor do lote.** Por exemplo: todo lote tem um primeiro aprovador; um segundo é exigido quando o lote passa de um valor ou quando algum item passa de outro valor.
- **Risco do item, não só o valor.** Primeiro pagamento a uma conta nova, conta alterada há poucos dias, fornecedor eventual, pagamento antecipado (antes do vencimento ou sem nota), favorecido diferente do fornecedor do título. Esses itens aparecem destacados para os aprovadores, com o motivo.
- **Quem pode aprovar o quê.** O aprovador vê cada item com fornecedor, documento, vencimento, forma de pagamento, favorecido (nome e CNPJ ou CPF mascarado) e a origem da informação bancária (cadastro confirmado em tal data, DDA, chave Pix conferida).
- **Aprovação que vale para o lote fechado.** A aprovação fica ligada ao conteúdo exato do lote; recomendo guardar um resumo verificável (um hash da lista de itens, valores e favorecidos) para provar que o que foi enviado é o que foi aprovado.
- **Segundo fator na aprovação.** Aprovar e enviar lote são as ações de maior risco do sistema; exigir segundo fator nelas, e não só no login, é recomendação da Torno. O tema geral está em [autenticação em dois fatores](https://tornostudio.com/blog/autenticacao-dois-fatores-sistema-requisitos-aceite/).

Estados, devolução e rejeição em qualquer fluxo estão em [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/). Diretor de férias no dia do lote é o caso de [substituto do aprovador](https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/): a delegação precisa ter prazo, escopo e não pode cair em quem montou o lote.

### A autorização no banco é outra camada

Os manuais de bancos que li sugerem que pode haver, além da aprovação no sistema, uma autorização no próprio banco: um manual de cooperativa descreve a ocorrência "BD — Pagamento agendado com sucesso, o mesmo pode está autorizado ou desautorizado, na base do Banco" e uma ocorrência "BE" para autorização ou desautorização via arquivo ([manual de pagamento a fornecedor CNAB 240](https://www.sicredi.com.br/media/produtos/filer_public/2024/04/18/manual-pagamentos1804.pdf)). Como isso funciona no seu banco (se o arquivo entra autorizado, se precisa de assinatura de procuradores no internet banking, com que poderes) é pergunta para o banco, e a resposta muda o desenho: se o banco exige autorização própria, o sistema precisa saber que o lote está "enviado, aguardando autorização no banco", e não "pago".

## Segregação de funções: quem não pode fazer o quê

A ideia é simples: nenhum pagamento deveria depender da honestidade ou da atenção de uma pessoa só. Na prática, isso vira uma lista de **funções incompatíveis** que o sistema impede, e não só registra:

| Quem cadastra ou altera dados bancários | Quem monta o lote | Quem aprova | Quem envia ao banco |
|---|---|---|---|
| Não aprova a própria alteração | Não aprova o lote que montou | Não altera dados bancários | Não altera o lote depois de aprovado |
| Não monta lote | Não altera dados bancários | Não envia o lote que aprovou, se a empresa decidir separar | Não aprova |

Três cuidados:

- **A regra é por lote e por item, não por perfil.** Uma gerente pode ter permissão de aprovar e de alterar dados bancários, mas não pode aprovar um lote que contém um pagamento para uma conta que ela mesma alterou. O sistema confere isso item a item.
- **Empresa pequena demais para separar tudo.** Quando só há duas pessoas no financeiro, a empresa decide qual separação é inegociável (por exemplo, quem altera dados bancários não aprova pagamento para aquela conta) e compensa o resto com revisão posterior. A decisão fica escrita.
- **Administrador do sistema não é atalho.** Quem administra usuários não deveria conseguir se dar um perfil, aprovar e remover o perfil sem que isso fique na trilha e gere alerta.

Perfis e regras de acesso em geral estão em [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

![Matriz de segregação de funções, com o selo exemplo fictício, da Indústria Exemplo de Autopeças. Linhas com seis pessoas: Bruna F., cadastro de fornecedores; Sílvia T., controladoria; Diego R., contas a pagar; Helena V., gerente financeira; Ricardo N., diretor; Marcos L., tesouraria. Colunas com seis ações: alterar dados bancários; aprovar a alteração bancária; montar o lote; aprovação 1; aprovação 2; enviar ao banco. Cada pessoa tem uma única ação marcada como permitida: Bruna cadastra, Sílvia aprova a alteração, Diego monta, Helena faz a aprovação 1, Ricardo a aprovação 2 e Marcos envia. Três células destacadas em vermelho mostram tentativas bloqueadas, simuladas nos testes do exemplo: Diego tentando aprovar o lote que montou, Bruna tentando aprovar a própria alteração da conta da Embalagens Exemplo, e Helena tentando enviar o lote que aprovou. Rodapé: a regra vale por item; quem alterou a conta de um fornecedor não aprova pagamento para essa conta.](./torno-pagforn-matriz-segregacao.svg)

*Exemplo fictício: empresa, pessoas e tentativas inventadas; a separação em seis funções é escolha da empresa fictícia e recomendação de modelagem da Torno, não exigência legal. Ilustração original Torno, 2026.*

## Dados bancários do fornecedor: cadastro, troca e o golpe do e-mail falso

A troca de dados bancários é o ponto mais frágil do contas a pagar, porque um único cadastro errado desvia todos os pagamentos seguintes daquele fornecedor, e o desvio só aparece quando o fornecedor cobra. Por isso o Código Civil importa aqui: "O pagamento deve ser feito ao credor ou a quem de direito o represente, sob pena de só valer depois de por ele ratificado, ou tanto quanto reverter em seu proveito" (art. 308), e "O pagamento feito de boa-fé ao credor putativo é válido, ainda provado depois que não era credor" (art. 309), pela [reprodução que li](https://www.projuris.com.br/ccc/cc-comentado-daqueles-a-quem-se-deve-pagar-art-308-ao-art-312/) (a página do Planalto não abriu pela ferramenta). Se a empresa pagou ao fraudador por um e-mail falso, se aquele pagamento vale ou se ela vai ter de pagar de novo é avaliação do jurídico, caso a caso. O que o sistema faz é reduzir a chance de chegar lá e guardar a prova de como a conta foi confirmada.

Recomendação da Torno para o cadastro bancário:

- **A conta é do fornecedor.** Titular da conta, ou da chave Pix, com o mesmo CNPJ do fornecedor (ou com a mesma raiz, se a empresa aceitar filial). Conta de terceiro só com documento e aprovação próprios, e o pagamento sai marcado para os aprovadores.
- **Troca de dados bancários nunca vale pelo canal em que foi pedida.** Pedido por e-mail é confirmado por telefone, mas pelo telefone **que já estava no cadastro**, não pelo que veio no e-mail. A confirmação registra quem ligou, para quem, quando e o que foi dito, com o documento do fornecedor anexado (carta em papel timbrado assinada, comprovante de titularidade da conta).
- **Duas pessoas.** Quem registra a alteração não aprova a alteração; e nenhuma das duas aprova o primeiro pagamento à conta nova.
- **Conta nova não entra em lote já fechado.** O primeiro pagamento depois da troca sai num lote montado depois da aprovação da troca, marcado como "primeiro pagamento para esta conta".
- **Aviso ao fornecedor pelo canal antigo.** Quando a troca é aprovada, o sistema avisa o contato que já estava cadastrado. Se o pedido era falso, quem descobre é o fornecedor verdadeiro.
- **Histórico, não sobrescrita.** A conta antiga não é apagada: fica no histórico com data de fim de validade, para saber para onde foi cada pagamento passado.

A homologação do fornecedor e o bloqueio por qualidade estão em [avaliação de fornecedores](https://tornostudio.com/blog/avaliacao-fornecedores-iqf-homologacao-sistema-aceite/); aqui o bloqueio relevante é "dados bancários em verificação", que impede o pagamento sem impedir a compra.

## Boleto e DDA: conferir o beneficiário antes de pagar

Na página de um banco sobre o DDA, o Débito Direto Autorizado aparece como a substituição da "emissão física dos boletos de cobrança" pela "apresentação em forma eletrônica": o pagador vira "Sacado Eletrônico" e passa a ver os boletos registrados para o seu CNPJ em qualquer banco participante; a mesma página diz que o banco "não realiza o cadastramento por e-mail nem envia e-mails contendo links" ([Bradesco, DDA](https://banco.bradesco/html/corporate/solucoes-integradas/pagamentos/debito-direto-autorizado-dda.shtm)). Num manual de pagamento a fornecedores de 2026, a captura dos títulos do DDA chega no arquivo de retorno, em segmentos próprios ([manual CNAB 240 de pagamento a fornecedores](https://cms.santander.com.br/sites/WPS/documentos/arq-layout-pagamento-fornecedores-set24/26-05-25_132828_pagamento-fornecedores-layout-cnab-240.pdf)).

Para o sistema, o DDA é uma **segunda fonte independente** do boleto: o PDF vem do e-mail do fornecedor (ou de quem se passa por ele); o DDA vem do banco, com o beneficiário registrado. A recomendação da Torno:

- **Casar cada boleto do contas a pagar com um título do DDA**, por linha digitável e, quando não bater, por fornecedor, valor e vencimento.
- **Conferir o beneficiário contra o cadastro.** O CNPJ do beneficiário do boleto, vindo do DDA ou da consulta do banco, precisa ser o do fornecedor do título. A [orientação de banco sobre boleto falso](https://www.santander.com.br/blog/boleto-falso) que li manda ler no código o banco (três primeiros dígitos) e o valor (no fim), e conferir à parte o nome e o CNPJ do beneficiário; conferir só a linha digitável contra o título não pega o beneficiário trocado quando o valor e o vencimento foram mantidos. No manual de 2026 citado acima, o CNPJ ou CPF do beneficiário passou a ser obrigatório no segmento J-52 do pagamento de boleto.
- **Boleto sem DDA não é proibido, é marcado.** Um boleto pode não aparecer no DDA (por exemplo, se a adesão ao DDA não cobre o CNPJ que paga); vale confirmar as outras causas com o banco. O item vai para conferência, com a regra de quem pode liberar e com que prova.
- **Boleto com banco diferente do habitual.** Se o fornecedor sempre emitiu por um banco e o boleto de hoje é de outro, o item é marcado. Não é prova de fraude; é motivo para ligar.

A mesma orientação de banco recomenda conferir, na tela de pagamento e antes da senha, se o beneficiário e o valor são os mesmos do boleto, e não pagar se algo não bater. Num lote de 300 boletos, ninguém confere tela por tela: é exatamente isso que o sistema precisa fazer por item, antes da aprovação.

![Comparação lado a lado, com o selo exemplo fictício, de dois boletos da Transportes Exemplo Ltda. para o mesmo CT-e 9.115, de R$ 6.415,50, vencimento quinta 10/12/2026. À esquerda, o boleto legítimo, que chegou pelo DDA: beneficiário Transportes Exemplo Ltda., CNPJ terminado em 0001-41, igual ao do cadastro; banco o mesmo dos últimos 12 boletos do fornecedor; valor e vencimento iguais ao título. À direita, o boleto adulterado, que chegou em PDF anexo a um e-mail de domínio parecido: beneficiário TE Pagamentos, CNPJ terminado em 0001-07, diferente do cadastro; banco diferente do habitual; sem correspondência no DDA; valor e vencimento iguais ao título. Entre os dois, cinco linhas de conferência com o resultado: origem, DDA ou e-mail; beneficiário, nome e CNPJ contra o cadastro; banco do boleto contra o histórico; valor e vencimento contra o título; linha digitável contra o DDA. O boleto da direita falha em quatro das cinco e fica bloqueado; o valor e o vencimento, iguais nos dois, não ajudam a distinguir.](./torno-pagforn-boleto-legitimo-adulterado.svg)

*Exemplo fictício: fornecedor, CNPJs parciais, e-mail e boletos inventados; as linhas digitáveis estão abreviadas e não correspondem a banco real. As conferências são recomendação de modelagem da Torno a partir das orientações que li; não são regra do DDA nem de banco. Ilustração original Torno, 2026.*

## Pix: chave, dados bancários e QR Code

O fornecedor pode receber por Pix de três jeitos, e o sistema precisa saber qual:

- **Por chave.** Num manual de cooperativa, o tipo de chave vai no segmento B do arquivo: telefone, e-mail, CPF/CNPJ, aleatória ou dados bancários ([manual de pagamento a fornecedor](https://www.sicredi.com.br/media/produtos/filer_public/2024/04/18/manual-pagamentos1804.pdf)). Chave guardada no cadastro do fornecedor, com o mesmo cuidado de troca de dados bancários.
- **Por dados bancários** (agência e conta), sem chave.
- **Por QR Code**, quando o fornecedor manda um QR na fatura. No manual de 2026 que li, Pix por chave ou dados bancários vai nos segmentos A e B, e Pix por QR Code dinâmico vai nos segmentos J e J-52 Pix, com a URL ou a chave ([manual CNAB 240 de pagamento a fornecedores](https://cms.santander.com.br/sites/WPS/documentos/arq-layout-pagamento-fornecedores-set24/26-05-25_132828_pagamento-fornecedores-layout-cnab-240.pdf)). QR Code que chega por e-mail tem o mesmo risco do boleto que chega por e-mail.

Dois pontos de norma que mudam o desenho:

- **Quem é o recebedor.** O Regulamento Pix, no texto publicado em 2020, diz que o participante do Pix deve disponibilizar ao pagador o nome do recebedor e o CPF ou CNPJ dele, além do nome da instituição do recebedor (art. 78, na [reprodução que li](https://www.normaslegais.com.br/legislacao/resolucao-dc-bacen-1-2020.htm); não confirmei a numeração atual). Quando o banco devolve esses dados (na consulta antes do pagamento, pela API, ou no retorno), o sistema compara com o cadastro do fornecedor e marca o que não bate.
- **Devolver não é desfazer.** O [guia do Banco Central sobre devolução no Pix](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Guia_MED.pdf) diz que o MED cobre fundada suspeita de fraude, inclusive golpe em que o pagador autorizou a transação, e falhas operacionais; a contestação é aberta pelo pagador na sua instituição, para transações de até 80 dias; a devolução só acontece se houver saldo na conta do recebedor; e desacordo comercial não é motivo de contestação por fraude. Para o sistema, isso quer dizer: o controle tem de acontecer antes do envio, e um Pix enviado à conta errada vira uma ocorrência com prazo, responsável e acompanhamento, não uma linha a "estornar".

## Crédito em conta e TED

Pelo padrão FEBRABAN de 240 posições (versão 10.1, de 2016), o pagamento por crédito em conta usa o segmento A, obrigatório, com os segmentos B e C opcionais ([padrão FEBRABAN 240, cópia hospedada por empresa de ERP](https://documentacao.senior.com.br/gestaoempresarialerp/7.0.0/resources/executaveis%20zipados/layout_cnab_240_v10_1.pdf)); no manual de banco de 2026, o segmento B é obrigatório para TED. O que importa para o comprador do sistema:

- **Mesmo banco ou outro banco** podem ser formas diferentes no arquivo, com prazos e tarifas diferentes; a forma é escolhida pela regra, não digitada.
- **Agência, conta e dígito inválidos** voltam como rejeição no retorno (no manual da cooperativa, ocorrências AG e AN). O sistema não "corrige" o dígito; o item volta ao cadastro, que segue o fluxo de troca de dados bancários.
- **Devolução pelo banco recebedor** existe no padrão como aviso de rejeição do pagamento. Um crédito "efetivado" hoje pode voltar amanhã; o sistema precisa reabrir o título quando isso acontece.

## Remessa de pagamento CNAB 240 ou API do banco

Nos manuais que li, o lote vai ao banco num arquivo de remessa no padrão de 240 posições. Pelo manual de 2026, o arquivo tem um header de arquivo, um ou mais lotes (cada um com header de lote, registros de detalhe e trailer de lote) e um trailer de arquivo, com registros de 240 posições. Os segmentos que aparecem no pagamento a fornecedores, pelo que li:

| Forma de pagamento | Segmentos | Onde li |
|---|---|---|
| Crédito em conta, TED | A (obrigatório), B (obrigatório para TED no manual de banco), C (conta de pagamento) | Padrão FEBRABAN 10.1; manual de banco de 2026 |
| Pix por chave ou dados bancários | A e B | Manual de banco de 2026; manual de cooperativa |
| Pix por QR Code | J e J-52 Pix | Manual de banco de 2026; manual de cooperativa |
| Boleto (título de cobrança) | J e J-52 | Padrão FEBRABAN 10.1 (J-52 opcional); manual de banco de 2026 (J-52 obrigatório, com CNPJ do beneficiário) |
| Autenticação do pagamento (retorno) | Z (opcional) | Padrão FEBRABAN 10.1 |

O padrão FEBRABAN que li é de 2016, anterior ao Pix; o Pix entrou nos manuais dos bancos depois. **Confirme sempre no manual da versão que o seu banco vai homologar**; os manuais têm variações e inconsistências (o da cooperativa dá duas posições diferentes para a chave Pix).

O que o sistema precisa garantir no arquivo, como recomendação da Torno:

- **O arquivo é gerado do lote aprovado, sem passo manual no meio.** Se alguém precisa abrir o arquivo num editor para "ajustar", a segregação de funções acabou. O sistema confere, antes de enviar, que os itens, valores e favorecidos do arquivo são os do lote aprovado (o resumo verificável da aprovação).
- **Número sequencial do arquivo.** O header tem o Número Sequencial do Arquivo (NSA). O sistema controla a sequência e nunca gera dois arquivos com o mesmo número para conteúdos diferentes. No manual da cooperativa, há ocorrências para compromisso em duplicidade (BB) e para lote não aceito por movimento já processado (HA): o banco pode barrar um reenvio, mas o sistema não deveria depender disso.
- **Reenvio é decisão, não clique.** Se o envio falhou no meio, o sistema primeiro descobre se o banco recebeu (retorno, consulta, protocolo) e só então reenvia, registrando quem decidiu.
- **Identificador da empresa em cada pagamento.** O padrão tem campos para o número atribuído pela empresa (o "seu número") e pelo banco (o "nosso número"); o identificador do título no sistema vai no campo da empresa e volta no retorno, que é como o retorno casa com o título.
- **O arquivo e a credencial são protegidos.** A pasta de troca de arquivos, a credencial ou o certificado que fala com o banco e o próprio arquivo gerado são acessos de quem envia, não de todos. Certificado vencendo é risco operacional de dia de pagamento, como em [certificado digital A1](https://tornostudio.com/blog/certificado-digital-a1-vencimento-sistema-aceite/).

### E a API do banco?

Quando o banco oferece API de pagamentos, a conversa é a mesma por outro meio: cada pagamento é uma chamada, a resposta chega na hora ou por aviso, e o comprovante é consultado. Somam-se cota, indisponibilidade no dia de pagamento e resposta perdida, como em [limites de API](https://tornostudio.com/blog/limites-api-integracao-cota/). A pergunta para o comprador não é "arquivo ou API", e sim **o que o sistema faz com cada resposta do banco**. As regras deste artigo valem para os dois; muda a evidência do teste (arquivos de remessa e retorno, ou requisições e respostas guardadas).

## Retorno e ocorrências: agendado não é pago

O retorno é o arquivo (ou a resposta) em que o banco diz o que fez com cada pagamento. No padrão FEBRABAN, o campo de ocorrências ocupa as posições 231 a 240 de cada registro; no manual de banco de 2026, até cinco ocorrências podem vir juntas no mesmo registro. Cada banco tem sua tabela de códigos. No manual da cooperativa que li, por exemplo:

- **00** — "Compromisso efetivamente pago/liquidado".
- **BD** — "Pagamento agendado com sucesso", que pode estar autorizado ou desautorizado na base do banco.
- **BB** — compromisso em duplicidade; **HA** — lote não aceito por movimento já processado (duplicado) ou com registro ou segmento incorreto.
- **AG, AN** — agência, conta ou dígito do favorecido inválidos.
- **PJ** — "Chave não cadastrada no DICT".
- **HF** — saldo insuficiente na conta de débito.

No manual de banco de 2026, aparecem ainda ocorrências para limite diário excedido e para hora de envio inválida. Ou seja: corte de horário e limite diário são parte do desenho, não exceção.

A regra que mais evita erro: **cada ocorrência tem uma ação escrita no sistema**, e as que não estão na tabela vão para uma fila, nunca para um "ok" genérico. Recomendação da Torno:

| Ocorrência (exemplo de um manual) | Situação do pagamento | O que o sistema faz |
|---|---|---|
| Agendado (BD) | Agendado no banco | Título continua aberto; espera a efetivação |
| Pago (00) | Pago | Baixa o título com a data efetiva; guarda a autenticação |
| Dados do favorecido inválidos (AG, AN) | Rejeitado | Reabre o título; abre pendência no cadastro do fornecedor |
| Chave Pix inexistente (PJ) | Rejeitado | Reabre o título; pendência no cadastro, pelo fluxo de troca de dados bancários |
| Duplicidade (BB, HA) | Rejeitado pelo banco | Alerta à tesouraria; investigar antes de qualquer reenvio |
| Saldo insuficiente, limite, horário | Rejeitado | Reabre o título; aviso à tesouraria para reprogramar |
| Devolução pelo banco recebedor | Devolvido | Desfaz a baixa; reabre o título; pendência no cadastro |
| Código desconhecido | A decidir | Fila da tesouraria; nada muda no título |

Mais três cuidados:

- **Item rejeitado não derruba o lote.** Os outros pagamentos seguem; o rejeitado volta como pendência com o motivo. Falha parcial em ações em lote está em [ações em lote](https://tornostudio.com/blog/acoes-lote-sistema-falhas-parciais/).
- **Retorno importado duas vezes não baixa duas vezes.** O sistema reconhece o arquivo e cada registro já processado, como em [evento duplicado](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/).
- **Pagamento reenviado depois de rejeição é um pagamento novo** do mesmo título, com nova aprovação se o favorecido mudou. O histórico do título mostra as duas tentativas.

## Comprovante

Pelo padrão FEBRABAN, o segmento Z, opcional no retorno, traz a "Autenticação do Pagamento", com um campo de autenticação e outro de autenticação bancária ou protocolo, único por pagamento. Quando a empresa precisa mandar ao fornecedor um comprovante legível, de onde ele vem (PDF no internet banking, consulta na API, documento gerado pelo sistema a partir do retorno) depende do banco, e vale perguntar antes de especificar.

Recomendação da Torno: o comprovante (ou a autenticação) fica ligado ao título e ao pagamento, com o retorno que o trouxe; o fornecedor recebe pelo canal cadastrado; e o comprovante não é a prova de conciliação, que vem do extrato.

## Conciliação com o extrato

O pagamento só está encerrado quando o débito aparece no extrato e casa com o título. A conciliação bancária completa (fontes, regras de casamento, tolerância, fila de exceções) está em [conciliação bancária](https://tornostudio.com/blog/conciliacao-bancaria-sistema-extrato-aceite/). O que é próprio do pagamento a fornecedores:

- **Débito por item ou débito do lote.** Pergunte ao banco se o extrato traz um débito por pagamento ou um débito consolidado do lote; o sistema precisa casar o que o banco entrega e mostrar a soma do lote contra o débito.
- **Pago no retorno e sem débito no extrato** (ou o contrário) é exceção que vai para a fila da tesouraria no mesmo dia.
- **Devolução de crédito** aparece no extrato como entrada e precisa reabrir o título certo.
- **Tarifas** do lote e de cada pagamento são lançamentos próprios, não diferença do título.

## Datas, corte, limites e dia não útil

- **Data de pagamento não é vencimento.** O título tem vencimento; o pagamento tem a data programada e a data efetiva do retorno. Os três ficam guardados.
- **Horário de corte do banco** define até quando o arquivo do dia é aceito; depois dele, o pagamento vai para o dia seguinte ou é rejeitado, conforme o banco. O sistema mostra o corte na tela de envio.
- **Limite diário** da conta ou do convênio pode rejeitar itens; o sistema soma o lote contra o limite antes de enviar.
- **Vencimento em dia não útil** segue a regra do documento e do banco; confirme e escreva a regra, em vez de deixar o sistema adivinhar. O tema geral está em [datas e fusos](https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/).

## Permissões e trilha

A trilha do pagamento a fornecedores precisa responder, para qualquer pagamento, a cinco perguntas: de onde veio a informação bancária e quem a confirmou; quem montou o lote; quem aprovou, quando e qual era o conteúdo aprovado; quem enviou e qual arquivo; o que o banco respondeu e quando. Recomendo registrar, com quem, quando e de onde:

- criação e alteração de dados bancários, com valor antes e depois e a evidência da confirmação;
- inclusão, retirada e alteração de itens no lote, e o reinício de aprovações que isso causou;
- cada aprovação, com o resumo verificável do lote;
- geração, envio e reenvio de arquivos, com o NSA;
- importação de retornos e a ação tomada em cada ocorrência;
- liberação de alertas (duplicidade, boleto sem DDA, beneficiário divergente), sempre com motivo.

O que um bom registro de auditoria contém está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## LGPD: quando o favorecido é pessoa física

Autônomos, produtores rurais, transportadores pessoa física e consultores podem aparecer no contas a pagar de uma indústria. Nesses casos, CPF, dados bancários e chave Pix (às vezes o próprio CPF, telefone ou e-mail) são dados pessoais: a [LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) chama de dado pessoal a "informação relacionada a pessoa natural identificada ou identificável" (art. 5º, I). Pontos que o sistema precisa suportar, com a base legal e o prazo decididos pela empresa, como controladora, com o encarregado:

- **Base legal (art. 7º).** Entre as hipóteses que a lei lista estão o cumprimento de obrigação legal ou regulatória (II) e a execução de contrato de que o titular seja parte (V); no pagamento ao próprio prestador, a segunda costuma ser a conversa. A escolha é da empresa, como controladora, com o encarregado e o jurídico.
- **Necessidade (art. 6º, III).** Guardar o que o pagamento precisa, e mascarar CPF e chave Pix nas telas de quem não precisa vê-los inteiros (aprovador vê o nome e o final do documento).
- **Segurança (art. 46).** A lei pede medidas de segurança técnicas e administrativas; aqui, isso inclui o arquivo de remessa, que tem todos os dados bancários do lote e não deveria ficar numa pasta compartilhada.
- **Pedido do titular.** O fluxo está em [pedido do titular na LGPD](https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/).

Retenções de tributos e documentos do pagamento a pessoa física são com o fiscal e o contador, fora deste artigo.

## Integração com o ERP e migração

- **Quem é dono de quê.** Títulos, fornecedores e baixa costumam morar no ERP; o módulo de pagamentos pode morar nele ou fora. O requisito precisa dizer onde fica o cadastro bancário (um lugar só), onde fica a aprovação e para onde volta a baixa, para não haver dois sistemas alterando a mesma conta.
- **Baixa com a data efetiva do retorno**, não com a data em que o lote foi enviado.
- **Integração idempotente.** O título baixado não pode ser baixado de novo porque a integração reenviou a mensagem.
- **Migração.** No dia da virada, há pagamentos agendados no banco pelo processo antigo; eles precisam entrar no sistema novo como "agendados" para não serem programados de novo. Dados bancários migrados entram como "a confirmar" ou com a data e a evidência da última confirmação, nunca como "confirmados hoje". Validação de dados na troca de sistema está em [migração de dados](https://tornostudio.com/blog/migracao-dados-validacao-troca-sistema/).

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| O que libera um título para pagamento | Financeiro e controladoria | Só propõe títulos liberados | Título com divergência de nota |
| Alçadas e segundo aprovador | Diretoria e controladoria | Exige os aprovadores pela regra de valor e risco | Lote acima do limite com um aprovador |
| Funções incompatíveis | Controladoria e auditoria interna | Bloqueia por lote e por item | Quem montou tentando aprovar |
| Como confirmar troca de dados bancários | Controladoria e financeiro | Exige confirmação, evidência e segunda pessoa | Pedido por e-mail com telefone novo |
| Conta nova em lote já fechado | Controladoria | Bloqueia; primeiro pagamento marcado | Troca aprovada depois do fechamento |
| Boleto sem DDA ou com beneficiário divergente | Financeiro | Bloqueia ou marca, pela regra | Boleto adulterado |
| Tratamento de duplicidade | Financeiro | Bloqueia; liberação com motivo | Mesmo título por DDA e PDF |
| Inclusão de item depois de aprovado | Controladoria | Reinicia aprovações | Item incluído depois da aprovação 1 |
| Ação por ocorrência do retorno | Tesouraria, com o manual do banco | Aplica a tabela; desconhecido vai para fila | Chave Pix inexistente |
| Reenvio de arquivo | Tesouraria | Exige conferência de recebimento e motivo | Envio com falha no meio |
| Pagamento após o vencimento | Financeiro e compras (com o fornecedor) | Registra atraso e acordo | Rejeitado e pago no dia seguinte |
| Delegação de aprovação | Diretoria | Delegação com prazo e escopo | Diretor de férias |
| Dados de favorecido pessoa física | Empresa, com o encarregado | Mascara e aplica prazo | Atendimento vendo CPF |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Indústria Exemplo de Autopeças Ltda. programa os pagamentos regulares a fornecedores para terças e quintas, por arquivo CNAB 240 de um banco; pendências podem sair num lote extra, com as mesmas aprovações. A indústria, os fornecedores, as pessoas, os valores e as ocorrências são inventados; datas, dias da semana, somas e totais dos lotes foram conferidos em Python. As ocorrências seguem os códigos do manual da cooperativa citado acima só para dar nome às coisas.

- **Bruna F.**, cadastro de fornecedores: cadastra e altera dados bancários.
- **Sílvia T.**, controladoria: aprova alterações de dados bancários.
- **Diego R.**, contas a pagar: monta o lote.
- **Helena V.**, gerente financeira: aprovação 1 de todo lote.
- **Ricardo N.**, diretor: aprovação 2.
- **Marcos L.**, tesouraria: envia ao banco e trata o retorno.

Regras da indústria fictícia (escolhas do exemplo, não requisito legal):

- **Segundo aprovador** quando o lote passa de R$ 50.000,00 ou algum item passa de R$ 20.000,00.
- **Troca de dados bancários:** confirmada por telefone do cadastro, com carta do fornecedor; registrada por Bruna e aprovada por Sílvia; o primeiro pagamento sai em lote montado depois da aprovação.
- **Boleto:** precisa casar com o DDA e ter beneficiário com o CNPJ do fornecedor; sem isso, bloqueado.
- **Inclusão de item depois de qualquer aprovação** reinicia as aprovações; retirada não reinicia.
- **Atraso** de pagamento só com acordo registrado com o fornecedor.

### Terça 08/12: o lote LP-2026-1210, para quinta 10/12

Diego monta às 09:00 a proposta com seis títulos, R$ 103.890,65:

| Item | Fornecedor | Documento | Forma | Valor | Situação na montagem |
|---|---|---|---|---|---|
| T1 | Aço Exemplo Ltda. | NF 18.442 | Boleto (DDA) | R$ 48.320,00 | Liberado |
| T2 | Transportes Exemplo Ltda. | CT-e 9.115 | Boleto (PDF do e-mail) | R$ 6.415,50 | Bloqueado: sem DDA, beneficiário divergente |
| T3 | Usinagem Exemplo Ltda. | NF 3.207 | Pix (chave aleatória) | R$ 12.980,00 | Liberado |
| T4 | Embalagens Exemplo Ltda. | NF 51.090 | Crédito em conta | R$ 23.104,75 | Bloqueado: dados bancários em verificação |
| T5 | Carlos M., consultor | NF 112 | Pix (chave CPF) | R$ 3.200,00 | Liberado |
| T6 | Ferramentas Exemplo Ltda. | NF 7.730 | Boleto (PDF) | R$ 9.870,40 | Bloqueado: já pago no lote de quinta 03/12 |

- **T2.** O PDF chegou de um domínio parecido com o da transportadora. O sistema não acha o boleto no DDA e vê beneficiário "TE Pagamentos", CNPJ terminado em 0001-07, contra 0001-41 no cadastro. Diego liga para o telefone do cadastro: a transportadora não mandou aquele e-mail. O boleto legítimo está no DDA, com o mesmo valor e vencimento.
- **T4.** Na segunda 07/12, chegou um e-mail da Embalagens pedindo pagamento numa conta nova. Bruna liga na terça para o telefone do cadastro; a troca é verdadeira, e o fornecedor manda carta assinada. Sílvia aprova a alteração na quarta 09/12. Pela regra, a conta nova não entra no lote já fechado.
- **T6.** O mesmo boleto já tinha sido pago na quinta 03/12; o fornecedor reenviou o PDF com a nota. Diego confirma no histórico e retira o item.

Às 10:30 Diego fecha o lote com T1, T3 e T5: R$ 64.500,00. Helena faz a aprovação 1 às 11:10. Às 14:20, Diego troca o T2 pelo boleto do DDA e o inclui: as aprovações reiniciam. Helena aprova de novo às 15:05, e Ricardo faz a aprovação 2 às 16:40 (o lote tem item acima de R$ 20.000,00 e total acima de R$ 50.000,00): quatro títulos, R$ 70.915,50. Às 17:10, Marcos envia o arquivo de NSA 000412.

### Quarta 09/12 e quinta 10/12: retorno, comprovante e extrato

- **Retorno de quarta 09/12, 07:30:** T1, T2 e T5 com BD (agendados), R$ 57.935,50; T3 com PJ (chave não cadastrada no DICT), R$ 12.980,00. O T3 reabre com pendência no cadastro. Diego liga para a Usinagem pelo telefone do cadastro: a chave aleatória foi excluída, e o fornecedor indica a chave CNPJ. Bruna registra a troca com a evidência; Sílvia aprova às 15:00.
- **Retorno de quinta 10/12:** T1, T2 e T5 com 00 (pagos), com autenticação no segmento Z. O sistema baixa os três títulos com data 10/12 e guarda as autenticações.
- **Extrato de quinta 10/12:** três débitos, R$ 48.320,00, R$ 6.415,50 e R$ 3.200,00, somando R$ 57.935,50, casados com T1, T2 e T5.

### Sexta 11/12: o lote LP-2026-1211

Diego monta um lote extra com T3, agora por chave CNPJ, e T4, na conta nova, os dois marcados como "primeiro pagamento para esta conta": R$ 36.084,75. O T3 e o T4 venceram na quinta 10/12; Diego registra o acordo com a Usinagem e com a Embalagens, um dia de atraso sem encargos. Helena e Ricardo aprovam (T4 passa de R$ 20.000,00); Marcos envia. Os dois pagamentos voltam pagos e casam com o extrato.

![Esteira do lote LP-2026-1210, com o selo exemplo fictício, da Indústria Exemplo de Autopeças, em dez estações de cima para baixo, cada uma com contadores de títulos e valor. Proposta de terça 08/12 às 09:00: 6 títulos, R$ 103.890,65. Bloqueios automáticos: 3 títulos retidos, T2 boleto sem DDA e com beneficiário divergente, T4 dados bancários em verificação, T6 já pago em 03/12. Fechado às 10:30: 3 títulos, R$ 64.500,00. Aprovação 1 de Helena às 11:10. Inclusão do T2 pelo boleto do DDA às 14:20, com as aprovações reiniciadas. Aprovação 1 de Helena às 15:05 e aprovação 2 de Ricardo às 16:40: 4 títulos, R$ 70.915,50. Enviado por Marcos às 17:10, arquivo de NSA 000412. Retorno de quarta 09/12: 3 agendados, BD, R$ 57.935,50, e 1 rejeitado, PJ, chave Pix inexistente, R$ 12.980,00. Retorno de quinta 10/12: 3 pagos, código 00, R$ 57.935,50, com autenticação. Extrato de quinta 10/12: 3 débitos conciliados, R$ 57.935,50. Ao lado, as saídas da esteira: T6 retirado por duplicidade, R$ 9.870,40; T4 e T3 seguem para o lote LP-2026-1211 de sexta 11/12, R$ 36.084,75. Nota: agendado não é pago; o título só é baixado com o código de pago e só é encerrado com o débito no extrato.](./torno-pagforn-esteira-lote.svg)

*Exemplo fictício: empresa, fornecedores, pessoas, horários, NSA, valores e ocorrências inventados; as ocorrências usam códigos de um manual de banco só como exemplo. Alçadas e regras de reinício são escolhas da empresa fictícia, não exigência legal. Somas conferidas em Python. Ilustração original Torno, 2026.*

*Fim do relato fictício; os cenários abaixo usam os mesmos dados.*

### Os cenários

Cada linha é um teste. "Simulação" indica um caso que não aconteceu no exemplo, mas que o sistema precisa tratar.

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Proposta de 08/12 com seis títulos | 6 títulos, R$ 103.890,65; T2, T4 e T6 bloqueados com motivo | Tela da programação |
| T2 com boleto do e-mail | Bloqueado: sem DDA, beneficiário 0001-07 diferente do cadastro 0001-41 | Tela do item e trilha |
| Simulação: alguém libera o T2 adulterado | Exige perfil, motivo e conta como inclusão; reinicia aprovações | Trilha |
| T2 trocado pelo boleto do DDA às 14:20 | Aprovação 1 das 11:10 invalidada; lote volta para aprovação | Histórico do lote |
| T6 já pago em 03/12 | Bloqueado por duplicidade, com link para o pagamento anterior | Tela do item |
| Simulação: mesmo boleto vindo do DDA e do PDF | Um só item no lote | Tela da programação |
| Simulação: fornecedor cadastrado duas vezes com o mesmo CNPJ | Alerta de duplicidade de fornecedor e de título | Lista de alertas |
| T4 com troca pedida por e-mail em 07/12 | Bloqueado até a aprovação de Sílvia; não entra no LP-2026-1210 | Tela do item e do cadastro |
| Simulação: confirmação da troca pelo telefone do e-mail | Não aceita; exige telefone que já estava no cadastro | Mensagem e trilha |
| Simulação: Bruna tenta aprovar a própria alteração | Bloqueado | Mensagem |
| Troca do T4 aprovada | Aviso enviado ao contato antigo; conta antiga no histórico com fim de validade | Registro do aviso e cadastro |
| Simulação: Diego tenta aprovar o lote que montou | Bloqueado | Mensagem |
| Simulação: Helena aprova lote com conta alterada por ela | Bloqueado para aquele item | Mensagem |
| Simulação: lote de R$ 70.915,50 só com aprovação 1 | Não pode ser enviado | Tela de envio |
| Aprovações do LP-2026-1210 | Helena 15:05, Ricardo 16:40, com segundo fator e resumo verificável do lote | Trilha |
| Simulação: arquivo alterado depois da aprovação | Resumo não confere; envio bloqueado | Alerta e trilha |
| Simulação: Helena tenta enviar o lote que aprovou | Bloqueado | Mensagem |
| Arquivo do LP-2026-1210 | NSA 000412; T1 e T2 em J e J-52 com CNPJ do beneficiário; T3 e T5 em A e B | Arquivo de remessa |
| Simulação: segundo arquivo com NSA 000412 | Não gerado | Mensagem |
| Simulação: envio cai no meio | Sistema verifica recebimento antes de permitir reenvio, com motivo | Trilha |
| Simulação: envio depois do horário de corte | Aviso na tela de envio, antes de enviar | Tela de envio |
| Simulação: lote acima do limite diário | Aviso antes do envio | Tela de envio |
| Retorno de 09/12 | T1, T2 e T5 agendados e ainda abertos; T3 rejeitado e reaberto | Tela dos títulos |
| Simulação: título com BD baixado como pago | Não acontece | Tela do título |
| T3 com PJ | Pendência no cadastro; reenvio só depois da troca da chave aprovada | Tela do item e do cadastro |
| Simulação: ocorrência com código desconhecido | Fila da tesouraria; título não muda | Fila |
| Simulação: duas ocorrências no mesmo registro | As duas guardadas e tratadas | Tela do item |
| Simulação: retorno de 09/12 importado de novo | Nada muda | Log da importação |
| Retorno de 10/12 | T1, T2 e T5 baixados com data 10/12 e autenticação | Tela do título |
| Comprovante do T5 | Enviado ao canal cadastrado do consultor | Registro do envio |
| Extrato de 10/12 | Três débitos, R$ 57.935,50, casados com T1, T2 e T5 | Tela da conciliação |
| Simulação: pago no retorno sem débito no extrato | Exceção na fila da tesouraria no mesmo dia | Fila |
| Simulação: crédito devolvido pelo banco do fornecedor | Baixa desfeita; título reaberto; pendência no cadastro | Tela do título |
| LP-2026-1211 de 11/12 | T3 e T4, R$ 36.084,75; os dois marcados "primeiro pagamento para esta conta" | Tela do lote |
| Atraso do T3 e do T4 | Um dia, com acordo registrado com cada fornecedor | Tela do título |
| Simulação: Pix com nome do recebedor diferente do fornecedor | Item marcado antes da aprovação | Tela do item |
| Simulação: QR Code de Pix recebido por e-mail | Mesmo tratamento do boleto do e-mail | Tela do item |
| Simulação: Pix enviado à conta errada | Ocorrência com prazo e responsável, sem "estorno" automático | Lista de ocorrências |
| Simulação: atendimento abre o pagamento do T5 | CPF e chave mascarados | Tela do perfil |
| Simulação: diretor de férias com lote vencendo | Delegação com prazo e escopo; nunca para quem montou o lote | Tela da delegação |
| Simulação: pagamento agendado no banco no dia da migração | Importado como agendado; não reprogramado | Relatório da migração |
| Trilha do LP-2026-1210 | Montagem, bloqueios, inclusão, aprovações, envio, retornos e conciliação, com quem e quando | Relatório da trilha |

*Fim do exemplo fictício. Indústria, fornecedores, pessoas, valores, CNPJs parciais, NSA e ocorrências são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo são da empresa fictícia, não parecer nem comportamento padrão de banco ou ERP.*

Antes de aceitar, pegue os pagamentos de três meses e tente responder com o sistema: quantos títulos foram pagos depois do vencimento, e por quê; quantas trocas de dados bancários houve, e como cada uma foi confirmada; quantos pagamentos foram aprovados por quem montou o lote ou alterou a conta; quantos itens foram rejeitados pelo banco, e quanto tempo levaram para ser pagos; quantos débitos do extrato ficaram sem título; e se houve algum título pago duas vezes. As perguntas sem resposta são os requisitos. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é pagamento a fornecedores em lote?

É pagar vários títulos de uma vez, num dia programado, a partir de uma lista aprovada: o sistema reúne os títulos liberados, passa pelas aprovações, gera a remessa para o banco (arquivo CNAB 240 ou API), recebe o retorno com o resultado de cada pagamento e casa os débitos com o extrato. O lote da empresa é diferente do "lote" técnico do arquivo CNAB, que separa os pagamentos por tipo.

### Quais segmentos do CNAB 240 são usados no pagamento a fornecedores?

Pelo que li no padrão FEBRABAN de 2016 e em manuais de bancos: crédito em conta e TED no segmento A, com B (e C para conta de pagamento); Pix por chave ou dados bancários em A e B; Pix por QR Code em J e J-52 Pix; boleto em J e J-52; e a autenticação do pagamento no segmento Z do retorno. Cada banco tem variações: confirme no manual da versão que o seu banco vai homologar.

### Como evitar o golpe do boleto falso no contas a pagar?

Não dependa da atenção de quem paga. Faça o sistema casar cada boleto com o DDA, conferir o CNPJ do beneficiário contra o cadastro do fornecedor e marcar o banco diferente do habitual, antes da aprovação. Boleto que chega por e-mail sem correspondência no DDA fica bloqueado até alguém confirmar pelo telefone que já estava no cadastro.

### Agendado no retorno do banco quer dizer que foi pago?

Não. Num manual de banco que li, o código de agendamento diz que o pagamento foi agendado com sucesso e pode estar autorizado ou não na base do banco; o pago tem outro código. O sistema só baixa o título com a ocorrência de pago e só encerra o pagamento quando o débito aparece no extrato.

### Quem pode aprovar um lote de pagamentos?

Quem a empresa decidir, por escrito, com duas restrições que recomendo sempre: quem montou o lote não o aprova, e quem alterou os dados bancários de um fornecedor não aprova pagamento para aquela conta. O valor a partir do qual entra o segundo aprovador é decisão da diretoria com a controladoria.

Para transformar o pagamento a fornecedores da sua empresa em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) a planilha ou o relatório de um dia de pagamentos, o manual do banco que vocês usam, as alçadas atuais e o último caso de troca de dados bancários ou de pagamento que precisou ser desfeito.

*Fontes consultadas em 2 de dezembro de 2026: padrão FEBRABAN de 240 posições, versão 10.1 (15/07/2016), em cópia do PDF na documentação da Senior (o portal da FEBRABAN não foi aberto); manual de pagamento a fornecedores CNAB 240 do Santander, versão 11.7 (2026); manual de pagamento a fornecedor CNAB 240 do Sicredi, versão 1.4; página de DDA do Bradesco; post do blog do Santander sobre boleto falso (2022); Regulamento Pix anexo à Resolução BCB nº 1/2020, no texto originalmente publicado, em reprodução do Normas Legais; Guia de devolução no Pix e MED do Banco Central, versão 4.3; Código Civil, arts. 308 e 309, em reprodução da Projuris (a página do Planalto não abriu pela ferramenta); LGPD (arts. 5º, 6º, 7º e 46), no Planalto. Não lidos: o portal da FEBRABAN e eventual versão posterior do padrão de 240 posições, a orientação da FEBRABAN sobre boletos citada em notícia (a página não abriu), regulamentos da CIP e da Nova Plataforma de Cobrança sobre o DDA, a versão consolidada atual do Regulamento Pix, a versão 4.4 do guia do MED, páginas de API de pagamentos de bancos (não abriram) e jurisprudência sobre pagamento a fraudador.*
