---
content_id: torno-artigo-pt-20261231-plano-lubrificacao
intent_id: buyer-industrial-lubrication-plan-routes-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Plano de lubrificação industrial: cadastro por ponto, quantidade de graxa, calibração da pistola, intervalo, rota com ponto não executado, troca de graxa, óleo, registros e critérios de aceite do sistema'
h1: 'Plano de lubrificação industrial: o que o sistema precisa calcular, recusar e registrar'
seo_title: 'Plano de lubrificação industrial: cálculo e aceite | Torno'
seo_description: 'Plano de lubrificação industrial: calcule graxa, bombadas e intervalo por ponto, trate o ponto pulado na rota e teste o software antes de aceitar.'
summary: 'Roteiro para manutenção, engenharia e TI que vão especificar ou aceitar o controle da lubrificação: cadastro por ponto, gramas pela via de entrada, bombadas pela pistola pesada, intervalo com método e fatores visíveis, rota encerrada com pendência, consumo, troca de graxa, limite de viscosidade, recusas, registros, exemplo fictício e 14 testes com resultado esperado.'
primary_question: 'O que um plano de lubrificação industrial precisa calcular, recusar e registrar por ponto, e como testar o sistema antes de aceitar?'
proposed_path: /blog/plano-lubrificacao-industrial-rotas-pontos-sistema-aceite/
canonical_url: https://tornostudio.com/blog/plano-lubrificacao-industrial-rotas-pontos-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: 'Manutenção, engenharia, almoxarifado e TI de indústrias que controlam lubrificação em planilha ou vão contratar um sistema.'
buyer_stage: 'Especificação, contratação e aceite de planilha controlada, módulo de manutenção, software de lubrificação ou desenvolvimento sob medida.'
scope: 'Cadastro por ponto; quantidade de graxa de reposição; via de entrada; bombadas e calibração da pistola; intervalo por horímetro e calendário; fatores de temperatura e de eixo vertical; rota e ponto não executado; consumo; troca de graxa; limite de viscosidade do óleo; recusas; registros; exemplo fictício; aceite; escolha da solução.'
not_scope: 'Recomendação de lubrificante, quantidade ou intervalo para máquina real; enchimento inicial de rolamento; matriz de compatibilidade entre graxas; procedimento de segurança ou parecer sobre a NR-12; programa completo de análise de óleo; política geral de preventiva, MTBF e MTTR; estoque de peças; comparação ou ranking de software; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-31T15:16:00Z'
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
    reason: 'Trata gatilho, janela, reprogramação e ordens da preventiva; aqui o cálculo e a baixa de cada ponto de lubrificação.'
  - path: https://tornostudio.com/blog/pecas-sobressalentes-manutencao-estoque-critico-sistema-aceite/
    reason: 'Trata reserva, equivalente e saída de estoque; aqui só a comparação entre graxa requisitada e pontos executados.'
  - path: https://tornostudio.com/blog/fds-fispq-produtos-quimicos-gestao-sistema-aceite/
    reason: 'Trata a ficha de segurança vigente; aqui o lubrificante novo que precisa dela antes do uso.'
  - path: https://tornostudio.com/blog/bloqueio-etiquetagem-loto-procedimentos-sistema-aceite/
    reason: 'Trata procedimento e liberação do bloqueio; aqui o ponto que exige máquina parada e aponta para essa liberação.'
  - path: https://tornostudio.com/blog/gestao-residuos-mtr-sinir-cdf-sistema-aceite/
    reason: 'Trata MTR e CDF dos resíduos industriais; aqui só a menção ao destino do óleo usado, que aquele artigo exclui.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar as regras da lubrificação em requisitos e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'Quantidade de graxa de reposição em gramas: 0,005 vezes o diâmetro externo vezes a largura do rolamento, em milímetros.'
    reference: 'https://mobil.com/en/lubricants/for-businesses/industrial/lubricant-expertise/resources/determining-relubrication-intervals'
    entity: 'Mobil, artigo de Rick Russo'
    source_date: '2016-02-21'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Fonte de fabricante de lubrificante. A página traz uma conversão de temperatura inconsistente, que o artigo não usa.'
  - classification: FATO
    claim: 'Mesma fórmula de quantidade; excesso de graxa pode causar sobreaquecimento.'
    reference: 'https://www.brookesbell.com/fileadmin/uploads/brookesbell/Documents/Slection_of_rolling_bearings_-_lubrication.pdf'
    entity: 'Tribology Handbook (Neale), extrato na Brookes Bell'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Extrato de livro hospedado por terceiro.'
  - classification: FATO
    claim: 'Coeficiente 0,005 para graxa pela lateral e 0,002 para graxa pelo anel do rolamento.'
    reference: 'https://www.toolgrit.com/guides/bearing-lubrication-intervals'
    entity: 'ToolGrit, guia de intervalos de lubrificação'
    source_date: '2026-11-26'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Fonte secundária, que cita um manual da SKF. O capítulo da SKF não foi lido, e o coeficiente 0,002 não foi confirmado em fabricante de rolamento.'
  - classification: FATO
    claim: 'Para motores elétricos, o intervalo e a quantidade de graxa são remetidos à placa do equipamento.'
    reference: 'https://static.weg.net/medias/downloadcenter/he4/hd5/WEG-WMO-motores-eletricos-de-baixa-e-alta-tensao-manual-de-instalacao-operacao-e-manutencao-50031070-manual-portuguese-web.pdf'
    entity: 'WEG, manual 50031070, rev. 19'
    source_date: '2025-03'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Vale para os motores do manual.'
  - classification: FATO
    claim: 'Intervalo reduzido à metade a cada 15 °C acima de 70 °C; abaixo de 70 °C, extensão possível de no máximo duas vezes, com exceções; respeitar o limite de alta temperatura da graxa.'
    reference: 'https://www.skf.com/skf/campaign/aptitudearchive/training/lubasics_v2/presentation_content/external_files/Lub_basics_tscpt.pdf'
    entity: 'SKF, Lubrication basics'
    source_date: '2015-10'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Material de treinamento; edição mais nova não verificada.'
  - classification: FATO
    claim: 'Metade do intervalo a cada 15 °C acima de 70 °C, até 115 °C em rolamento normal.'
    reference: 'https://www.fuchs.com/se/en/products/product-program/grease/over-lubrication-and-re-lubrication/'
    entity: 'FUCHS, relubrificação'
    source_date: '2026'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Data de copyright da página. O limite foi adotado no exemplo fictício e não vale para qualquer graxa.'
  - classification: FATO
    claim: 'Mesma regra de temperatura; abaixo de 70 °C, sem ajuste.'
    reference: 'https://www.nsk.com/am-pt/tools-resources/knowledge-center/bearing-abcs/grease-lubrication/'
    entity: 'NSK, lubrificação com graxa'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Página em português.'
  - classification: FATO
    claim: 'Intervalo de eixo horizontal reduzido à metade para eixo vertical.'
    reference: 'https://cdn.skfmediahub.skf.com/api/public/0901d196802b0348/pdf_preview_medium/13459_EN_Rolling_bearings_and_seals_in_electric_motors_and_generators_pdf_preview_medium.pdf'
    entity: 'SKF, rolamentos em motores e geradores, PUB 54/P7 13459 EN'
    source_date: '2013-08'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Contexto de motores e geradores elétricos; no exemplo, aplicado a uma bomba vertical fictícia.'
  - classification: FATO
    claim: 'A oxidação da graxa dobra a cada 10 °C acima de 65 °C.'
    reference: 'https://www.mobilindustrial.com.br/media/3038/relubrificacao-de-rolamentos.pdf'
    entity: 'Mobil Industrial, relubrificação de rolamentos'
    source_date: '2009'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. A fonte trata de taxa de oxidação. Usar isso como fator de intervalo é leitura da Torno, só para comparação.'
  - classification: FATO
    claim: 'Intervalo-base a 60 °C, reduzido em 50% a cada 10 °C.'
    reference: 'https://chesterton.com/Files/Product%20Assets/Lubricants/EN25661_Bearing_Reliability_Pocket_Guide.pdf'
    entity: 'Chesterton, guia de bolso EN25661'
    source_date: '2026-11'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Data inferida do código 11/26 do documento. Material de fabricante.'
  - classification: FATO
    claim: 'Em uma fábrica, 33 pistolas entregavam de 0,56 a 3,10 g por bombada.'
    reference: 'https://www.machinerylubrication.com/Articles/Print/313?id=313'
    entity: 'Machinery Lubrication, Stan Morgan'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Um caso relatado, sem valor de norma.'
  - classification: FATO
    claim: 'Calibração da pistola: dez bombadas lentas e uniformes, pesar e dividir por dez; identificar cada pistola e recalibrar com regularidade, com a mesma graxa.'
    reference: 'https://machinerylubrication.com/Articles/Print/31099?id=31099'
    entity: 'Noria, Machinery Lubrication'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. A fonte não fixa prazo de recalibração.'
  - classification: FATO
    claim: 'Tabelas de compatibilidade podem se contradizer, baseiam-se no espessante e podem não considerar óleo-base e aditivos; um especialista entrevistado trata graxas diferentes como incompatíveis até ensaio; métodos de troca incluem limpar, enxaguar e purgar.'
    reference: 'https://www.stle.org/files/TLTArchives/2023/05_May/Feature.aspx'
    entity: 'STLE, TLT, Andrea R. Aikin'
    source_date: '2023-05'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Reportagem técnica; parafraseada do inglês.'
  - classification: FATO
    claim: 'Em 21 tabelas para o par complexo de alumínio e complexo de lítio: 12 compatíveis, 4 limítrofes e 5 incompatíveis.'
    reference: 'https://www.lubesngreases.com/magazine/25_10/contradictory-compatibility/'
    entity: 'Lubes''n''Greases, Chuck Coe'
    source_date: '2019-09-17'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. As 21 tabelas não foram lidas.'
  - classification: FATO
    claim: 'Não misturar graxas nem trocar a especificada sem análise prévia.'
    reference: 'https://static.weg.net/medias/downloadcenter/hce/hdf/WEG-avalia-o-do-lubrificante-para-opera-o-de-mancais-em-m-quinas-el-tricas-girantes-artigo-t-cnico-portugues.pdf'
    entity: 'WEG, nota técnica sobre lubrificante de mancais'
    source_date: '2020-08'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Contexto de mancais de máquinas elétricas girantes.'
  - classification: FATO
    claim: 'Grau NLGI 2: penetração trabalhada de 265 a 295; o grau classifica consistência.'
    reference: 'https://fuchs.com/es/en/products/product-program/lubricating-greases/ngli-ratings'
    entity: 'FUCHS, graus NLGI'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. A conclusão de que o grau não prova compatibilidade é da Torno.'
  - classification: FATO
    claim: 'Faixa de viscosidade ISO VG 220 a 40 °C: 198 a 242 mm²/s.'
    reference: 'https://wiki.anton-paar.com/en/iso-viscosity-classification/'
    entity: 'Anton Paar, classificação ISO de viscosidade'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Fonte secundária; a tabela da ISO 3448 não foi lida.'
  - classification: FATO
    claim: 'Viscosidade em uso: alerta em 5% e crítico em 10% de variação sobre o óleo novo medido.'
    reference: 'https://www.machinerylubrication.com/Articles/Print/429'
    entity: 'Noria, Machinery Lubrication, artigo 429'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Publicação técnica, sem força de laudo ou norma.'
  - classification: FATO
    claim: 'Viscosidade em uso: normal até 10% do grau, marginal até 20%, crítico acima.'
    reference: 'https://www.machinerylubrication.com/Articles/Print/30443'
    entity: 'Noria, Machinery Lubrication, artigo 30443'
    source_date: 'SEM DADO'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Publicação técnica, sem força de laudo ou norma.'
  - classification: FATO
    claim: 'NR-12, item 12.11.2: registro das manutenções em livro, ficha ou sistema informatizado, com intervenções, data, serviço, peças, condições de segurança, conclusão e responsável. Item 12.11.3: manutenção e outras intervenções com máquina parada e bloqueada, com exceções; não cita lubrificação.'
    reference: 'https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/NR12atualizada2023.pdf'
    entity: 'Ministério do Trabalho e Emprego, NR-12, arquivo de 2023'
    source_date: '2022-12-20'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Data da última alteração listada no arquivo; vigência posterior não confirmada. O enquadramento da lubrificação nesses itens não foi avaliado.'
  - classification: FATO
    claim: 'O gerador entrega o óleo usado a ponto de recolhimento ou coletor autorizado e guarda os certificados de coleta por cinco anos (art. 18).'
    reference: 'https://www.gov.br/anp/pt-br/assuntos/distribuicao-e-revenda/lubrificantes/arquivos-dados-de-mercado/resolucao-conama-362-23-junho-2005.pdf'
    entity: 'CONAMA, Resolução 362/2005, cópia na ANP'
    source_date: '2005-06-23'
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Extrato lido em 2026-12-31 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; página não lida na íntegra. Alterações posteriores não verificadas.'
  - classification: HIPÓTESE
    claim: 'A Indústria Exemplo, a linha L-07, a rota R-07, máquinas, medidas, temperaturas, intervalos-base, leituras, datas, pesos por classe, teto de 180 dias, tolerância de 15% e testes são modelo editorial.'
    reference: 'Modelo editorial; contas executadas em Python em 31/12/2026. P01: 41,40 g, 48 bombadas, 2.000 h; P02: 16,56 g, 19 bombadas; rota completa 315,36 g; sem o P01, 273,96 g; cobertura 95,8%, ponderada 91,1%, classe A 75%.'
    entity: Torno
    checked_at: '2026-12-31T15:16:00Z'
    limit: 'Não representam cliente, máquina, produto nem sistema entregue. Sem revisão de especialista em lubrificação. O manual do equipamento e o fabricante do lubrificante prevalecem.'
---

*Leitura estimada: 12 minutos.*

**Um plano de lubrificação industrial define, para cada ponto, o lubrificante, a quantidade, o intervalo e quem executa. O sistema que controla esse plano precisa calcular gramas e bombadas, mostrar de onde veio o intervalo e manter vencido o ponto que ninguém lubrificou.** Os 14 testes deste artigo verificam isso com números.

Em uma rota fictícia de 24 pontos, a equipe executou 23. O painel mostrou 95,8% e a meta era 95%. O ponto que faltou era o mancal mais quente de um ventilador crítico.

**Limites deste texto.** O exemplo é fictício. O manual do equipamento e o fabricante do lubrificante prevalecem sobre qualquer conta daqui. As páginas citadas foram lidas por ferramenta que extrai e resume. O artigo não passou por revisão de especialista em lubrificação, então peça essa revisão antes de usar uma regra na fábrica.

## O que cadastrar em cada ponto

"Lubrificar o ventilador" é uma tarefa vaga. Um ventilador tem pelo menos dois mancais, e cada um pode pedir quantidade e prazo diferentes. O cadastro útil desce até o ponto:

| Grupo | Campos por ponto |
|---|---|
| Identificação | Código, máquina, posição, foto, criticidade |
| Rolamento | Diâmetro externo (D), largura (B), via de entrada da graxa, eixo horizontal ou vertical |
| Lubrificante | Produto especificado, espessante, grau e origem da especificação |
| Intervalo | Horas-base, método de origem, temperatura medida, fatores, teto em dias |
| Execução | Horas de uso por dia, pistola permitida, exigência de máquina parada |

Quando o fabricante informa a quantidade e o intervalo, grave esses valores e a página do manual. A WEG, por exemplo, [remete à placa do motor](https://static.weg.net/medias/downloadcenter/he4/hd5/WEG-WMO-motores-eletricos-de-baixa-e-alta-tensao-manual-de-instalacao-operacao-e-manutencao-50031070-manual-portuguese-web.pdf). A fórmula fica para o ponto sem essa informação, com aprovação da engenharia.

Lubrificante novo também precisa de [ficha de segurança vigente](https://tornostudio.com/blog/fds-fispq-produtos-quimicos-gestao-sistema-aceite/) antes do primeiro uso.

## Quantidade de graxa: a conta e a via de entrada

A fórmula mais repetida para reposição usa duas medidas do rolamento, em milímetros:

```text
gramas = 0,005 x D x B

P01, ventilador, graxa pela lateral:
0,005 x 180 x 46 = 41,40 g
```

Ela aparece em um [artigo da Mobil](https://mobil.com/en/lubricants/for-businesses/industrial/lubricant-expertise/resources/determining-relubrication-intervals) e em um [extrato do Tribology Handbook](https://www.brookesbell.com/fileadmin/uploads/brookesbell/Documents/Slection_of_rolling_bearings_-_lubrication.pdf). O segundo alerta que excesso de graxa pode causar sobreaquecimento. A conta vale para reposição. O enchimento inicial segue outra regra.

A via de entrada pode mudar o coeficiente. O [guia do ToolGrit](https://www.toolgrit.com/guides/bearing-lubrication-intervals) usa 0,005 para graxa pela lateral e 0,002 para graxa pelo anel do rolamento. **É uma fonte secundária.** Não confirmei o 0,002 no fabricante do rolamento. Trate esse número como dado a confirmar antes de cadastrar.

No exemplo, os dois mancais do ventilador têm o mesmo rolamento:

| Ponto | Via | Conta | Meta |
|---|---|---|---:|
| P01, lado acionado | Lateral | 0,005 × 180 × 46 | 41,40 g |
| P02, lado oposto | Central, pelo anel | 0,002 × 180 × 46 | 16,56 g |

![Exemplo fictício. Meio corte, visto duas vezes, do mesmo rolamento de duas carreiras de rolos, com 180 mm de diâmetro externo e 46 mm de largura. Com a graxa entrando pela lateral, no P01: 0,005 × 180 × 46 = 41,40 g, ou 48 bombadas. Com a graxa entrando pelo centro do anel externo, no P02: 0,002 × 180 × 46 = 16,56 g, ou 19 bombadas. A pistola está calibrada em 0,86 g por bombada.](./torno-lubrificacao-mancal-duas-vias.svg)

*Exemplo fictício: o rolamento é o mesmo, e a via de entrada muda a meta de graxa. Ilustração original Torno Studio, 2026.*

Se alguém marcar "central" no P01 por engano, a meta cai para 40% do valor. Por isso, a via deve ser obrigatória. O sistema não pode presumir 0,005 quando o campo está vazio.

## Bombadas: pese a pistola antes de confiar no cadastro

O lubrificador conta bombadas. O plano fala em gramas. Entre os dois está a pistola, e a entrega varia muito. Em uma fábrica, um [relato na Machinery Lubrication](https://www.machinerylubrication.com/Articles/Print/313?id=313) encontrou de 0,56 a 3,10 g por bombada em 33 pistolas. É um caso, sem valor de norma.

A [calibração descrita pela Noria](https://machinerylubrication.com/Articles/Print/31099?id=31099) é simples: dê dez bombadas lentas e uniformes, pese a graxa e divida por dez. Identifique cada pistola e repita com regularidade, usando a mesma graxa. A fonte não fixa prazo. A empresa precisa definir o seu.

No exemplo, a pistola PG-02 entregou 8,6 g em dez bombadas, ou 0,86 g cada. O cadastro antigo dizia 1,5 g:

| Valor usado no P01 | Bombadas pedidas | Graxa entregue | Da meta |
|---|---:|---:|---:|
| Cadastro antigo, 1,5 g | 28 | 24,08 g | 58,2% |
| Pistola pesada, 0,86 g | 48 | 41,28 g | 99,7% |

![Exemplo fictício. Pistola de graxa PG-02 em corte, com dez porções, e balança digital que marca 8,6 g, ou 0,86 g por bombada. Duas barras comparam a graxa entregue no ponto P01 com a meta de 41,40 g. Pelo cadastro antigo, de 1,5 g por bombada, 28 bombadas entregam 24,08 g, 58% da meta. Pela calibração de 0,86 g, 48 bombadas entregam 41,28 g, 99,7% da meta.](./torno-lubrificacao-pistola-balanca-digital.svg)

*Exemplo fictício: dez bombadas na balança mostram por que a ordem de 28 bombadas entregava pouco. Ilustração original Torno Studio, 2026.*

O lubrificador cumpriria a ordem de 28 bombadas à risca, e o mancal receberia pouco mais da metade da graxa. Guarde o valor de gramas por bombada em cada execução. Uma nova pesagem vale daí em diante e não reescreve o passado.

## Intervalo: horímetro, calendário e temperatura

Um ponto pode vencer por horas de uso ou por dias corridos. O sistema calcula os dois e usa o que chegar primeiro. A escolha do gatilho e a reprogramação estão no artigo sobre [manutenção preventiva](https://tornostudio.com/blog/manutencao-preventiva-sistema-mtbf-mttr-aceite/). Aqui interessa o que muda em cada ponto.

A temperatura é o fator que mais altera o exemplo. Contaminação, umidade, carga e vibração não entram nesta conta: peça esses fatores ao fabricante ou à engenharia. A [SKF](https://www.skf.com/skf/campaign/aptitudearchive/training/lubasics_v2/presentation_content/external_files/Lub_basics_tscpt.pdf), a [FUCHS](https://www.fuchs.com/se/en/products/product-program/grease/over-lubrication-and-re-lubrication/) e a [NSK](https://www.nsk.com/am-pt/tools-resources/knowledge-center/bearing-abcs/grease-lubrication/) descrevem a mesma regra: metade do intervalo a cada 15 °C acima de 70 °C. A FUCHS a limita a 115 °C em rolamento normal. Para eixo vertical, um [manual da SKF para motores elétricos](https://cdn.skfmediahub.skf.com/api/public/0901d196802b0348/pdf_preview_medium/13459_EN_Rolling_bearings_and_seals_in_electric_motors_and_generators_pdf_preview_medium.pdf) também reduz o intervalo à metade.

Com intervalos-base inventados e teto de 180 dias, definido pela empresa fictícia:

| Ponto | Base e fatores | Horas | Uso por dia | Vence por |
|---|---|---:|---:|---|
| P01, ventilador, 85 °C | 4.000 × 0,5 | 2.000 | 20 h | Horímetro, 100 dias |
| P02, ventilador, 70 °C | 4.000 × 1 | 4.000 | 20 h | Calendário, 180 dias |
| P03, bomba vertical, 68 °C | 5.000 × 0,5 | 2.500 | 4 h | Calendário, 180 dias |
| P04, transportador, 62 °C | 3.000 × 1 | 3.000 | 20 h | Horímetro, 150 dias |
| P05, secador, 100 °C | 4.000 × 0,25 | 1.000 | 20 h | Horímetro, 50 dias |

Sem o fator de temperatura, o P01 só venceria em 06/02/2027, pelo teto. Com ele, vence em 18/11/2026.

### As fontes divergem

Nem todo fabricante usa a regra de 70 °C e 15 °C. A [Chesterton](https://chesterton.com/Files/Product%20Assets/Lubricants/EN25661_Bearing_Reliability_Pocket_Guide.pdf) parte de 60 °C e corta 50% a cada 10 °C. Um [material da Mobil de 2009](https://www.mobilindustrial.com.br/media/3038/relubrificacao-de-rolamentos.pdf) diz que a oxidação da graxa dobra a cada 10 °C acima de 65 °C. Tratar essa taxa como fator de intervalo é leitura minha, só para comparar.

| Regra aplicada ao P01, a 85 °C | Fator | Intervalo |
|---|---:|---:|
| 70 °C e 15 °C | 0,500 | 100 dias |
| 65 °C e 10 °C | 0,250 | 50 dias |
| 60 °C e 10 °C | 0,177 | 35 dias |

A tabela usa a mesma base de 4.000 h para mostrar o tamanho da diferença. Na prática, essa mistura é o erro a evitar. Cada fator foi escrito para o seu próprio intervalo-base. **Guarde o fator junto com o método que gerou a base**, e troque os dois ao mesmo tempo.

Decida também como tratar valores intermediários. A 78 °C, um fator contínuo dá 2.764 h. Um fator em degraus mantém 4.000 h. As duas leituras são possíveis, e o sistema precisa declarar qual usa.

## Rota de lubrificação com ponto não executado

A rota reúne os pontos que vencem juntos, em uma ordem de caminhada. Na R-07, de 18/11/2026, são 24 pontos: 4 de classe A, 8 de classe B e 12 de classe C. O P06 é um redutor a óleo. Os outros 23 recebem graxa.

A equipe não conseguiu acessar o P01. O percentual simples esconde o que isso significa. Os pesos 5, 3 e 1 são política da empresa fictícia:

| Ponto que faltou | Simples | Ponderado | Classe A |
|---|---:|---:|---:|
| P01, classe A | 95,8% | 91,1% | 75% |
| Um ponto de classe C | 95,8% | 98,2% | 100% |

![Exemplo fictício. Rota R-07 de 18/11/2026 desenhada como linha de metrô com 24 estações, P01 a P24: 4 grandes da classe A, 8 médias da classe B e 12 pequenas da classe C. A estação P01, ventilador de classe A, está apagada porque não foi executada. Placa: rota com 23 de 24, 95,8%; classe A com 3 de 4, 75%.](./torno-lubrificacao-rota-linha-metro.svg)

*Exemplo fictício: uma estação apagada quase não muda o total e derruba a cobertura da classe A. Ilustração original Torno Studio, 2026.*

Mostre sempre a cobertura por classe ao lado do total. A rota deve terminar como "encerrada com pendência", com motivo e responsável por ponto. O P01 continua vencido.

A baixa falsa custa caro. A última graxa do P01 entrou com 31.000 h, e o limite era 33.000 h. Se alguém "conclui todos", o próximo vencimento salta para 35.000 h, em 26/02/2027. O mancal ficaria 4.000 h sem graxa, o dobro do intervalo.

No registro correto, o ponto é executado em 23/11, com 33.100 h. O atraso é de 100 h. O próximo vencimento passa a 35.100 h, em 03/03/2027.

## Consumo de graxa não prova execução

Comparar a graxa retirada com a teórica ajuda, mas não substitui a baixa por ponto. No dia da rota, foram usados 290 g:

| Situação registrada | Consumo teórico | Diferença |
|---|---:|---:|
| P01 como pendente, a verdade | 273,96 g | +5,9% |
| P01 baixado sem execução | 315,36 g | -8,0% |

Com tolerância fictícia de 15%, as duas versões passam. O consumo não enxerga o ponto pulado.

Ele serve para desvios grandes. De 1º a 18/11, saíram três cartuchos de 400 g. Um voltou fechado e sobraram 110 g de outro. O uso líquido foi de 690 g, para 273,96 g executados, ou 2,52 vezes. Falta explicar 416,04 g, supondo que essa foi a única rota de graxa da linha no período. Pode haver saída sem ordem, perda ou uso em outra linha. O controle de [saída e devolução](https://tornostudio.com/blog/pecas-sobressalentes-manutencao-estoque-critico-sistema-aceite/) ajuda a investigar.

## Troca de graxa exige decisão por ponto

A graxa especificada acabou, e o almoxarifado oferece outra, também NLGI 2. O grau [classifica a consistência](https://fuchs.com/es/en/products/product-program/lubricating-greases/ngli-ratings). Ele não informa se os dois produtos podem se misturar.

Tabelas de compatibilidade também não encerram a dúvida. Um [levantamento da Lubes'n'Greases](https://www.lubesngreases.com/magazine/25_10/contradictory-compatibility/) comparou 21 delas para um único par, complexo de alumínio e complexo de lítio. Doze indicavam compatível, quatro limítrofe e cinco incompatível. A [revista da STLE](https://www.stle.org/files/TLTArchives/2023/05_May/Feature.aspx) explica que as tabelas se baseiam no espessante e podem deixar de fora óleo-base e aditivos. Um especialista ouvido ali trata a graxa nova e a antiga como incompatíveis até que ensaios mostrem o contrário. A [WEG](https://static.weg.net/medias/downloadcenter/hce/hdf/WEG-avalia-o-do-lubrificante-para-opera-o-de-mancais-em-m-quinas-el-tricas-girantes-artigo-t-cnico-portugues.pdf) também pede análise antes de trocar.

Por isso, não publico uma matriz de pares. No exemplo, trocar o material no cadastro alteraria 23 pontos de uma vez. O sistema deve exigir declaração do fabricante ou ensaio do par, método de troca por ponto e pistola dedicada.

## Óleo: guarde a referência do limite

No redutor P06, com óleo ISO VG 220, a amostra deu 241 mm²/s. O óleo novo tinha 218. O resultado depende da regra:

- Sobre o grau nominal, a variação é de +9,5%. Pela regra de [10% e 20%](https://www.machinerylubrication.com/Articles/Print/30443), está normal.
- Sobre o óleo novo, a variação é de +10,6%. Pela regra de [5% e 10%](https://www.machinerylubrication.com/Articles/Print/429), está crítico.

As duas regras saíram da mesma publicação. A amostra ainda está dentro da [faixa do grau](https://wiki.anton-paar.com/en/iso-viscosity-classification/), de 198 a 242. Registre a referência, os limites e quem os aprovou. A decisão sobre a carga de óleo cabe à engenharia, com o laboratório e o fabricante.

O óleo usado tem destino próprio. A [Resolução CONAMA 362/2005](https://www.gov.br/anp/pt-br/assuntos/distribuicao-e-revenda/lubrificantes/arquivos-dados-de-mercado/resolucao-conama-362-23-junho-2005.pdf) manda entregá-lo a ponto de recolhimento ou coletor autorizado e guardar os certificados por cinco anos. O controle dos demais resíduos está em [gestão de resíduos](https://tornostudio.com/blog/gestao-residuos-mtr-sinir-cdf-sistema-aceite/).

## O que o sistema deve recusar

Estas recusas são recomendações minhas:

- calcular a quantidade sem D, B ou via;
- usar pistola sem calibração ou com calibração vencida;
- aplicar fator acima do limite de temperatura adotado;
- aceitar lubrificante diferente do especificado sem documento e aprovação;
- dar baixa em lote sem pistola e bombadas por ponto;
- fechar a rota como completa com ponto pendente.

Toda recusa precisa dizer o motivo e o próximo passo. Uma mensagem genérica leva a equipe de volta ao papel.

## O que o sistema precisa registrar

Por execução, recomendo guardar ponto, data, hora, horímetro, pessoa, pistola, bombadas, gramas por bombada, lubrificante, lote, condição da máquina e versão do plano. No ponto não executado, guarde o motivo e quem recebeu a pendência.

A [NR-12](https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/NR12atualizada2023.pdf), no item 12.11.2, pede registro das manutenções em livro, ficha ou sistema. Os dados incluem intervenções, data, serviço, peças trocadas, condições de segurança, conclusão sobre a segurança da máquina e responsável. Confirme com a segurança do trabalho como a sua lubrificação se enquadra. Consultei um extrato do arquivo de 2023 e não confirmei alterações posteriores.

Quando o ponto exige máquina parada, o apontamento deve citar a liberação do [bloqueio e etiquetagem](https://tornostudio.com/blog/bloqueio-etiquetagem-loto-procedimentos-sistema-aceite/). A NR-12, no item 12.11.3, trata de manutenção e outras intervenções com a máquina parada e bloqueada, com exceções. O item não cita lubrificação. Confirme o enquadramento com a segurança do trabalho antes de liberar um ponto com a máquina em movimento.

## 14 testes de aceite do plano de lubrificação

Use os dados do exemplo em ambiente de teste. A manutenção aprova o resultado esperado antes da execução. O método para escrever outros casos está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Nº | Caso | Resultado esperado |
|---|---|---|
| 1 | P01, 180 × 46, lateral, PG-02 a 0,86 g | 41,40 g; 48 bombadas; conta visível |
| 2 | P02, mesmo rolamento, via central | 16,56 g; 19 bombadas; fonte do coeficiente visível |
| 3 | Ponto sem via cadastrada | Recusa e pede a via; não presume 0,005 |
| 4 | PG-02 muda de 1,5 para 0,86 g em 18/11 | P01 vai de 28 para 48 bombadas; registros antigos mantêm 1,5 |
| 5 | Pistola com calibração vencida | Não libera a rota com ela; pede outra ou nova pesagem |
| 6 | P01 a 85 °C, base 4.000 h, última em 10/08/2026 | 2.000 h; vence em 18/11/2026; mostra fator 0,50 e método |
| 7 | P04 a 62 °C | 3.000 h; não estende sozinho; extensão exige decisão registrada |
| 8 | P03 vertical, 4 h por dia | 2.500 h dariam 625 dias; vence em 180, por calendário |
| 9 | P05 medido a 120 °C, limite adotado de 115 °C | Não calcula o fator; abre pendência para a engenharia |
| 10 | Rota com 23 de 24, sem o P01 | 95,8% e classe A 75%; encerrada com pendência; P01 vencido |
| 11 | "Concluir todos" com P01 sem pistola e bombadas | Recusa a baixa do P01; o próximo não vai para 35.000 h |
| 12 | P01 feito em 23/11, com 33.100 h | Atraso de 100 h; próximo em 35.100 h; pendência de 18/11 no histórico |
| 13 | Outra graxa NLGI 2, sem documento do par | Recusa no apontamento e no cadastro; lista os 23 pontos afetados |
| 14 | 690 g usados, 273,96 g executados | 2,52 vezes; 416,04 g a investigar; nenhum ponto muda de estado |

**Recomendo reprovar o aceite** se falhar qualquer um dos testes 1, 2, 3, 6, 9, 10, 11 ou 13. Nesses casos, o sistema erra a conta, inventa um dado, esconde uma pendência ou libera uma troca sem decisão.

## Planilha, software pronto ou sob medida

**Planilha** pode bastar para poucas máquinas e um responsável. Trave as fórmulas e separe cadastro de execução. Ela costuma falhar no histórico da calibração e no controle da baixa em lote.

**Software pronto** pode ser um módulo de manutenção ou uma ferramenta de lubrificação. Não testei produtos nem recomendo um deles. Leve os 14 casos à demonstração. Pergunte onde ficam a via, a calibração da pistola e o método do intervalo.

**Sob medida** faz sentido para uma lacuna delimitada, como o apontamento por ponto no celular, ligado ao sistema de manutenção que já existe. Os cálculos são simples. O trabalho maior está no cadastro e nas exceções.

## Próximo passo

Escolha uma rota real e cinco pontos críticos. Confira a via, pese a pistola e procure a origem de cada intervalo. Depois veja como o último ponto pulado aparece no histórico. Leve as lacunas à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) para transformá-las em requisitos e testes de aceite.

*Fontes consultadas em 31 de dezembro de 2026 com ferramenta que extrai e resume a página, às vezes de cópia armazenada, sem leitura integral. Empresa, máquinas, medidas e datas do exemplo são fictícias. O texto não teve revisão de especialista em lubrificação. Confirme quantidades, intervalos e trocas no manual do equipamento e com o fabricante do lubrificante.*
