---
content_id: torno-artigo-pt-20261207-controle-ferramentas
intent_id: buyer-cutting-tool-crib-life-control-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Controle de ferramentas de corte e ferramentaria (tool crib) do lado de quem especifica, contrata e aceita o sistema da indústria: cadastro e montagem (porta-ferramenta, pastilha e componentes), controle por série ou por quantidade, saldo por local, armário e máquina, retirada e devolução com troca da usada, vida útil por peças, minutos ou metros, sobrevida com aprovação, afiação e reafiação com limite de diâmetro e de número de afiações, sucata com motivo, custo de ferramenta por peça padrão e real, ponto de reposição, presetting como conceito, integração com máquina e apontamento, permissões, trilha, quem decide e critérios de aceite'
h1: 'Controle de ferramentas de corte no sistema: o que definir e testar antes de aceitar'
seo_title: 'Controle de ferramentas de corte: sistema e aceite | Torno'
seo_description: 'Controle de ferramentas no sistema da indústria: montagem, saldo por local, troca da usada, vida útil, afiação, custo por peça, reposição e aceite.'
summary: 'Roteiro para engenharia de processos, ferramentaria, produção, almoxarifado, compras, custos e TI de indústrias que usinam e vão especificar, contratar ou aceitar o sistema de controle de ferramentas de corte: como cadastrar a ferramenta e a montagem (porta-ferramenta, pastilha, componentes), quando controlar por número de série e quando por quantidade, o saldo por almoxarifado, armário e máquina, a retirada com devolução da usada, a vida útil em peças, minutos ou metros e a sobrevida aprovada, a afiação e a reafiação com limite, a sucata com motivo, o custo de ferramenta por peça padrão e real, o ponto de reposição, o presetting como conceito, as integrações com a máquina e o apontamento, quem decide cada regra e critérios de aceite com um exemplo fictício de novembro de 2026 conferido em Python. Sem recomendar fornecedor de ferramenta, máquina dispensadora ou software.'
primary_question: 'O que uma indústria precisa especificar e testar no sistema de controle de ferramentas de corte para saber onde está cada ferramenta, quanto de vida ainda tem, quando reafiar ou sucatar, quanto custa por peça e quando repor, com cada regra decidida por quem responde por ela, antes de aceitar o sistema?'
proposed_path: /blog/controle-ferramentas-corte-ferramentaria-sistema-aceite/
canonical_url: https://tornostudio.com/blog/controle-ferramentas-corte-ferramentaria-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Engenharia de processos e de manufatura, ferramentaria e preset, supervisão de produção, almoxarifado, compras, custos e TI de indústrias médias e grandes que usinam (tornos, centros de usinagem, furadeiras, retíficas) e vão trocar, encomendar ou aceitar o sistema que controla ferramentas de corte.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a planilha ou o caderno da ferramentaria por sistema, ao encomendar um módulo sob medida, ao instalar armários de retirada na fábrica ou depois de uma falta de pastilha que parou máquina.'
scope: 'Controle de ferramentas de corte do ponto de vista do sistema: cadastro de item e de montagem; controle por série ou por quantidade; saldo por local, armário e máquina; retirada e devolução com troca da usada; vida útil por peças, minutos ou metros; sobrevida; afiação e reafiação com limites; sucata e motivo; custo de ferramenta por peça padrão e real; ponto de reposição; presetting como conceito; integrações com máquina, apontamento, compras e custos; permissões; trilha; quem decide; critérios de aceite com dados fictícios.'
not_scope: 'Escolha de ferramenta, classe de metal duro, geometria ou parâmetros de corte; ensaio de vida conforme norma; recomendação, comparação ou escolha de fabricante de ferramenta, de máquina dispensadora, de presetter, de ERP ou de software de gestão de ferramentas; regras contábeis ou fiscais de ferramenta (ativo, despesa, depreciação); gestão de moldes e matrizes; calibração do presetter e de instrumentos; manutenção da máquina; segurança de máquinas; qualquer resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-08T15:15:00Z'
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
  - path: https://tornostudio.com/blog/apontamento-producao-chao-fabrica-sistema-aceite/
    reason: Trata o registro de peças boas, refugo e tempos no chão de fábrica; aqui esse registro como contador da vida da ferramenta.
  - path: https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/
    reason: Trata o custo por ordem e por produto, padrão e real; aqui só a parcela de ferramenta de corte e de onde ela sai.
  - path: https://tornostudio.com/blog/orcamento-usinagem-cotacao-pecas-sistema-aceite/
    reason: Trata a cotação da peça usinada, com ferramentas como uma linha do custo; aqui de onde vem um custo de ferramenta por peça confiável.
  - path: https://tornostudio.com/blog/manutencao-preventiva-sistema-mtbf-mttr-aceite/
    reason: Trata a manutenção da máquina; aqui a ferramenta que gasta na máquina, com fronteira explícita.
  - path: https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/
    reason: Trata a calibração de instrumentos; aqui o presetter como origem da medida, com a calibração dele deixada para lá.
  - path: https://tornostudio.com/blog/controle-epi-ficha-entrega-sistema-aceite/
    reason: Trata entrega e troca de EPI ao trabalhador; aqui uma retirada com troca parecida, mas ligada a máquina, ordem e vida.
  - path: https://tornostudio.com/blog/oee-sistema-calculo-definicoes-aceite/
    reason: Trata paradas e perdas da máquina; aqui a falta de ferramenta e a troca como causas que o controle de ferramentas precisa registrar.
  - path: https://tornostudio.com/blog/dados-maquina-erp-integracao-opc-ua/
    reason: Trata como dados da máquina chegam ao sistema; aqui o contador de peças e de uso da ferramenta como um desses dados.
  - path: https://tornostudio.com/blog/kanban-producao-cartoes-reposicao-sistema-aceite/
    reason: Trata reposição por cartão; aqui o ponto de reposição de ferramentas, com consumo medido em vida.
  - path: https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/
    reason: Trata a compra a partir da requisição; aqui o pedido sugerido pelo ponto de reposição.
  - path: https://tornostudio.com/blog/inventario-contagem-estoque-sistema-aceite/
    reason: Trata a contagem e o ajuste de estoque; aqui a contagem de armários e de ferramentas que estão nas máquinas.
  - path: https://tornostudio.com/blog/nao-conformidade-rnc-sistema-acao-corretiva-aceite/
    reason: Trata o registro de não conformidade; aqui a quebra de ferramenta que pode ter afetado peças.
  - path: https://tornostudio.com/blog/estrutura-produto-bom-sistema-aceite/
    reason: Trata a lista de materiais e o roteiro; aqui a montagem da ferramenta e a ligação dela com a operação.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso em geral; aqui quem retira, aprova sobrevida, sucateia e muda vida padrão.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui cada retirada, devolução, afiação e baixa.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a planilha da ferramentaria em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'A ISO 3685:1993, "Tool-life testing with single-point turning tools", 2ª edição de novembro de 1993, 48 páginas, do ISO/TC 29/SC 9, especifica procedimentos recomendados para ensaio de vida de ferramentas de torneamento de ponta única de aço rápido, metal duro e cerâmica no torneamento de aço e ferro fundido, cobrindo avaliação da deterioração e da vida da ferramenta, procedimentos de ensaio e registro, avaliação e apresentação dos resultados; a página informa revisão e confirmação em 2017.'
    reference: https://www.iso.org/standard/9151.html
    entity: 'ISO, página da norma ISO 3685:1993'
    source_date: '1993-11-01'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Li só a página de catálogo e o sumário da prévia pública (seção 8.2, "Tool-life criteria", e Anexo C); não li o texto da norma nem os valores de critério. A norma é de ensaio, não regra de chão de fábrica. Lido por ferramenta que devolve paráfrase e trechos curtos.'
  - classification: FATO
    claim: 'A prévia pública da ISO 3685:1993 mostra no sumário a seção 3, "Definitions", a seção 8.2, "Tool-life criteria", e o Anexo C, "Tool wear and tool-life criteria", sem o texto dessas seções.'
    reference: https://webstore.ansi.org/preview-pages/ISO/preview_ISO+3685-1993.pdf
    entity: 'ANSI Webstore, prévia da ISO 3685:1993'
    source_date: '1993-11-01'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Só o sumário; sem valores.'
  - classification: FATO
    claim: 'A ISO 13399-1:2006, "Cutting tool data representation and exchange — Part 1: Overview, fundamental principles and general information model", cobre as principais categorias de dados de ferramentas de corte e as relações entre elas, com um modelo geral de informação para representação e troca de dados; a página informa revisão e confirmação em 2021.'
    reference: https://www.iso.org/standard/36757.html
    entity: 'ISO, página da norma ISO 13399-1:2006'
    source_date: '2006-02-01'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Li só a página de catálogo; não li o modelo de dados nem as demais partes da série. Não afirmo que algum fornecedor ou sistema use a norma.'
  - classification: FATO
    claim: 'Material de aula do Laboratório de Usinagem da UFPR define vida da ferramenta como o tempo efetivo de trabalho, excluídos os tempos passivos, até a ferramenta perder a capacidade de corte segundo um critério previamente estabelecido, depois do qual ela deve ser reafiada ou substituída; diz que em operações como a furação é comum usar o número de furos ou o comprimento furado como indicador de vida; que o desgaste de flanco (VB) é o critério mais utilizado; que, em condição estável, a velocidade de corte é o fator que mais influencia a vida; e apresenta a relação de Taylor entre vida e velocidade, com expoente x como inclinação da reta T-V e constante K como a vida para velocidade de 1 m/min.'
    reference: https://labusig.ufpr.br/wp-content/uploads/2024/02/aula7_vidamdf1906.pdf
    entity: 'UFPR, Laboratório de Usinagem, material de aula "Vida da ferramenta" (aula 7)'
    source_date: '2024-02-01'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Material de aula sem data visível; a data é a do diretório de upload no endereço. A fórmula não saiu legível na extração; descrevo a relação pelas definições do próprio material. Cita Ferraresi, Astakhov e material da Sandvik.'
  - classification: FATO
    claim: 'Favaretto, Valle e Canciglieri Junior (Produto & Produção, v. 10, n. 3, 2009), em estudo de casos com dez empresas da indústria automotiva da região metropolitana de Curitiba, relatam que o custo de ferramentas de corte oscilou entre 2% e 4% do custo do produto; que 70% das empresas consideravam só o custo de aquisição; que 80% dos entrevistados declararam não existir vida útil pré-determinada, com troca reativa por inspeção visual; que em 30% das empresas a afiação era 100% terceirizada; e que apenas 10% usavam software de gerenciamento de ferramentas, guardando os dados em bases corporativas feitas para logística e compras.'
    reference: https://seer.ufrgs.br/index.php/ProdutoProducao/article/download/10945/6531/36201
    entity: 'Favaretto, A. S.; Valle, P. D.; Canciglieri Junior, O. "O gerenciamento de ferramentas de corte na indústria automotiva: um estudo de casos na região metropolitana de Curitiba". Produto & Produção, UFRGS'
    source_date: '2009-01-01'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Dez empresas de uma região, em 2009; os próprios autores pedem que os resultados sejam considerados com reserva. Não é retrato do mercado atual. A mesma seção 4.2 cita 40% com base de dados específica ou software, sem conciliar com os 10%; o artigo registra a divergência. Os 2% a 4% referem-se ao gasto de aquisição sobre o custo do produto, termo que o estudo não define.'
  - classification: FATO
    claim: 'Paiva et al. (Produto & Produção, v. 26, n. 2, 2025) citam Boogert (1994) para dizer que o gerenciamento de ferramentas busca reduzir distúrbios na produção, maximizar o uso de máquinas e ferramentas e diminuir refugos e custos, integrando planejamento estratégico, logístico e técnico, e afirmam que a vida da ferramenta pode ser expressa pelo número de peças produzidas, citando a ISO 3685.'
    reference: https://seer.ufrgs.br/index.php/ProdutoProducao/article/download/144700/97461/683606
    entity: 'Paiva, L. D. et al. "Desenvolvimento de ferramenta combinada design enxuto para usinagem de componentes do sistema de direção". Produto & Produção, UFRGS'
    source_date: '2025-01-01'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Leitura dos autores sobre a ISO 3685, que não li por inteiro; a norma não aparece na lista de referências do artigo. No texto do blog uso só a citação de Boogert. Não uso os resultados do estudo de caso.'
  - classification: FATO
    claim: 'Página da Seco Tools sobre padrões de desgaste chama o desgaste de flanco de padrão de desgaste mais desejável, previsível e confiável, com relação bem definida entre desgaste de flanco e vida alcançável, e lista outros padrões (cratera, aresta postiça, lascamento, trincas térmicas, deformação plástica, entalhe, martelamento de cavaco), tratando a quebra como resultado de carga excessiva, não como padrão de desgaste.'
    reference: https://www.secotools.com/article/122073
    entity: 'Seco Tools, "Tool Wear Patterns"'
    source_date: '2026-12-08'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Material de fabricante de ferramentas, sem data nem autor visíveis (uso a data da leitura); citado como explicação técnica, sem recomendar o fabricante.'
  - classification: FATO
    claim: 'Página de dicas da Haas Automation (Reino Unido) descreve o monitoramento de ferramenta no comando: o comando conta quantas vezes cada ferramenta é chamada ao fuso, permite definir um limite de uso por ferramenta e, ao atingi-lo, gera alarme e para o ciclo; a página Tool Life mostra tempo de avanço e tempo total.'
    reference: https://www.haas.co.uk/?p=1391
    entity: 'Haas Automation UK, "Tool Life Expectancy"'
    source_date: '2019-10-11'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Material de fabricante de máquina, sobre os comandos dele; a data é a de última modificação nos metadados. Outros comandos têm recursos e nomes diferentes. Sem recomendação.'
  - classification: FATO
    claim: 'Reportagem de Kip Hanson na revista Cutting Tool Engineering (15/10/2017) descreve o presetter como equipamento que mede fora da máquina comprimento, diâmetro, batimento e raio de ponta, e as formas de levar os valores ao comando: digitação, etiqueta impressa, programa de corretores gerado pelo pós-processador, envio pela rede ou etiqueta RFID no porta-ferramenta, que automatiza a entrada do corretor e integra à ferramenta dados de identificação e de vida; a transferência automática reduz a chance de um corretor digitado errado.'
    reference: https://ctemag.com/articles/save-time-setting-tools-offline-presetter/
    entity: 'Cutting Tool Engineering, "Save time by setting tools offline with a presetter", Kip Hanson'
    source_date: '2017-10-15'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Reportagem de revista do setor, com falas de fornecedores; o raio de ponta aparece em falas de fornecedores, não na descrição geral. Uso só a descrição do conceito, sem números de ganho.'
  - classification: FATO
    claim: 'Documentação do ERP Gestão Empresarial 5.10.4 da Senior descreve, no processo de ferramentaria, cadastro de ferramentas com controle por série, controle de vida útil por horas ou por quantidade, concessão de sobrevida com motivo cadastrado, geração do movimento de uso a partir do apontamento de fim de operação e ligação entre ferramentas e operações do roteiro.'
    reference: https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/manufatura/gestao-de-engenharia-de-produtos/ferramentaria.htm
    entity: 'Senior Sistemas, documentação do Gestão Empresarial ERP 5.10.4, "Ferramentaria"'
    source_date: '2026-12-08'
    checked_at: '2026-12-08T15:00:00Z'
    limit: 'Documentação de fornecedor de ERP, citada só para mostrar que esses conceitos aparecem em produto de mercado; sem data visível (uso a data da leitura); não menciona afiação nem retirada e devolução. Sem recomendação.'
  - classification: HIPÓTESE
    claim: 'A Usinagem Exemplo Ltda., sua fábrica em Joinville (SC), as pessoas Sílvia T., Marcos L., Edson R., Paula N. e Tiago F., as máquinas TC-02, TC-05 e CU-03, os itens PAS-080, PH-080 e FR-12, o eixo EX-30, as ordens, os lotes, preços, vidas, limites e regras internas são modelo editorial, não empresa, pessoa, cliente, produto, ferramenta ou sistema reais.'
    reference: 'Modelo editorial deste artigo; contas conferidas em Python em 08/12/2026: pastilha R$ 60 ÷ (4 arestas × 120 peças) = R$ 0,125 por peça; porta-ferramenta R$ 900 ÷ 20.000 = R$ 0,045; soma R$ 0,17; 19 dias úteis em novembro de 2026 (feriados em 02/11, segunda, e 20/11, sexta; 15/11 caiu num domingo) × 960 peças = 18.240 peças; padrão 18.240 ÷ 480 = 38 pastilhas, R$ 2.280; real 41 pastilhas, R$ 2.460, R$ 0,1349 por peça, +7,9%; consumo 960 ÷ 480 = 2 pastilhas por dia útil; ponto de reposição 2 × 10 + 10 = 30; saldo 24 + 7 = 31, depois 30; fresa FR-12: 12,00, 11,92 e 11,84 mm, próxima 11,76 abaixo de 11,80; vidas 600 + 540 + 540 = 1.680 peças; R$ 420 ÷ 600 = 0,70; R$ 485 ÷ 1.140 = 0,4254; R$ 550 ÷ 1.680 = 0,3274; dias da semana das datas citadas.'
    entity: Torno
    limit: Não representam empresa, pessoa, cliente, ferramenta ou sistema reais; vidas, limites e preços não são referência técnica nem de mercado.
---

*Leitura estimada: 18 minutos.*

**Um sistema de controle de ferramentas de corte precisa responder, a qualquer momento, cinco perguntas sobre cada ferramenta: onde ela está (almoxarifado, armário, máquina, afiação, sucata), quanta vida ainda tem, quantas vezes ainda pode ser reafiada, quanto custou por peça produzida e quando é preciso comprar de novo. Para isso, ele precisa ligar a retirada à máquina e à ordem, exigir a devolução da ferramenta usada com o motivo, contar a vida pelo que a máquina produziu, registrar cada afiação com a medida que voltou e recusar o que passa do limite. Antes de aceitar, teste com um mês fechado: o consumo real contra o padrão, uma quebra, uma sobrevida, uma afiação que já não cabe e uma retirada que leva o saldo ao ponto de reposição.**

**Este artigo não recomenda ferramenta, fabricante, máquina dispensadora nem software, e não ensina a escolher parâmetros de corte.** A vida padrão, o limite de reafiação e o critério de troca são da engenharia de processos, com o fabricante da ferramenta e o histórico da fábrica. Cito normas pela página oficial, material acadêmico, documentação de fabricantes e de um fornecedor de ERP, com fonte e data de leitura. A empresa, as pessoas, as máquinas, os itens e os números do exemplo são inventados.

## O que o controle de ferramentas precisa resolver

Na usinagem, a ferramenta de corte é um item que se gasta de um jeito diferente de qualquer outro estoque. Uma pastilha não é consumida quando sai da prateleira, e sim aos poucos, aresta por aresta, na máquina. Uma fresa de metal duro volta da afiação menor e com menos vida. Um porta-ferramenta dura anos e recebe dezenas de pastilhas. O estoque comum, que só sabe "entrou" e "saiu", não consegue contar isso.

Um estudo de casos publicado em 2009 na revista Produto & Produção, com dez empresas da indústria automotiva da região de Curitiba, ajuda a mostrar onde o controle falha. Os autores relatam que [o custo de ferramentas de corte oscilou entre 2% e 4% do custo do produto, que 80% dos entrevistados declararam não existir vida útil pré-determinada, com troca por inspeção visual, e que apenas 10% usavam software de gerenciamento de ferramentas](https://seer.ufrgs.br/index.php/ProdutoProducao/article/download/10945/6531/36201). É um retrato antigo, regional e pequeno, e os próprios autores pedem que os resultados sejam considerados com reserva. Na mesma seção, o artigo também cita 40% de empresas com base de dados específica ou software, número que não se concilia com os 10%. Mesmo assim, o estudo descreve um risco que vale testar em qualquer especificação: a ferramenta tratada só como item de almoxarifado, com a vida dela dependendo do olho do operador.

Uma definição acadêmica útil vem da literatura de gestão de ferramentas. Paiva e coautores, citando Boogert (1994), dizem que o gerenciamento de ferramentas [busca reduzir distúrbios na produção, maximizar o uso de máquinas e ferramentas e diminuir refugos e custos, integrando planejamento estratégico, logístico e técnico](https://seer.ufrgs.br/index.php/ProdutoProducao/article/download/144700/97461/683606). Em termos de sistema, isso significa três coisas que precisam conversar: **logística** (onde está e quanto tem), **técnica** (quanta vida, que medida, que montagem) e **custo** (quanto custa por peça).

Na minha leitura, o erro mais caro numa especificação é tratar só a logística. O sistema sabe que saíram 41 pastilhas no mês e não sabe por quê: quantas acabaram a vida, quantas quebraram, quantas foram trocadas antes da hora por precaução, quantas sumiram.

### Fonte, material de fabricante, interpretação e recomendação

- **Norma e material acadêmico.** As páginas oficiais da ISO 3685 e da ISO 13399-1 (não li o texto das normas), material de aula do Laboratório de Usinagem da UFPR e dois artigos da revista Produto & Produção.
- **Material de fabricante e de fornecedor.** Páginas da Seco Tools (ferramentas) e da Haas Automation (máquinas), uma reportagem da revista Cutting Tool Engineering com falas de fornecedores e a documentação de ferramentaria de um ERP. Cito para explicar conceitos; não recomendo nenhum deles.
- **Interpretação e recomendação.** "Na minha leitura" é leitura minha; "recomendo" e o que "o sistema precisa" fazer são sugestão de modelagem da Torno, não norma.

## Onde este artigo termina e começam os outros

Aqui o assunto é **a ferramenta de corte como item que se gasta, se reafia e tem custo por peça**. A máquina que usa a ferramenta e o plano de manutenção dela estão em [manutenção preventiva](https://tornostudio.com/blog/manutencao-preventiva-sistema-mtbf-mttr-aceite/). A calibração do presetter e dos instrumentos fica em [calibração de instrumentos](https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/). O registro de peças boas e refugo, que vira o contador da vida, está em [apontamento de produção](https://tornostudio.com/blog/apontamento-producao-chao-fabrica-sistema-aceite/). A entrega de equipamento de proteção ao trabalhador, que também tem retirada com troca, está em [controle de EPI](https://tornostudio.com/blog/controle-epi-ficha-entrega-sistema-aceite/); a diferença é que a ferramenta se liga à máquina, à ordem e à vida, e o EPI se liga à pessoa. O custo completo da ordem está em [custo de produção](https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/).

Ficam fora: escolha de ferramenta, de classe e de parâmetros de corte; moldes e matrizes; tratamento contábil e fiscal; e segurança de máquinas.

## O cadastro: item, montagem e componente

O primeiro erro de cadastro é ter um código só para "ferramenta de tornear". Na prática há pelo menos três níveis:

| Nível | Exemplo | Como se gasta | Controle típico |
|---|---|---|---|
| Componente consumível | Pastilha intercambiável de 4 arestas | Aresta por aresta, na máquina | Por quantidade e lote |
| Componente durável | Porta-ferramenta, suporte, pinça, cone | Em anos, por uso e por dano | Por número de série |
| Ferramenta inteiriça reafiável | Fresa, broca ou alargador de metal duro | Por vida, e volta menor da afiação | Por número de série |
| Montagem | Porta-ferramenta + pastilha + parafuso, ou cone + pinça + fresa | Montada para uma máquina e uma operação | Por identificador da montagem |

**Série ou quantidade.** A decisão é de quem paga a conta do controle. Controlar cada pastilha por série custa mais do que ela vale. Controlar cada fresa reafiável por série é o único jeito de saber quantas vezes ela já foi afiada e com que diâmetro voltou. A documentação de ferramentaria de um ERP de mercado, por exemplo, pede [controle por série na origem da ferramenta](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/manufatura/gestao-de-engenharia-de-produtos/ferramentaria.htm); a regra da sua fábrica pode ser diferente por família. O sistema precisa aceitar as duas formas e deixar a escolha no cadastro, não no código.

**Montagem.** A montagem é o que vai para a máquina e ocupa uma posição no magazine ou na torre. Ela tem lista de componentes (como uma pequena lista de materiais), medidas de referência e uma ligação com a operação do roteiro. Quando a pastilha é trocada, a montagem continua a mesma; quando o porta-ferramenta quebra, a montagem muda. O sistema precisa registrar as duas coisas sem confundir.

**Ligação com o roteiro.** Cada operação do roteiro diz que montagem usa, com que vida padrão e em que unidade. Sem isso, não há como calcular custo de ferramenta por peça nem prever consumo. A lista de materiais e o roteiro em geral estão em [estrutura de produto](https://tornostudio.com/blog/estrutura-produto-bom-sistema-aceite/).

**Dados técnicos.** A série ISO 13399 trata da [representação e troca de dados de ferramentas de corte, com um modelo geral de informação e as relações entre as categorias de dados](https://www.iso.org/standard/36757.html). Não li o modelo de dados, e não afirmo que algum fornecedor o use. Na minha leitura, a existência da norma é um bom argumento para pedir que o cadastro técnico (diâmetro, comprimento, raio, número de arestas) venha do catálogo eletrônico do fabricante quando ele existir, e não seja redigitado.

## Saldo por local: almoxarifado, armário, máquina, afiação

Uma ferramenta de corte tem mais lugares do que um item comum. Recomendo que o sistema conheça, pelo menos:

- **Almoxarifado central** ou ferramentaria (o *tool crib*), com ferramenta nova e reafiada.
- **Armário ou estoque de célula**, perto das máquinas, com retirada por crachá ou por registro do líder.
- **Na máquina**, montada, em uso. É saldo da empresa, mas não está disponível para outra retirada.
- **Meia-vida**, para pastilhas com arestas ainda boas que voltaram da máquina, e ferramentas trocadas antes do fim por precaução.
- **Em afiação**, interna ou no fornecedor, com data de envio e prazo.
- **Bloqueada**, à espera de decisão (ferramenta quebrada, medida fora, suspeita de defeito).
- **Sucata**, com motivo, até a destinação.

A pergunta "quanto temos" muda conforme quem pergunta. Compras quer o **disponível** (novas e reafiadas em almoxarifado e armários). A produção quer saber o que tem **perto da máquina**. Custos quer **o que foi consumido no período**. Um relatório só, sem separar os lugares, serve mal aos três.

A contagem também muda. Ferramentas na máquina e em afiação não estão na prateleira; a contagem precisa conferir o que está montado e o que foi enviado. O fluxo de contagem e ajuste está em [inventário de estoque](https://tornostudio.com/blog/inventario-contagem-estoque-sistema-aceite/).

## Retirada e devolução, com troca da usada

A regra que mais muda o controle é simples: **para retirar uma nova, devolve-se a usada**. É a mesma lógica da troca de EPI, mas o que importa aqui é o que vem junto com a usada:

- **Máquina, ordem e operação** em que a ferramenta trabalhou. Sem isso, o consumo não se liga ao produto.
- **Quanto produziu.** Peças, minutos de corte ou metros, pelo contador da máquina ou pelo apontamento.
- **Motivo da troca.** Fim de vida, quebra, lascamento, desgaste prematuro, troca preventiva, mudança de lote ou de programa. O motivo é o dado mais útil do controle e o mais fácil de deixar em branco.
- **Destino.** Sucata, afiação, meia-vida ou bloqueio para análise.

Há exceções legítimas: primeira montagem de uma máquina nova, ferramenta perdida dentro da máquina, troca de todas as arestas num setup. O sistema precisa aceitar a retirada sem devolução **com motivo e aviso a alguém**, e não por um campo opcional que todos deixam vazio.

**Quebra não é só estoque.** Uma quebra pode ter deixado peças fora de medida ou com marca. Por isso, recomendo que, com o motivo "quebra", o sistema peça a ordem e a peça em que a ferramenta quebrou e avise quem decide se as peças precisam ser inspecionadas. Quando há peças afetadas, o registro segue para [não conformidade](https://tornostudio.com/blog/nao-conformidade-rnc-sistema-acao-corretiva-aceite/).

**Armários automáticos.** Existem armários que liberam uma gaveta por crachá e registram a retirada. Do lado de quem especifica, o que importa não é a marca do armário, e sim que o registro dele chegue ao sistema com o mesmo item, a mesma máquina e a mesma ordem, e que o saldo do armário e o do sistema não sejam dois números.

![Ilustração de uma tela de retirada, marcada como ilustração e não tela de produto, com o selo exemplo fictício, intitulada Retirada com troca, no armário da célula 2, da Usinagem Exemplo Ltda. No topo, armário célula 2, terça 24/11/2026, 14:12. Campos: operador Edson R., crachá lido; máquina e ordem TC-02, OP 26-1187, eixo EX-30; item retirado PAS-080, pastilha de 4 arestas, 1 unidade; lote do fornecedor L-5521. Um quadro laranja, Devolução obrigatória da usada (troca), mostra arestas usadas 4 de 4, peças na última aresta pelo contador da TC-02, 118 de 120, motivo com quatro opções, fim de vida selecionado, quebra, lascamento e outro, destino sucata com motivo fim de vida, e a nota de que quebra ou lascamento pede a peça e avisa a ferramentaria. Abaixo, saldo do PAS-080 em novas: armário célula 2 de 7 para 6; almoxarifado central 24; disponível de 31 para 30. Um aviso vermelho diz que o saldo atingiu o ponto de reposição, 30, e que a sugestão de 50 unidades foi enviada a Compras. Um botão verde diz Confirmar retirada, ao lado da nota de que sem a usada a retirada só sai com motivo e aviso ao líder. No rodapé, o registro guarda quem, quando, armário, máquina, ordem, item, lote, motivo e saldo antes e depois, e a nota de que pessoas, máquina, ordem, item, lote e saldos são inventados.](./torno-ferramentas-tela-retirada.svg)

*Ilustração de tela, não é produto nem sistema entregue. Exemplo fictício: pessoas, máquina, ordem, item, lote e saldos inventados. Ilustração original Torno, 2026.*

## Vida útil: em que unidade e com que critério

A vida da ferramenta é, numa definição de material de aula da UFPR, [o tempo efetivo de trabalho, excluídos os tempos passivos, até a ferramenta perder a capacidade de corte segundo um critério previamente estabelecido, depois do qual ela deve ser reafiada ou substituída](https://labusig.ufpr.br/wp-content/uploads/2024/02/aula7_vidamdf1906.pdf). O mesmo material diz que, em operações como a furação, é comum usar o número de furos ou o comprimento furado como indicador. Para o sistema, isso dá três unidades possíveis:

| Unidade | Quando costuma servir | De onde vem o número |
|---|---|---|
| Peças (ou furos, ou arestas por peças) | Operação repetitiva, mesma peça e mesmo programa | Apontamento de produção ou contador da máquina |
| Minutos de corte | Peças variadas na mesma ferramenta | Comando da máquina (tempo em avanço) ou estimativa do roteiro |
| Metros (de corte ou de furo) | Furação e fresamento com comprimentos muito diferentes entre peças | Programa ou roteiro, multiplicado pelas peças |

**Critério de fim de vida.** O material da UFPR diz que [o desgaste de flanco (VB) é o critério mais utilizado](https://labusig.ufpr.br/wp-content/uploads/2024/02/aula7_vidamdf1906.pdf). Um fabricante de ferramentas chama o desgaste de flanco de [padrão de desgaste mais desejável, previsível e confiável, com relação bem definida entre desgaste e vida alcançável](https://www.secotools.com/article/122073), e trata a quebra como resultado de carga excessiva, não como desgaste. A [ISO 3685](https://www.iso.org/standard/9151.html), de 1993 e confirmada em 2017, especifica procedimentos de ensaio de vida para ferramentas de torneamento de ponta única no torneamento de aço e ferro fundido; o sumário público mostra uma seção de critérios de vida, que não li. É norma de ensaio, não regra de chão de fábrica.

Na minha leitura, o sistema não mede desgaste. Ele guarda **a vida padrão que a engenharia definiu a partir do critério**, conta o que a ferramenta já produziu e registra **o motivo da troca**. Com o tempo, a comparação entre vida padrão e vida real, por motivo, é o que diz à engenharia se o padrão está certo.

**Por que a vida padrão muda.** O mesmo material da UFPR diz que, [em condição estável, a velocidade de corte é o fator que mais influencia a vida](https://labusig.ufpr.br/wp-content/uploads/2024/02/aula7_vidamdf1906.pdf), e apresenta a relação de Taylor, em que a vida cai com a velocidade segundo uma reta em escala logarítmica, com uma inclinação e uma constante próprias do par ferramenta e material. Consequência prática para o sistema: **a vida padrão é da operação, não da ferramenta**. A mesma pastilha tem vidas diferentes em peças, materiais e parâmetros diferentes, e mudar o programa pode mudar a vida. Por isso, recomendo que a vida padrão tenha vigência, autor e motivo de cada mudança.

**Contador.** O contador pode vir do apontamento ou da máquina. O manual de dicas de um fabricante de máquinas descreve um comando que [conta quantas vezes cada ferramenta é chamada ao fuso, permite um limite de uso por ferramenta e, ao atingi-lo, gera alarme e para o ciclo](https://www.haas.co.uk/?p=1391). Outros comandos têm recursos e nomes diferentes. Se a máquina já conta, a pergunta de especificação é: **quem é o dono do número?** Se o comando zera o contador na troca e o sistema conta pelo apontamento, os dois números vão divergir, e alguém precisa decidir qual vale. Como os dados da máquina chegam ao sistema está em [dados de máquina no ERP](https://tornostudio.com/blog/dados-maquina-erp-integracao-opc-ua/).

**Sobrevida.** Às vezes faltam vinte peças para terminar o lote e a ferramenta chegou ao fim da vida padrão. Continuar pode ser aceitável ou não; quem decide é processos ou o líder, não o operador sozinho. A documentação de um ERP de mercado tem, por exemplo, [concessão de sobrevida com motivo cadastrado](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/manual-processos/manufatura/gestao-de-engenharia-de-produtos/ferramentaria.htm). Recomendo que a sobrevida tenha limite (em peças ou em percentual), aprovação, motivo e registro, e que apareça no relatório de vida real como sobrevida, não como vida normal.

## Afiação e reafiação

A ferramenta inteiriça reafiável é a que mais exige do sistema, porque cada afiação muda três coisas ao mesmo tempo:

1. **A medida.** Fresas de topo afiadas na periferia voltam com diâmetro menor; brocas afiadas na ponta voltam mais curtas. A medida nova precisa ser registrada, e o programa da máquina precisa saber dela.
2. **A vida.** A ferramenta reafiada pode ter vida padrão menor que a nova. Isso é decisão da engenharia, com histórico.
3. **O que resta.** Há um limite: um número máximo de afiações, um diâmetro mínimo, um comprimento mínimo. Passou do limite, a próxima afiação não faz sentido, e a ferramenta vai para sucata.

O estudo de 2009 relata que [em 30% das empresas estudadas a afiação era 100% terceirizada](https://seer.ufrgs.br/index.php/ProdutoProducao/article/download/10945/6531/36201). Com afiação externa, o sistema precisa acompanhar a remessa e o retorno (data de envio, prazo, quantidade enviada e devolvida, ferramenta que voltou sem condição) e receber do afiador a medida de cada ferramenta, ou medi-la no retorno.

**O que pedir do sistema:**

- Ferramenta reafiável controlada por série, com contador de afiações e histórico de medidas.
- Limite por família ou por item (número de afiações, diâmetro ou comprimento mínimo), com vigência e autor.
- Na hora de mandar para afiação, o sistema calcula se a próxima afiação ainda cabe e, se não cabe, **recusa e pede a baixa com motivo**.
- No retorno, a medida nova é obrigatória antes de liberar a ferramenta, e a vida padrão da reafiada é aplicada.
- Custo da afiação registrado por ferramenta, para entrar no custo por peça.

![Anel com o selo exemplo fictício, intitulado A vida de uma fresa, em volta, para a fresa de topo FR-12, série FR-12-0007, da Usinagem Exemplo Ltda. Seis etapas em volta de um círculo, ligadas por setas no sentido horário. 1, Almoxarifado: FR-12-0007 nova com diâmetro de 12,00 milímetros, ou reafiada, com diâmetro medido. 2, Presetting: mede diâmetro e comprimento, e o corretor vai à máquina. 3, Centro CU-03: vida 1 de 600 peças; vidas 2 e 3 de 540 peças cada. 4, Devolução com troca: motivo, peças no contador, quem e quando. 5, Reafiar ou sucatar, em vermelho: a próxima afiação daria diâmetro de 11,76, abaixo do mínimo de 11,80; daqui sai uma seta vermelha para um quadro tracejado, Sucata, com motivo, diâmetro mínimo atingido. 6, Afiação externa: R$ 65 por afiação; diâmetro devolvido de 11,92 e 11,84. No centro do anel: 3 vidas, 1.680 peças; R$ 420 mais 2 vezes R$ 65 igual a R$ 550; R$ 0,33 por peça; sem reafiar, R$ 0,70. No rodapé, as regras da empresa fictícia: diâmetro mínimo de 11,80 milímetros, cada afiação tira cerca de 0,08 milímetro, vida de 540 peças depois de reafiada, números inventados, e o mínimo real depende da peça, do programa e de quem responde pelo processo.](./torno-ferramentas-ciclo-vida.svg)

*Exemplo fictício: empresa, ferramenta, máquina, medidas, vidas e preços inventados; o diâmetro mínimo e a vida da reafiada são regras da empresa fictícia, não referência técnica. Contas conferidas em Python. Ilustração original Torno, 2026.*

## Presetting: a medida que vai para a máquina

Presetting é medir a ferramenta montada **fora da máquina**, antes de ela entrar em produção. Uma reportagem de 2017 da revista Cutting Tool Engineering, com falas de fornecedores de presetters, descreve o equipamento medindo [comprimento, diâmetro e batimento, além do raio de ponta citado por fornecedores](https://ctemag.com/articles/save-time-setting-tools-offline-presetter/), e lista as formas de levar os valores ao comando: digitação, etiqueta impressa, programa de corretores, envio direto ou pela rede, ou etiqueta RFID no porta-ferramenta, apresentada como forma de automatizar a entrada do corretor e de levar junto com a ferramenta a identificação e a vida. A mesma reportagem diz que a transferência automática reduz a chance de um corretor digitado errado.

Do lado de quem especifica o sistema, presetting não é um equipamento a comprar, e sim **um registro que precisa existir**:

- Cada medição liga-se a uma montagem e, quando há, à série da ferramenta.
- A medição tem data, quem mediu, que equipamento e os valores (comprimento, raio ou diâmetro).
- Depois de cada afiação, a ferramenta é medida de novo antes de voltar à produção.
- O sistema sabe que medida foi enviada a que máquina e quando. Se a transferência é digitada, o sistema guarda o valor medido para comparar.

A calibração do presetter, como a de qualquer instrumento, está em [calibração de instrumentos](https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/).

## Sucata e motivo

Toda ferramenta acaba em sucata. O que importa para o sistema é **por que** ela foi para lá. Recomendo uma lista curta de motivos, decidida pela engenharia, com pelo menos: fim de vida normal; limite de afiação atingido; quebra; lascamento ou desgaste prematuro; dano no manuseio; defeito de fabricação (com lote, para reclamação ao fornecedor); obsolescência (peça ou programa que mudou).

Com motivo, o relatório de sucata vira informação: quebras concentradas numa máquina, desgaste prematuro num lote de pastilhas, ferramentas obsoletas paradas no almoxarifado. Sem motivo, é só uma lista de baixas.

A destinação física da sucata (sucata de metal duro pode ter valor de venda) e o tratamento contábil ficam fora deste artigo; o sistema precisa, no mínimo, separar a quantidade sucateada por motivo e guardar quem baixou.

## Custo de ferramenta por peça

O estudo de 2009 relata que [70% das empresas consideravam só o custo de aquisição das ferramentas](https://seer.ufrgs.br/index.php/ProdutoProducao/article/download/10945/6531/36201). Na minha leitura, o custo que interessa a quem cota e a quem apura é outro: **quanto de ferramenta cada peça consumiu**.

O custo padrão sai do roteiro e do cadastro:

- **Consumível:** preço ÷ (arestas × vida por aresta).
- **Reafiável:** (preço da nova + custo de todas as afiações permitidas) ÷ (soma das vidas: nova e reafiadas).
- **Durável** (porta-ferramenta): preço ÷ vida estimada em peças, se a empresa decidir incluir. É decisão de custos, não do sistema.

O custo real sai do consumo: ferramentas baixadas no período (por sucata, com motivo), afiações feitas e, se a regra mandar, durável quebrado. Dividido pelas peças produzidas na operação.

A diferença entre real e padrão é a pergunta mais útil do controle. Se o real fica acima do padrão, o motivo da sucata diz por quê: quebra, sobrevida negada, troca preventiva, vida padrão otimista.

**Regra que o sistema precisa ter escrita:** quando o consumo entra no período. A pastilha que está na máquina em 30/11 conta em novembro (proporcional ao que produziu) ou só em dezembro, quando é baixada? As duas regras funcionam; o que não funciona é cada relatório usar uma. O custo por ordem e por produto está em [custo de produção](https://tornostudio.com/blog/custo-producao-padrao-real-rateio-sistema-aceite/), e o uso do custo de ferramenta na cotação, em [orçamento de usinagem](https://tornostudio.com/blog/orcamento-usinagem-cotacao-pecas-sistema-aceite/).

![Gráfico em dois painéis com o selo exemplo fictício, intitulado Quanto a reafiação rende, e até onde vai, para a fresa FR-12 da Usinagem Exemplo Ltda. No painel de cima, Diâmetro depois de cada afiação, em milímetros, uma régua horizontal de 11,70 a 12,05, com a faixa abaixo de 11,80 em vermelho claro e uma linha vertical vermelha tracejada no mínimo de 11,80. Sobre a régua, quatro pontos: nova, 12,00, em azul; 1ª afiação, 11,92, e 2ª afiação, 11,84, em roxo; e 3ª afiação, 11,76, como círculo vermelho vazado e tracejado, com ponto de interrogação, dentro da faixa vermelha. Abaixo, a frase: a 3ª afiação daria 11,76; o sistema recusa e pede a baixa como sucata, com motivo. No painel de baixo, Custo de ferramenta por peça, acumulado, em reais, três barras horizontais a partir de zero: só a vida 1, R$ 420 dividido por 600 peças, R$ 0,70, em cinza; vidas 1 e 2, R$ 485 dividido por 1.140 peças, R$ 0,4254, em roxo; vidas 1, 2 e 3, R$ 550 dividido por 1.680 peças, R$ 0,3274, em roxo. No rodapé: fresa nova R$ 420, afiação R$ 65, vida de 600 peças nova e 540 reafiada, barras a partir de zero, e a nota de que preços, vidas e mínimo são inventados e as contas foram conferidas em Python.](./torno-ferramentas-reafiacao-custo.svg)

*Exemplo fictício: preços, vidas, medidas e mínimo inventados; quanto cada afiação tira e quanto a vida cai são escolhas da empresa fictícia, não dado de fabricante. Contas conferidas em Python. Ilustração original Torno, 2026.*

## Ponto de reposição

Para item comum, o ponto de reposição é consumo diário × prazo de entrega + estoque de segurança. Para ferramenta de corte, a diferença está no **consumo**: ele vem da vida, não do histórico de saídas.

- Consumo previsto = peças programadas na operação ÷ vida em peças por unidade de ferramenta.
- Quando a programação muda (outra peça, outra máquina, outro material), o consumo previsto muda junto.
- O histórico real (baixas por motivo) corrige o previsto: se metade das baixas é quebra, a vida real é menor que a padrão.

Decisões que precisam estar escritas, porque mudam o número:

- **O que conta no saldo.** Só novas? Reafiadas também? Meia-vida? Ferramenta em afiação, que volta em dez dias?
- **Onde conta.** Almoxarifado e armários juntos ou por local, com transferência entre eles?
- **Quem recebe o aviso.** Compras recebe sugestão ou o pedido é gerado? Quem aprova?
- **Item crítico.** Ferramenta especial com prazo longo, sem substituta, precisa de regra própria.

A sugestão de compra segue o fluxo de [requisição e pedido de compra](https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/). Se a fábrica já usa cartões de reposição, o mesmo raciocínio está em [kanban de produção](https://tornostudio.com/blog/kanban-producao-cartoes-reposicao-sistema-aceite/).

**Falta de ferramenta é parada.** Quando a máquina para por falta de ferramenta, essa parada precisa ter causa própria no registro de paradas, para que apareça nas perdas da máquina. As definições de parada e perda estão em [OEE no sistema](https://tornostudio.com/blog/oee-sistema-calculo-definicoes-aceite/).

## Permissões

Como recomendação da Torno:

| Ação | Operador | Líder de produção | Ferramentaria e preset | Engenharia de processos | Almoxarifado | Compras | Custos |
|---|---|---|---|---|---|---|---|
| Retirar com devolução da usada | Sim | Sim | Sim | Não | Sim | Não | Não |
| Retirar sem devolução (com motivo) | Não | Sim | Sim | Não | Não | Não | Não |
| Registrar motivo da troca | Sim | Sim | Sim | Vê | Não | Não | Vê |
| Aprovar sobrevida | Não | Dentro do limite | Não | Sim | Não | Não | Vê |
| Enviar para afiação e receber com medida | Não | Não | Sim | Vê | Apoia | Vê | Não |
| Baixar como sucata | Não | Não | Sim | Vê | Não | Não | Vê |
| Mudar vida padrão, limite de afiação e motivos | Não | Não | Opina | Sim | Não | Não | Vê |
| Mudar ponto de reposição | Não | Não | Opina | Opina | Propõe | Sim | Vê |
| Mudar custo padrão | Não | Não | Não | Opina | Não | Opina | Sim |
| Ajustar saldo por contagem | Não | Não | Propõe | Não | Propõe | Não | Aprova |

A matriz geral de perfis está em [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Trilha

A trilha responde: quem retirou cada ferramenta, quando, de que armário, para que máquina e ordem; o que foi devolvido em troca, com motivo e contador; cada sobrevida, com quem aprovou e quanto; cada envio e retorno de afiação, com a medida; cada medição de presetting e o valor enviado à máquina; cada baixa como sucata, com motivo; cada mudança na vida padrão, no limite de afiação, no ponto de reposição e no custo padrão, com vigência; e cada ajuste de saldo por contagem. O conteúdo de um bom registro está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## Integrações

- **Máquina.** Contador de peças, de chamadas da ferramenta ou de tempo em corte, com regra de quem é dono do número e do zeramento na troca.
- **Apontamento de produção.** Peças boas e refugadas por ordem e operação, para contar a vida e dividir o custo.
- **Armário automático, se houver.** Retirada com o mesmo cadastro, a mesma máquina e a mesma ordem; saldo do armário igual ao do sistema.
- **Presetter, se houver.** Medida enviada ao sistema com a montagem e a série; valor enviado à máquina guardado.
- **Fornecedor de afiação.** Remessa e retorno com quantidades, medidas e custo.
- **Compras e estoque.** Sugestão de compra, recebimento e custo de aquisição pelo mesmo item.
- **Custos.** Consumo por operação, ordem e período, com a regra de corte do período.

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| Série ou quantidade, por família | Engenharia de processos com ferramentaria | Aceita os dois controles pelo cadastro | Fresa por série e pastilha por lote no mesmo dia |
| Vida padrão e unidade, por operação | Engenharia de processos | Guarda com vigência e autor | Troca de vida não reescreve o passado |
| Motivos de troca e de sucata | Engenharia, com qualidade | Lista fechada, motivo obrigatório | Baixa sem motivo recusada |
| Limite de sobrevida | Engenharia de processos | Aprovação acima do limite | Sobrevida sem aprovação recusada |
| Limite de afiação | Engenharia de processos com ferramentaria | Recusa afiação que passa do limite | Fresa no mínimo não vai para afiação |
| Retirada sem devolução | Produção | Só com motivo e aviso | Exceção aparece no relatório |
| Ponto de reposição e saldo que conta | Compras com almoxarifado | Calcula e sugere | Retirada que atinge o ponto gera sugestão |
| Custo padrão e regra de corte do período | Custos | Custo por peça padrão e real | Real × padrão por motivo |
| Dono do contador | Engenharia com TI | Uma fonte por operação | Divergência máquina × apontamento aparece |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Usinagem Exemplo Ltda. fabrica eixos e componentes usinados em Joinville (SC) e tem cerca de 300 pessoas. Empresa, pessoas, máquinas, itens, preços e números são inventados; as contas foram conferidas em Python.

Pessoas: **Sílvia T.**, engenharia de processos; **Marcos L.**, ferramentaria e preset; **Edson R.**, operador; **Paula N.**, compras; **Tiago F.**, custos.

Regras da empresa fictícia (escolhas do exemplo, não referência técnica):

- O eixo EX-30 é torneado nas máquinas TC-02 e TC-05 com a pastilha **PAS-080**, de 4 arestas, a R$ 60,00, no porta-ferramenta **PH-080**, a R$ 900,00. Vida padrão de **120 peças por aresta**. A PAS-080 é controlada por lote; o PH-080, por série.
- A fresa de topo **FR-12**, de metal duro, nova a R$ 420,00, é usada no centro de usinagem CU-03, controlada por série. Vida padrão de **600 peças** nova e **540** reafiada. Afiação externa a R$ 65,00; cada afiação tira cerca de 0,08 mm do diâmetro; o diâmetro mínimo é **11,80 mm**.
- Sobrevida de até 10% da vida da aresta com aprovação do líder; acima disso, de Sílvia.
- Custo real do mês = ferramentas baixadas no mês × preço, mais afiações feitas no mês. A ferramenta que está na máquina em 30/11 entra no mês em que é baixada.
- Ponto de reposição da PAS-080 conta só pastilhas novas no almoxarifado e nos armários.

### O custo padrão

Pastilha: R$ 60,00 ÷ (4 × 120) = **R$ 0,125 por peça**. Porta-ferramenta, com vida estimada por Tiago em 20.000 peças: R$ 900,00 ÷ 20.000 = **R$ 0,045**. Custo padrão de ferramenta da operação de torneamento do EX-30: **R$ 0,17 por peça**.

Fresa FR-12: nova, 600 peças; duas afiações (12,00 → 11,92 → 11,84 mm), cada uma com 540 peças; a terceira daria 11,76 mm, abaixo do mínimo. Vida total: 600 + 540 + 540 = **1.680 peças**. Custo: R$ 420 + 2 × R$ 65 = R$ 550, ou **R$ 0,3274 por peça**. Sem reafiar, seria R$ 420 ÷ 600 = **R$ 0,70**.

### Novembro: real contra padrão

Novembro de 2026 teve **19 dias úteis** (feriados na segunda 02/11 e na sexta 20/11; o dia 15/11 caiu num domingo). As duas máquinas fizeram 960 EX-30 por dia útil: **18.240 peças**.

Padrão: 18.240 ÷ 480 peças por pastilha = **38 pastilhas**, R$ 2.280,00, R$ 0,125 por peça. O sistema registra **41 pastilhas baixadas** no mês, **R$ 2.460,00**, ou **R$ 0,1349 por peça**, **+7,9%** sobre o padrão. Pelo motivo de sucata, 3 das baixas são quebras com arestas não usadas. A diferença de 3 pastilhas, R$ 180,00, tem motivo registrado, e Sílvia decide se é um problema da máquina, do lote ou do padrão.

### O ponto de reposição

Consumo previsto: 960 ÷ 480 = **2 pastilhas por dia útil**. Prazo do fornecedor: 10 dias úteis. Estoque de segurança, decidido por Paula: 10 pastilhas. Ponto de reposição: 2 × 10 + 10 = **30 pastilhas**. Lote de compra sugerido, também decidido por Paula: 50 pastilhas.

Na terça 24/11, às 14:12, Edson retira uma PAS-080 no armário da célula 2 e devolve a usada: 4 arestas usadas, 118 peças na última pelo contador da TC-02, motivo fim de vida. O saldo de novas passa de 31 (24 no almoxarifado e 7 no armário) para **30**, e a sugestão de 50 unidades vai para Paula.

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Custo padrão da operação de torneamento do EX-30 | R$ 0,125 da pastilha + R$ 0,045 do porta-ferramenta = R$ 0,17 por peça | Relatório de custo padrão |
| Custo padrão da FR-12 | 1.680 peças, R$ 550, R$ 0,3274 por peça | Relatório de custo padrão |
| Novembro: real × padrão da PAS-080 | 41 contra 38 pastilhas; R$ 0,1349 contra R$ 0,125; +7,9%; 3 baixas por quebra | Relatório de consumo por motivo |
| Retirada com troca em 24/11 | Usada devolvida com máquina, ordem, contador e motivo; saldo de 31 para 30 | Registro da retirada |
| Saldo atinge 30 | Sugestão de compra de 50 enviada a Compras | Sugestão de compra |
| Simulação: retirar sem devolver, como operador | Recusado; pelo líder, só com motivo | Tela e trilha |
| Simulação: quebra na TC-05 com 40 peças na aresta | Pede a ordem e a peça; avisa Marcos; pastilha vai para sucata com motivo quebra | Registro e aviso |
| Sobrevida de 10 peças pedida pelo líder | Aprovada pelo líder, dentro de 10%; aparece como sobrevida no relatório | Trilha e relatório de vida |
| Simulação: sobrevida de 30 peças pelo líder | Recusada; só com aprovação de Sílvia | Tela e trilha |
| FR-12-0007 volta da 1ª afiação | Liberação só com diâmetro medido (11,92); vida 540 aplicada | Registro de afiação e presetting |
| Simulação: mandar a FR-12-0007 para a 3ª afiação | Recusado: 11,84 − 0,08 = 11,76, abaixo de 11,80; pede baixa com motivo limite de afiação | Tela e trilha |
| Simulação: mudar a vida padrão da PAS-080 de 120 para 100 em 01/12 | Novembro continua calculado com 120; dezembro com 100; mudança com autor e motivo | Histórico da vida padrão |
| Contagem do armário da célula 2 | Novas, meia-vida e bloqueadas contadas em separado; montadas nas máquinas conferidas à parte | Relatório de contagem |

*Fim do exemplo fictício. Empresa, pessoas, máquinas, itens, lotes, ordens, preços, vidas, limites e datas são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo não são referência técnica, recomendação de ferramenta nem comportamento padrão de ERP, armário ou software de gestão de ferramentas.*

Antes de aceitar, pegue um mês fechado e tente responder com o sistema: onde estava cada ferramenta reafiável no último dia do mês; quantas pastilhas de um item foram baixadas e por quê; quanto custou de ferramenta cada peça de uma operação, padrão e real; quantas vezes uma fresa específica foi afiada e com que diâmetro voltou; que sobrevidas foram concedidas e por quem; e quando o saldo do item mais crítico atingiu o ponto de reposição. As perguntas sem resposta são os requisitos. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é controle de ferramentas de corte?

É o registro de onde está cada ferramenta (almoxarifado, armário, máquina, afiação, sucata), quanto de vida ela tem, quantas vezes ainda pode ser reafiada, por que foi trocada e quanto custou por peça produzida. Diferente do estoque comum, ele precisa acompanhar a ferramenta enquanto ela se gasta na máquina, e não só quando sai da prateleira.

### Como calcular a vida útil de uma ferramenta de corte no sistema?

O sistema não calcula a vida; ele guarda a vida padrão que a engenharia de processos definiu para cada operação, em peças, minutos ou metros, e conta o que a ferramenta já produziu pelo apontamento ou pelo contador da máquina. A vida padrão vem de um critério de fim de vida (o desgaste de flanco é o mais usado, segundo material acadêmico), do fabricante e do histórico. Comparar a vida padrão com a vida real, por motivo de troca, mostra se o padrão está certo.

### Como calcular o custo de ferramenta por peça?

Para pastilha intercambiável: preço ÷ (número de arestas × vida por aresta). Para ferramenta reafiável: (preço da nova + custo das afiações) ÷ (soma das vidas da nova e das reafiadas). Para o porta-ferramenta, se a empresa incluir: preço ÷ vida estimada em peças. O custo real é o consumo do período (baixas e afiações) dividido pelas peças produzidas, com uma regra escrita de quando o consumo entra no período.

### Quantas vezes uma ferramenta pode ser reafiada?

Depende da ferramenta, da operação e da peça; não há um número geral. O limite costuma ser um número máximo de afiações ou uma medida mínima (diâmetro ou comprimento), definido pela engenharia de processos com a ferramentaria e o fabricante. O sistema precisa guardar esse limite, registrar a medida em cada retorno e recusar a afiação que passaria dele.

### O que é presetting de ferramentas?

É medir a ferramenta montada fora da máquina, antes de ela entrar em produção, e levar os valores (comprimento, raio ou diâmetro) ao comando da máquina, por digitação, programa de corretores, rede ou etiqueta no porta-ferramenta. Para o sistema, importa guardar cada medição ligada à montagem e à ferramenta, com data e quem mediu, e medir de novo depois de cada afiação.

Para transformar o controle de hoje em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) a planilha ou o caderno da ferramentaria, a lista das ferramentas que mais se compram, um mês de retiradas e baixas e a última vez em que faltou ferramenta para uma máquina.

*Fontes consultadas em 8 de dezembro de 2026: páginas oficiais da ISO 3685:1993 e da ISO 13399-1:2006 e a prévia pública da ISO 3685 no ANSI Webstore (sumário); material de aula "Vida da ferramenta" do Laboratório de Usinagem da UFPR; Favaretto, Valle e Canciglieri Junior (Produto & Produção, 2009) e Paiva e coautores (Produto & Produção, 2025); página "Tool Wear Patterns" da Seco Tools; página "Tool Life Expectancy" da Haas Automation UK; reportagem de Kip Hanson na Cutting Tool Engineering (15/10/2017); documentação "Ferramentaria" do ERP Gestão Empresarial 5.10.4 da Senior. Não lidos: o texto integral da ISO 3685 e da série ISO 13399, catálogos de fabricantes de ferramentas e manuais de outros comandos de máquina.*
