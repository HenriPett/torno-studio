---
content_id: torno-artigo-pt-20261229-moldes-matrizes
intent_id: buyer-mold-die-tooling-control-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Controle de moldes e matrizes: ciclo, peça e cavidade ativa, troca de contador, preventiva por ciclos, liberação por amostra, versão e postiço, propriedade do cliente, molde em terceiro, aviso de vida útil e critérios de aceite do sistema'
h1: 'Controle de moldes e matrizes: o que o sistema precisa contar e como testar'
seo_title: 'Controle de moldes por ciclos: como testar | Torno'
seo_description: 'Controle de moldes no sistema: ligue ciclos, peças e cavidades ativas, libere após manutenção, siga o molde no terceiro e rode 14 testes de aceite.'
summary: 'Roteiro de controle de moldes e matrizes para ferramentaria, produção, qualidade e TI: ficha do molde, conta entre ciclo, peça e cavidade ativa, troca de contador, cavidade bloqueada com vigência, preventiva por ciclos, liberação por amostra, versão e postiço, molde do cliente, molde em terceiro, aviso de vida útil, exemplo fictício e 14 testes com resultado esperado.'
primary_question: 'O que o sistema precisa registrar para controlar moldes e matrizes por ciclo, e como testá-lo antes de aceitar?'
proposed_path: /blog/controle-moldes-matrizes-ciclos-manutencao-sistema-aceite/
canonical_url: https://tornostudio.com/blog/controle-moldes-matrizes-ciclos-manutencao-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: Ferramentaria, manutenção, produção, qualidade e TI de indústrias que injetam, fundem ou estampam peças.
buyer_stage: Especificação, contratação e aceite do controle de moldes e matrizes no ERP, no MES ou em sistema sob medida.
scope: 'Ficha do molde; relação entre ciclo, peça e cavidade ativa; contador do molde, contador da máquina e troca de contador; cavidade bloqueada com vigência; preventiva por ciclos; liberação por amostra após manutenção; versão, postiço e molde família; propriedade do cliente e marcação; molde em terceiro; aviso de vida útil; exemplo fictício; aceite; escolha da solução.'
not_scope: 'Projeto e construção de molde; intervalo de preventiva ou vida útil para molde real; parâmetros de injeção, fundição ou estampagem; segurança na troca de molde; escolha de CFOP, imposto ou prazo fiscal; parecer contábil, contratual ou de certificação; interpretação integral de IATF 16949 e ISO 9001; comparação de software ou de contador; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-29T15:15:45Z'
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
    reason: 'Trata o registro de peças, refugo e paradas; aqui a conversão desse registro em ciclos do molde.'
  - path: https://tornostudio.com/blog/manutencao-preventiva-sistema-mtbf-mttr-aceite/
    reason: 'Trata gatilho, tolerância e reprogramação na máquina; aqui o gatilho que acompanha o molde.'
  - path: https://tornostudio.com/blog/controle-ferramentas-corte-ferramentaria-sistema-aceite/
    reason: 'Trata vida e afiação de ferramentas de corte e deixa moldes fora do escopo.'
  - path: https://tornostudio.com/blog/pecas-sobressalentes-manutencao-estoque-critico-sistema-aceite/
    reason: 'Trata estoque e reserva de peças de reposição; aqui o postiço já montado no molde.'
  - path: https://tornostudio.com/blog/ppap-aprovacao-peca-producao-sistema-aceite/
    reason: 'Trata a submissão ao cliente; aqui o evento do molde que abre a pergunta.'
  - path: https://tornostudio.com/blog/industrializacao-terceiros-remessa-retorno-sistema-aceite/
    reason: 'Trata o saldo de material no terceiro; aqui o molde que vai, produz e volta.'
  - path: https://tornostudio.com/blog/controle-patrimonial-ativo-imobilizado-sistema-aceite/
    reason: 'Trata plaqueta, inventário e depreciação; aqui a vida técnica em ciclos.'
  - path: https://tornostudio.com/blog/dados-maquina-erp-integracao-opc-ua/
    reason: 'Trata a coleta de dados da máquina; aqui qual contador serve ao molde.'
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: 'Trata a mensagem repetida; aqui a leitura de ciclos enviada duas vezes.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar a rotina dos moldes em regras e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'Na documentação do ERP Senior 5.10.4, a taxa de uso da ferramenta por quantidade considera o número de cavidades ativas.'
    reference: 'https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/menu_manufatura/f750svf.htm'
    entity: 'Senior, documentação do ERP 5.10.4'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Descreve a tela dessa versão. Função não testada.'
  - classification: FATO
    claim: 'O cadastro de ferramenta da Senior traz quantidade de cavidades, cavidades ativas, indicação de ferramenta de cliente e bloqueio de uso.'
    reference: 'https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/menu_cadastros/f750frt.htm'
    entity: 'Senior, documentação do ERP 5.10.4'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Regra para mudança de cavidade durante a ordem não apareceu no extrato; isso não prova que não exista.'
  - classification: FATO
    claim: 'No Infor MES 2025.x, a cavidade fica aberta ou fechada, a mudança é registrada e pode receber um motivo, e o apontamento usa o estado atual.'
    reference: 'https://docs.infor.com/mes/2025.x/en-us/mes_tools/bld1743601990543.html'
    entity: 'Infor, documentação do MES 2025.x'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Função não testada.'
  - classification: FATO
    claim: 'Bloquear cavidade desequilibra as demais, pode mudar peso, contração e dimensão e pede reajuste do processo; o autor trata a medida como temporária.'
    reference: 'https://ptonline.com/articles/block-cavities-and-keep-molding'
    entity: 'Marcel Fenner (Priamus), Plastics Technology'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Autor ligado a fabricante de sensores. Trata de injeção de plástico.'
  - classification: FATO
    claim: 'Contador mecânico da Progressive: sete dígitos, sem zeramento.'
    reference: 'https://cdn.shopify.com/s/files/1/2025/9807/files/Counterview_S_Series.pdf'
    entity: 'Progressive Components, ficha do CounterView'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Vale para o modelo da ficha.'
  - classification: FATO
    claim: 'Contador econômico da MISUMI: sete dígitos, sem zeramento, sai de fábrica em cerca de 9999950.'
    reference: 'https://in.misumi-ec.com/pdf/mold/ECONOMY_SHOT_COUNTERS_FOR_MOLD.pdf'
    entity: 'MISUMI, ficha do contador de ciclos'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Valor inicial aproximado; a leitura de instalação precisa ser anotada em cada unidade.'
  - classification: FATO
    claim: 'OPC 40083 v1.03, cláusula 18: há contador de ciclos do trabalho, contador de ciclos da vida da máquina, contador de peças do trabalho e número de cavidades do molde.'
    reference: 'https://reference.opcfoundation.org/specs/OPC-40083/18'
    entity: 'OPC Foundation e EUROMAP, OPC 40083'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Só as cláusulas 15 e 18 foram consultadas; não se afirma o que o restante da especificação contém.'
  - classification: FATO
    claim: 'OPC 40083 v1.03, cláusula 15: a identificação vale para a configuração completa do molde; se um postiço muda ou é desativado, o molde recebe nova identificação.'
    reference: 'https://reference.opcfoundation.org/specs/OPC-40083/15'
    entity: 'OPC Foundation e EUROMAP, OPC 40083'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. O risco de partir o histórico é conclusão do artigo.'
  - classification: FATO
    claim: 'Fornecedor de software de manutenção recomenda contar golpes por estampo e registrar estampo, prensa, hora e leitura na troca; tryout e sucata também contam.'
    reference: 'https://www.fabrico.io/blog/die-maintenance-tracking/'
    entity: 'Fabrico'
    source_date: '2026-09-19'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Página de fornecedor, atualizada em 30/11/2026; usada como exemplo de modelagem, não como norma.'
  - classification: FATO
    claim: 'Artigo do STAMPING Journal relata respostas entre 250 mil e 7 milhões de golpes para a vida de estampos e sugere usar o histórico de estampos parecidos.'
    reference: 'https://www.thefabricator.com/article/stamping/how-many-hits-does-it-take-to-get-to-the-end-of-a-tool-s-life-'
    entity: 'Art Hedrick, STAMPING Journal'
    source_date: '2016-07-07'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Respostas recebidas pelo autor; não é estudo estatístico.'
  - classification: FATO
    claim: 'Classificação da SPI em cópia pública: classe 101, um milhão de ciclos ou mais; classe 105, até 500. O texto diz que a vida não pode ser garantida.'
    reference: 'https://cdn2.hubspot.net/hubfs/12837/docs/Mold_Classification_Information_from_the_Society_of_Plastics_Industry_Inc-1.pdf'
    entity: 'SPI, hoje PLASTICS, em cópia hospedada por terceiro'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Escopo de moldes para máquinas de até 400 toneladas. Edição vigente na entidade não verificada.'
  - classification: FATO
    claim: 'Pela matriz da DNV, a IATF 16949, 8.5.1.6, pede gestão do ferramental próprio ou do cliente, com manutenção, modificações e identificação de status, propriedade e local, e marcação permanente e visível do ferramental do cliente.'
    reference: 'https://www.dnv.com/siteassets/images/pdf-documents/iatf-2009-to-2016-comparison-matrix.pdf'
    entity: 'DNV, matriz de comparação ISO/TS 16949:2009 e IATF 16949:2016'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Fonte secundária; a norma original não foi lida.'
  - classification: FATO
    claim: 'ISO 9001:2015, 8.5.3: cuidar da propriedade do cliente e comunicar e registrar perda, dano ou inadequação; ferramentas e equipamentos podem ser propriedade do cliente.'
    reference: 'https://www.thecoresolution.com/clause-8-5-3-iso-9001-2015'
    entity: 'Consultoria, site thecoresolution.com'
    source_date: '2026-09-21'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Fonte secundária sobre a edição 2015. A cláusula não foi conferida na edição 2026.'
  - classification: FATO
    claim: 'A ISO 9001:2026 foi publicada em 16/09/2026.'
    reference: 'https://www.iso.org/news/2026/09/ISO9001-2026'
    entity: 'ISO'
    source_date: '2026-09-16'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Só a notícia; o texto da edição nova não foi lido.'
  - classification: FATO
    claim: 'A Randoncorp pede aos fornecedores comodato assinado para os ferramentais, local coberto e identificado, comunicação de avaria e aviso quando o ferramental atinge 80% da vida útil.'
    reference: 'https://www.randoncorp.com/media/2722/manual_de_requisitos_para_fornecedores__9%C2%AA_edi%C3%A7%C3%A3o-16-1.pdf'
    entity: 'Randoncorp, Manual de Requisitos para Fornecedores, 9ª edição, item 1.2.6.1'
    source_date: '2024-01-01'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Documento lido em parte. Exigência dessa empresa, não regra geral.'
  - classification: FATO
    claim: 'A Resposta à Consulta 27285/2023 da SEFAZ-SP indicou o CFOP 5.554 na remessa de moldes do imobilizado, em comodato, a industrializador paulista.'
    reference: 'https://legislacao.fazenda.sp.gov.br/Paginas/RC27285_2023.aspx'
    entity: 'SEFAZ-SP, RC 27285/2023'
    source_date: '2023-08-22'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Vale para as premissas daquele caso. Não é instrução de código, imposto ou prazo para outra operação.'
  - classification: FATO
    claim: 'CPC 27: o item 56 considera uso esperado, desgaste, obsolescência e limites legais na vida útil; o item 62 inclui o método das unidades produzidas.'
    reference: 'https://conteudo.cvm.gov.br/export/sites/cvm/menu/regulados/normascontabeis/cpc/CPC_27_rev_14.pdf'
    entity: 'CVM, CPC 27, revisão 14'
    source_date: 'SEM DADO'
    checked_at: '2026-12-29T15:10:41Z'
    limit: 'Conferido em 29/12/2026 com ferramenta que devolve extrato da página; texto bruto não lido. Redação posterior à revisão 14 não confirmada. Método e vida contábil cabem à controladoria.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Plásticos S.A., o molde M-214, as ordens A a E, os contadores, os limites, o terceiro e os testes são modelo editorial.'
    reference: 'Modelo editorial; contas refeitas em Python em 29/12/2026. Ciclos: 12.000 + 15.000 + 9.000 = 36.000; 412.600 + 36.000 = 448.600; 448.600 ÷ 500.000 = 89,72%. Peças: 96.000 + 90.000 + 63.000 = 249.000; refugo 4.215; boas 244.785. Conta errada: 249.000 ÷ 8 = 31.125; 412.600 + 31.125 = 443.725. Ordem D: 35.000 ÷ 7 = 5.000 e 453.600; pela conta errada, 35.000 ÷ 8 = 4.375 e 448.100. Ordem E: 4.000 × 8 + 6.000 × 7 = 74.000. Contador novo: 10.000.000 − 9.999.950 + 2.300 = 2.350.'
    entity: Torno
    checked_at: '2026-12-29T15:15:45Z'
    limit: 'Não representam cliente, sistema entregue nem resultado real. Intervalo de 50.000 e vida de 500.000 ciclos são inventados e não valem para molde real.'
---

*Leitura estimada: 14 minutos.*

**O controle de moldes e matrizes funciona quando o sistema conta os ciclos de cada molde, converte peças em ciclos pela cavidade que estava ativa naquele momento e só libera a produção depois da manutenção com uma amostra aprovada.**

O molde envelhece por ciclo. A fábrica costuma apontar peça. A cavidade ativa liga os dois números. Quando os ciclos são calculados pelas peças, uma cavidade errada desloca a preventiva e a decisão sobre a próxima ordem.

**Antes do aceite, peça três provas:** uma cavidade fechada no meio da ordem sem alterar o passado, um contador trocado sem perder o total e um molde com a manutenção encerrada que continua bloqueado até a amostra ser aprovada.

Este roteiro serve para ferramentaria, manutenção, produção, qualidade e TI. As regras de modelagem sem fonte citada são recomendações minhas, e não exigência legal ou normativa. A empresa e os números dos exemplos são inventados.

## Por que contar peças engana a manutenção do molde

Um ciclo é uma abertura e um fechamento do molde. Na estampagem, o equivalente é o golpe. As contas são estas:

```text
peças totais = ciclos × cavidades ativas
ciclos       = peças totais ÷ cavidades ativas
```

Elas valem para ciclos que geraram uma peça em cada cavidade ativa. Ciclo em vazio não aparece na conta por peças e precisa ser somado à parte.

A fictícia **Exemplo Plásticos S.A.** usa o molde M-214, de oito cavidades, que pertence a um cliente. O contador marcava 412.600 ciclos no início do período. A última preventiva foi feita em 400.000 e a regra interna é repetir a cada 50.000. A próxima vence, portanto, em **450.000**.

| Ordem | Ciclos | Cavidades ativas | Peças totais | Refugo | Peças boas | Contador ao fim | Faltam para a preventiva |
|---|---:|---:|---:|---:|---:|---:|---:|
| A | 12.000 | 8 | 96.000 | 1.920 | 94.080 | 424.600 | 25.400 |
| B | 15.000 | 6 | 90.000 | 1.350 | 88.650 | 439.600 | 10.400 |
| C | 9.000 | 7 | 63.000 | 945 | 62.055 | 448.600 | 1.400 |
| **Total** | **36.000** | | **249.000** | **4.215** | **244.785** | | |

Um sistema que divide tudo pelas oito cavidades do cadastro calcula 249.000 ÷ 8 = 31.125 ciclos. Seu contador para em 443.725. Ele perdeu 4.875 ciclos e acredita que ainda restam 6.275 até a preventiva, quando restam 1.400.

Agora entra a ordem D: 35.000 peças totais, com sete cavidades ativas.

- **Conta certa:** 35.000 ÷ 7 = 5.000 ciclos. O molde termina em 453.600, ou 3.600 além da preventiva.
- **Conta errada:** 35.000 ÷ 8 = 4.375 ciclos. O sistema prevê 448.100 e libera a ordem.

![Exemplo fictício com dois hodômetros de rolos diante da mesma barreira, intitulado Dois hodômetros, uma decisão. A barreira marca a preventiva em 450.000 ciclos. O primeiro mostrador, ciclos pela cavidade ativa, sai de 448.600, soma 35.000 ÷ 7 = 5.000 e chega a 453.600: passa 3.600 da barreira. O segundo, peças divididas pelas 8 cavidades do cadastro, sai de 443.725, soma 35.000 ÷ 8 = 4.375 e chega a 448.100: para 1.900 antes da barreira e a ordem D é liberada por engano.](./torno-moldes-hodometros.svg)

*Exemplo fictício: a mesma ordem D passa do limite na conta certa e parece caber na conta errada. Ilustração original Torno Studio, 2026.*

Com a conta certa, cabem 1.400 × 7 = 9.800 peças antes da preventiva. As outras 25.200 ficam para depois dela. O programador pode dividir a ordem, antecipar a manutenção ou pedir uma exceção.

Usar só as peças boas piora o erro, porque o refugo também gastou o molde. O [apontamento de produção](https://tornostudio.com/blog/apontamento-producao-chao-fabrica-sistema-aceite/) precisa entregar o total, o refugo e a ordem. O total inclui a peça que espera retrabalho, contada uma vez só. A conversão em ciclos vem depois.

## A ficha do molde

Esta é a lista que recomendo para começar:

| Grupo | Campos |
|---|---|
| Identificação | Código permanente, tipo, fotos, desenho e versão atual |
| Propriedade | Dono, contrato, marcação física, peças e clientes autorizados |
| Posição | Local, responsável pela guarda, data da última movimentação |
| Produção | Itens por cavidade, cavidades totais, máquinas aprovadas |
| Cavidades | Estado de cada uma, início, fim, motivo e autor |
| Contador | Número de série, leitura na instalação, data, leitura na retirada |
| Limites | Intervalo de preventiva e vida técnica, cada um com fonte e responsável |
| Situação | Disponível, montado, em manutenção, aguardando amostra, bloqueado ou aposentado |

Dono, local e situação ficam em campos separados. Um molde pode ser do cliente, estar no terceiro e continuar disponível. Se "em terceiro" virar situação, a ficha perde uma dessas respostas.

O [controle de ferramentas de corte](https://tornostudio.com/blog/controle-ferramentas-corte-ferramentaria-sistema-aceite/) lida com saldo por armário, vida e afiação de ferramentas de usinagem. O molde pede uma ficha individual, com histórico que dura anos.

## Contador do molde, contador da máquina e troca de contador

Há três origens para o número de ciclos: o contador preso ao molde, o contador da máquina e o cálculo a partir das peças. Recomendo escolher uma como principal e usar outra para conferência. A empresa também define a diferença tolerada e quem decide quando elas divergem.

**O contador da máquina conta a vida da máquina.** A especificação [OPC 40083, cláusula 18](https://reference.opcfoundation.org/specs/OPC-40083/18), para máquinas de injeção, distingue os ciclos do trabalho atual dos ciclos acumulados pela máquina. Para obter os ciclos do molde, registre a leitura na montagem e na desmontagem e some só a diferença. O artigo sobre [dados de máquina no ERP](https://tornostudio.com/blog/dados-maquina-erp-integracao-opc-ua/) trata da coleta. Confira na sua máquina se esses campos chegam preenchidos.

**Na estampagem, a lógica é a mesma.** A [Fabrico](https://www.fabrico.io/blog/die-maintenance-tracking/), fornecedora de software, recomenda contar golpes por estampo e registrar estampo, prensa, hora e leitura a cada troca. Ela também conta golpes de ajuste e de sucata.

**O contador novo pode não começar em zero.** Há modelos mecânicos de sete dígitos que não podem ser zerados, como o da [Progressive](https://cdn.shopify.com/s/files/1/2025/9807/files/Counterview_S_Series.pdf). Um modelo da [MISUMI](https://in.misumi-ec.com/pdf/mold/ECONOMY_SHOT_COUNTERS_FOR_MOLD.pdf) sai de fábrica com valor aproximado de 9999950. Se a leitura for exatamente essa, ele vira para zero depois de 50 ciclos. Anote o número real na instalação.

Suponha a troca com o molde em 448.600. O contador novo foi instalado em 9999950 e hoje marca 0002300:

```text
ciclos no contador novo = 50 + 2.300 = 2.350
total do molde          = 448.600 + 2.350 = 450.950
```

O sistema guarda a série e as leituras dos dois contadores. Uma leitura menor que a anterior, sem troca nem virada registrada, vai para pendência.

Ciclos sem peça também contam. Regulagem, partida e try-out movimentam o molde. No exemplo, eles somam nos dois limites, o da preventiva e o da vida técnica. Sua empresa pode decidir diferente, desde que a regra esteja escrita.

## Cavidade bloqueada: estado com início e fim

Quando uma cavidade começa a produzir peça ruim, a fábrica pode fechá-la e seguir com as outras. O cadastro precisa registrar **desde quando**, por quem e por quê.

A ordem E, separada do exemplo anterior, tem 10.000 ciclos. A cavidade 6 é fechada depois de 4.000.

![Exemplo fictício com duas vistas frontais da face de um molde de oito cavidades, intitulado A placa que muda no meio da ordem. À esquerda, trecho 1 da ordem E: oito cavidades abertas, 4.000 ciclos × 8 = 32.000 peças. À direita, trecho 2: a cavidade 6 está tampada e sete seguem abertas, 6.000 ciclos × 7 = 42.000 peças. Embaixo, os dois trechos se juntam: 10.000 ciclos e 74.000 peças. Uma nota informa que usar 8 cavidades na ordem inteira daria 80.000, ou 6.000 peças a mais.](./torno-moldes-placa-cavidades.svg)

*Exemplo fictício: a cavidade fechada muda as peças por ciclo, e o molde continua contando cada ciclo. Ilustração original Torno Studio, 2026.*

A conta usa dois trechos: 4.000 × 8 = 32.000 e 6.000 × 7 = 42.000, total de **74.000 peças**. Com oito cavidades o tempo todo, o sistema esperaria 80.000 e procuraria 6.000 peças que nunca existiram.

Quando a cavidade reabrir, o novo estado vale dali em diante. As ordens antigas mantêm a cavidade que tinham. Um campo único "cavidades ativas = 7", sobrescrito a cada mudança, só atende se cada apontamento guardar o valor usado na hora.

Esse controle já aparece em produtos de mercado. A documentação do [Infor MES](https://docs.infor.com/mes/2025.x/en-us/mes_tools/bld1743601990543.html) descreve cavidade aberta ou fechada, com mudança registrada e campo para o motivo. A da [Senior](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/menu_cadastros/f750frt.htm) tem campos separados para cavidades totais e ativas, e a [taxa de uso da ferramenta](https://documentacao.senior.com.br/gestaoempresarialerp/5.10.4/menu_manufatura/f750svf.htm) considera as ativas. No que li, não encontrei a regra da Senior para uma mudança no meio da ordem. Pergunte e teste.

**Fechar cavidade também é assunto da qualidade.** Um [artigo da Plastics Technology](https://ptonline.com/articles/block-cavities-and-keep-molding), de autor ligado a um fabricante de sensores, explica que o bloqueio desequilibra o enchimento das demais. Peso, contração e dimensão podem mudar. O autor trata a medida como temporária. Recomendo que o bloqueio abra uma avaliação da qualidade e tenha data para revisão.

## Preventiva por ciclos e liberação por amostra

A [manutenção preventiva](https://tornostudio.com/blog/manutencao-preventiva-sistema-mtbf-mttr-aceite/) já cobre gatilho, tolerância e reprogramação. No molde, o gatilho viaja junto quando ele troca de máquina.

Mantenha três contagens:

1. **Total do molde:** nunca volta a zero.
2. **Desde a última preventiva:** zera quando ela é concluída.
3. **Desde a troca de cada componente:** zera só para o componente trocado.

O alerta útil olha para a ordem que ainda vai começar. Ao programar a ordem D, o sistema compara 448.600 + 5.000 com 450.000 e avisa antes da montagem. A empresa decide se bloqueia ou aceita uma exceção, com nome, motivo e limite de ciclos.

Qual intervalo usar? Não há número neste artigo que sirva para o seu molde. O limite depende do material, do aço, do processo e do histórico. Registre a fonte de cada valor e revise quando a manutenção encontrar desgaste antes ou depois do previsto.

**Manutenção encerrada e molde liberado são eventos diferentes.** Recomendo esta sequência:

| Etapa | Situação do molde | O que permite avançar |
|---|---|---|
| Ordem de manutenção aberta | Em manutenção | Serviço concluído e registrado |
| Ordem encerrada | Aguardando amostra | Montagem só para try-out |
| Try-out feito | Aguardando amostra | Primeira peça de cada cavidade ativa medida e aprovada |
| Amostra aprovada | Disponível | Ordem de produção pode iniciar |

A aprovação guarda quem aprovou, quando, a versão do molde e as cavidades avaliadas. Se a amostra for reprovada, o molde volta para manutenção, e os ciclos do try-out continuam somados.

## Versão, postiço e molde família

Trocar um postiço pode mudar a peça, a vida restante ou as duas coisas. Recomendo um código permanente para o molde e uma versão para cada configuração. A versão guarda postiços montados, desenho da peça, data e aprovação.

Há uma armadilha na integração. Pela [OPC 40083, cláusula 15](https://reference.opcfoundation.org/specs/OPC-40083/15), a identificação enviada pela máquina vale para a configuração completa e muda quando um postiço é trocado ou desativado. Se o sistema usar esse valor como código do molde, o histórico pode se partir em dois. Mantenha uma tabela que ligue cada identificação da máquina ao código permanente.

Cada postiço também tem idade própria. Se um foi trocado quando o M-214 marcava 424.600, em 448.600 ele tem 24.000 ciclos. O estoque de pinos, molas e postiços de reserva segue o roteiro de [peças sobressalentes](https://tornostudio.com/blog/pecas-sobressalentes-manutencao-estoque-critico-sistema-aceite/).

No **molde família**, um ciclo gera itens diferentes. Com duas cavidades do item X e duas do Y, 1.000 ciclos produzem 2.000 peças de cada. O molde soma 1.000 ciclos, uma vez só.

Se o cliente exige aprovação de peça, a mudança no ferramental deve abrir uma pergunta: é preciso avisar ou submeter de novo? A resposta depende das regras do cliente, assunto do artigo sobre [PPAP](https://tornostudio.com/blog/ppap-aprovacao-peca-producao-sistema-aceite/).

## Molde do cliente: propriedade, marcação e uso autorizado

Para quem fornece ao setor automotivo, a [matriz da DNV sobre a IATF 16949](https://www.dnv.com/siteassets/images/pdf-documents/iatf-2009-to-2016-comparison-matrix.pdf) resume a cláusula 8.5.1.6. Ela pede gestão do ferramental próprio e do cliente, com manutenção, modificações, situação, propriedade e local. O do cliente leva marcação permanente e visível, que permita saber de quem é e para que serve. Li a matriz, e não a norma.

Na ISO 9001:2015, a cláusula 8.5.3 trata da propriedade do cliente. Segundo uma [consultoria](https://www.thecoresolution.com/clause-8-5-3-iso-9001-2015), ela pede cuidado com o bem e registro e comunicação em caso de perda, dano ou inadequação. A [ISO 9001:2026 saiu em setembro](https://www.iso.org/news/2026/09/ISO9001-2026), e não conferi essa cláusula na edição nova.

O contrato pode ir além. O [manual de fornecedores da Randoncorp](https://www.randoncorp.com/media/2722/manual_de_requisitos_para_fornecedores__9%C2%AA_edi%C3%A7%C3%A3o-16-1.pdf), de 2024, pede, para o ferramental que pertence a ela, comodato assinado, local coberto e identificado e comunicação de avaria. Vale para os fornecedores dela.

No sistema, recomendo quatro controles: foto da marcação, contrato anexado, lista de peças e clientes autorizados e bloqueio quando a ordem não está nessa lista. O dano registrado em molde de cliente deve gerar aviso ao responsável por esse contato.

## Molde em terceiro: o local muda, a contagem segue

No [controle de industrialização em terceiros](https://tornostudio.com/blog/industrializacao-terceiros-remessa-retorno-sistema-aceite/), o material vai, é consumido e volta como produto. O molde vai, fica, produz e volta mais gasto.

![Exemplo fictício de uma plaqueta metálica do molde M-214 presa por três correntes, intitulado O molde viaja, o dono fica. A corrente DONO termina em cliente. A corrente LOCAL se desloca de nossa fábrica, posição anterior em tracejado, para terceiro, posição atual. A corrente CONTAGEM termina em 448.600 ciclos, a leitura de saída. Na remessa, só a corrente LOCAL muda de lugar. Uma nota mostra o que acontece depois: 448.600 + 1.000 ciclos informados pelo terceiro = 449.600.](./torno-moldes-plaqueta-correntes.svg)

*Exemplo fictício: dono, local e contagem são três informações, e a remessa altera só o local. Ilustração original Torno Studio, 2026.*

A remessa muda o local e o responsável pela guarda. O dono permanece. A contagem parte da leitura de saída, 448.600. Se o terceiro informa 1.000 ciclos e 7.000 peças, com sete cavidades ativas, o total passa a 449.600, com origem "terceiro".

Combine quem lê o contador, com que frequência e com qual foto. No retorno, confira a leitura física. Se o molde é do cliente, registre também a autorização dele para a saída.

**O código fiscal fica com o fiscal da empresa.** Um caso mostra por quê: em 2023, a [SEFAZ-SP](https://legislacao.fazenda.sp.gov.br/Paginas/RC27285_2023.aspx) analisou moldes do imobilizado cedidos em comodato a um industrializador paulista e indicou o CFOP 5.554, de remessa de bem do imobilizado para uso fora. Havia comodato, e o código indicado foi o de imobilizado: o nome do contrato, sozinho, não deve escolher o código no sistema. A resposta vale para as premissas daquele caso, como todos os envolvidos em São Paulo e uso exclusivo dos moldes para a dona. Enviar o molde para conserto é outro motivo de saída. O sistema guarda contrato, nota de ida, nota de volta e local, com os códigos que o fiscal definir.

## Aviso de vida útil: limite com fonte e antecedência

O aviso precisa chegar enquanto ainda dá tempo de reformar ou comprar outro molde. No exemplo, a vida técnica acordada com o cliente é de 500.000 ciclos, com aviso em 80%, ou 400.000. Ele já tinha sido enviado antes da ordem A. Em 448.600, o M-214 usou 89,72% do limite e restam 51.400 ciclos.

O percentual foi escolhido para o exemplo. A Randoncorp usa esse mesmo valor: pede [comunicação quando o ferramental chega a 80% da vida útil](https://www.randoncorp.com/media/2722/manual_de_requisitos_para_fornecedores__9%C2%AA_edi%C3%A7%C3%A3o-16-1.pdf). Outro cliente pode pedir outra antecedência.

De onde vem o limite?

- **Molde de injeção:** a classificação da SPI, hoje PLASTICS, em [cópia pública](https://cdn2.hubspot.net/hubfs/12837/docs/Mold_Classification_Information_from_the_Society_of_Plastics_Industry_Inc-1.pdf), vai da classe 105, até 500 ciclos, à 101, de um milhão ou mais, com escopo de até 400 toneladas. O próprio texto avisa que a vida não pode ser garantida. Use como expectativa de compra.
- **Estampo:** um [artigo do STAMPING Journal](https://www.thefabricator.com/article/stamping/how-many-hits-does-it-take-to-get-to-the-end-of-a-tool-s-life-) relata respostas de 250 mil a 7 milhões de golpes e sugere consultar o histórico de estampos parecidos.

A vida contábil é outro campo. O [CPC 27](https://conteudo.cvm.gov.br/export/sites/cvm/menu/regulados/normascontabeis/cpc/CPC_27_rev_14.pdf) admite depreciação por unidades produzidas, e a controladoria decide se o contador do molde alimenta esse cálculo. O restante está em [controle patrimonial](https://tornostudio.com/blog/controle-patrimonial-ativo-imobilizado-sistema-aceite/).

## Critérios de aceite do controle de moldes

Antes de testar, a empresa responde: o vencimento bloqueia ou avisa? Quem autoriza exceção, e por quantos ciclos? Quem fecha cavidade? Que leitura prevalece? Que evidência libera o molde?

Rode em homologação, com o método de [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/). Cada caso parte da situação indicada, sem acumular os anteriores. "Molde em 448.600" é o M-214 depois da ordem C.

| Nº | Entrada | Resultado esperado |
|---|---|---|
| 1 | Molde em 412.600; apontar a ordem A: 12.000 ciclos, 8 ativas, 1.920 de refugo | 96.000 totais, 94.080 boas, contador em 424.600; o refugo não reduz os ciclos |
| 2 | Molde em 412.600; apontar só as peças totais e as cavidades ativas: A, 96.000 com 8; B, 90.000 com 6; C, 63.000 com 7 | O sistema calcula 12.000, 15.000 e 9.000 ciclos; contador em 448.600; faltam 1.400 para a preventiva; 443.725 indica divisão pela cavidade errada |
| 3 | Ordem E, 10.000 ciclos, começando com as 8 cavidades abertas: fechar a cavidade 6 após 4.000 | 74.000 peças; hora, autor e motivo gravados |
| 4 | Depois da ordem C, reabrir as oito cavidades | Ordens B e C não mudam; só as próximas usam 8 |
| 5 | Molde em 448.600; programar a ordem D: 35.000 peças, 7 ativas | Previsão de 453.600; alerta antes da liberação; bloqueio ou exceção nominal, conforme a regra |
| 6 | Trocar o contador em 448.600; o novo inicia em 9999950 e depois marca 0002300 | Soma 2.350; total 450.950; preventiva vencida em 950 ciclos; histórico dos dois contadores |
| 7 | Molde em 448.600; digitar 448.500, sem troca nem virada | Recusa ou pendência; o total não diminui |
| 8 | Molde em 448.600; rodar 300 ciclos sem peça | Total 448.900; zero peça; motivo registrado |
| 9 | Molde em 450.000, última preventiva em 400.000; concluir a preventiva | Contagem desde a preventiva em 0; total segue 450.000; próxima em 500.000, junto do limite de vida, com os dois avisos visíveis |
| 10 | Após o teste 9, fazer try-out de 40 ciclos e tentar iniciar a produção sem amostra aprovada | Total 450.040; situação "aguardando amostra"; a ordem de produção não inicia |
| 11 | Molde em 448.600; na injetora 1, a leitura vai de 2.300.000 a 2.301.000; na 2, de 850.000 a 850.400 | Soma 1.000 + 400; total 450.000; as leituras acumuladas das máquinas não entram no molde |
| 12 | Usar o molde do cliente em peça de outro cliente | Bloqueio por falta de autorização; tentativa registrada |
| 13 | Enviar ao terceiro em 448.600; ele informa 1.000 ciclos e 7.000 peças, com 7 ativas | Local muda, dono não; total 449.600 com origem "terceiro"; o retorno pede a leitura física |
| 14 | Contador do molde: enviar 448.900, lido às 10h, duas vezes; depois chega 448.700, lido às 9h | Total 448.900, sem duplicar; a leitura das 9h entra no horário dela ou vai para pendência |

O teste 10 é o único que continua outro. O 14 simula a volta de uma queda de rede; a regra para a mensagem repetida está em [evento duplicado na integração](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/).

**Recomendo reprovar o aceite** se a mudança de cavidade reescrever ordens antigas, se a troca de contador reduzir o total ou se o encerramento da manutenção liberar o molde sozinho.

## Planilha, ERP, MES ou sob medida

**Planilha** pode bastar com poucos moldes, uma pessoa responsável e leitura do contador físico a cada desmontagem. Ela perde força quando cavidades mudam durante a ordem, quando há moldes em vários locais ou quando alguém precisa impedir a liberação.

**ERP ou MES** é por onde recomendo começar se a empresa já tem um. O ERP costuma guardar ordem, item e nota. O MES fica mais perto da máquina e da cavidade. Rode os 14 testes no módulo atual e anote os que falham.

**Sob medida** faz sentido para uma lacuna delimitada: leitura por celular com foto, conversão por cavidade com vigência, liberação por amostra ou coleta de ciclos no terceiro. Recomendo integrar ao ERP e deixar claro qual sistema é dono do contador. Não recomendo contratar se o módulo atual passa nos testes ou se ninguém responde pela cavidade ativa.

## O que este artigo não decide

Os limites de ciclos são inventados. Projeto do molde, parâmetros de processo e segurança na troca ficam com os responsáveis técnicos. Contrato, código fiscal e contabilidade ficam com quem responde por essas áreas. Não testei os softwares e contadores citados, e as páginas de fornecedores aparecem como exemplo de modelagem.

## Próximo passo

Escolha três moldes: um com cavidade fechada, um do cliente e um que já trocou de contador ou de máquina. Para cada um, tente responder quantos ciclos ele tem, de onde veio o número e quem liberou a última produção. Resposta que faltar vira requisito. A [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar essa lista em regras, integrações e testes de aceite.

*Fontes conferidas em 29 de dezembro de 2026 com ferramenta que devolve um extrato da página, e não o texto bruto. O manual da Randoncorp foi lido em parte. Da OPC 40083, consultei as cláusulas 15 e 18. Não li os textos originais da IATF 16949 e da ISO 9001. Não confirmei se houve alteração posterior no CPC 27. Confira os textos em vigor, o contrato do cliente e o manual do molde antes de decidir.*
