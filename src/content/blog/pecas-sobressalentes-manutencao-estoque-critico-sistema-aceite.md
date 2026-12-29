---
content_id: torno-artigo-pt-20261229-sobressalentes-manutencao
intent_id: buyer-maintenance-spare-parts-critical-stock-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Controle de peças sobressalentes da manutenção: baixo giro, criticidade por equipamento, reserva, kit de parada, reparável, equivalente, validade, saída de emergência, obsolescência e critérios de aceite do sistema'
h1: 'Controle de peças sobressalentes: o que o sistema precisa saber e como testar'
seo_title: 'Controle de peças sobressalentes: como testar | Torno'
seo_description: 'Controle de peças sobressalentes: defina criticidade, reserva por ordem, reparo, validade e saída de emergência, com 14 testes para aceitar o sistema.'
summary: 'Roteiro de controle de peças sobressalentes para manutenção, almoxarifado, compras e TI: por que o consumo médio falha em item de baixo giro, criticidade pelo efeito da falta, dados por item, saldo disponível, reserva e kit de parada, reparo, equivalente, validade, saída sem ordem, obsolescência, exemplo fictício e 14 testes com resultado esperado.'
primary_question: 'O que o sistema precisa registrar para controlar peças sobressalentes da manutenção, e como testá-lo antes de aceitar?'
proposed_path: /blog/pecas-sobressalentes-manutencao-estoque-critico-sistema-aceite/
canonical_url: https://tornostudio.com/blog/pecas-sobressalentes-manutencao-estoque-critico-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: Manutenção, almoxarifado, compras e TI de indústrias com 200 pessoas ou mais.
buyer_stage: Especificação, contratação e aceite do controle de sobressalentes no CMMS, no ERP ou em sistema sob medida.
scope: 'Demanda de baixo giro; vínculo entre peça e equipamento; criticidade; dados por item; saldo físico, reservado e disponível; reserva e kit; reparável; equivalente; conservação; saída sem ordem e devolução; obsolescência; menção ao CPC 27; exemplo fictício; aceite; escolha da solução.'
not_scope: 'Plano preventivo e cálculo de MTBF e MTTR; MRP; kanban; vida e reafiação de ferramentas de corte; método de contagem; cotação e alçada de compra; parecer contábil ou de segurança; prazo de validade para peça real; comparação de software.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-29T11:23:28Z'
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
  - path: https://tornostudio.com/blog/manutencao-preventiva-sistema-mtbf-mttr-aceite/
    reason: 'Trata o plano, a ordem e os indicadores; aqui a peça que a ordem reserva, consome e devolve.'
  - path: https://tornostudio.com/blog/mrp-calculo-necessidade-materiais-sistema-aceite/
    reason: 'Trata a necessidade calculada pela estrutura do produto; aqui o consumo por falha.'
  - path: https://tornostudio.com/blog/kanban-producao-cartoes-reposicao-sistema-aceite/
    reason: 'Trata circuitos com consumo regular; aqui itens que passam meses sem saída.'
  - path: https://tornostudio.com/blog/controle-ferramentas-corte-ferramentaria-sistema-aceite/
    reason: 'Trata vida útil, troca e reafiação de ferramentas; aqui o conserto e a condenação de peças de máquina.'
  - path: https://tornostudio.com/blog/inventario-contagem-estoque-sistema-aceite/
    reason: 'Trata contagem, recontagem e ajuste; aqui os estados que a contagem precisa enxergar.'
  - path: https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/
    reason: 'Trata cotação, alçada e compra; aqui o evento que abre a requisição.'
  - path: https://tornostudio.com/blog/controle-patrimonial-ativo-imobilizado-sistema-aceite/
    reason: 'Trata o cadastro do imobilizado; aqui a classificação contábil do sobressalente.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar ocorrências do almoxarifado em regras e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'EN 13306:2017, 3.6: peça de seguro normalmente não é necessária durante a vida útil do item, mas a indisponibilidade causaria parada inaceitável.'
    reference: 'https://standards.iteh.ai/catalog/standards/cen/5af77559-ca38-483a-9310-823e8c517ee7/en-13306-2017'
    entity: 'CEN, EN 13306:2017, catálogo iTeh'
    source_date: '2017'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Só a amostra de catálogo. A leitura de que baixo giro não prova sobra é do artigo.'
  - classification: FATO
    claim: 'A suavização exponencial fica alta logo após uma demanda e baixa logo antes; estoques definidos a partir dela tendem a ficar altos demais na maior parte do tempo.'
    reference: 'https://www.bauer.uh.edu/gardner/docs/pdf/Forecasting%20intermittent%20demand%20R2%20%28JBR%29%203.pdf'
    entity: 'Syntetos, Babai e Gardner, manuscrito, Universidade de Houston'
    source_date: '2014-02-18'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Manuscrito; versão final não conferida. Trata de suavização exponencial, não de toda média.'
  - classification: FATO
    claim: 'O método de Croston não se atualiza em períodos longos sem demanda e lida mal com obsolescência.'
    reference: 'https://ideas.repec.org/a/eee/ejores/v214y2011i3p606-615.html'
    entity: 'Teunter, Syntetos e Babai, European Journal of Operational Research 214(3)'
    source_date: '2011'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Só o resumo foi lido.'
  - classification: FATO
    claim: 'Em 18 trabalhos sobre classificação de sobressalentes, custo da falta aparece em 15, prazo de reposição em 14 e preço em 13.'
    reference: 'https://re.public.polimi.it/bitstream/11311/854734/2/A%20review%20of%20multi-criteria%20classification%20of%20spare%20parts_11311-854734_Roda.pdf'
    entity: 'Roda, Macchi, Fumagalli e Viveros, Politecnico di Milano'
    source_date: '2014-01-27'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Contagem de literatura, não ordem de importância. Data do aceite do artigo.'
  - classification: FATO
    claim: 'NR-12: 12.11.2 manda registrar peças reparadas ou substituídas em livro, ficha ou sistema; 12.11.5 pede reparação ou substituição imediata, por peça original ou equivalente que garanta as mesmas características e condições seguras.'
    reference: 'https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/NR12atualizada2023.pdf'
    entity: 'Ministério do Trabalho e Emprego, NR-12'
    source_date: '2023'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Arquivo de 2023, parte final não lida; alteração posterior não confirmada na página oficial. A norma não define o fluxo de aprovação do equivalente.'
  - classification: FATO
    claim: 'CPC 27, item 8: sobressalentes são imobilizado quando a entidade espera usá-los por mais de um período ou quando só podem ser usados com itens do imobilizado; item 9 permite agregar itens individualmente insignificantes.'
    reference: 'https://conteudo.cvm.gov.br/export/sites/cvm/menu/regulados/normascontabeis/cpc/CPC_27_rev_14.pdf'
    entity: 'CVM, CPC 27, revisão 14'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Redação posterior à revisão 14 não confirmada. O item consultado não traz regra expressa para os demais casos. Classificação cabe ao contador.'
  - classification: FATO
    claim: 'SKF recomenda guardar rolamentos deitados, sem vibração, com umidade abaixo de 60% e na embalagem fechada até a montagem; relata embalagens abertas só para conferência.'
    reference: 'https://cdn.skfmediahub.skf.com/api/public/0901d196802de05a/pdf_preview_medium/0901d196802de05a_pdf_preview_medium.pdf'
    entity: 'SKF, Pulp & Paper Practices, volume 3, número 8'
    source_date: '2013-04'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Contexto de papel e celulose. A consequência para etiqueta e cadastro é recomendação do artigo.'
  - classification: FATO
    claim: 'NSK garante um ano para rolamento em embalagem individual, sob condições de armazenagem; até cinco anos deve ser possível em condição ótima.'
    reference: 'https://www.nsk.com/content/dam/nsk/eu/en_gb/documents/P_TI-0018_EN.pdf'
    entity: 'NSK Europe, TI/E/0018'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Só rolamentos NSK. Cinco anos não é garantia.'
  - classification: FATO
    claim: 'A ISO 2230:2026, terceira edição, substituiu a de 2002 na orientação de armazenagem de produtos de borracha.'
    reference: 'https://www.iso.org/standard/89162.html'
    entity: 'ISO'
    source_date: '2026-03-09'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Texto pago, não lido; os prazos da edição nova são desconhecidos.'
  - classification: FATO
    claim: 'Manual da ERIKS, baseado na ISO 2230, traz 7 anos mais extensão de 3 para borracha nitrílica.'
    reference: 'https://o-ring.info/en/o-ring/Technical%20Handbook/13%20-%20ERIKS%20nv%20-%20O-ring%20Technical%20handbook%20-%20Storage.pdf'
    entity: 'ERIKS, manual técnico de O-rings'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. A página não informa a edição da norma. Usado só para mostrar divergência, não como prazo vigente.'
  - classification: FATO
    claim: 'Parker traz 15 anos para nitrílica, com base na SAE ARP 5316, e conta desde o último dia do trimestre de cura; informa que a ARP não é obrigatória.'
    reference: 'https://www.parker.com/content/dam/Parker-com/Literature/Engineered-Polymer-Systems/Parker-EPS-Seal-Shelf-Life.pdf'
    entity: 'Parker, Engineered Polymer Systems'
    source_date: '2018-11-30'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Prática de origem aeroespacial. Não generalizar para outra vedação ou fabricante.'
  - classification: FATO
    claim: 'Material da Mobil recomenda girar manualmente, uma vez por mês, o rotor de motores armazenados.'
    reference: 'https://www.mobilindustrial.com.br/media/3037/cuidados-e-manutencao-de-motores-eletricos.pdf'
    entity: 'Mobil Industrial'
    source_date: '2015'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Fabricante de lubrificante. O manual do motor prevalece.'
  - classification: FATO
    claim: 'No Dynamics 365, a verificação de material da ordem calcula a disponibilidade; a página não afirma que ela reserva o item.'
    reference: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/work-orders/material-availability-check-work-orders'
    entity: 'Microsoft Learn'
    source_date: '2026-07-27'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Achado negativo restrito à página. Função não testada.'
  - classification: FATO
    claim: 'A documentação da IBM distingue reserva firme, ligada a um prazo, de reserva flexível, sem prazo.'
    reference: 'https://www.ibm.com/docs/SS8CCV/com.ibm.mbs.doc/inventor/c_inv_item_reservations.html'
    entity: 'IBM Docs, Maximo'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Versão do produto não informada. Função não testada.'
  - classification: FATO
    claim: 'IDCON: kit reúne peças, materiais e ferramentas da ordem; item devolvido deve ser certificado como utilizável.'
    reference: 'https://www.idcon.com/resource-library/materials-management/kitting-and-staging-parts/'
    entity: 'IDCON'
    source_date: '2023-11-14'
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que extrai e resume a página, em geral de cópia guardada; não lido na íntegra. Texto de consultoria, não norma.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Embalagens S.A., o MR-40, o MR-40B, a VED-12, a COR-08, as ordens, os saldos, os prazos, as classes e os testes são modelo editorial.'
    reference: 'Modelo editorial; contas conferidas em Python em 29/12/2026. Média: 6 falhas em 36 meses = 2 por ano; 2 ÷ 365 × 90 = 0,4932. Poisson acumulada: 61,07%, 91,19% e 98,61%. Disponível: 4 − 2 = 2. Total: 4 + 5 + 1 = 10; após uma condenação, 4 + 4 + 1 = 9. 12/01/2027 + 90 dias = 12/04/2027. Validade: 31/03/2023 + 5 anos = 31/03/2028; diferença até 11/01/2032 = 1.381 dias.'
    entity: Torno
    checked_at: '2026-12-29T11:23:28Z'
    limit: 'Não representam cliente, sistema entregue nem resultado real. Poisson supõe falhas independentes, unitárias e com taxa constante. O prazo da VED-12 não vale para peça real.'
---

*Leitura estimada: 12 minutos.*

**O controle de peças sobressalentes funciona quando o sistema responde a quatro perguntas: em qual máquina a peça serve, o que acontece se ela faltar, quantas estão boas e livres, e quem já reservou as outras.**

**Antes do aceite, peça três provas:** uma peça reservada que outra ordem não consegue levar, uma peça com defeito que volta à prateleira sem aumentar o disponível e uma retirada de madrugada, sem ordem, que vira pendência com responsável.

Este roteiro serve para manutenção, almoxarifado, compras e TI de indústrias com 200 pessoas ou mais. O que é sugestão minha aparece como "recomendo". A empresa e os números do exemplo são inventados.

## Por que o mínimo por consumo médio falha em item de baixo giro

A **Exemplo Embalagens S.A.** tem quatro esteiras, E-01 a E-04. Todas usam o motorredutor MR-40. Em 36 meses, seis unidades falharam: duas por ano, em média. O fornecedor entrega em 90 dias.

A conta usual dá:

```text
consumo no prazo = 2 ÷ 365 × 90 = 0,49 unidade
```

O sistema arredonda para 0 ou 1, e a decisão fica escondida no arredondamento. Supondo falhas independentes, uma por vez e com taxa constante (distribuição de Poisson), a chance de atravessar os 90 dias sem falta é:

| Unidades livres no início do prazo | Chance de cobrir os 90 dias |
|---|---|
| 0 | 61,1% |
| 1 | 91,2% |
| 2 | 98,6% |

![Exemplo fictício em forma de eletrocardiograma, intitulado 36 meses, seis picos: a média não mostra o ritmo. Uma linha reta de janeiro de 2024 a dezembro de 2026 tem seis picos de uma unidade: março e abril de 2024, fevereiro, outubro e novembro de 2025 e novembro de 2026. Os outros 30 meses ficam em zero. Consumo médio em 90 dias: 0,49 unidade. Abaixo, a chance de cobrir os 90 dias de entrega: com 0 unidade livre, 61,1%; com 1, 91,2%; com 2, 98,6%.](./torno-sobressalentes-eletrocardiograma.svg)

*Exemplo fictício: o consumo vem em picos, e a empresa precisa escolher o risco. Ilustração original Torno Studio, 2026.*

A tabela vale só para essas hipóteses: troca em par ou falha em série muda o resultado.

Outras fórmulas também pedem cuidado. A suavização exponencial fica [alta logo após uma demanda e baixa logo antes](https://www.bauer.uh.edu/gardner/docs/pdf/Forecasting%20intermittent%20demand%20R2%20%28JBR%29%203.pdf), segundo pesquisadores da área. O método de Croston, criado para demanda intermitente, [não se atualiza em longos períodos sem consumo](https://ideas.repec.org/a/eee/ejores/v214y2011i3p606-615.html).

Recomendo separar duas demandas. A troca programada tem data e quantidade: reserve. A falha é incerta: decida quanto risco aceita e registre quem decidiu. Na empresa do exemplo, manutenção e compras aceitaram 91,2%. A regra ficou assim: **quando o disponível, somado às compras em aberto, chegar a 1 ou menos, comprar o que falta para voltar a 2.**

O cálculo de materiais da produção segue outra lógica, tratada em [MRP no sistema](https://tornostudio.com/blog/mrp-calculo-necessidade-materiais-sistema-aceite/). E um item que passa meses parado não sustenta um [circuito de cartões kanban](https://tornostudio.com/blog/kanban-producao-cartoes-reposicao-sistema-aceite/).

## Criticidade: o efeito da falta naquela máquina

Uma vedação barata pode parar a fábrica. Por isso, recomendo classificar a peça **em cada equipamento**, a partir do que acontece quando ela falta.

| Aplicação do MR-40 | Efeito da falta | Alternativa | Classe |
|---|---|---|---|
| E-01, saída única da fábrica | Para a expedição | Nenhuma | Vital |
| E-02 e E-03, paralelas | Reduz o ritmo pela metade | A outra esteira | Essencial |
| E-04, retorno de paletes | Atrasa a arrumação | Empilhadeira | Desejável |

A política de estoque do item segue a aplicação mais exigente, que aqui é a E-01.

O preço ajuda a decidir quem aprova a compra, mas diz pouco sobre a parada. Numa [revisão do Politecnico di Milano](https://re.public.polimi.it/bitstream/11311/854734/2/A%20review%20of%20multi-criteria%20classification%20of%20spare%20parts_11311-854734_Roda.pdf), o custo da falta aparece como critério em 15 de 18 trabalhos, o prazo de reposição em 14 e o preço em 13.

Há também a peça de seguro. A [EN 13306](https://standards.iteh.ai/catalog/standards/cen/5af77559-ca38-483a-9310-823e8c517ee7/en-13306-2017) a descreve como a que normalmente não será necessária na vida útil do equipamento, mas cuja falta causaria uma parada inaceitável. Pode ficar anos sem sair e ainda cumprir sua função.

## Os dados que cada peça precisa ter

A lista é recomendação minha:

| Grupo | Campos |
|---|---|
| Identificação | Código, descrição padronizada, fabricante, referência, desenho e revisão, foto |
| Aplicação | Equipamento, posição, quantidade instalada, período de validade do vínculo |
| Criticidade | Efeito da falta, alternativa, classe, quem classificou, data de revisão |
| Reposição | Ponto, quantidade, prazo cadastrado, prazo das últimas entregas |
| Controle | Por quantidade, lote ou número de série; reparável ou descartável |
| Conservação | Prazo, data que inicia a contagem, fonte do prazo, inspeção periódica |
| Contábil | Classificação definida pelo contador |

O vínculo funciona nos dois sentidos, da máquina para as peças e o inverso. Quando a E-04 for desativada, o sistema lista o que era exclusivo dela e preserva o que as outras ainda usam.

Compare também o prazo cadastrado com o realizado. Se o cadastro diz 90 dias e as últimas entregas levaram 120, recomendo um alerta. A troca do parâmetro depende de aprovação.

## Saldo físico, reservado e disponível

Em 11/01/2027, o MR-40 está assim:

![Exemplo fictício de uma gaveta de almoxarifado vista de cima, intitulada Cinco na gaveta, duas livres. A gaveta do motorredutor MR-40, em 11/01/2027, tem seis nichos. Dois nichos têm peças boas com etiqueta da ordem OM-7001, reservadas. Dois têm peças boas e livres. Um tem peça com defeito, aguardando envio ao reparo. O último está vazio, com a ficha: 1 unidade em reparo, no fornecedor. Contas na borda: físico 5; boas 4; reservadas 2; disponível 4 − 2 = 2.](./torno-sobressalentes-gaveta.svg)

*Exemplo fictício: o saldo físico responde quantas existem, e o disponível, quantas posso usar. Ilustração original Torno Studio, 2026.*

- **Físico: 5.** Tudo que está no almoxarifado.
- **Boas: 4.** Uma das cinco tem defeito.
- **Reservadas: 2.** São da parada programada, ordem de manutenção OM-7001.
- **Disponível: 4 − 2 = 2.**

Há ainda uma unidade em reparo no fornecedor. Ela pertence à empresa, mas fica fora do físico e do disponível. Peça bloqueada ou vencida também não entra no disponível.

A [contagem de estoque](https://tornostudio.com/blog/inventario-contagem-estoque-sistema-aceite/) confere o físico. Quem conta precisa enxergar o estado, ou a peça com defeito será contada como boa.

## Reserva pela ordem e kit de parada

A [ordem de manutenção](https://tornostudio.com/blog/manutencao-preventiva-sistema-mtbf-mttr-aceite/) informa equipamento, serviço e data. A reserva acrescenta peça, quantidade e data de uso. Se a ordem for adiada, a reserva muda de data. Se for cancelada, a peça volta a ficar livre.

**Pergunte ao fornecedor se verificar é reservar.** A documentação do [Dynamics 365](https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/work-orders/material-availability-check-work-orders) descreve uma verificação de material para a ordem e não diz que ela reserva o item. A [documentação da IBM](https://www.ibm.com/docs/SS8CCV/com.ibm.mbs.doc/inventor/c_inv_item_reservations.html) distingue a reserva firme, com prazo, da flexível, sem prazo.

O kit reúne [peças, materiais e ferramentas da ordem](https://www.idcon.com/resource-library/materials-management/kitting-and-staging-parts/). A parada de 20/02 tem um kit de 12 itens. Em 11/01, 11 estão separados e falta a correia COR-08, prevista para 16/02. O sistema deve mostrar "incompleto", o item que falta e a data prevista.

Recomendo que só pessoa autorizada tire peça de um kit, com motivo e aviso.

## Peça reparável: em uso, em reparo, disponível ou condenada

O reparável tem um ciclo próprio. A [reafiação de ferramentas de corte](https://tornostudio.com/blog/controle-ferramentas-corte-ferramentaria-sistema-aceite/) mede vida restante e perda de dimensão. Aqui, a pergunta é se o conserto devolveu a função e quem atestou.

Recomendo controlar cada unidade por número de série, com estes estados:

| Estado | Conta como disponível? | O que muda o estado |
|---|---|---|
| Disponível | Sim, se não houver reserva | Reserva ou retirada |
| Em uso | Não | Troca na máquina |
| Com defeito, aguardando envio | Não | Remessa ao reparo |
| Em reparo | Não | Laudo aprovado ou reprovado |
| Em inspeção, após devolução | Não | Aprovação ou reprovação |
| Condenada | Não; sai do saldo | Baixa aprovada, com motivo |

Guarde o prazo de reparo e o de compra. Decida se uma peça em reparo adia a compra. No exemplo, ela só conta quando volta aprovada.

![Exemplo fictício em forma de rotatória vista de cima, intitulada A peça reparável circula até ser condenada. No sentido das setas, quatro paradas mostram a posição do MR-40 em 05/02/2027: boas no almoxarifado, 4, sendo 2 reservadas; em uso nas esteiras, 4; com defeito, aguardando envio, 0; em reparo no fornecedor, 1. Entre o reparo e o almoxarifado há uma cancela: só passa com laudo aprovado. Uma via de saída, depois do reparo, leva a condenado, 1. No centro: 4 + 4 + 0 + 1 = 9 em circulação; eram 10 antes da condenação.](./torno-sobressalentes-rotatoria.svg)

*Exemplo fictício: a unidade condenada sai do circuito e obriga a rever a reposição. Ilustração original Torno Studio, 2026.*

## Equivalente aprovado e peça de segurança

"Serve igual" precisa virar registro. O equivalente deve ter aprovador, data, equipamentos em que vale, sentido da troca e restrições. A peça B pode substituir a A sem que o contrário seja verdadeiro.

No exemplo, a engenharia aprovou o MR-40B só para a E-04. Para a E-01, o sistema recusa e mostra o motivo.

Na segurança de máquinas, há regra pública. A [NR-12](https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/NR12atualizada2023.pdf), item 12.11.5, pede reparo ou substituição imediata quando o defeito compromete a segurança. A peça pode ser original ou equivalente, desde que mantenha as mesmas características e condições seguras de uso. O item 12.11.2 inclui as peças reparadas ou substituídas no registro de manutenção.

A norma não descreve o fluxo de aprovação no sistema. Recomendo marcar essas peças e exigir aprovação técnica prévia, com a segurança do trabalho.

## Conservação e validade: guarde o prazo e a fonte

O prazo depende de material, fabricante, embalagem e ambiente. Três exemplos mostram por que uma constante única não serve:

- **Rolamento:** a [NSK](https://www.nsk.com/content/dam/nsk/eu/en_gb/documents/P_TI-0018_EN.pdf) garante um ano em embalagem individual, sob condições definidas, e diz que até cinco anos devem ser possíveis em condição ótima. A [SKF](https://cdn.skfmediahub.skf.com/api/public/0901d196802de05a/pdf_preview_medium/0901d196802de05a_pdf_preview_medium.pdf) recomenda guardar deitado, sem vibração, com umidade abaixo de 60% e na embalagem fechada até a montagem.
- **Vedação de borracha nitrílica:** um [manual da ERIKS](https://o-ring.info/en/o-ring/Technical%20Handbook/13%20-%20ERIKS%20nv%20-%20O-ring%20Technical%20handbook%20-%20Storage.pdf) traz sete anos, com extensão de três. A [Parker](https://www.parker.com/content/dam/Parker-com/Literature/Engineered-Polymer-Systems/Parker-EPS-Seal-Shelf-Life.pdf) traz 15 anos, com base em outra referência. A [ISO 2230 ganhou edição nova em março de 2026](https://www.iso.org/standard/89162.html), e não li os prazos dela.
- **Motor elétrico:** um [material da Mobil](https://www.mobilindustrial.com.br/media/3037/cuidados-e-manutencao-de-motores-eletricos.pdf) recomenda girar o rotor à mão uma vez por mês. O manual do motor prevalece.

A Parker conta o prazo desde o último dia do trimestre de cura da borracha. Suponha que a VED-12 use essa regra e um prazo inventado de cinco anos. Curada em 15/02/2023 e recebida em 11/01/2027, ela vence em **31/03/2028**. Contar do recebimento daria 11/01/2032, um erro de 1.381 dias.

A SKF relata que embalagens são abertas só para conferir a peça. Recomendo etiqueta externa legível e foto no cadastro.

## Saída de emergência sem ordem e devolução

Às 02h10 de 12/01, o motorredutor da E-01 quebra. Não há ordem aberta. Se o sistema bloquear, alguém pode levar a peça sem registrar.

Recomendo permitir a saída com pessoa, equipamento, motivo e prazo para regularizar. O saldo baixa na hora. A pendência fica aberta até ser ligada a uma ordem.

Na devolução, a consultoria [IDCON](https://www.idcon.com/resource-library/materials-management/kitting-and-staging-parts/) orienta certificar que a peça devolvida ainda pode ser usada. Recomendo que ela entre como "em inspeção", ligada à ordem de origem. Se o mecânico mantém peças no carrinho, trate o carrinho como um local com responsável. Levar para lá é transferência; consumo ocorre quando a peça é instalada.

## O exemplo completo, movimento por movimento

| Data | Evento | Físico | Boas | Reservadas | Disponível | Fora, em reparo |
|---|---|---|---|---|---|---|
| 11/01 | Posição inicial | 5 | 4 | 2 | 2 | 1 |
| 12/01, 02h10 | Saída sem ordem para a E-01 | 4 | 3 | 2 | 1 | 1 |
| 12/01, 08h30 | Peça quebrada entra; saída ligada à OM-7015 | 5 | 3 | 2 | 1 | 1 |
| 25/01 | Reparo volta aprovado | 6 | 4 | 2 | 2 | 0 |
| 26/01 | Duas com defeito vão ao reparo | 4 | 4 | 2 | 2 | 2 |
| 05/02 | Laudo condena uma das duas | 4 | 4 | 2 | 2 | 1 |
| 20/02 | Parada: saem 2, usa 1, volta 1 para inspeção; entra a peça retirada | 4 | 2 | 0 | 2 | 1 |
| 22/02 | Inspeção aprova a devolvida | 4 | 3 | 0 | 3 | 1 |

A saída de 12/01 levou o disponível a 1. O sistema abriu **uma** requisição, RC-310, de uma unidade. Com ela em aberto, a soma volta a 2 e a regra não dispara de novo. Com 90 dias de prazo, a chegada prevista é 12/04/2027. A sequência está em [requisição e pedido de compra](https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/).

Em 25/01, o disponível voltou a 2, com a RC-310 ainda aberta. O sistema deve avisar compras. Uma pessoa decide; a condenação de 05/02 favorece manter.

No início eram 4 instaladas + 5 no almoxarifado + 1 em reparo = **10**. No fim são 4 + 4 + 1 = **9**. A diferença é a unidade condenada.

## Item parado e obsolescência

"Sem giro há 36 meses" deve abrir uma revisão, nunca uma baixa automática.

Recomendo quatro perguntas: o equipamento ainda existe? O fabricante ainda fornece? A peça está em condição de uso? Existe equivalente aprovado? A resposta leva a manter, transferir, vender ou descartar, com aprovador e motivo.

Se o fabricante anunciar o fim da linha, a peça sem giro pode pedir uma última compra.

## Sobressalente é estoque ou imobilizado?

Pelo [CPC 27, item 8](https://conteudo.cvm.gov.br/export/sites/cvm/menu/regulados/normascontabeis/cpc/CPC_27_rev_14.pdf), sobressalentes são imobilizado quando a empresa espera usá-los por mais de um período, ou quando só podem ser usados com itens do imobilizado. O item 9 admite agregar itens individualmente insignificantes, com julgamento. Quem classifica é o contador. O sistema guarda a classificação, a data e o responsável, e a liga ao [controle patrimonial](https://tornostudio.com/blog/controle-patrimonial-ativo-imobilizado-sistema-aceite/) quando for o caso.

## Critérios de aceite do controle de peças sobressalentes

Rode em homologação, com o método de [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/). Cada caso parte da posição do exemplo na data indicada.

| Nº | Entrada | Resultado esperado |
|---|---|---|
| 1 | Carga de 11/01 | Físico 5, boas 4, reservadas 2, disponível 2, em reparo 1 |
| 2 | 11/01: outra ordem pede 3 | Oferece 2 e registra falta de 1; a reserva da OM-7001 fica intacta |
| 3 | 12/01, 02h10: retirada sem ordem | Físico 4, disponível 1; pendência com pessoa, máquina e prazo; uma requisição de 1 |
| 4 | A mesma baixa enviada duas vezes pela integração | Uma baixa e uma requisição |
| 5 | 12/01, 08h30: duas ordens pedem ao mesmo tempo a última livre | Uma reserva vale; a outra recebe aviso de falta. Disponível 0 mais a RC-310 dá 1: abre mais uma requisição de 1 |
| 6 | 12/01, 08h30: peça quebrada entra | Físico sobe de 4 para 5; disponível continua 1 |
| 7 | 05/02: laudo condena uma unidade | Em reparo cai de 2 para 1; disponível continua 2; alerta para rever a reposição |
| 8 | MR-40B pedido para E-01 e para E-04 | Recusado na E-01; aceito na E-04 |
| 9 | VED-12 curada em 15/02/2023, recebida em 11/01/2027 | Vence em 31/03/2028, com a fonte do prazo visível |
| 10 | Kit com 11 de 12 itens | "Incompleto"; mostra COR-08 e 16/02 |
| 11 | 20/02: saem 2, usa 1, devolve 1 | Consumo de 1 na OM-7001; disponível 2 até a inspeção e 3 depois |
| 12 | 11/01: OM-7001 cancelada | Reservadas 0, disponível 4, histórico preservado |
| 13 | Item vital sem consumo há 36 meses | Revisão técnica aberta; saldo e ponto não mudam |
| 14 | E-04 desativada | Lista as peças exclusivas; MR-40 continua ativo para E-01 a E-03 |

**Recomendo reprovar o aceite** se uma peça com defeito aparecer como disponível, se uma ordem levar a reserva de outra sem autorização ou se a retirada noturna sumir sem cobrança.

## O que perguntar ao fornecedor

1. A criticidade fica no item ou no par peça e equipamento?
2. A reserva reduz o disponível na hora? Quem pode desfazê-la?
3. Como o sistema separa boa, com defeito, em inspeção e em reparo?
4. O equivalente pode valer para uma só máquina e num só sentido?
5. O prazo conta da cura, da fabricação ou do recebimento? Isso muda por item?
6. A retirada funciona sem rede e sem ordem?
7. Quem é dono do saldo, o ERP ou o sistema de manutenção? O que ocorre se a integração cair?
8. Como exporto vínculos, séries e histórico se eu trocar de sistema?

## Planilha, módulo ou sob medida

**Planilha** pode bastar para um almoxarifado, com poucos itens e uma pessoa responsável. Reservas simultâneas e retirada noturna são o limite dela.

**Módulo do CMMS** (sistema de manutenção) **ou do ERP** é por onde recomendo começar em empresas desse porte. Rode os 14 testes antes de procurar outra solução.

**Sob medida** faz sentido para uma lacuna delimitada: retirada por celular, regra de equivalente ou ligação entre ERP e CMMS. Não recomendo contratar se o módulo atual passa nos testes, se o cadastro ainda não diz onde cada peça serve ou se ninguém responde pelo saldo.

## Próximo passo

Escolha dez peças: três vitais, três reparáveis, duas com validade e duas sem giro. Para cada uma, responda onde serve, o que acontece se faltar e quantas estão livres. Resposta que faltar vira requisito. A [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar essa lista em regras, integrações e testes de aceite.

*Fontes conferidas em 29 de dezembro de 2026 com ferramenta que extrai e resume a página, em geral de cópias guardadas. Da EN 13306, da ISO 2230 e do artigo sobre o método de Croston, vi só catálogo ou resumo. Não confirmei se houve alteração posterior na NR-12 e no CPC 27. Não testei os softwares citados. Confira os textos em vigor e os manuais das suas peças antes de decidir.*
