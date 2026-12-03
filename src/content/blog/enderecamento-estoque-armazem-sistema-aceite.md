---
content_id: torno-artigo-pt-20261203-enderecamento-estoque
intent_id: buyer-warehouse-location-addressing-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Endereçamento de estoque no sistema, para indústrias, distribuidoras e centros de distribuição médios e grandes que contratam ou adaptam um sistema de armazém: estrutura e código do endereço (rua, prédio, nível e posição); etiqueta de endereço × etiqueta do palete (SSCC); capacidade e restrições por endereço (peso por nível, altura, classe de produto); regras de armazenagem (putaway) com sugestão do sistema e confirmação por leitura; endereço fixo × dinâmico; saldo por endereço × saldo do item; bloqueio, quarentena e avaria; transferência entre endereços; reabastecimento do picking; divergência e contagem por endereço; coletor sem rede e dois operadores no mesmo endereço; permissões; trilha; quem decide e critérios de aceite'
h1: 'Endereçamento de estoque no sistema: o que definir e testar, do código do endereço ao saldo por posição'
seo_title: 'Endereçamento de estoque no sistema: regras e aceite | Torno'
seo_description: 'Endereçamento de estoque no sistema: código do endereço, etiqueta, capacidade, putaway com leitura, endereço fixo e dinâmico, saldo por endereço e aceite.'
summary: 'Roteiro para gerentes de logística, de armazém e de CD, supervisores de recebimento, de armazenagem e de expedição, controladoria, segurança do trabalho, manutenção e TI de indústrias, distribuidoras e centros de distribuição que querem endereçar o estoque num sistema próprio, sob medida, num WMS ou num módulo do ERP: como montar o código do endereço (rua, prédio, nível e posição) e a etiqueta; como cadastrar capacidade e restrições de cada endereço sem inventar números; como escrever as regras de armazenagem (putaway), com sugestão do sistema e confirmação por leitura do endereço e do palete; quando usar endereço fixo e quando dinâmico; como manter o saldo por endereço igual ao saldo do item; como tratar bloqueio, quarentena e avaria; como transferir e reabastecer o picking sem perder o rastro; como tratar divergência e contagem por endereço; quem decide; e critérios de aceite (cenário, resultado esperado, evidência) com um exemplo fictício de dezembro de 2026, com pesos, saldos e contas conferidos em Python.'
primary_question: 'O que uma indústria, distribuidora ou centro de distribuição precisa definir e testar num sistema de endereçamento de estoque, próprio, sob medida, num WMS ou num módulo do ERP, para que cada endereço tenha um código único e uma etiqueta legível, capacidade e restrições cadastradas a partir do projeto da estrutura e das regras da empresa, o sistema sugira onde guardar e só aceite a guarda confirmada por leitura, a soma dos saldos por endereço seja sempre igual ao saldo do item, bloqueio, quarentena e avaria tirem o saldo da separação sem tirá-lo do estoque, transferências e reabastecimentos fiquem na trilha e a divergência de endereço seja corrigida sem virar ajuste de inventário, antes de aceitar o sistema?'
proposed_path: /blog/enderecamento-estoque-armazem-sistema-aceite/
canonical_url: https://tornostudio.com/blog/enderecamento-estoque-armazem-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Gerentes de logística, de armazém e de centro de distribuição; supervisores de recebimento, de armazenagem, de separação e de expedição; operadores de empilhadeira e de coletor; responsáveis por almoxarifado em indústrias; controladoria e custos; segurança do trabalho e manutenção predial; qualidade; TI; e quem vai implementar o sistema, em indústrias, distribuidoras e centros de distribuição médios e grandes, próprios ou de operador logístico.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a planilha de posições e a memória dos operadores por endereçamento no sistema, ao encomendar um módulo de armazém sob medida, ao adaptar o endereçamento do ERP ou ao implantar um WMS e precisar escrever as regras que o fornecedor vai configurar.'
scope: 'Endereçamento de estoque em armazém, centro de distribuição e almoxarifado: estrutura e código do endereço; endereços que não são estrutura (doca, conferência, quarentena, avaria, expedição); etiqueta de endereço e sua relação com a etiqueta do palete; capacidade e restrições por endereço e por nível da estrutura; regras de armazenagem com sugestão, reserva e confirmação por leitura; endereço fixo, dinâmico e misto; saldo por endereço e saldo do item, disponível e indisponível; bloqueio, quarentena e avaria; transferência entre endereços em duas leituras; reabastecimento do picking por mínimo e máximo; divergência e contagem por endereço; coletor sem rede e concorrência; permissões; trilha; quem decide; critérios de aceite com dados fictícios.'
not_scope: 'Projeto, cálculo, montagem, inspeção e capacidade de estruturas de armazenagem (porta-paletes, drive-in, cantiléver) e de pisos, que são da engenharia, do fabricante e da segurança do trabalho, inclusive o conteúdo das normas ABNT sobre porta-paletes, não lidas; segregação e armazenagem de produtos perigosos, que dependem da ficha de segurança e de normas próprias; layout e dimensionamento do armazém, curva ABC e slotting como estudo; separação de pedidos, ondas e conferência de expedição, contagem cega, ajuste de inventário, lote e validade, recebimento e agendamento de docas (cobertos em outros artigos, aqui só a fronteira); escolha, comparação ou recomendação de WMS, ERP, coletor, impressora ou fornecedor (a documentação de fornecedores aparece só como exemplo de prática de mercado); estoque fiscal, livro de inventário e custo; armazéns automáticos e transelevadores; preço de sistema.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-03T15:10:00Z'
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
  - path: https://tornostudio.com/blog/agendamento-docas-recebimento-sistema-aceite/
    reason: Trata a janela, o check-in e a descarga na doca; aqui o que acontece depois, quando o palete conferido precisa de um endereço.
  - path: https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/
    reason: Trata a conferência da NF-e de entrada contra o pedido; aqui só a quantidade conferida que vira saldo num endereço.
  - path: https://tornostudio.com/blog/inspecao-recebimento-amostragem-nqa-sistema-aceite/
    reason: Trata a inspeção e a amostragem do lote recebido; aqui o endereço de quarentena onde o lote espera a decisão.
  - path: https://tornostudio.com/blog/balanca-rodoviaria-pesagem-integracao-sistema-aceite/
    reason: Trata a pesagem do caminhão inteiro; aqui o peso de cada palete contra a capacidade do nível da estrutura.
  - path: https://tornostudio.com/blog/leitor-codigo-barras-sistema-requisitos-aceite/
    reason: Trata a escolha e o ensaio do leitor; aqui o que se lê na guarda (endereço e palete) e o que o sistema faz com a leitura.
  - path: https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/
    reason: Trata lote, validade e FEFO; aqui o endereço onde o lote está e o reabastecimento que respeita a regra de lote.
  - path: https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/
    reason: Trata separação, ordem de endereços e falta na separação; aqui o endereço de picking que a separação consome e o reabastecimento que o enche.
  - path: https://tornostudio.com/blog/inventario-contagem-estoque-sistema-aceite/
    reason: Trata contagem cega, recontagem e ajuste com alçada; aqui a contagem de um endereço para descobrir se o saldo está errado ou só no lugar errado.
  - path: https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/
    reason: Trata a devolução e a troca; aqui o endereço de quarentena ou de avaria em que a mercadoria devolvida entra.
  - path: https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/
    reason: Trata operação sem conexão e sincronização em geral; aqui o coletor que perde sinal no fundo de uma rua.
  - path: https://tornostudio.com/blog/edicao-simultanea-sistema-conflitos/
    reason: Trata conflitos de edição simultânea em geral; aqui dois operadores recebendo o mesmo endereço vazio.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso em geral; aqui quem cria endereço, bloqueia, libera, transfere e corrige.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui a guarda, a transferência, o bloqueio e a correção de endereço.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar o mapa do armazém, as regras de guarda e as divergências de endereço em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'A NR-11 (Transporte, movimentação, armazenagem e manuseio de materiais), no texto reproduzido pelo Guia Trabalhista, diz no item 11.3.1 que o peso do material armazenado não poderá exceder a capacidade de carga calculada para o piso; no 11.3.2, que o material armazenado deve ser disposto de forma a evitar a obstrução de portas, equipamentos contra incêndio, saídas de emergência e afins; no 11.3.3, que o material empilhado deve ficar afastado das estruturas laterais do prédio a pelo menos 0,50 m; no 11.3.4, que a disposição da carga não deve dificultar o trânsito, a iluminação e o acesso às saídas de emergência; e no 11.3.5, que o armazenamento deve obedecer aos requisitos de segurança especiais a cada tipo de material. A última alteração indicada na reprodução é a Portaria MTPS 505, de 29/04/2016.'
    reference: https://www.guiatrabalhista.com.br/legislacao/nr/nr11.htm
    entity: 'Ministério do Trabalho, NR-11, em reprodução do Guia Trabalhista'
    source_date: '2016-04-29'
    checked_at: '2026-12-03T15:05:00Z'
    limit: 'Reprodução de terceiro, não o texto oficial do Ministério do Trabalho e Emprego. A revisão da NR-11 passou por consulta pública encerrada em 09/02/2024, segundo notícia do portal Contábeis de 05/02/2024 (https://www.contabeis.com.br/noticias/63540/nr-11-mudancas-devem-impactar-comercio/); a página da consulta no gov.br recusou o acesso nesta sessão, e não encontrei nova redação publicada da NR-11 nem o PDF oficial vigente no gov.br, o que não prova que não existam. O relatório de Análise de Impacto Regulatório da NR-11 (SIT/MTE, 2023, https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/relatorios-air/relatorio_air_nr-11_com_despacho_decisorio.pdf) recomenda revisão normativa combinada com medidas não normativas, sem citar os itens 11.3.1 a 11.3.5. Lida por ferramenta que devolve paráfrase e trechos curtos; itens 11.3.1 a 11.3.5 reconferidos na revisão independente de 03/12/2026. A NR-11 não trata de capacidade de estruturas porta-paletes nos itens lidos. Não é parecer de segurança do trabalho.'
  - classification: FATO
    claim: 'A página da GS1 Brasil sobre o GLN diz que ele é o padrão internacional criado pela GS1 para identificar de forma única qualquer local físico ou funcional de uma empresa, com exemplos como matriz, filial, centro de distribuição e áreas internas, como um departamento. A norma de regras de alocação do GLN da GS1 (versão 3.0.2, ratificada em agosto de 2022, em português) diz que uma localização física dentro de outra pode receber o próprio GLN; que, internas a uma empresa, as sub-localizações podem ser identificadas pelo GLN ou pelo GLN com um componente de extensão; que o componente de extensão deve estar associado só à localização física e só deve ser usado internamente ou por acordo entre parceiros; e que, em cadeias de abastecimento abertas, o GLN é o identificador obrigatório de localizações e sub-localizações.'
    reference: https://gs1.org/pt/standards/gs1-gln-allocation-rules-standard/current-standard
    entity: 'GS1, Norma de Regras de Alocação do GLN, versão 3.0.2 (agosto de 2022), e GS1 Brasil, página do GLN (https://gs1br.org/gln)'
    source_date: '2022-08-01'
    checked_at: '2026-12-03T15:05:00Z'
    limit: 'A norma não cita posições de porta-paletes nem nomeia o identificador de aplicação do componente de extensão no trecho lido; os quadros de exemplo não vieram no texto. A página da GS1 Brasil não tem data de atualização. Lidas por ferramenta que devolve paráfrase e trechos curtos. Não é recomendação de usar GLN em cada posição: o artigo usa a regra só para separar código interno de identificação trocada com parceiros.'
  - classification: FATO
    claim: 'A página da GS1 Brasil sobre o SSCC diz que ele é um código numérico de 18 dígitos usado para identificar de forma única unidades logísticas, como paletes, caixas e contêineres, e que uma etiqueta logística SSCC pode conter, além do código principal, informações sobre os GTINs e as quantidades da unidade.'
    reference: https://gs1br.org/sscc
    entity: 'GS1 Brasil, página do SSCC'
    checked_at: '2026-12-03T15:05:00Z'
    limit: 'Página institucional sem data de atualização; não li a especificação geral GS1 nem o guia da etiqueta logística. Citada só para separar a identificação do palete da identificação do endereço.'
  - classification: FATO
    claim: 'O material de curso do SAP Learning sobre customização básica do SAP S/4HANA EWM descreve a coordenada do endereço (storage bin) com identificadores para corredor, pilha, nível, subdivisão e profundidade, com até 18 caracteres e única no armazém, com o exemplo 01-02-03 para corredor 01, pilha 02 e nível 03, e modelos de estrutura que geram os endereços automaticamente; e descreve estratégias de armazenagem como entrada manual do endereço pelo operador, endereço fixo, adição a estoque existente (que, segundo o texto, viola o princípio FIFO), endereço vazio, blocado, palete, próximo ao endereço fixo de picking (para endereços de pulmão situados diretamente acima dos endereços fixos de picking; no padrão, só procura no mesmo corredor do endereço fixo) e endereço flexível, com verificação de capacidade em várias delas.'
    reference: https://learning.sap.com/courses/basic-customizing-in-sap-s-4hana-ewm/creating-storage-bins
    entity: 'SAP Learning, curso Basic Customizing in SAP S/4HANA EWM, lições Creating Storage Bins e Applying Putaway Rules (https://learning.sap.com/courses/basic-customizing-in-sap-s-4hana-ewm/applying-putaway-rules)'
    checked_at: '2026-12-03T15:05:00Z'
    limit: 'Material de treinamento de fornecedor, citado como exemplo de prática de mercado, não recomendação nem requisito; sem data de publicação nas páginas; não verifiquei o comportamento do software. Lido por ferramenta que devolve paráfrase e trechos curtos.'
  - classification: FATO
    claim: 'A documentação do TOTVS WMS SaaS sobre o cadastro de endereços de armazenagem descreve o endereço ligado a um depósito e a uma estrutura física, com capacidades de unitizador, peso, altura, largura e comprimento informadas no cadastro e aplicadas a todos os endereços criados naquele cadastro, coordenadas que dependem do tipo de estrutura (no exemplo de porta-palete, rua e depois coluna) e andares, com a opção de marcar um andar como acessível à mão.'
    reference: https://tdn.totvs.com.br/download/attachments/833926665/CONFIG%20-%20Como%20cadastrar%20os%20endere%C3%A7os%20de%20armazenagem.pdf?api=v2
    entity: 'TOTVS, TDN, CONFIG – Como cadastrar os endereços de armazenagem (TOTVS WMS SaaS)'
    checked_at: '2026-12-03T15:05:00Z'
    limit: 'Documentação de fornecedor sem data, citada como exemplo de prática de mercado; não verifiquei o comportamento do software. Lida por ferramenta que devolve paráfrase.'
  - classification: FATO
    claim: 'A documentação do WMS Alcis 12.1, da Senior, sobre configuração de endereços de picking diz que a quantidade máxima é o limitador do que o endereço de picking comporta e que a quantidade mínima indica quando a aplicação deve gerar as missões de reposição, com reposição automática habilitada ou para reposição visual; a documentação do WMS Protheus, da TOTVS, sobre o processo de reabastecimento (19/11/2021) descreve o tipo de reposição Completar como a quantidade suficiente para completar o endereço de picking.'
    reference: https://documentacao.senior.com.br/wms-alcis/12.1/manual-do-usuario/manual-funcional/manual-processo-configuracao-enderecos-picking.htm
    entity: 'Senior Sistemas, WMS Alcis 12.1, Processo de Configuração de Endereços de Picking; TOTVS, TDN, Processo de reabastecimento, WMS Protheus (https://tdn.totvs.com.br/download/attachments/490317153/Processo%20de%20reabastecimento.pdf?api=v2)'
    source_date: '2021-11-19'
    checked_at: '2026-12-03T15:05:00Z'
    limit: 'Documentação de fornecedores, citada como exemplo de prática de mercado; a página da Senior não tem data; a data é a do documento da TOTVS. Não verifiquei o comportamento dos softwares. Lidas por ferramenta que devolve paráfrase e trechos curtos.'
  - classification: HIPÓTESE
    claim: 'As regras de código de endereço com comprimento fixo e partes com zeros à esquerda, endereços para doca, conferência, quarentena, avaria e expedição, etiqueta com o código em barras e legível, capacidade cadastrada por nível da estrutura além da posição, sugestão com reserva do endereço, confirmação por duas leituras (endereço e palete), recusa de endereço fora das restrições, saldo em movimentação durante a transferência, soma dos saldos por endereço igual ao saldo do item, saldo disponível separado de bloqueado, quarentena e avaria, bloqueio de entrada, de saída ou total com motivo e dono, correção de endereço como transferência e não como ajuste, reabastecimento por mínimo e máximo, os perfis de permissão e os critérios de aceite são recomendação de modelagem da Torno, não norma, padrão setorial nem comportamento de WMS de mercado.'
    reference: Modelo editorial deste artigo.
    entity: Torno
    checked_at: '2026-12-03T15:00:00Z'
    limit: 'Cada empresa precisa decidir e escrever as próprias regras com logística, segurança do trabalho, manutenção, qualidade e controladoria; capacidades e restrições físicas vêm do projeto da estrutura e do fabricante, não do sistema.'
  - classification: HIPÓTESE
    claim: 'A Distribuidora Exemplo de Limpeza Ltda., seu CD com ruas A a F, 12 prédios por rua, níveis 00 a 04 e 2 posições por nível (720 posições, 144 de picking e 576 de pulmão), a capacidade de 2.000 kg por nível e as alturas máximas de 1,60 m e 1,30 m, as pessoas Diego S., Paula M., Rita C. e Marcos V., os itens 4471, 5120, 3310 e 1180, os lotes, os pesos, os saldos, os horários, o acidente no prédio A-07 e as contagens do funil de sugestão são modelo editorial fictício e recomendação de modelagem da Torno, não parecer, prática de mercado medida nem comportamento de sistema real.'
    reference: Modelo editorial deste artigo; datas e dias da semana, número de posições, pesos de palete e de nível, funil de candidatos, saldos por endereço e por item, saldo disponível e indicadores conferidos em Python em 03/12/2026.
    entity: Torno
    limit: Não representam empresa, pessoa, produto, estrutura, capacidade ou sistema reais; os valores de capacidade e altura não são referência para nenhuma estrutura real.
---

*Leitura estimada: 19 minutos.*

**Antes de colocar o endereçamento de estoque num sistema, escreva e aprove sete regras: cada endereço tem um código único, de formato fixo, e uma etiqueta com esse código em barras e por extenso; cada endereço e cada nível da estrutura têm capacidade e restrições cadastradas a partir do projeto da estrutura e das regras da empresa, nunca chutadas; o sistema sugere o endereço, reserva-o e só aceita a guarda confirmada por leitura do endereço e do palete; endereço fixo e dinâmico são escolha por zona, escrita, não hábito; a soma dos saldos por endereço é sempre igual ao saldo do item, e bloqueado, quarentena e avaria ficam fora do disponível sem sair do estoque; toda mudança de lugar é transferência com duas leituras, e endereço errado se corrige com transferência, não com ajuste de inventário; e o picking tem mínimo e máximo, com reabastecimento que respeita a regra de lote. Depois, teste cada regra com um dia de exemplo que tenha um endereço ocupado que o sistema achava vazio, um palete que não cabe no nível sugerido, dois paletes pesados no mesmo nível, uma avaria no recebimento e um prédio bloqueado por batida de empilhadeira.**

**Este artigo não é parecer de engenharia nem de segurança do trabalho.** Cito o que li na NR-11 (em reprodução de terceiro), nas regras de alocação do GLN e nas páginas da GS1 Brasil sobre GLN e SSCC, e na documentação de três fornecedores de WMS e ERP, com a fonte e a data de leitura. Não li as normas ABNT sobre estruturas porta-paletes e não reproduzo nada delas. Não recomendo WMS, ERP, coletor nem fornecedor. A empresa, as pessoas, os produtos, as capacidades e os saldos do exemplo são inventados.

## O que a planilha de posições e a memória dos operadores não resolvem

Muito armazém funciona com uma planilha de posições, ou só com a memória de quem trabalha lá há dez anos. O ERP sabe quanto existe de cada item; quem sabe **onde** está é o operador. Funciona até o dia em que:

- o operador mais antigo sai de férias e a separação leva o dobro do tempo;
- o ERP diz que há 40 caixas, a posição anotada está vazia, e o palete aparece três dias depois, duas ruas adiante;
- uma empilhadeira bate numa coluna, a estrutura é interditada, e ninguém sabe dizer quais itens ficaram presos lá dentro;
- um palete pesado é guardado num nível que já estava no limite, porque a planilha não sabe quanto cada nível aguenta;
- o lote em quarentena é separado para um cliente, porque estava numa posição comum com saldo comum.

Um bom sistema **dá um nome único a cada lugar**, **sabe o que cabe em cada lugar**, **sugere onde guardar e confere pela leitura**, **mantém o saldo por lugar igual ao saldo do item** e **tira da separação o que não pode sair, sem tirar do estoque**.

### Norma, prática de mercado, decisão da empresa e recomendação

- **Norma.** A NR-11 trata da armazenagem do ponto de vista da segurança: peso sobre o piso, afastamento das estruturas laterais do prédio, saídas e equipamentos de incêndio desobstruídos. O projeto e a capacidade das estruturas porta-paletes são da engenharia e do fabricante. Nas partes que li, nenhuma norma diz como codificar um endereço nem como o sistema deve sugerir a guarda.
- **Padrão de identificação.** A GS1 tem o GLN para localizações e o SSCC para unidades logísticas. Eles servem para trocar dados com parceiros; o endereço interno do seu armazém pode usar código próprio.
- **Prática de mercado.** Rua, prédio, nível e posição; estratégias de guarda como endereço fixo, endereço vazio e próximo ao picking; mínimo e máximo no picking. Aparecem, com nomes diferentes, nas documentações de WMS e ERP citadas aqui.
- **Decisão da empresa.** Formato do código, zonas fixas e dinâmicas, ordem de preferência da guarda, quem bloqueia e quem libera, o que conta como disponível.
- **Recomendação da Torno.** Onde escrevo "recomendo" ou descrevo o que "o sistema precisa" fazer, é sugestão de modelagem.

## Onde este artigo termina e começam os outros

Este artigo começa quando o palete conferido sai da área de recebimento e precisa de um lugar, e termina quando o saldo está no endereço certo, disponível ou bloqueado, pronto para ser separado ou contado. Os vizinhos têm texto próprio:

- **Antes.** A janela e a descarga na doca estão em [agendamento de docas](https://tornostudio.com/blog/agendamento-docas-recebimento-sistema-aceite/); a comparação da nota com o pedido, em [conferência da NF-e de entrada](https://tornostudio.com/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/); a amostragem do lote, em [inspeção de recebimento](https://tornostudio.com/blog/inspecao-recebimento-amostragem-nqa-sistema-aceite/); o peso do caminhão, em [balança rodoviária](https://tornostudio.com/blog/balanca-rodoviaria-pesagem-integracao-sistema-aceite/).
- **Ao lado.** Lote, validade e FEFO estão em [estoque por lote e validade](https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/); a escolha e o ensaio do leitor, em [leitor de código de barras](https://tornostudio.com/blog/leitor-codigo-barras-sistema-requisitos-aceite/); a mercadoria que volta do cliente, em [devolução e troca](https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/).
- **Depois.** Separação, ordem de endereços na rota e falta na separação estão em [separação e conferência de expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/); contagem cega, recontagem e ajuste com alçada, em [inventário de estoque](https://tornostudio.com/blog/inventario-contagem-estoque-sistema-aceite/).
- **Fora do escopo.** Projeto e inspeção de estruturas, segregação de produtos perigosos, estudo de layout e slotting, armazéns automáticos e estoque fiscal.

## A estrutura do endereço: rua, prédio, nível e posição

O endereço é o nome de um lugar onde o estoque pode ficar. Em estrutura porta-paletes, um formato frequente, que aparece também nas documentações citadas abaixo, descreve o caminho até ele: **rua** (o corredor), **prédio** ou módulo (a coluna de estrutura ao longo da rua), **nível** (a altura) e **posição** (o lugar no nível). O código `A-03-02-1` diz: rua A, prédio 03, nível 02, posição 1.

Não há um formato obrigatório. O material de treinamento do SAP S/4HANA EWM descreve a coordenada do endereço com [identificadores para corredor, pilha, nível, subdivisão e profundidade, com até 18 caracteres, única no armazém, e o exemplo 01-02-03 para corredor 01, pilha 02 e nível 03](https://learning.sap.com/courses/basic-customizing-in-sap-s-4hana-ewm/creating-storage-bins). A documentação do TOTVS WMS SaaS mostra [coordenadas que dependem do tipo de estrutura, como rua e coluna no porta-palete, e andares, com a opção de marcar um andar como acessível à mão](https://tdn.totvs.com.br/download/attachments/833926665/CONFIG%20-%20Como%20cadastrar%20os%20endere%C3%A7os%20de%20armazenagem.pdf?api=v2). Os dois servem como exemplo de prática; o formato da sua empresa é decisão sua.

Recomendo estas regras para o código:

- **Único no armazém, e de preferência na empresa.** Se há dois CDs, o código do endereço leva o depósito, ou o sistema sempre guarda o depósito junto. `A-03-02-1` em dois lugares diferentes é erro esperando para acontecer.
- **Formato fixo, com zeros à esquerda.** `A-03-02-1`, não `A-3-2-1`. Ordenação, filtros e rota de separação dependem disso.
- **Ordem de leitura igual à ordem de caminhada.** Rua, depois prédio, depois nível, depois posição. O operador lê o código da esquerda para a direita enquanto anda.
- **Nível 00 é o chão**, e isso é escrito. Se a numeração dos níveis começa em 00 ou em 01 não importa; importa que todos saibam.
- **Código não se reaproveita.** Prédio desmontado tem os endereços desativados, não apagados; a trilha de dois anos atrás ainda aponta para eles.
- **Lugares que não são estrutura também são endereços.** Doca, área de conferência, quarentena, avaria, expedição, blocado no chão, palete em trânsito na empilhadeira. Saldo que "está no recebimento" sem endereço é saldo que ninguém acha.

**Endereço interno não precisa ser GLN.** A página da GS1 Brasil diz que o GLN [identifica de forma única qualquer local físico ou funcional de uma empresa, como matriz, filial, centro de distribuição ou áreas internas](https://gs1br.org/gln). A norma de regras de alocação do GLN, na versão 3.0.2 de 2022, diz que, [dentro de uma empresa, sub-localizações podem ser identificadas pelo GLN ou pelo GLN com um componente de extensão, que só deve ser usado internamente ou por acordo entre parceiros](https://gs1.org/pt/standards/gs1-gln-allocation-rules-standard/current-standard). Na minha leitura, isso quer dizer: o CD e talvez as docas, se você troca esses dados com clientes e transportadoras, podem ter GLN; a posição `A-03-02-1` pode continuar com código interno, desde que o sistema saiba em qual CD ela está.

## A etiqueta do endereço

O código só funciona se o operador conseguir lê-lo do chão, com a empilhadeira, e o coletor conseguir ler a etiqueta. Recomendo:

- **Código de barras com o código do endereço, e o mesmo código por extenso**, grande o bastante para ser lido de onde a leitura acontece. A escolha do tipo de código e do leitor para cada distância está em [leitor de código de barras](https://tornostudio.com/blog/leitor-codigo-barras-sistema-requisitos-aceite/).
- **Etiqueta na longarina, com indicação de a qual nível e posição ela se refere** (uma seta para cima ou para baixo, por exemplo), porque a etiqueta do nível 02 fica fisicamente entre dois níveis.
- **Etiqueta gerada pelo sistema**, a partir do cadastro, nunca digitada à parte. Etiqueta que diz uma coisa e cadastro que diz outra é o pior dos mundos.
- **Etiqueta danificada é pendência com dono.** O operador registra no coletor; o sistema gera a reimpressão; até a troca, a guarda naquele endereço pede supervisor.

**Etiqueta de endereço não é etiqueta de palete.** A GS1 Brasil descreve o SSCC como [um código de 18 dígitos que identifica de forma única unidades logísticas, como paletes, caixas e contêineres](https://gs1br.org/sscc). O SSCC, ou um identificador interno do palete, diz **o que** está sendo movido; a etiqueta do endereço diz **onde** ele está. A guarda confirma os dois. Se o fornecedor manda palete sem etiqueta, o recebimento imprime uma etiqueta interna antes da guarda.

## Capacidade e restrições por endereço

Um endereço sem capacidade cadastrada aceita qualquer coisa, e o sistema vai sugerir guardar ali qualquer coisa. O que cadastrar:

| Atributo | Exemplo | De onde vem |
|---|---|---|
| Tipo de endereço | Picking, pulmão, blocado, doca, quarentena, avaria | Logística |
| Unitizador aceito | Palete PBR, caixa, gaiola | Logística |
| Quantidade de unitizadores | 1 palete por posição | Projeto da estrutura |
| **Peso por nível** (par de longarinas) | 2.000 kg no exemplo fictício | Projeto e placa de carga do fabricante |
| Peso por posição | Se o projeto definir | Projeto da estrutura |
| Altura livre | 1,60 m, ou 1,30 m sob o teto | Medição e projeto |
| Classe de produto aceita | Comum, inflamável, alimento, químico | Segurança do trabalho e qualidade |
| Temperatura | Ambiente, climatizado, câmara | Logística e qualidade |
| Acessível à mão | Sim ou não | Logística |
| Situação | Ativo, bloqueado, desativado | Ver adiante |

Três cuidados:

- **Peso é do nível, não só da posição.** Em porta-paletes, os paletes de um nível apoiam no mesmo par de longarinas, que costuma receber mais de um palete. Um sistema que só confere a posição deixa passar dois paletes de 1.004 kg num nível de 2.000 kg. O teste está no exemplo.
- **O sistema não calcula capacidade; ele guarda e aplica.** Os números vêm do projeto, da placa de carga do fabricante e da engenharia. Não li as normas ABNT sobre porta-paletes e não digo o que elas exigem; a pergunta "quanto aguenta este nível" é para quem projetou e inspeciona a estrutura. Também o piso tem limite: a NR-11, no texto reproduzido pelo Guia Trabalhista, diz no item 11.3.1 que [o peso do material armazenado não poderá exceder a capacidade de carga calculada para o piso](https://www.guiatrabalhista.com.br/legislacao/nr/nr11.htm), o que importa para blocado no chão.
- **Restrição de segurança não é restrição de conveniência.** A NR-11 pede que [o armazenamento obedeça aos requisitos de segurança especiais a cada tipo de material](https://www.guiatrabalhista.com.br/legislacao/nr/nr11.htm) (item 11.3.5), que o material não obstrua portas, equipamentos contra incêndio e saídas de emergência (item 11.3.2) e que a disposição da carga não dificulte o trânsito, a iluminação e o acesso às saídas de emergência (item 11.3.4). Se a segurança decidiu que inflamável só fica na rua F, o sistema não deixa ninguém confirmar inflamável fora dela, nem supervisor. Já "item de giro alto perto da doca" é preferência: o sistema sugere, e o supervisor pode trocar com motivo.

## Regras de armazenagem (putaway): sugestão e confirmação por leitura

Regra de armazenagem, ou de putaway, é como o sistema escolhe o endereço para um palete que chegou. O material do SAP EWM, como exemplo de prática, lista, entre outras, [entrada manual do endereço pelo operador, endereço fixo, adição a estoque existente, endereço vazio, blocado, próximo ao endereço fixo de picking e endereço flexível, com verificação de capacidade em várias delas](https://learning.sap.com/courses/basic-customizing-in-sap-s-4hana-ewm/applying-putaway-rules). O mesmo texto observa que a adição a estoque existente viola o princípio FIFO, um bom lembrete de que cada estratégia tem um custo.

Recomendo escrever a regra em duas partes: **filtros**, que eliminam endereços que não servem, e **ordem**, que escolhe entre os que sobram.

**Filtros (eliminam):**

1. endereço bloqueado ou desativado;
2. endereço ocupado ou reservado para outra guarda;
3. classe de produto, temperatura ou zona incompatível;
4. altura do palete acima da altura livre;
5. peso do palete somado ao que já está no nível acima da capacidade do nível;
6. tipo de endereço errado (palete inteiro não vai para picking, salvo regra).

**Ordem (escolhe):**

1. mesma rua e prédio do picking do item, ou o mais perto dele;
2. nível mais baixo primeiro, ou o nível mais adequado ao giro;
3. lote: não misturar lotes no mesmo endereço, se a empresa decidiu assim;
4. desempate fixo e escrito (por exemplo, o menor código).

**Sugestão, reserva e confirmação:**

- **O sistema sugere e reserva.** No momento da sugestão, o endereço fica reservado para aquele palete. Sem reserva, dois operadores recebem o mesmo endereço vazio, e o segundo chega a um lugar ocupado. É o problema geral de [edição simultânea](https://tornostudio.com/blog/edicao-simultanea-sistema-conflitos/), aqui com empilhadeira.
- **A guarda só termina com duas leituras**: a etiqueta do endereço e a etiqueta do palete. Leitura do endereço sem a do palete não prova qual palete foi guardado.
- **Endereço diferente do sugerido**: o sistema aceita se o endereço lido passa por todos os filtros, registra "confirmado diferente do sugerido" com motivo e libera a reserva do sugerido. Se o endereço lido não passa, a confirmação é recusada e o motivo aparece na tela ("altura do palete 1,45 m acima da altura livre de 1,30 m"), não um código de erro.
- **Endereço sugerido ocupado no chão**: o operador registra "endereço ocupado"; o sistema bloqueia o endereço para contagem e sugere outro. O que estava lá é uma divergência, e é tratada como tal.
- **Digitação do endereço** só em contingência (etiqueta danificada, leitor quebrado), por perfil de supervisor, com motivo, e com relatório. Digitar endereço é a forma mais rápida de guardar no lugar errado.

## Endereço fixo × dinâmico

| | Endereço fixo | Endereço dinâmico (flutuante) |
|---|---|---|
| O que é | Cada item tem o seu endereço, mesmo vazio | Qualquer item vai para qualquer endereço livre que passe nos filtros |
| Bom para | Picking, almoxarifado de peças, itens que o operador procura de memória | Pulmão, paletes inteiros, sazonalidade |
| Custo | Endereço vazio reservado; o armazém "lota" antes de estar cheio | Depende de sistema e leitura; sem eles, ninguém acha nada |
| O que o sistema precisa ter | Cadastro item × endereço, com capacidade e mínimo | Filtros, ordem, reserva e confirmação por leitura |

Na minha leitura, o arranjo que serve a muitos CDs é o **misto**: picking fixo no nível do chão, pulmão dinâmico acima. As documentações citadas acomodam esse arranjo: a estratégia "próximo ao endereço fixo de picking" do SAP EWM, por exemplo, guarda em endereços de pulmão acima do endereço fixo de picking e [procura, no padrão, só no mesmo corredor do endereço fixo](https://learning.sap.com/courses/basic-customizing-in-sap-s-4hana-ewm/applying-putaway-rules). Seja qual for a escolha, escreva-a **por zona**: "rua F: dinâmico, só inflamáveis; nível 00 das ruas A a E: picking fixo; níveis 01 a 04: pulmão dinâmico". Escolha não escrita vira hábito, e hábito não se testa.

Duas perguntas que o fornecedor precisa responder por escrito: **um endereço pode ter mais de um item?** e **um endereço pode ter mais de um lote do mesmo item?** As duas respostas mudam a contagem, o reabastecimento e a separação. As regras de lote e de validade estão em [estoque por lote e validade](https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/).

## Saldo por endereço × saldo do item

Esta é a regra que separa um sistema de endereçamento de uma planilha bonita: **a soma dos saldos de todos os endereços de um item é sempre igual ao saldo do item.** Sempre, inclusive no meio de uma transferência. Para isso:

- **Todo saldo está num endereço.** Recebido e não guardado está no endereço da área de recebimento; palete na empilhadeira está "em movimentação", um endereço lógico ligado ao operador.
- **Disponível não é total.** O saldo total do item inclui o que está bloqueado, em quarentena e em avaria; o disponível para separação não. O comercial e o portal de vendas precisam ver o disponível, e o estoque contábil, o total. Quem decide o que entra em cada número é a controladoria, com a logística.
- **Um relatório de conciliação por item**, que soma os endereços e compara com o saldo do item, roda todo dia e não pode ter diferença. Se o endereçamento está num sistema e o saldo do item em outro (WMS ao lado do ERP, por exemplo), essa conciliação é o primeiro teste da integração.
- **Saldo negativo em endereço não existe.** Se a separação tenta tirar 10 de um endereço que tem 8, a separação para e vira divergência, não um −2.

## Bloqueio, quarentena e avaria

São três coisas diferentes, e misturá-las num campo "bloqueado: sim/não" é fonte de confusão.

| | Bloqueio de endereço | Quarentena | Avaria |
|---|---|---|---|
| O que está bloqueado | O lugar | O lote ou o item | A quantidade danificada |
| Exemplo | Longarina amassada, contagem em andamento, endereço ocupado sem registro | Lote aguardando inspeção ou laudo, devolução de cliente | Caixa amassada, vazamento |
| Onde fica o saldo | No mesmo endereço, indisponível | Num endereço de quarentena, ou bloqueado onde está | Num endereço de avaria |
| Quem bloqueia | Logística, segurança, manutenção | Qualidade | Recebimento, armazenagem |
| Quem libera | Quem bloqueou, ou quem a regra disser (segurança, para estrutura) | Qualidade | Qualidade ou comercial, com destino (descarte, devolução, recuperação) |

Recomendo:

- **Bloqueio com tipo**: só entrada (não guardar mais), só saída (não separar), ou total. Contagem em andamento costuma pedir bloqueio total; uma posição que vai ser desmontada, só entrada.
- **Bloqueio por prédio ou por nível**, em uma ação, quando a causa é a estrutura. Depois de uma batida, ninguém deveria bloquear dez endereços um a um.
- **Motivo e dono obrigatórios**, e um relatório de bloqueios abertos com idade. Bloqueio esquecido é estoque parado.
- **Quarentena sai da separação no sistema, não só fisicamente.** O caso que mais preocupa é o lote em quarentena separado para um cliente. A inspeção que decide o destino do lote está em [inspeção de recebimento](https://tornostudio.com/blog/inspecao-recebimento-amostragem-nqa-sistema-aceite/); a mercadoria devolvida que entra em quarentena, em [devolução e troca](https://tornostudio.com/blog/devolucao-troca-mercadoria-sistema-aceite/).

## Transferência entre endereços

Mudar um palete de lugar é a operação mais simples do armazém e a que mais gera endereço errado. Recomendo:

- **Duas leituras, dois momentos.** Retirada: leitura do endereço de origem e do palete; o saldo vai para "em movimentação" com o operador. Depósito: leitura do endereço de destino; o saldo entra lá. Entre uma e outra, o saldo do item continua inteiro.
- **Transferência aberta tem dono e prazo.** Palete retirado e não depositado, ou tarefa de transferência criada e não executada, aparece numa lista no fim do turno. A tarefa esquecida, com o palete movido sem nenhuma leitura, é o caso que gera o "palete fantasma" do exemplo.
- **Transferência parcial** (tirar 10 caixas de um palete) lê a quantidade, e o sistema confere que a origem tinha pelo menos isso.
- **Correção de endereço é transferência, não ajuste.** Se a contagem mostra que o saldo está certo e só o lugar está errado, a correção é uma transferência com motivo "correção de endereço", que não muda o saldo do item. Ajuste de inventário, com custo e alçada, é para quando o saldo do item está errado; o processo está em [inventário de estoque](https://tornostudio.com/blog/inventario-contagem-estoque-sistema-aceite/).

## Reabastecimento do picking

O endereço de picking é onde a separação tira as caixas; o pulmão é de onde vem o palete que o enche. Um exemplo de prática: a documentação do WMS Alcis, da Senior, diz que [a quantidade máxima é o limitador do que o endereço de picking comporta e a quantidade mínima indica quando gerar as missões de reposição](https://documentacao.senior.com.br/wms-alcis/12.1/manual-do-usuario/manual-funcional/manual-processo-configuracao-enderecos-picking.htm); a documentação do WMS Protheus, da TOTVS, descreve um tipo de reposição que move [quantidade suficiente para completar o endereço de picking](https://tdn.totvs.com.br/download/attachments/490317153/Processo%20de%20reabastecimento.pdf?api=v2).

Recomendo escrever, para cada endereço de picking fixo:

- **mínimo e máximo**, na unidade em que se separa (caixa, não unidade, se a separação é por caixa);
- **gatilho**: quando o saldo cai abaixo do mínimo, ou antes de uma onda de separação que vai consumir mais do que o saldo;
- **origem**: o pulmão que a regra de lote manda primeiro (FEFO, FIFO ou lote específico), não o mais perto, se as duas coisas conflitam; quem decide o conflito é a qualidade;
- **quantidade**: palete inteiro, se cabe abaixo do máximo, ou o que completa o máximo, com o resto voltando ao pulmão;
- **prioridade**: reabastecimento que trava uma separação vem antes de guarda de recebimento.

Separação que encontra o picking vazio porque o reabastecimento não foi feito não é problema da separação. As regras de falta na separação estão em [separação e conferência de expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/).

## Divergência e contagem por endereço

Toda divergência de endereço tem uma de duas causas: **o saldo do item está errado** (furto, perda, erro de recebimento, separação a mais), ou **o saldo está certo e o lugar está errado** (transferência não confirmada, guarda no endereço do lado). O sistema precisa ajudar a descobrir qual das duas antes de alguém ajustar.

Recomendo:

- **Endereço com divergência fica bloqueado** (total) até a contagem.
- **A contagem é do endereço, e às vezes dos vizinhos.** Se o endereço tem menos, conte os endereços do mesmo nível e do mesmo prédio, e procure no sistema endereços com o mesmo item e o mesmo lote. O sistema pode listar "onde mais este lote deveria estar".
- **Olhe a trilha antes de ajustar.** Transferência aberta, guarda digitada, separação recente: a trilha costuma mostrar o palete fantasma.
- **Saldo certo, lugar errado: transferência de correção.** Saldo errado: o fluxo de ajuste do [inventário](https://tornostudio.com/blog/inventario-contagem-estoque-sistema-aceite/), com contagem cega, alçada e custo.
- **Contagem cíclica por endereço**: o sistema pode sortear endereços, ou escolher os que tiveram movimento, divergência ou digitação, e marcar a data da última contagem de cada um.

## Coletor sem rede e dois operadores no mesmo endereço

O fundo de uma rua de porta-paletes é um dos piores lugares para sinal sem fio. Se o coletor depende de rede para confirmar, a empilhadeira para. Recomendo que o coletor **grave a confirmação com hora real e identificador único** e envie quando o sinal voltar; que a **sugestão e a reserva** sejam feitas com rede, antes de entrar na rua; e que o servidor **recuse a confirmação que ficou inválida** enquanto o coletor estava fora (endereço bloqueado nesse meio-tempo, por exemplo), mandando-a para o supervisor em vez de aceitá-la ou perdê-la. O desenho geral está em [sistema sem internet](https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/).

Dois operadores no mesmo endereço é o outro lado: a reserva no momento da sugestão evita a maioria dos casos; para o resto, a primeira confirmação vale, e a segunda recebe a mensagem de endereço ocupado e uma nova sugestão.

## Permissões

Quem pode fazer o quê, como recomendação da Torno:

| Ação | Operador | Supervisor de armazém | Qualidade | Segurança e manutenção | Controladoria |
|---|---|---|---|---|---|
| Guardar, transferir e reabastecer com leitura | Sim | Sim | Não | Não | Não |
| Confirmar em endereço diferente do sugerido, dentro dos filtros | Sim, com motivo | Sim | Não | Não | Não |
| Digitar endereço sem leitura | Não | Sim, com motivo | Não | Não | Não |
| Registrar endereço ocupado ou etiqueta danificada | Sim | Sim | Não | Não | Não |
| Criar, alterar ou desativar endereços e capacidades | Não | Propõe | Não | Aprova capacidade e restrição de segurança | Não |
| Bloquear endereço | Sim, por divergência | Sim | Não | Sim, por estrutura | Não |
| Liberar bloqueio por estrutura | Não | Não | Não | Sim | Não |
| Colocar e tirar de quarentena | Não | Não | Sim | Não | Não |
| Transferência de correção de endereço | Não | Sim, com motivo | Não | Não | Vê |
| Ajuste de saldo do item | Não | Não | Não | Não | Aprova, pelo fluxo de inventário |

A matriz geral de perfis está em [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Trilha

A trilha de cada endereço e de cada palete responde: quem guardou, quando, com que leitura, qual era a sugestão e por que foi diferente; cada transferência com origem, destino e os dois momentos; cada bloqueio com tipo, motivo, quem bloqueou e quem liberou; cada mudança de capacidade com quem aprovou; cada digitação de endereço; cada correção de endereço com a contagem que a justificou. O conteúdo de um bom registro está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| Formato do código e endereços lógicos | Logística | Valida o formato no cadastro; não reaproveita código | Cadastro de código fora do formato |
| Capacidade por nível e por posição, altura livre | Engenharia, fabricante e segurança | Aplica nos filtros; não deixa confirmar acima | Dois paletes pesados no mesmo nível; palete alto no nível de cima |
| Classe de produto por zona | Segurança do trabalho e qualidade | Restrição dura, sem exceção | Inflamável lido fora da zona |
| Fixo, dinâmico ou misto, por zona | Logística | Aplica a estratégia da zona | Guarda no pulmão e no picking |
| Ordem de preferência da guarda | Logística | Ordena os candidatos | Sugestão no mesmo prédio do picking |
| Confirmação diferente do sugerido | Logística | Aceita dentro dos filtros, com motivo | Endereço lido válido e inválido |
| O que conta como disponível | Controladoria e logística | Separa total e disponível | Saldo com avaria e bloqueio |
| Bloqueio e liberação por estrutura | Segurança e manutenção | Bloqueia o prédio; só eles liberam | Batida de empilhadeira |
| Quarentena | Qualidade | Tira do disponível | Lote em quarentena num pedido |
| Mínimo, máximo e origem do reabastecimento | Logística, com qualidade para o lote | Gera a tarefa; respeita o lote | Picking abaixo do mínimo |
| Correção de endereço × ajuste | Logística e controladoria | Transferência sem mudar o saldo do item | Palete fantasma |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Distribuidora Exemplo de Limpeza Ltda. distribui produtos de limpeza para supermercados. Tem um CD com estrutura porta-paletes em seis ruas (A a F), 12 prédios por rua, níveis 00 a 04 e 2 posições por nível: 720 posições, das quais 144 de picking (nível 00) e 576 de pulmão (níveis 01 a 04). Fora da estrutura, há os endereços REC-01 (recebimento), Q-01 (quarentena), AV-01 (avaria) e EXP-01 (expedição). A empresa, as pessoas, os produtos, as capacidades e os saldos são inventados; datas, pesos, saldos e contagens foram conferidos em Python.

Pessoas: **Diego S.**, operador de empilhadeira; **Paula M.**, conferente de recebimento; **Rita C.**, líder de inventário; **Marcos V.**, supervisor do armazém.

Regras da empresa fictícia (escolhas do exemplo, não requisito legal nem de engenharia):

- Código `rua-prédio-nível-posição`, com prédio e nível em dois dígitos; nível 00 é o chão.
- **Capacidade de 2.000 kg por nível** (par de longarinas) e **altura livre de 1,60 m nos níveis 01 a 03 e de 1,30 m no nível 04**, valores inventados para o exemplo, que na vida real viriam do projeto e da placa do fabricante.
- **Nível 00: picking fixo** por item, com mínimo e máximo; **níveis 01 a 04: pulmão dinâmico**. **Rua F: só inflamáveis**, por decisão da segurança.
- Guarda sugerida pelos filtros da seção anterior e, entre os candidatos, mesmo prédio do picking, nível mais baixo, menor código; confirmação com leitura do endereço e do palete.
- Reabastecimento do picking quando o saldo cai abaixo do mínimo, pelo lote mais antigo, com palete inteiro se couber no máximo.
- Correção de endereço por transferência, aprovada por Marcos; bloqueio por estrutura liberado só pela manutenção.

Itens do dia:

| Item | Descrição | Palete padrão | Peso do palete | Altura |
|---|---|---|---|---|
| 4471 | Detergente neutro 500 ml, caixa com 24 | 40 caixas de 12,6 kg | 529,0 kg (com 25 kg do palete) | 1,25 m |
| 5120 | Amaciante 2 L, caixa com 6 | 50 caixas de 12,9 kg | 670,0 kg | 1,45 m |
| 3310 | Sabão em pó 1 kg, caixa com 20 | 48 caixas de 20,4 kg | 1.004,2 kg | 1,20 m |

![Planta vista de cima do centro de distribuição da Distribuidora Exemplo de Limpeza Ltda., com o selo exemplo fictício, e, abaixo, a anatomia de um código de endereço. Na planta, seis ruas, de A a F, desenhadas como faixas horizontais, cada uma com 12 prédios numerados de 01 a 12 da esquerda para a direita; o prédio A-03 aparece destacado em azul, o prédio A-07 hachurado em vermelho com o rótulo bloqueado, e a rua F sombreada em laranja com o rótulo só inflamáveis. Na parte de baixo da planta, quatro docas, D1 a D4, e as áreas fora da estrutura: REC-01, recebimento; Q-01, quarentena; AV-01, avaria; EXP-01, expedição. Uma nota diz: 6 ruas, 12 prédios, níveis 00 a 04, 2 posições por nível, 720 posições, 144 de picking no nível 00 e 576 de pulmão. Abaixo, o código A-03-02-1 em letras grandes, dividido em quatro partes com chaves: A, rua, o corredor; 03, prédio, o módulo ao longo da rua; 02, nível, em que 00 é o chão; 1, posição, uma de duas por nível. Ao lado, o desenho de uma etiqueta de longarina com código de barras, o texto A-03-02-1 por extenso e uma seta para cima indicando que a etiqueta se refere ao nível de cima. Quatro notas no rodapé: formato fixo com zeros à esquerda, A-03-02-1 e não A-3-2-1; código desativado não volta a ser usado; a etiqueta do palete, SSCC ou identificador interno, diz o quê, e a etiqueta do endereço diz onde; a guarda só termina com as duas leituras.](./torno-enderecamento-planta-codigo.svg)

*Exemplo fictício: empresa, planta, quantidade de ruas, prédios e níveis inventados; o formato do código e as regras de etiqueta são recomendação de modelagem da Torno, não norma, padrão GS1 nem formato de um WMS. Ilustração original Torno, 2026.*

### Quarta-feira, 09/12/2026: o dia

Na véspera, terça 08/12, às 17:40, uma empilhadeira bateu na coluna do prédio A-07. Marcos bloqueou o prédio inteiro, com 10 endereços (2 de picking e 8 de pulmão), bloqueio total, motivo "batida em coluna, aguardando inspeção da manutenção". O item 1180 tinha 144 caixas ali e 56 caixas no A-09-02-1.

Saldo do item 4471 às 07:00, segundo o sistema: picking A-03-00-1 com 22 caixas (lote L2611), A-03-01-2 com 40 (L2611), A-04-02-1 com 40 (L2612). Total: 102 caixas. Mínimo do picking: 15; máximo: 60.

| Hora | O que acontece | O que o sistema faz |
|---|---|---|
| 07:40 | Paula confere a NF-e do recebimento: 3 paletes de 4471, lote L2701 (120 caixas), 2 paletes de 3310 e 1 de 5120 | Saldo entra no REC-01 |
| 07:55 | Paula encontra 3 caixas de 4471 amassadas e vazando no primeiro palete | Transfere 3 caixas para AV-01; total do item inalterado, disponível 3 a menos |
| 08:05 | Palete 1 de 4471 (37 caixas, 491,2 kg) | Sugere e reserva A-03-03-1; Diego lê endereço e palete; guarda confirmada |
| 08:12 | Palete 2 de 4471: sugestão A-03-03-2. Diego chega e encontra um palete de 4471 lá | Diego registra "endereço ocupado"; o sistema bloqueia A-03-03-2 para contagem e sugere A-03-04-1; guarda confirmada às 08:15 |
| 08:20 | Palete 3 de 4471 | Sugere A-03-04-2; guarda confirmada |
| 08:40 | Rita conta A-03-03-2: 40 caixas de 4471, lote L2612. O sistema diz que o L2612 está no A-04-02-1. Rita conta A-04-02-1: vazio | A trilha mostra uma tarefa de transferência de A-04-02-1 para A-03-03-2 criada na terça às 22:47 e nunca executada no coletor: nem a retirada nem o depósito foram lidos, e o palete foi movido assim mesmo |
| 08:50 | Palete de 5120 (1,45 m): sugestão A-06-01-1. Diego lê A-06-04-1, que também estava livre | Recusado: altura 1,45 m acima da altura livre de 1,30 m do nível 04. Diego guarda no sugerido às 08:52 |
| 09:05 | Marcos aprova a correção | Transferência de correção de A-04-02-1 para A-03-03-2, 40 caixas, sem mudar o saldo do item; A-03-03-2 desbloqueado |
| 09:10 | Palete 1 de 3310 (1.004,2 kg) | Sugere A-05-01-1; guarda confirmada |
| 09:16 | Palete 2 de 3310 (1.004,2 kg) | A-05-01-2 está vazio, mas o nível 01 ficaria com 2.008,4 kg; o sistema pula e sugere A-05-02-1; guarda confirmada |
| 09:30 | Separação tira 10 caixas de 4471 do picking A-03-00-1: 22 → 12 | Abaixo do mínimo de 15: tarefa de reabastecimento, origem A-03-01-2, lote L2611, o mais antigo |
| 10:02 | Diego reabastece | 40 caixas de A-03-01-2 para A-03-00-1; picking com 52, abaixo do máximo de 60 |
| 13:00 | Pedido de 70 caixas do item 1180 | Total do item 200, disponível 56 (144 no A-07 bloqueado); o pedido mostra 56 atendíveis e o motivo da falta |

A liberação do A-07 aconteceu na quinta, 10/12, às 09:10, pela manutenção, com o laudo da inspeção anexado.

![Vista lateral de três prédios da rua A da estrutura porta-paletes da Distribuidora Exemplo de Limpeza Ltda., com o selo exemplo fictício, lado a lado: A-03, A-05 e A-07, cada um com os níveis 00 a 04 de baixo para cima e duas posições por nível. À esquerda, as alturas livres: 1,60 m nos níveis 01 a 03 e 1,30 m no nível 04; capacidade de 2.000 kg por nível. Prédio A-03, no fim de quarta 09/12/2026: nível 04 com dois paletes do item 4471, lote L2701, 40 caixas cada, 1.058,0 kg no nível; nível 03 com 4471 L2701, 37 caixas, e 4471 L2612, 40 caixas, o palete achado às 08:40, 1.020,2 kg; nível 02 com 4480 e 5120, 1.199,0 kg; nível 01 com 4480 e uma posição vazia, reabastecida às 10:02, 529,0 kg; nível 00, picking, com 4471, 52 caixas, mínimo 15 e máximo 60, e 4480, 30 caixas. Prédio A-05, às 09:16: nível 01 com 3310 de 1.004,2 kg na posição 1 e a posição 2 vazia, contornada em vermelho tracejado, com a nota vazia, mas 1.004,2 mais 1.004,2 dá 2.008,4 kg, acima de 2.000; nível 02 com o segundo palete de 3310, guardado às 09:16, e uma posição vazia, 1.004,2 kg; níveis 03 e 04 com dois paletes do item 3405 cada, 1.400,0 kg por nível; nível 00, picking, com 3405 e 3310, 18 caixas. Prédio A-07 inteiro hachurado em vermelho, com o rótulo bloqueado desde terça 08/12 às 17:40, batida em coluna, 10 endereços, só a manutenção libera; dentro, 144 caixas do item 1180 em quatro endereços, picking com 24 e três paletes de 40, indisponíveis para separação. Nota no rodapé: o palete de 5120, com 1,45 m, foi recusado no A-06-04-1, nível 04 com altura livre de 1,30 m.](./torno-enderecamento-predios-capacidade.svg)

*Exemplo fictício: estrutura, capacidades, alturas, itens e pesos inventados; os 2.000 kg por nível e as alturas livres não são referência para nenhuma estrutura real, cuja capacidade vem do projeto e do fabricante. Pesos conferidos em Python. Ilustração original Torno, 2026.*

O palete 2 de 3310 é o caso que mostra por que a capacidade é do nível. A sugestão passou por um funil de filtros:

![Funil de candidatos da sugestão de guarda do segundo palete do item 3310, sabão em pó, 1.004,2 kg e 1,20 m, às 09:16 de quarta 09/12/2026, na Distribuidora Exemplo de Limpeza Ltda., com o selo exemplo fictício, desenhado como barras horizontais que encolhem de cima para baixo. Primeira barra: 576 posições de pulmão. Segunda: 568 sem bloqueados, menos 8 do prédio A-07. Terceira: 137 vazias e não reservadas, menos 431. Quarta: 116 em zona compatível, menos 21 vazias da rua F, só inflamáveis. Quinta: 116 em que a altura cabe, menos zero. Sexta: 107 em que o peso do nível cabe, menos 9, entre elas a A-05-01-2, que levaria o nível a 2.008,4 kg. As seis primeiras barras são marcadas como filtros que eliminam. Abaixo, três passos marcados como ordem que escolhe: mesmo prédio do picking do item, A-05, com 2 candidatos, A-05-02-1 e A-05-02-2; nível mais baixo, nível 02; menor código, A-05-02-1. No fim, uma caixa azul: sugestão A-05-02-1, reservada para o palete; confirmação às 09:16 com leitura da etiqueta do endereço e da etiqueta do palete. Nota lateral: o operador vê o motivo de cada eliminação quando lê um endereço que não passa.](./torno-enderecamento-funil-sugestao.svg)

*Exemplo fictício: posições, ocupação, reservas e contagens inventadas; a sequência de filtros e de ordem é recomendação de modelagem da Torno, não estratégia padrão de um WMS. Contagens conferidas em Python. Ilustração original Torno, 2026.*

### Os saldos no fim do dia

Item 4471, por endereço: A-03-00-1 com 52 caixas; A-03-01-2 com 0; A-03-03-1 com 37; A-03-03-2 com 40; A-03-04-1 com 40; A-03-04-2 com 40; A-04-02-1 com 0; AV-01 com 3. **Soma: 212 caixas**, que é o saldo inicial de 102, mais 120 recebidas, menos 10 separadas e já expedidas. **Disponível: 209**, porque as 3 caixas da avaria não entram.

Item 3310: 18 caixas no picking A-05-00-2 e 2 paletes de 48 no pulmão: 114 caixas. Item 1180: 200 no total, 56 disponíveis até a liberação do A-07.

Os indicadores do dia:

- **Paletes guardados**: 6, todos confirmados por leitura do endereço e do palete.
- **Confirmação recusada**: 1 (altura, palete de 5120).
- **Nova sugestão por endereço ocupado**: 1 (A-03-03-2).
- **Divergência de endereço**: 1, corrigida por transferência; ajuste de saldo do item: zero.
- **Reabastecimentos**: 1, pelo lote mais antigo.
- **Avaria**: 3 caixas, fora do disponível.
- **Endereços bloqueados por estrutura**: 10, durante todo o dia.

O palete fantasma é a armadilha do dia: o saldo do item 4471 estava certo o tempo todo. Um sistema que só olha o total por item não veria nada; um sistema que ajustasse o A-04-02-1 para zero e o A-03-03-2 para 40 como "inventário" teria registrado uma perda e um ganho que não existiram.

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Simulação: cadastrar o endereço `A-3-2-1` | Recusado: formato com dois dígitos para prédio e nível | Tela do cadastro |
| Simulação: desativar o prédio A-12 e tentar cadastrar de novo o código A-12-01-1 para outro lugar | Recusado: código não se reaproveita | Tela e trilha |
| Avaria de 3 caixas às 07:55 | 3 caixas no AV-01; total do item inalterado; disponível 3 a menos | Saldo por endereço e consulta de disponível |
| Palete 1 de 4471 às 08:05 | Sugestão A-03-03-1, reservada; guarda só com leitura do endereço e do palete | Tarefa de guarda e trilha |
| Simulação: guarda com leitura só do endereço, sem o palete | Guarda não termina | Tela do coletor |
| A-03-03-2 ocupado às 08:12 | Bloqueio para contagem e nova sugestão A-03-04-1 | Trilha do endereço e da tarefa |
| Contagem às 08:40 | Contagem do A-03-03-2 e do A-04-02-1; tarefa de transferência aberta desde 22:47 de terça, sem nenhuma leitura, aparece na trilha | Relatório de transferências abertas e trilha |
| Correção às 09:05 | Transferência de correção aprovada por Marcos; saldo do item 4471 inalterado; nenhum ajuste de inventário | Trilha e relatório de ajustes vazio |
| 5120 lido em A-06-04-1 às 08:50 | Recusado, com a mensagem de altura (1,45 m contra 1,30 m) | Tela do coletor |
| Palete 2 de 3310 às 09:16 | A-05-01-2 eliminado por peso do nível (2.008,4 kg contra 2.000 kg); sugestão A-05-02-1 | Registro dos candidatos da sugestão |
| Simulação: supervisor tenta confirmar o palete 2 de 3310 em A-05-01-2 | Recusado: restrição de capacidade não tem exceção | Tela e trilha |
| Simulação: confirmar palete de 4471 na rua F | Recusado: zona de inflamáveis | Tela do coletor |
| Simulação: confirmar palete de 4471 em A-04-03-1, livre e válido, mas diferente do sugerido | Aceito com motivo; reserva do sugerido liberada | Trilha e relatório de guardas diferentes do sugerido |
| Simulação: dois coletores pedem sugestão no mesmo segundo | Endereços diferentes; nenhum endereço sugerido a dois paletes | Log das reservas |
| Separação às 09:30 | Picking 22 → 12; tarefa de reabastecimento gerada | Tarefa e saldo |
| Reabastecimento às 10:02 | Origem A-03-01-2, lote L2611; picking com 52, sem passar do máximo de 60 | Tarefa e saldo por endereço |
| Simulação: reabastecimento com o L2701 mais perto e o L2611 mais antigo | Origem L2611, pela regra de lote | Tarefa |
| Pedido de 1180 às 13:00 | Disponível 56 de 200; o pedido mostra o motivo da falta | Tela do pedido |
| Simulação: supervisor de armazém tenta liberar o A-07 | Recusado: liberação por estrutura é da manutenção | Tela |
| Liberação do A-07 na quinta às 09:10 | 10 endereços liberados de uma vez, com laudo anexado | Trilha do bloqueio |
| Simulação: coletor sem rede confirma guarda num endereço bloqueado enquanto estava fora | Confirmação recusada na sincronização e enviada ao supervisor, sem perder o registro | Log da sincronização |
| Conciliação do fim do dia | Soma por endereço igual ao saldo do item para todos os itens; 4471 com 212 total e 209 disponível | Relatório de conciliação |
| Indicadores do dia | 6 guardas, 6 com leitura dupla, 1 recusa, 1 nova sugestão, 1 correção, 0 ajuste, 1 reabastecimento, 3 caixas em avaria, 10 endereços bloqueados | Relatório, recalculado a partir da trilha |

*Fim do exemplo fictício. Empresa, pessoas, produtos, estrutura, capacidades, alturas e saldos são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo são da empresa fictícia, não parecer de engenharia nem comportamento padrão de WMS ou ERP.*

Antes de aceitar, pegue uma semana de movimentos e tente responder com o sistema: quantas guardas foram confirmadas fora do endereço sugerido, e por quê; quantos endereços foram digitados; quantas transferências ficaram abertas no fim do turno; quantos endereços estão bloqueados há mais de sete dias; e se a soma por endereço fecha com o saldo de cada item. As perguntas sem resposta são os requisitos. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é endereçamento de estoque?

É dar a cada lugar do armazém um código único (por exemplo, rua, prédio, nível e posição) e registrar no sistema quanto de cada item está em cada lugar. Com isso, a guarda, a separação, o reabastecimento e a contagem passam a ser feitos pelo endereço, e não pela memória de quem trabalha no armazém.

### Qual a diferença entre endereço fixo e dinâmico?

No endereço fixo, cada item tem o seu lugar, mesmo quando está vazio. No dinâmico, o item vai para qualquer endereço livre que aceite aquele palete. O fixo é comum no picking e em almoxarifados de peças; o dinâmico, no pulmão. Dá para combinar os dois, por zona, e a combinação precisa estar escrita.

### Preciso de um WMS para endereçar o estoque?

Não necessariamente. Endereçamento pode estar num WMS, num módulo do ERP ou num sistema sob medida. O que não muda são as regras: código único, capacidade cadastrada, confirmação por leitura, saldo por endereço igual ao saldo do item e bloqueio que tira da separação. Escreva essas regras antes de escolher a ferramenta, e teste-as no aceite.

### O que é putaway?

É a guarda: levar o palete da área de recebimento até o endereço onde ele vai ficar. As regras de armazenagem (putaway) dizem como o sistema escolhe esse endereço: quais endereços eliminar (bloqueados, ocupados, incompatíveis, sem capacidade) e em que ordem preferir os que sobram.

### O sistema pode decidir quanto peso cabe em cada nível da estrutura?

Não. O sistema guarda e aplica a capacidade que vem do projeto da estrutura, da placa de carga do fabricante e da engenharia. Quem decide é quem projetou e inspeciona a estrutura. O que o sistema faz é somar o peso do que já está no nível e não deixar guardar além do cadastrado.

Para transformar o endereçamento do seu armazém em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) o mapa do armazém com ruas e níveis, a lista de zonas e restrições que vocês usam hoje, as capacidades da estrutura e o último caso de palete que ninguém achou.

*Fontes consultadas em 3 de dezembro de 2026: NR-11, itens 11.3.1 a 11.3.5, em reprodução do Guia Trabalhista (última alteração indicada: Portaria MTPS 505/2016), notícia do portal Contábeis de 05/02/2024 sobre a consulta pública de revisão e relatório de Análise de Impacto Regulatório da NR-11 (SIT/MTE, 2023), no gov.br; página do GLN da GS1 Brasil; Norma de Regras de Alocação do GLN da GS1, versão 3.0.2 (agosto de 2022), em português; página do SSCC da GS1 Brasil; lições Creating Storage Bins e Applying Putaway Rules do curso de customização básica do SAP S/4HANA EWM no SAP Learning; documentação do TOTVS WMS SaaS sobre cadastro de endereços de armazenagem; documentação do WMS Protheus sobre o processo de reabastecimento (19/11/2021); documentação do WMS Alcis 12.1, da Senior, sobre configuração de endereços de picking. Não lidos: o texto oficial da NR-11 no site do Ministério do Trabalho e Emprego (não localizado) e a página da consulta pública no gov.br (acesso recusado); as normas ABNT sobre estruturas porta-paletes (páginas de catálogo não abriram); a especificação geral GS1 e o guia da etiqueta logística; normas sobre armazenagem de produtos perigosos.*
