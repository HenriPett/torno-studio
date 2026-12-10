---
content_id: torno-artigo-pt-20261210-portal-b2b-pedidos
intent_id: buyer-b2b-customer-ordering-portal-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Portal B2B de pedidos para clientes de indústria ou distribuidora média ou grande (revendas, distribuidores, clientes industriais), do lado de quem especifica, contrata e aceita o sistema: acesso por empresa-cliente e por usuário, catálogo e preço do cliente, pedido mínimo, múltiplo de embalagem, disponibilidade e prazo prometido por linha, crédito e bloqueio, pedido que entra no ERP sem redigitação e sem duplicar, status, segunda via de boleto, XML e DANFE da NF-e, repetição de pedido, isolamento entre clientes, dados pessoais dos usuários, permissões, trilha e critérios de aceite'
h1: 'Portal B2B de pedidos: o que especificar e testar antes de aceitar o sistema'
seo_title: 'Portal B2B de pedidos: requisitos e aceite | Torno'
seo_description: 'Portal B2B de pedidos: acesso por empresa e usuário, preço do cliente, mínimo e múltiplo, pedido no ERP sem duplicar, boleto, XML, DANFE e aceite.'
summary: 'Roteiro para comercial, atendimento ao cliente, financeiro, fiscal, logística e TI de indústrias e distribuidoras médias e grandes que vão especificar, contratar ou aceitar um portal B2B de pedidos para revendas, distribuidores e clientes industriais, em plataforma de mercado ou sistema sob medida: o modelo de empresa-cliente, CNPJs e usuários com papéis; catálogo e preço do cliente lidos da mesma regra do ERP; pedido mínimo, múltiplo de embalagem e disponibilidade com prazo por linha; o que o portal mostra quando o crédito segura o pedido; o pedido que entra no ERP sem redigitação e sem duplicar quando o comprador clica duas vezes; status; segunda via de boleto e o XML e o DANFE da NF-e, com o que o texto consolidado do Ajuste SINIEF 07/05 diz sobre o arquivo da nota; repetição de pedido com o preço de hoje; isolamento entre clientes pela referência direta a objeto; dados pessoais dos usuários pela LGPD; permissões, trilha, quem decide cada regra e critérios de aceite com um exemplo fictício de 15/12/2026 conferido em Python. Sem parecer fiscal ou jurídico, sem recomendar plataforma nem fornecedor.'
primary_question: 'O que uma indústria ou distribuidora precisa especificar e testar num portal B2B de pedidos para que cada usuário de cada cliente veja só o que é da sua empresa e do seu papel, peça com o preço, o mínimo, o múltiplo e o prazo que o ERP vai respeitar, tenha o pedido gravado uma única vez no ERP sem redigitação, acompanhe o status e encontre boleto, XML e DANFE sem pedir por e-mail, antes de aceitar o sistema?'
proposed_path: /blog/portal-b2b-pedidos-clientes-sistema-aceite/
canonical_url: https://tornostudio.com/blog/portal-b2b-pedidos-clientes-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Comercial e gestão de vendas, atendimento ao cliente (SAC e inside sales), financeiro e crédito, fiscal, logística e expedição, e TI de indústrias e distribuidoras médias e grandes que vendem para revendas, distribuidores e clientes industriais e vão especificar, contratar ou aceitar um portal B2B de pedidos (plataforma de comércio B2B, módulo de ERP ou sistema sob medida).'
buyer_stage: 'Especificação, contratação e aceite, ao trocar pedidos por e-mail, WhatsApp e planilha do representante por um portal, ao migrar de plataforma, ao abrir o portal para uma nova linha de clientes ou depois de um pedido digitado duas vezes ou de um XML enviado ao cliente errado.'
scope: 'Modelo de empresa-cliente, CNPJs e usuários com papéis; administrador do lado do cliente; catálogo e preço do cliente vindos da mesma regra do ERP; pedido mínimo; múltiplo de embalagem e unidade de venda; disponibilidade e prazo prometido por linha; entrega parcial; o que o portal mostra quando o crédito segura o pedido; envio do pedido ao ERP sem redigitação, com chave única e idempotência; fila quando o ERP está fora; status do pedido; segunda via de boleto; XML e DANFE da NF-e e o Ajuste SINIEF 07/05; repetição de pedido; pedido feito pelo representante em nome do cliente; isolamento entre clientes; dados pessoais de usuários e LGPD; desligamento de usuário; permissões; trilha; quem decide cada regra; critérios de aceite com dados fictícios.'
not_scope: 'Regras de formação de preço e desconto (cobertas em outro artigo); regras de limite de crédito e bloqueio (cobertas em outro artigo); emissão e registro de boleto e arquivos CNAB (coberto em outro artigo); separação e expedição; venda ao consumidor final e marketplace (coberto em outro artigo); cálculo de impostos; parecer fiscal, tributário ou jurídico, inclusive sobre a forma de entregar o XML; contrato de adesão e termos de uso do portal; pentest ou garantia de segurança; escolha, recomendação ou comparação de plataforma de e-commerce B2B, ERP ou fornecedor; preço de sistema; qualquer resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-10T15:10:00Z'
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
  - path: https://tornostudio.com/blog/tabela-precos-cliente-descontos-sistema-aceite/
    reason: Trata a regra que forma o preço do cliente (tabela, faixa, promoção, desconto, vigência); aqui o portal que só mostra e grava o resultado dessa regra, sem regra própria.
  - path: https://tornostudio.com/blog/limite-credito-clientes-bloqueio-pedidos-sistema-aceite/
    reason: Trata a exposição, o bloqueio e a liberação por crédito; aqui o que o portal mostra a cada usuário quando o pedido fica em análise.
  - path: https://tornostudio.com/blog/sistema-multiempresa-isolamento-dados-aceite/
    reason: Trata como provar a separação entre organizações em listas, links, arquivos e APIs; aqui os pontos do portal de pedidos onde isso costuma falhar.
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: Trata o evento entregue duas vezes numa integração; aqui o pedido enviado duas vezes pelo comprador.
  - path: https://tornostudio.com/blog/integracao-eventos-fora-ordem/
    reason: Trata eventos que chegam fora de ordem; aqui o status do pedido que não pode voltar para trás.
  - path: https://tornostudio.com/blog/boleto-sistema-remessa-retorno-cnab-aceite/
    reason: Trata a emissão, o registro e o retorno do boleto; aqui só a segunda via exibida no portal.
  - path: https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/
    reason: Trata a separação e a expedição; aqui o status que o cliente vê enquanto isso acontece.
  - path: https://tornostudio.com/blog/integracao-marketplace-estoque-pedidos-aceite/
    reason: Trata pedidos de marketplace, venda ao consumidor; aqui a venda entre empresas, com cliente cadastrado e regras por cliente.
  - path: https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/
    reason: Trata devolução e troca; aqui o pedido de devolução que o cliente abre pelo portal só como ponto de entrada.
  - path: https://tornostudio.com/blog/autenticacao-dois-fatores-sistema-requisitos-aceite/
    reason: Trata o segundo fator de autenticação; aqui o login de usuários de empresas clientes que veem boletos e notas.
  - path: https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/
    reason: Trata o atendimento aos pedidos do titular; aqui os dados pessoais dos compradores e financeiros dos clientes.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso em geral; aqui os papéis do lado do cliente e do lado da indústria.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui quem pediu, em nome de quem e quem baixou que documento.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar pedidos por e-mail, WhatsApp e planilha do representante em regras escritas e critérios de aceite do portal.
claims_and_sources:
  - classification: FATO
    claim: 'No texto consolidado do Ajuste SINIEF 07/05 (de 30/09/2005, republicado no DOU de 08/02/2017 por força da cláusula quarta do Ajuste SINIEF 17/2016, consolidado até o Ajuste SINIEF 40/2026), o § 7º da cláusula sétima diz: "Deverá, obrigatoriamente, ser encaminhado ou disponibilizado download do arquivo da NF-e e seu respectivo Protocolo de Autorização de Uso", no inciso I "ao destinatário da mercadoria, pelo emitente da NF-e, imediatamente após o recebimento da autorização de uso da NF-e", e no inciso II ao transportador contratado, pelo tomador do serviço, antes do início da prestação. A redação anterior, dada pelo Ajuste SINIEF 22/2013 (de 06/12/2013, DOU de 12/12/2013), já tinha a mesma obrigação para o destinatário.'
    reference: https://app1.sefaz.mt.gov.br/Sistema/Legislacao/legislacaotribut.nsf/07fa81bed2760c6b84256710004d3940/44540b761fb8380a0425709a004ef1d4?OpenDocument=
    entity: 'Secretaria de Estado de Fazenda de Mato Grosso (SEFAZ-MT), Legislação Tributária, texto consolidado do Ajuste SINIEF 07/05 do CONFAZ; redação anterior no Ajuste SINIEF 22/2013 reproduzido no portal Contábeis (https://www.contabeis.com.br/legislacao/63731/ajuste-sinief-22-2013/)'
    source_date: '2017-02-08'
    checked_at: '2026-12-10T15:20:00Z'
    limit: 'Consolidação de uma secretaria estadual de Fazenda, não o DOU; a própria página diz que o efeito oficial vem da publicação no Diário Oficial. A página do CONFAZ (https://www.confaz.fazenda.gov.br/legislacao/ajustes/2005/AJ007_05) não abriu nas ferramentas desta revisão. Lido por ferramenta que devolve trechos curtos, a partir de cópia armazenada de 09/12/2026; os últimos 20 mil de 120 mil caracteres não foram lidos (os dispositivos citados estão antes). Que meio de entrega atende à regra (portal, e-mail, API) é questão para o fiscal, não deste artigo.'
  - classification: FATO
    claim: 'No mesmo texto consolidado do Ajuste SINIEF 07/05, o DANFE é instituído "para acompanhar o trânsito das mercadorias acobertado por NF-e ou para facilitar a consulta prevista na cláusula décima quinta" (cláusula nona); o emitente deve manter a NF-e em arquivo digital "pelo prazo estabelecido na legislação tributária" (cláusula décima); o destinatário deve verificar a validade e a autenticidade da NF-e e a existência de Autorização de Uso (§ 1º) e também cumprir a guarda, podendo, se não for contribuinte credenciado para emitir NF-e, manter em arquivo o DANFE (§ 2º).'
    reference: https://app1.sefaz.mt.gov.br/Sistema/Legislacao/legislacaotribut.nsf/07fa81bed2760c6b84256710004d3940/44540b761fb8380a0425709a004ef1d4?OpenDocument=
    entity: 'SEFAZ-MT, texto consolidado do Ajuste SINIEF 07/05 do CONFAZ'
    source_date: '2017-02-08'
    checked_at: '2026-12-10T15:20:00Z'
    limit: 'Mesma consolidação estadual e mesmos limites da afirmação anterior. O texto original de 2005 (reproduzido em https://www.contabeis.com.br/legislacao/38456/ajuste-sinief-7-2005/) falava em "remetente e destinatário"; a redação foi alterada depois e não é a usada aqui. O prazo de guarda não está no ajuste, que remete à legislação tributária.'
  - classification: FATO
    claim: 'A LGPD (Lei 13.709/2018) define dado pessoal como "informação relacionada a pessoa natural identificada ou identificável" (art. 5º, I); tem entre os princípios a necessidade, "limitação do tratamento ao mínimo necessário para a realização de suas finalidades" (art. 6º, III), e a segurança, "utilização de medidas técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados" (art. 6º, VII); manda controlador e operador manter registro das operações de tratamento (art. 37); e manda os agentes de tratamento adotar medidas de segurança (art. 46).'
    reference: https://planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13709.htm
    entity: 'Presidência da República, Lei 13.709/2018 (LGPD), texto compilado no Planalto'
    source_date: '2018-08-14'
    checked_at: '2026-12-10T15:00:00Z'
    limit: 'Lido por ferramenta que devolve trechos curtos, a partir de cópia armazenada de 10/12/2026; os últimos 20 mil de 120 mil caracteres não foram lidos (os artigos citados estão antes). Base legal e prazo de guarda dos dados dos usuários são decisão do controlador com o jurídico.'
  - classification: FATO
    claim: 'A OWASP descreve a referência direta insegura a objeto (IDOR) como a vulnerabilidade em que atacantes podem "access or modify objects by manipulating identifiers used in a web application''s URLs or parameters", com o exemplo de trocar o número de um perfil na URL e obter dados de outro usuário; recomenda verificar o controle de acesso "for each object that users try to access" e diz que identificadores complexos, como GUIDs, são defesa adicional e não substituem a autorização.'
    reference: https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html
    entity: 'OWASP Foundation, Cheat Sheet Series, "Insecure Direct Object Reference Prevention Cheat Sheet"'
    source_date: null
    checked_at: '2026-12-10T15:00:00Z'
    limit: 'Página sem data de publicação ou atualização (SEM DADO); lida a partir de cópia armazenada de 10/12/2026. Guia de boa prática, não norma. A página A01:2025 do OWASP Top 10 não abriu nas ferramentas desta pesquisa (redireciona para domínio bloqueado).'
  - classification: FATO
    claim: 'O documento "The Idempotency-Key HTTP Header Field" (draft-ietf-httpapi-idempotency-key-header-09, de 21/11/2026) é um Internet-Draft ativo do grupo de trabalho httpapi da IETF (estado "WG Document"; o cabeçalho indica Standards Track), ainda não RFC, com validade até 25/05/2027; o resumo diz que o campo "can be used to make non-idempotent HTTP methods such as POST or PATCH fault-tolerant".'
    reference: https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/
    entity: 'Internet Engineering Task Force (IETF), Datatracker'
    source_date: '2026-11-21'
    checked_at: '2026-12-10T15:00:00Z'
    limit: 'Rascunho em andamento, não padrão publicado; cito como referência de mecanismo, não como exigência. Lido a partir de cópia armazenada de 09/12/2026 e reconferido na revisão de 10/12/2026: a versão 09 continua a mais recente.'
  - classification: FATO
    claim: 'Na documentação do Adobe Commerce B2B, o administrador da empresa-cliente cria papéis para os usuários da empresa, com permissões separadas como ver os próprios pedidos, ver pedidos de usuários subordinados, finalizar compra, pagar com o crédito da empresa e ver o histórico de crédito; a introdução do produto descreve contas de empresa que reúnem vários compradores, catálogos compartilhados com preço por empresa, pedido rápido por SKU, listas para recompra de itens frequentes, crédito da empresa e aprovação de pedidos de compra.'
    reference: https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/companies/users/account-company-roles-permissions
    entity: 'Adobe, Experience League, "Company Roles and Permissions" (atualizada em 08/10/2026) e "Introduction to Adobe Commerce B2B" (atualizada em 01/10/2026)'
    source_date: '2026-10-08'
    checked_at: '2026-12-10T15:00:00Z'
    limit: 'Documentação de fornecedor, citada só como exemplo de modelagem, sem recomendação. A introdução está em https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction. Lidas a partir de cópias armazenadas de 04/12 e 10/12/2026.'
  - classification: FATO
    claim: 'Na central de ajuda da Shopify, o B2B é modelado com empresa ("the parent organization for one or more company locations"), local da empresa ("the business that you''re selling to in a B2B transaction") e cliente ("the individual that purchases on behalf of a business"), e cada local pode ter seus próprios endereços de entrega e cobrança, preços, condições de pagamento e contatos.'
    reference: https://help.shopify.com/en/manual/b2b/companies-and-customers
    entity: 'Shopify, Help Center, "Companies and customers in B2B"'
    source_date: null
    checked_at: '2026-12-10T15:00:00Z'
    limit: 'Documentação de fornecedor, citada só como exemplo de modelagem, sem recomendação. Página sem data (SEM DADO); lida a partir de cópia armazenada de 10/12/2026.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Tintas Industriais Ltda., a Revenda Exemplo Materiais de Construção Ltda. (matriz /0001 e filial /0002), a Construtora Exemplo Ltda., os produtos TA-18, ES-36 e SE-18, os preços, o pedido mínimo, o múltiplo, o limite de crédito, os pedidos PV 51207 e PV 51213, as notas 3418 e 3502, a chave do pedido e as pessoas (Renato A., Fernanda L., Otávio S., Marcelo V., Igor P.) são modelo editorial, não empresa, cliente, regra ou sistema reais.'
    reference: 'Modelo editorial deste artigo; contas e datas conferidas em Python (decimal e datetime) em 10/12/2026: 15/12/2026 é terça-feira; 8 × 289,90 = 2.319,20, abaixo do mínimo de 3.000,00 por 680,80; 12 × 74,50 = 894,00; 5 × 198,00 = 990,00; total 4.203,20; disponível de crédito do grupo 5.000,00 − 4.203,20 = 796,80; reposição 36 × 74,50 + 4 × 289,90 = 2.682,00 + 1.159,60 = 3.841,60, acima do disponível em 3.044,80; NF 3418 com 8 + 12 + 3 unidades = 2.319,20 + 894,00 + 594,00 = 3.807,20; NF 3502 com 2 × 198,00 = 396,00; 3.807,20 + 396,00 = 4.203,20; vencimentos a 28 dias: 16/12/2026 → 13/01/2027 (quarta) e 22/12/2026 → 19/01/2027 (terça); repetição em 05/01/2027 (terça) com 8 × 301,50 = 2.412,00 e total 2.412,00 + 894,00 + 990,00 = 4.296,00; 08/01/2027 é sexta-feira.'
    entity: Torno
    limit: 'Papéis, cortes de visibilidade, pedido mínimo, múltiplo, prazo de pagamento, entrega parcial e regras de status e repetição são escolhas do exemplo, não parecer fiscal ou jurídico, não política comercial recomendada e não comportamento padrão de plataforma. Valores em mercadoria, sem impostos e frete.'
---

*Leitura estimada: 16 minutos.*

**Um portal B2B de pedidos não é uma loja virtual com login. É a porta pela qual cada usuário de cada cliente vê só o que é da sua empresa e do seu papel, pede com o preço, o pedido mínimo, o múltiplo de embalagem e o prazo que o ERP vai respeitar, e recebe o pedido gravado uma única vez no ERP, sem ninguém redigitar. Depois, o mesmo portal mostra o status sem voltar para trás e entrega boleto, XML e DANFE da NF-e a quem pode recebê-los. Antes de aceitar, teste com uma semana de pedidos reais de três clientes copiados para o ambiente de teste: um comprador que clica duas vezes em "Enviar", uma filial que não pode ver o boleto da matriz, um pedido que o crédito segura e um usuário de outro cliente trocando o número do pedido no endereço.**

**Este artigo não é parecer fiscal nem jurídico e não recomenda plataforma de e-commerce B2B, ERP ou fornecedor.** Que preço cobrar, que pedido mínimo exigir, quem do cliente pode comprar e como entregar o XML são decisões da empresa, com o comercial, o financeiro e o fiscal. O que está aqui é o que o portal precisa fazer para que essas decisões valham para todos os clientes do mesmo jeito e deixem rastro. A empresa, os clientes, as pessoas e os números do exemplo são inventados.

## O que o pedido por e-mail faz e o portal precisa fazer melhor

Em muita indústria e distribuidora, o cliente B2B pede por e-mail, por WhatsApp ou pelo representante, que digita na planilha; alguém do atendimento redigita no ERP; o financeiro manda o boleto por e-mail quando o cliente pede a segunda via; e o XML da nota vai para um endereço que ninguém mais lê. Funciona até alguém perguntar:

- Por que o pedido de ontem entrou duas vezes no ERP?
- O comprador da filial pode ver os boletos da matriz? E o vendedor que saiu da revenda há dois meses ainda entra?
- O preço que o cliente viu na tela é o mesmo que saiu na nota?
- Pedi 10 caixas e chegou outra quantidade: quem arredondou?
- Onde está o XML da nota de março, que o contador do cliente está cobrando?

O portal precisa responder com registro, e não com a memória do atendimento.

### Norma, documentação de fornecedor, interpretação e recomendação

- **Norma.** O [Ajuste SINIEF 07/05, no texto consolidado publicado pela Secretaria de Fazenda de Mato Grosso](https://app1.sefaz.mt.gov.br/Sistema/Legislacao/legislacaotribut.nsf/07fa81bed2760c6b84256710004d3940/44540b761fb8380a0425709a004ef1d4?OpenDocument=), e a [LGPD](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13709.htm), lidos em 10 de dezembro de 2026. O ajuste foi lido nessa consolidação estadual, porque a página oficial do CONFAZ não abriu nas ferramentas que usei.
- **Guia técnico.** O guia da OWASP sobre referência direta insegura a objeto e um rascunho da IETF sobre chave de idempotência, citados como referência de boa prática, não como norma.
- **Documentação de fornecedor.** Páginas de ajuda de duas plataformas de comércio B2B, citadas só para mostrar como produtos de mercado modelam empresa, usuário e papel, sem recomendação.
- **Interpretação e recomendação.** "Na minha leitura" é leitura minha; "recomendação da Torno" e o que "o portal precisa" fazer são sugestão de modelagem, não norma nem padrão de mercado.

## Onde este artigo termina e começam os outros

Aqui o assunto é **o portal em si**: quem entra, o que vê, como pede, como o pedido chega ao ERP e o que o cliente encontra depois. O portal mostra o resultado de regras que moram em outros lugares, e cada uma tem seu artigo:

- **Como o preço do cliente é formado** (tabela, faixa, promoção, desconto, vigência, preço gravado no pedido): [tabela de preços por cliente](https://tornostudio.com/blog/tabela-precos-cliente-descontos-sistema-aceite/). Aqui, só a exigência de que o portal leia essa mesma regra e não tenha uma sua.
- **Se o cliente pode levar mais isto agora** (exposição, saldo, bloqueio, alçada de liberação): [limite de crédito de clientes](https://tornostudio.com/blog/limite-credito-clientes-bloqueio-pedidos-sistema-aceite/). Aqui, só o que cada usuário do portal vê quando o crédito segura o pedido.
- **Como o boleto é emitido e registrado no banco**: [boleto pelo sistema, remessa e retorno CNAB](https://tornostudio.com/blog/boleto-sistema-remessa-retorno-cnab-aceite/). Aqui, só a segunda via no portal.
- **Como o pedido é separado e expedido**: [separação de pedidos e conferência de expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/).
- **Venda ao consumidor em marketplace**: [integração com marketplace](https://tornostudio.com/blog/integracao-marketplace-estoque-pedidos-aceite/).
- **Devolução e troca**, que o cliente pode abrir pelo portal, mas cuja regra é outra: [devolução e troca de mercadoria](https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/).

Ficam fora: cálculo de impostos, política comercial, termos de uso do portal, pentest e a escolha de plataforma.

## Empresa-cliente, CNPJ e usuário: o modelo de acesso

O primeiro erro de modelagem é tratar o cliente B2B como uma pessoa com login. O cliente é uma empresa, quase sempre com mais de um CNPJ (matriz e filiais), e quem compra são pessoas diferentes, com papéis diferentes, que entram e saem da empresa sem avisar a indústria.

Produtos de mercado modelam isso de formas parecidas. Na documentação da Shopify, há a **empresa**, os **locais** da empresa, cada um com endereços, preços, condições de pagamento e contatos próprios, e o **cliente**, que é a pessoa que compra em nome da empresa ([Shopify Help Center, documentação de fornecedor](https://help.shopify.com/en/manual/b2b/companies-and-customers)). Na do Adobe Commerce B2B, o **administrador da empresa-cliente** cria papéis para os próprios usuários, com permissões separadas para ver os próprios pedidos, ver os de usuários subordinados, finalizar compra, pagar com o crédito da empresa e ver o histórico de crédito ([Adobe Experience League, documentação de fornecedor, atualizada em 08/10/2026](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/companies/users/account-company-roles-permissions)). Cito os dois como exemplo de modelagem, não como recomendação.

Recomendação da Torno para especificar:

- **Três níveis, sempre.** Empresa-cliente (o grupo, com raiz de CNPJ ou cadastro de grupo econômico), unidade (cada CNPJ, com endereço de entrega e de cobrança) e usuário (a pessoa, com papel por unidade). O mesmo usuário pode comprar para a filial e só consultar a matriz.
- **O cliente vem do ERP, o usuário vem do portal.** Empresa, CNPJs, condição de pagamento e tabela de preço são do cadastro do ERP; o portal não cria cliente. Usuário é do portal, porque o ERP não sabe quem é a Fernanda da revenda.
- **Um administrador do lado do cliente.** Alguém da empresa-cliente cria e desativa os próprios usuários, dentro dos papéis que a indústria oferece. Sem isso, a indústria vira o RH de duzentos clientes e o comprador que saiu continua entrando.
- **Desativar não apaga.** Quando o usuário sai, o acesso acaba na hora, mas os pedidos que ele fez continuam no histórico da empresa-cliente, com o nome dele.
- **Login forte para quem vê dinheiro.** Quem baixa boleto e nota vê dados financeiros e fiscais da empresa. O segundo fator para esses papéis está em [autenticação de dois fatores](https://tornostudio.com/blog/autenticacao-dois-fatores-sistema-requisitos-aceite/).

![Matriz com o selo exemplo fictício, intitulada Quem, do lado do cliente, pode fazer o quê, para a Revenda Exemplo Materiais, matriz /0001 e filial /0002, no portal da Exemplo Tintas. Cinco colunas de pessoas: Renato A., administrador do cliente; Fernanda L., compradora da filial /0002; Otávio S., financeiro da matriz; Marcelo V., representante da indústria; Igor P., usuário de outro cliente. Oito linhas de ações. Fazer pedido: Renato, matriz e filial; Fernanda, só filial; Otávio, não; Marcelo, em nome do cliente, com nota; Igor, nunca. Ver pedidos: Renato, todos; Fernanda, só filial; Otávio, todos; Marcelo, sua carteira; Igor, nunca. Ver preço do cliente: sim para os quatro primeiros; Igor, nunca. Segunda via de boleto: Renato sim, Fernanda não, Otávio sim, Marcelo não, Igor nunca. XML e DANFE da NF-e: Renato sim, Fernanda só filial, Otávio sim, Marcelo sim, Igor nunca. Ver crédito disponível: Renato sim, Fernanda não, com nota, Otávio sim, Marcelo sim, Igor nunca. Repetir pedido antigo: Renato sim, Fernanda só filial, Otávio não, Marcelo sim, com nota, Igor nunca. Criar e desativar usuários: só Renato; Marcelo não, com nota; Igor nunca. Notas: o pedido do representante fica registrado como feito em nome do cliente, com o nome dele e o do cliente; a compradora vê só o status em análise comercial, sem o motivo de crédito; o representante pede, e quem cria usuário é o administrador do cliente ou o cadastro da indústria; vermelho nunca significa nada da Revenda, e o teste é tentar pelo endereço, pela API e pela chave de acesso; papéis e cortes são escolha do exemplo e recomendação da Torno, não regra de norma nem de produto; empresas e pessoas inventadas.](./torno-b2b-matriz-papeis-cliente.svg)

*Exemplo fictício: empresas, pessoas, papéis e cortes de visibilidade inventados; os cortes são recomendação de modelagem, não regra de norma nem de produto. Ilustração original Torno, 2026.*

## Catálogo e preço: o portal mostra, não calcula

O cliente B2B quase nunca paga o preço de tabela. Tem tabela própria, desconto por linha, promoção com vigência, preço por prazo de pagamento. O documento de produto do Adobe Commerce B2B, por exemplo, descreve catálogos compartilhados com preço por empresa ([Adobe Experience League, documentação de fornecedor, atualizada em 01/10/2026](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction)). Como essas camadas se combinam é assunto do [artigo sobre tabela de preços por cliente](https://tornostudio.com/blog/tabela-precos-cliente-descontos-sistema-aceite/).

O que importa para o portal, como recomendação da Torno:

- **Uma regra de preço só.** O preço que o portal mostra vem do mesmo motor que o ERP usa para gravar o pedido, seja por consulta ao ERP, seja por uma cópia sincronizada com versão. Duas regras (uma no portal, outra no ERP) divergem no primeiro mês, e a divergência aparece na nota.
- **Catálogo por cliente.** O cliente vê só os produtos liberados para ele, com a unidade de venda dele. Produto fora do mix do cliente não aparece nem na busca, nem pelo endereço direto.
- **Preço gravado no envio.** O pedido grava o preço que o cliente viu, com a versão da tabela. Se o ERP recalcula e o preço muda, o pedido para e alguém decide; não sai com outro preço em silêncio.
- **Impostos à vista antes de enviar, ou o aviso de que serão calculados.** O comprador B2B olha o total com impostos. Se o portal não calcula, diz isso na tela, e o valor final vem do ERP na confirmação.

## Pedido mínimo, múltiplo de embalagem e disponibilidade

São as três regras que mais geram pedido devolvido pelo atendimento, porque o representante sabia e o portal não.

- **Pedido mínimo.** Por valor de mercadoria, por unidade ou por região de frete; cadastrado por cliente ou grupo, com vigência. O portal mostra quanto falta antes do envio, não depois.
- **Múltiplo de embalagem.** Se o produto sai em caixa com 6, o portal **não arredonda sozinho**: avisa e oferece as duas quantidades válidas mais próximas. Arredondar para cima sem perguntar é vender o que o cliente não pediu; para baixo, é faltar no balcão dele.
- **Unidade de venda e de faturamento.** Caixa, unidade, quilo, metro: o portal mostra a unidade em que o cliente pensa e grava a conversão que o ERP usa, sem arredondamento intermediário.
- **Disponibilidade com prazo por linha.** "Em estoque" não basta para quem compra para revender. O portal mostra, por linha, quanto sai em que data, e respeita se o cliente aceita entrega parcial ou não, que é um dado do cadastro dele.
- **A regra mora num lugar.** Mínimo, múltiplo e disponibilidade são conferidos de novo pelo ERP quando o pedido chega. Se o portal deixou passar e o ERP recusa, o cliente recebe o motivo, e o atendimento vê o mesmo motivo.

![Ilustração de tela, com os selos ilustração de tela e exemplo fictício, do carrinho do Portal B2B da Exemplo Tintas para a Revenda Exemplo, filial /0002, aberto por Fernanda L., compradora, na terça 15/12/2026 às 09h24. Tabela com as colunas item, quantidade, preço unitário, subtotal e prazo. TA-18 Tinta acrílica 18 L, 8 unidades, R$ 289,90, subtotal R$ 2.319,20, prazo 17/12. ES-36 Esmalte 3,6 L, 12 unidades, R$ 74,50, subtotal R$ 894,00, prazo 17/12, com o aviso laranja: vende em caixa com 6; você digitou 10; escolheu 12, ou 6; o portal não arredonda sozinho. SE-18 Seladora 18 L, 5 unidades, R$ 198,00, subtotal R$ 990,00, prazo 3 em 17/12 e 2 em 22/12, com o aviso laranja: só 3 disponíveis hoje; cadastro da filial aceita entrega parcial; o resto sai em 22/12. Abaixo, a barra verde cheia do pedido mínimo da regra do exemplo, R$ 3.000,00 em mercadoria, com a indicação atingido, R$ 4.203,20. Total em mercadoria R$ 4.203,20, com a nota impostos e frete calculados pelo ERP na confirmação. À esquerda, chave do pedido 7F3C-0915-B2 e a nota crédito não aparece para a compradora; à direita, o botão azul enviar pedido. No rodapé, a nota de que a tela foi desenhada para o artigo e não é captura de sistema real, de que empresa, pessoas, produtos, preços e regras são inventados, e a conta 8 vezes 289,90 mais 12 vezes 74,50 mais 5 vezes 198,00 igual a 4.203,20, conferida em Python.](./torno-b2b-tela-carrinho.svg)

*Ilustração de tela com exemplo fictício: não é captura de sistema real; empresa, produtos, preços, pedido mínimo e múltiplo inventados. Ilustração original Torno, 2026.*

## Quando o crédito segura o pedido

A regra que decide se o pedido sai é do [controle de limite de crédito](https://tornostudio.com/blog/limite-credito-clientes-bloqueio-pedidos-sistema-aceite/), que já diz que pedidos que chegam por portal passam pela mesma regra que os digitados. O que sobra para o portal é **o que cada pessoa vê**:

- **O pedido entra, mesmo bloqueado.** Pedido que excede o crédito não é recusado na tela; é gravado no ERP e vai para a fila de liberação. Recusar no portal faz o comprador tentar de novo em partes, ou ligar para o representante, que digita por fora.
- **Status neutro para quem compra, motivo para quem paga.** Recomendação da Torno: a compradora vê "em análise comercial"; o administrador e o financeiro do cliente, com permissão, veem o motivo e o caminho (pagar um título vencido, falar com o crédito). Expor o limite e a dívida da empresa a todo comprador é decisão do cliente, não do portal.
- **O pedido volta a andar sozinho.** Quando o motivo cai (o pagamento é baixado, a análise libera), o status muda no portal sem ninguém mexer, e o comprador é avisado.

## O pedido entra no ERP uma vez, sem redigitação

Aqui mora o requisito que mais pesa no aceite. Pedido que alguém redigita no ERP é pedido com erro de digitação, com atraso e com custo de atendimento; pedido gravado duas vezes é mercadoria separada em dobro e uma nota para cancelar.

**Por que duplica.** O comprador clica em "Enviar", a rede demora, a tela não responde, ele clica de novo. Ou o portal reenvia sozinho depois de um erro de tempo esgotado, sem saber que o ERP já tinha gravado. O mesmo acontece entre sistemas, como trata o artigo sobre [evento entregue duas vezes](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/).

**Como evitar, como recomendação da Torno:**

- **Uma chave única por pedido, criada no carrinho**, antes do primeiro envio, e mandada em toda tentativa. O ERP (ou a camada de integração) grava a chave junto com o pedido e, se receber a mesma chave de novo, devolve o mesmo pedido em vez de criar outro. Há um rascunho da IETF que padroniza esse mecanismo para APIs HTTP, o [campo Idempotency-Key](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/), descrito como forma de tornar tolerantes a falhas métodos como POST; em 21/11/2026 era um Internet-Draft, não um padrão publicado.
- **A mesma resposta nas duas tentativas.** A segunda tentativa devolve o mesmo número de pedido e o mesmo status; o comprador não vê "erro" depois de ter dado certo.
- **Fila quando o ERP está fora.** Se o ERP está em manutenção, o pedido fica numa fila com estado visível ("recebido, aguardando o ERP"), e entra quando o ERP volta, com a mesma chave. Pedido que some sem aviso é pior que pedido recusado.
- **Recusa com motivo devolvido.** Se o ERP recusa (produto bloqueado, cadastro do cliente incompleto, regra fiscal), o motivo volta ao portal em linguagem que o comprador e o atendimento entendem.
- **Nada de "integração por e-mail".** Portal que manda o pedido por e-mail para o atendimento digitar não é integração; é o mesmo processo com mais um passo.

![Diagrama em forma de linha de metrô em serpentina, com o selo exemplo fictício, intitulado Do clique ao ERP: onde o pedido do portal se perde, com o subtítulo seis paradas de um pedido e a falha que cada uma precisa provar que não tem. Parada 1, Carrinho: preço do cliente, mínimo, múltiplo e prazo por linha; falha, preço da tela diferente do preço gravado no ERP. Parada 2, Enviar: chave única do pedido criada no carrinho; falha, clique duplo ou timeout vira dois pedidos. Parada 3, Fila de integração: guarda o pedido se o ERP estiver fora do ar; falha, pedido some sem aviso ao cliente nem ao comercial. Parada 4, ERP: crédito, regra fiscal, reserva de estoque; falha, recusa sem motivo devolvido ao portal. Parada 5, Status: recebido, em análise, em separação, faturado, entregue; falha, aviso antigo chega depois e sobrescreve o novo. Parada 6, Documentos: XML e DANFE da NF-e, boleto, por empresa e papel; falha, XML de outro cliente aberto pela chave de acesso. Abaixo, um quadro verde com o caso de terça 15/12/2026: às 09h31m05s Fernanda envia o pedido e a resposta do ERP não chega; às 09h31m40s ela clica de novo e o portal reenvia com a mesma chave do pedido; resultado esperado, um único PV 51207 no ERP, R$ 4.203,20, e a mesma resposta nas duas tentativas; dois PVs reprovam o aceite. No rodapé, a nota de que empresa, pessoas, pedido e horários são inventados, de que paradas e falhas são recomendação da Torno e não padrão de mercado, e de que os valores são em mercadoria, sem impostos e frete, com contas conferidas em Python.](./torno-b2b-linha-pedido-erp.svg)

*Exemplo fictício: empresa, pessoas, pedido e horários inventados; paradas e falhas são recomendação de modelagem, não padrão de mercado. Ilustração original Torno, 2026.*

## Status do pedido: o que o cliente vê e quando

O comprador B2B quer saber três coisas: se o pedido entrou, quando sai e se saiu tudo. Recomendação da Torno:

- **Poucos status, com significado escrito.** Recebido, em análise, confirmado, em separação, faturado (parcial ou total), entregue, cancelado. Cada um com a definição de qual evento do ERP o dispara. Os status internos do ERP (vinte, às vezes) não vão para o cliente.
- **Status por linha quando o pedido é parcial.** Se três seladoras saíram e duas ficaram para 22/12, o cliente vê isso por item, com a data prometida.
- **Status não volta para trás.** Se o aviso de "em separação" chega depois do de "faturado", o portal não regride o pedido. O porquê disso está em [eventos fora de ordem](https://tornostudio.com/blog/integracao-eventos-fora-ordem/).
- **Mudança de prazo é aviso, não surpresa.** Quando o ERP muda a data prometida, o portal mostra a data nova, a antiga e avisa quem pediu.
- **Cancelamento e alteração têm prazo.** Até que status o cliente pode cancelar ou alterar pelo portal é regra da empresa; depois disso, o portal mostra o caminho (falar com o atendimento) e não oferece um botão que vai falhar.

## Segunda via de boleto, XML e DANFE

É o motivo de boa parte das ligações ao financeiro e ao fiscal, e por isso costuma ser o que o cliente mais usa no portal.

**O que a norma diz do arquivo da nota.** Pelo § 7º da cláusula sétima do [Ajuste SINIEF 07/05, no texto consolidado](https://app1.sefaz.mt.gov.br/Sistema/Legislacao/legislacaotribut.nsf/07fa81bed2760c6b84256710004d3940/44540b761fb8380a0425709a004ef1d4?OpenDocument=), deve ser "encaminhado ou disponibilizado download do arquivo da NF-e e seu respectivo Protocolo de Autorização de Uso" ao destinatário da mercadoria, pelo emitente, "imediatamente após o recebimento da autorização de uso da NF-e" (a obrigação já estava na redação dada pelo [Ajuste SINIEF 22/2013](https://www.contabeis.com.br/legislacao/63731/ajuste-sinief-22-2013/)). No mesmo texto, o DANFE existe "para acompanhar o trânsito das mercadorias acobertado por NF-e ou para facilitar a consulta" da nota (cláusula nona), e emitente e destinatário guardam a NF-e em arquivo digital pelo prazo da legislação tributária (cláusula décima e seu § 2º).

Na minha leitura, isso pede do portal:

- **O XML com o protocolo, não só o PDF.** O DANFE é o documento auxiliar; o que o cliente que emite NF-e guarda é o arquivo da NF-e, e o ajuste só admite guardar o DANFE no lugar dele para o destinatário que não é credenciado a emitir NF-e. O portal oferece os dois, por nota, e os dois batem.
- **Disponível assim que a nota é autorizada.** O tempo entre a autorização e o arquivo aparecer no portal é um critério de aceite, medido. Se o portal é o meio escolhido de disponibilizar o XML, ou se ele convive com o e-mail, é decisão do fiscal; o portal não substitui essa decisão.
- **Por unidade do cliente.** A nota da filial é da filial. Quem só pode ver a filial não baixa a nota da matriz, nem por busca, nem pela chave de acesso de 44 dígitos colada no endereço.
- **Disponível por quanto tempo.** Por quanto tempo o portal mantém os XMLs à disposição do cliente é regra da empresa, escrita; o prazo de guarda da própria empresa é outra regra, do fiscal.

**Segunda via de boleto.** Como o boleto é emitido, registrado e baixado está no [artigo sobre boleto e CNAB](https://tornostudio.com/blog/boleto-sistema-remessa-retorno-cnab-aceite/). Para o portal, recomendação da Torno:

- **O mesmo título, não um novo.** A segunda via é a do título registrado no banco, com o mesmo número, e não um boleto novo gerado pelo portal.
- **Só para quem tem papel financeiro**, e só dos títulos da unidade que ele pode ver.
- **Título pago some da lista de abertos** quando a baixa chega; o portal não oferece segunda via de título já pago.
- **Vencido segue a regra do banco e da empresa.** Se o portal mostra boleto vencido com valor atualizado, a conta de juros e multa é a mesma do ERP; se não mostra, diz como o cliente paga.

## Repetir pedido e pedido do representante

**Repetir pedido.** O comprador de revenda compra quase sempre os mesmos itens. A documentação do Adobe Commerce B2B, por exemplo, descreve listas para recompra de itens frequentes e pedido rápido por código ([documentação de fornecedor](https://experienceleague.adobe.com/en/docs/commerce-admin/b2b/introduction)). Recomendação da Torno: repetir um pedido **monta um carrinho novo** com os itens e as quantidades, mas com o **preço, o mínimo, o múltiplo e a disponibilidade de hoje**, e avisa o que mudou desde o pedido original. Repetir com o preço antigo é dar desconto sem ninguém decidir.

**Pedido do representante em nome do cliente.** O representante continua existindo e, às vezes, faz o pedido pelo cliente no próprio portal. Isso precisa ficar registrado como "feito por Marcelo V. em nome da Revenda Exemplo", com os dois nomes, e passar pelas mesmas regras. O representante vê a carteira dele, não todos os clientes.

## Isolamento entre clientes

Um portal B2B guarda preços negociados, volumes, notas e boletos de concorrentes entre si. O vazamento mais comum não é uma invasão sofisticada: é um usuário logado trocar o número do pedido no endereço e ver o pedido de outro cliente. A OWASP chama isso de referência direta insegura a objeto e recomenda conferir o controle de acesso **para cada objeto** que o usuário tenta acessar; identificadores difíceis de adivinhar ajudam, mas não substituem a verificação ([OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html)).

Os pontos do portal onde isso costuma falhar, para pôr no teste:

- **Endereço do pedido, da nota e do boleto**, com o número de outro cliente.
- **Download do XML pela chave de acesso**, que aparece impressa em qualquer DANFE.
- **Busca e autocompletar de produtos**, que vazam o catálogo e o preço de outro cliente.
- **Exportações e relatórios** do próprio cliente, que às vezes saem com o filtro errado.
- **A API que o aplicativo ou o ERP do cliente consome**, que nem sempre tem a mesma regra da tela.
- **Links enviados por e-mail** (o boleto, a nota) que abrem sem login.

Como montar e registrar essa prova está em [isolamento de dados em sistema multiempresa](https://tornostudio.com/blog/sistema-multiempresa-isolamento-dados-aceite/). Tentativa negada é registrada, com usuário, objeto e horário.

## Dados pessoais dos usuários do cliente

O cliente é uma empresa, mas os usuários são pessoas, e nome, e-mail, telefone e registro de acesso de cada uma são dados pessoais: "informação relacionada a pessoa natural identificada ou identificável" ([LGPD, art. 5º, I](https://planalto.gov.br/ccivil_03/_Ato2015-2018/2018/Lei/L13709.htm)). A lei pede, entre outros, tratamento limitado ao mínimo necessário (art. 6º, III), medidas de segurança contra acessos não autorizados (art. 6º, VII, e art. 46) e registro das operações de tratamento (art. 37).

Na minha leitura, para o portal:

- **Só o necessário no cadastro do usuário.** Nome, e-mail de trabalho, unidade e papel. CPF só se houver motivo escrito.
- **O usuário desativado não é apagado à toa**, porque os pedidos dele são da empresa-cliente; o que se mantém, por quanto tempo e com que base legal é decisão do controlador com o jurídico.
- **Pedido do titular atendido**, como trata o artigo sobre [pedido do titular na LGPD](https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/).

## Permissões

Como recomendação da Torno, do lado da indústria (os papéis do lado do cliente estão na figura acima):

| Ação | Comercial | Representante | Atendimento | Financeiro e crédito | Fiscal | TI |
|---|---|---|---|---|---|---|
| Liberar o portal para um cliente e criar o primeiro administrador | Sim | Pede | Não | Opina | Não | Executa com registro |
| Fazer pedido em nome do cliente | Não | Sim, na carteira | Sim, com registro | Não | Não | Não |
| Ver pedidos de todos os clientes | Sim | Só a carteira | Sim | Sim | Sim | Não |
| Cadastrar pedido mínimo, múltiplo e mix por cliente | Sim | Não | Não | Não | Não | Não |
| Alterar preço do cliente | Pela regra de preço | Não | Não | Não | Não | Não |
| Liberar pedido em análise de crédito | Não | Não | Não | Pela alçada | Não | Não |
| Reenviar XML ou boleto a um cliente | Não | Não | Sim | Sim | Sim | Não |
| Ver como o cliente vê (sem agir) | Sim | Não | Sim | Não | Não | Sim |
| Mudar papéis e textos de status | Sim | Não | Não | Não | Não | Executa com registro |

"Ver como o cliente vê" é útil para o atendimento e perigoso se permitir agir: o modo é só leitura e registrado. A matriz geral de perfis está em [permissões de acesso](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Trilha

A trilha responde: cada usuário criado, alterado e desativado, por quem e quando; cada login e cada tentativa negada de acessar objeto de outro cliente; cada carrinho enviado, com a chave do pedido, as tentativas e a resposta do ERP; cada pedido feito em nome do cliente, com os dois nomes; cada mudança de status, com o evento do ERP que a causou; cada XML, DANFE e boleto baixado, por quem; cada mudança de pedido mínimo, múltiplo, mix e papel, com a vigência. O conteúdo de um bom registro está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## Quem decide cada regra

| Regra | Quem decide | O que o portal faz | O que a Torno testa |
|---|---|---|---|
| Papéis do lado do cliente | Comercial, com o financeiro | Oferece os papéis; o administrador do cliente atribui | Fernanda não vê boleto; Otávio não pede |
| Preço e mix por cliente | Comercial, pela regra de preço | Lê a mesma regra do ERP e grava a versão | Preço da tela igual ao do PV 51207 |
| Pedido mínimo e múltiplo | Comercial, com logística | Avisa antes do envio; não arredonda sozinho | 10 esmaltes recusados; 12 aceitos |
| Entrega parcial | Cadastro do cliente | Mostra prazo por linha | 3 seladoras em 17/12 e 2 em 22/12 |
| O que cada usuário vê do crédito | Financeiro, com o comercial | Status neutro ou motivo, conforme o papel | Renato vê o motivo; Fernanda vê "em análise" |
| Disponibilização do XML | Fiscal | Arquivo com protocolo por unidade, após a autorização | NF 3418 no portal com XML e DANFE |
| Prazo de alteração e cancelamento | Comercial, com logística | Oferece o botão só até o status escrito | Cancelamento recusado depois de "em separação" |
| Dados dos usuários | Controlador, com o jurídico | Cadastro mínimo, desativação sem apagar histórico | Fernanda desativada perde o acesso na hora |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Exemplo Tintas Industriais Ltda. vende para revendas. A **Revenda Exemplo Materiais de Construção Ltda.** tem matriz (/0001) e filial (/0002), mesmo grupo de crédito. Do lado da revenda, **Renato A.** é o administrador; **Fernanda L.** compra para a filial; **Otávio S.** é o financeiro, lotado na matriz, com acesso às duas unidades. **Marcelo V.** é o representante da indústria. **Igor P.** é usuário de outro cliente, a Construtora Exemplo Ltda. Empresas, pessoas, produtos e regras são inventados; as contas e datas foram conferidas em Python.

Regras da empresa fictícia (escolhas do exemplo, não orientação):

- Pedido mínimo de R$ 3.000,00 em mercadoria, sem impostos e frete.
- ES-36 Esmalte 3,6 L vendido em caixa com 6; TA-18 e SE-18 por unidade.
- A filial aceita entrega parcial.
- Prazo de pagamento de 28 dias da emissão da nota.
- Disponível de crédito do grupo às 9h de 15/12: R$ 5.000,00, calculado pelo controle de crédito.
- Cancelamento pelo portal só até o status "confirmado".

### O que aconteceu

- **Terça, 15/12/2026, 09h12.** Fernanda põe 8 TA-18 a R$ 289,90 no carrinho: **R$ 2.319,20**. O portal avisa: faltam **R$ 680,80** para o pedido mínimo.
- **09h18.** Ela digita 10 ES-36. O portal recusa a quantidade (caixa com 6) e oferece 6 ou 12; ela escolhe 12: **R$ 894,00**.
- **09h20.** Ela põe 5 SE-18 a R$ 198,00: **R$ 990,00**. O portal mostra 3 para 17/12 e 2 para 22/12. Total: **R$ 4.203,20**.
- **09h31m05s.** Fernanda envia. A resposta do ERP não chega no tempo da tela. **09h31m40s**, ela clica de novo; o portal reenvia com a mesma chave. O ERP tem **um** pedido, o **PV 51207**, e as duas tentativas devolvem o mesmo número. O crédito do grupo cabe: sobram **R$ 796,80**.
- **10h05.** Otávio tenta repetir um pedido antigo da matriz: acesso negado, ele é do financeiro. Renato monta a reposição da matriz: 36 ES-36 (**R$ 2.682,00**) e 4 TA-18 (**R$ 1.159,60**), total **R$ 3.841,60**. O PV 51213 entra no ERP e vai para a análise de crédito, **R$ 3.044,80** acima do disponível. Renato vê o motivo; o portal da filial não mostra nada desse pedido.
- **10h20.** Igor, da Construtora, troca o número do pedido no endereço para 51207: acesso negado e registrado. Tenta baixar o XML com a chave de acesso de uma nota da Revenda: negado e registrado.
- **Quarta, 16/12/2026, 10h40.** A NF 3418 é autorizada para o PV 51207 com 8 TA-18, 12 ES-36 e 3 SE-18: **R$ 3.807,20** em mercadoria. XML com protocolo e DANFE aparecem no portal da filial; boleto com vencimento em **13/01/2027**. Otávio baixa a segunda via; Fernanda não vê o boleto.
- **Terça, 22/12/2026.** A NF 3502 sai com as 2 SE-18 restantes: **R$ 396,00**, vencimento em **19/01/2027**. As duas notas somam R$ 4.203,20, o valor do pedido.
- **Terça, 05/01/2027.** A tabela da Revenda mudou em 01/01/2027: TA-18 passou para R$ 301,50. Fernanda repete o PV 51207: o carrinho vem com 8 TA-18 a **R$ 2.412,00**, total **R$ 4.296,00**, e o aviso de que o preço mudou desde o pedido original.
- **Sexta, 08/01/2027.** Fernanda sai da revenda. Renato desativa o usuário dela; o acesso acaba na hora, e os pedidos dela continuam no histórico da filial.

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Carrinho de Fernanda só com 8 TA-18 | Aviso de pedido mínimo: faltam R$ 680,80; envio desabilitado | Tela do carrinho |
| 10 ES-36 | Quantidade recusada, com 6 e 12 oferecidos; nada arredondado sozinho | Tela do carrinho |
| 5 SE-18 com 3 em estoque | Prazo por linha: 3 em 17/12 e 2 em 22/12, porque a filial aceita parcial | Tela e cadastro do cliente |
| Preço do PV 51207 | Igual ao da tela, com a versão da tabela gravada | Pedido no ERP |
| Dois envios com a mesma chave | Um único PV 51207; mesma resposta nas duas tentativas | Pedidos no ERP e trilha |
| Simulação: ERP fora do ar no envio | Pedido em "recebido, aguardando o ERP"; entra quando o ERP volta, sem duplicar | Fila de integração e trilha |
| Simulação: ERP recusa por produto bloqueado | Motivo legível no portal e no atendimento | Tela e registro |
| Otávio tenta repetir pedido | Acesso negado, tentativa registrada | Tela e trilha |
| PV 51213 acima do disponível | Gravado no ERP e em análise; motivo visível para Renato e Otávio; nada para Fernanda | Telas por papel |
| Simulação: pagamento baixado e PV 51213 liberado | Status muda no portal sem ação manual e Renato é avisado | Trilha do pedido |
| Igor troca o número do pedido no endereço | Acesso negado e registrado | Resposta e trilha |
| Igor tenta o XML pela chave de acesso | Acesso negado e registrado | Resposta e trilha |
| Simulação: Igor busca "TA-18" | Não vê o preço nem o mix da Revenda | Resultado da busca |
| NF 3418 autorizada | XML com protocolo e DANFE no portal da filial dentro do tempo combinado | Horário da autorização e do arquivo |
| Fernanda procura o boleto da NF 3418 | Não aparece para ela; aparece para Otávio e Renato | Telas por papel |
| Simulação: aviso de "em separação" chega depois de "faturado" | Status continua "faturado" | Trilha do pedido |
| Simulação: cancelar o PV 51207 depois de "em separação" | Botão indisponível; caminho do atendimento mostrado | Tela |
| Repetição em 05/01/2027 | Carrinho com preço de hoje (R$ 301,50) e aviso de mudança | Tela do carrinho |
| Marcelo faz pedido em nome da Revenda | Registrado com o nome dele e o do cliente; mesmas regras | Pedido e trilha |
| Simulação: Marcelo tenta ver cliente fora da carteira | Acesso negado | Tela e trilha |
| Desativação de Fernanda em 08/01/2027 | Login recusado; pedidos dela visíveis para Renato | Tela e trilha |

*Fim do exemplo fictício. Empresas, pessoas, produtos, preços, pedidos, notas, boletos e regras são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo não são parecer fiscal ou jurídico, política comercial recomendada nem comportamento padrão de plataforma.*

Antes de aceitar, pegue uma semana de pedidos que chegaram por e-mail, WhatsApp e representante, de três clientes com estruturas diferentes (uma revenda com filiais, um distribuidor, um cliente industrial), copiados para o ambiente de teste, e refaça cada um pelo portal com os usuários de cada papel: que pedido teria sido barrado, que quantidade teria mudado, que preço teria divergido, quem teria visto o que não devia. As diferenças são os requisitos. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é um portal B2B de pedidos?

É o sistema em que clientes empresariais (revendas, distribuidores, clientes industriais) fazem pedidos, acompanham o status e baixam documentos como boleto, XML e DANFE, com preço, catálogo e regras de cada cliente, e com o pedido gravado direto no ERP do fornecedor.

### Qual a diferença entre portal B2B e loja virtual B2C?

No B2B o cliente é uma empresa com vários CNPJs e vários usuários com papéis diferentes, preço e catálogo próprios, pedido mínimo, múltiplo de embalagem, venda a prazo sujeita a crédito e documentos fiscais por unidade. Na loja B2C, o cliente é uma pessoa e o preço é o mesmo para todos.

### O fornecedor é obrigado a disponibilizar o XML da NF-e ao cliente?

Pelo § 7º da cláusula sétima do Ajuste SINIEF 07/05, no texto consolidado, o arquivo da NF-e e o protocolo de autorização de uso devem ser encaminhados ou disponibilizados para download ao destinatário, pelo emitente, imediatamente após a autorização. Se o portal é o meio adequado no seu caso é pergunta para o fiscal.

### Como evitar pedido duplicado no portal B2B?

Com uma chave única por pedido, criada antes do primeiro envio e mandada em toda tentativa; o ERP ou a integração reconhece a chave repetida e devolve o mesmo pedido em vez de criar outro. O teste de aceite é enviar duas vezes e contar os pedidos no ERP.

### O portal deve mostrar o limite de crédito ao cliente?

É decisão da empresa, com o financeiro. A recomendação da Torno é mostrar o status "em análise" a quem compra e o motivo a quem tem papel financeiro do lado do cliente. A regra de crédito em si está no artigo sobre limite de crédito de clientes.

### Como garantir que um cliente não veja os pedidos de outro?

Conferindo a permissão em cada pedido, nota, boleto e arquivo que o usuário tenta abrir, e não só na lista. O teste é entrar como usuário de um cliente e tentar abrir, pelo endereço, pela API e pela chave de acesso, objetos de outro cliente.

Para transformar pedidos por e-mail, WhatsApp e planilha do representante em regras escritas e critérios de aceite do portal, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) uma semana de pedidos de três clientes, as regras de pedido mínimo e de embalagem, a lista de quem compra e quem paga em cada cliente e as reclamações mais comuns do atendimento.

*Fontes consultadas em 10 de dezembro de 2026: CONFAZ, Ajuste SINIEF 07/05 no texto consolidado da SEFAZ-MT (republicação no DOU de 08/02/2017, consolidado até o Ajuste SINIEF 40/2026) e Ajuste SINIEF 22/2013 em reprodução do portal Contábeis; Presidência da República, Lei 13.709/2018 (LGPD, texto compilado); OWASP Foundation, "Insecure Direct Object Reference Prevention Cheat Sheet" (sem data); IETF, draft-ietf-httpapi-idempotency-key-header-09 (21/11/2026); Adobe, Experience League, "Company Roles and Permissions" (08/10/2026) e "Introduction to Adobe Commerce B2B" (01/10/2026); Shopify, Help Center, "Companies and customers in B2B" (sem data). Não lidos: o Ajuste SINIEF 07/05 na página oficial do CONFAZ; a página A01:2025 do OWASP Top 10; normas do Banco Central e da Febraban sobre boleto, que este artigo não usa.*
