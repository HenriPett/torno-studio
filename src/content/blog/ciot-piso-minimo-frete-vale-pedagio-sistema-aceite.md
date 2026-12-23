---
content_id: torno-artigo-pt-20261223-ciot-piso-minimo-vale-pedagio
intent_id: buyer-freight-hiring-ciot-minimum-floor-toll-voucher-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'CIOT, piso mínimo de frete e vale-pedágio do lado do embarcador: quem gera em cada arranjo, ordem das validações, tabela por vigência, prazos de cancelamento e encerramento, MDF-e, pagamento, exceções, evidências e critérios de aceite'
h1: 'CIOT, piso mínimo de frete e vale-pedágio: o que validar antes do embarque'
seo_title: 'CIOT, piso mínimo de frete e vale-pedágio | Torno'
seo_description: 'Quem gera o CIOT, como calcular o piso mínimo de frete sem o pedágio e o que testar no sistema do embarcador antes do aceite.'
summary: 'Roteiro para logística, fiscal, compras e TI de quem contrata frete de terceiros: quem gera o CIOT, cálculo do piso com tabela por vigência, vale-pedágio separado, prazos, MDF-e, pagamento, exceções, evidências e testes de aceite.'
primary_question: 'O que o embarcador deve validar sobre CIOT, piso mínimo de frete e vale-pedágio antes do embarque, e que testes fazer no sistema antes do aceite?'
proposed_path: '/blog/ciot-piso-minimo-frete-vale-pedagio-sistema-aceite/'
canonical_url: 'https://tornostudio.com/blog/ciot-piso-minimo-frete-vale-pedagio-sistema-aceite/'
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Logística, fiscal, compras e TI de indústrias, distribuidores e outros embarcadores que contratam frete rodoviário de terceiros.'
buyer_stage: 'Especificação, contratação e aceite do sistema de contratação de frete.'
scope: 'Geração do CIOT por arranjo; ordem das validações; piso com tabela versionada; vale-pedágio; prazos; vínculo com o MDF-e; pagamento; sanções; exceções; permissões; evidências; exemplo fictício; aceite.'
not_scope: 'Parecer jurídico ou fiscal; emissão e encerramento do MDF-e; auditoria do CT-e; gestão de frota própria; transporte internacional; escolha de software ou de instituição de pagamento.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-23T11:24:48Z'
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
  - path: https://tornostudio.com/blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/
    reason: 'Trata emissão, eventos e encerramento do manifesto; aqui o CIOT e o IDVPO que entram nele.'
  - path: https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/
    reason: 'Trata a conferência do CT-e depois da viagem; aqui a validação do frete antes do embarque.'
  - path: https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/
    reason: 'Trata cotação e pedido em geral; aqui o piso e o pedágio dentro da proposta de frete.'
  - path: https://tornostudio.com/blog/roteirizacao-entregas-rotas-sistema-aceite/
    reason: 'Trata o planejamento de rotas; aqui a distância usada no cálculo do piso.'
  - path: https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/
    reason: 'Trata datas e fusos em geral; aqui o limite de cancelamento do CIOT.'
  - path: https://tornostudio.com/blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/
    reason: 'Trata o lote e o retorno do banco; aqui a conferência do frete antes do lote.'
  - path: https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/
    reason: 'Trata as regras gerais de aprovação; aqui o que não pode ser liberado.'
  - path: https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/
    reason: 'Trata a ausência do aprovador; aqui a decisão com o caminhão na doca.'
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: 'Trata a matriz geral de perfis; aqui a separação entre compras, logística, fiscal e financeiro.'
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: 'Trata o conteúdo do registro; aqui as evidências por viagem.'
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: 'Trata o reenvio em integrações; aqui o risco de gerar dois CIOTs.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar a contratação de frete em regras escritas e critérios de aceite.'
claims_and_sources:
  - classification: FATO
    claim: 'Lei 13.703/2018, redação da Lei 15.485/2026: registro prévio pelo CIOT, quem gera, bloqueio abaixo do piso, vínculo com o MDF-e, multa de R$ 10.500 e quitação em até 30 dias úteis (art. 7º); atualização das tabelas, indenização de até 2 vezes o piso e multa majorada de até R$ 1 milhão (arts. 5º e 5º-E).'
    reference: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13703.htm'
    entity: 'Presidência da República'
    source_date: '2018-08-08'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. A inclusão do embarcador no art. 5º-E é leitura da Torno. Regulamentação da multa majorada não confirmada.'
  - classification: FATO
    claim: 'Lei 15.485/2026, art. 9º: novas penalidades só para fatos posteriores aos atos que as regulamentarem.'
    reference: 'https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15485.htm'
    entity: 'Presidência da República'
    source_date: '2026-08-05'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Leitura parcial.'
  - classification: FATO
    claim: 'Portaria SUROC 6/2026, com a Portaria SUROC 16/2026: quem gera o CIOT e delegação sem eximir o contratante (art. 3º); efeito do recebimento (arts. 4º e 5º); dados (arts. 6º e 9º a 14); tipos de operação (art. 7º); equiparados (art. 8º); piso na lotação e data considerada na contingência (art. 15); encerramento e cancelamento (arts. 18 e 20); contingência de 168 horas (arts. 25 e 26).'
    reference: 'https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&tipo=POR&numeroAto=00000006&seqAto=000&valorAno=2026&orgao=SUROC%2FANTT%2FMT&cod_modulo=623&cod_menu=9230'
    entity: 'ANTT, ANTTLegis'
    source_date: '2026-04-23'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. A separação entre tipo de cadastro e piso aplicável é leitura da Torno. Contagem por hora ou data e em dias corridos não confirmada.'
  - classification: FATO
    claim: 'A página CIOT para todos descreve quem gera o código e o meio em cada contratação; a contingência não afasta o piso.'
    reference: 'https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1'
    entity: 'ANTT'
    source_date: '2026-05-14'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Data de publicação da página. Não trata expressamente de carga própria em veículo próprio.'
  - classification: FATO
    claim: 'Resolução ANTT 5.867/2020: fórmula do piso, tabelas A a D, contagem de eixos e itens fora do piso.'
    reference: 'https://www.normasbrasil.com.br/norma/resolucao-5867-2020_388948.html'
    entity: 'ANTT, cópia no Normas Brasil'
    source_date: '2020-01-14'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Cópia parece parar em redação de 2022; texto consolidado de dezembro de 2026 não lido. Multa-base omitida por esse motivo.'
  - classification: FATO
    claim: 'Portaria SUROC 22/2026: tabela A, carga geral, 6 eixos, CCD 7,5347 e CC 671,93; 5 eixos, 6,8284 e 657,56; tabela C, 6 eixos, 6,4924 e 231,17.'
    reference: 'https://www.contadores.cnt.br/legislacoes/portaria-suroc-no-22-de-28-09-2026.html'
    entity: 'ANTT, cópia na CNT'
    source_date: '2026-09-28'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Última portaria localizada; ausência de norma posterior não confirmada em fonte oficial. Fontes divergem entre vigência em 30/09 e 01/10/2026.'
  - classification: FATO
    claim: 'Resolução ANTT 6.078/2026: dado divergente para burlar a regra está entre as infrações.'
    reference: 'https://www.contadores.cnt.br/legislacoes/resolucao-antt-no-6078-de-24-03-2026.html'
    entity: 'ANTT, cópia na CNT'
    source_date: '2026-03-24'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Cópia com trechos omitidos.'
  - classification: FATO
    claim: 'Lei 10.209/2001: pedágio a cargo do embarcador (art. 1º), vale-pedágio fora do frete (art. 2º) e indenização de 2 vezes o frete (art. 8º).'
    reference: 'https://www.planalto.gov.br/ccivil_03/Leis/LEIS_2001/L10209.htm'
    entity: 'Presidência da República'
    source_date: '2001-03-23'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Leitura parcial.'
  - classification: FATO
    claim: 'Perguntas frequentes do vale-pedágio: fornecimento até o embarque, modelos habilitados, vedação de dinheiro, exceções e IDVPO no campo nCompra do MDF-e.'
    reference: 'https://www.gov.br/antt/pt-br/assuntos/cargas/vale-pedagio-obrigatorio/perguntas-frequentes-vpo'
    entity: 'ANTT'
    source_date: '2026-06-30'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Data informada na página.'
  - classification: FATO
    claim: 'Resolução ANTT 6.024/2023: cobertura das praças da rota e multa de R$ 3.000 por veículo e viagem (arts. 4º, 7º e 23).'
    reference: 'https://www.lex.com.br/resolucao-antt-no-6-024-de-3-de-agosto-de-2023/'
    entity: 'ANTT, cópia na Lex'
    source_date: '2023-08-03'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Cópia em site de terceiro.'
  - classification: FATO
    claim: 'Lei 11.442/2007, art. 5º-A: pagamento do TAC em conta própria, de cônjuge, companheiro ou parente até o segundo grau, por indicação dele, com vedação de outros meios.'
    reference: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/Lei/L11442.htm'
    entity: 'Presidência da República'
    source_date: '2007-01-05'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Leitura parcial. Detalhes da indicação de conta também na Resolução 6.078/2026.'
  - classification: FATO
    claim: 'A ANTT mantém página sobre carga, descarga e estadia.'
    reference: 'https://www.gov.br/antt/pt-br/assuntos/cargas/carga-descarga'
    entity: 'ANTT'
    source_date: '2026-05-13'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Usada como referência para o registro de chegada e saída.'
  - classification: FATO
    claim: 'Desde 23/11/2026, MDF-e sem CIOT pode ser rejeitado nas operações abrangidas; o emitente de carga própria entra se informar o tipo de transportador.'
    reference: 'https://lefosse.com/noticias/alerta/a-partir-de-23-de-novembro-mdf-e-podera-ser-rejeitado-pela-ausencia-de-ciot-com-impactos-sobre-operacoes-de-transporte-de-cargas/'
    entity: 'Lefosse'
    source_date: '2026-10-30'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Fonte secundária. Nota Técnica MDF-e 2026.001 e Ajuste SINIEF 3/2026 não lidos.'
  - classification: FATO
    claim: 'A Rejeição 684 confere a presença do CIOT no MDF-e.'
    reference: 'https://ndd.tech/logistica-blog/ciot-no-mdf-e/'
    entity: 'NDD'
    source_date: 'SEM DADO'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Material de fornecedor, fonte secundária.'
  - classification: FATO
    claim: 'O CIOT de lotação não pode ser retificado.'
    reference: 'https://braincargo.com.br/blog/cancelar-encerrar-retificar-ciot/'
    entity: 'BrainCargo'
    source_date: 'SEM DADO'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Blog de fornecedor que cita FAQ da ANTT não lida. No texto da portaria, a retificação de lotação não foi localizada.'
  - classification: FATO
    claim: 'Análise associa as sanções progressivas do piso aos transportadores.'
    reference: 'https://www.mattosfilho.com.br/unico/lei-descumprimento-pisos-frete-rodoviario/'
    entity: 'Mattos Filho'
    source_date: 'SEM DADO'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Fonte secundária; o artigo aponta diferença em relação ao texto do art. 5º-E.'
  - classification: FATO
    claim: 'Em agosto de 2026, as ações sobre o piso não tinham julgamento de mérito.'
    reference: 'https://conjur.com.br/2026-ago-07/nova-lei-do-frete-nao-resolve-controversia-sobre-constitucionalidade-do-piso-minimo/'
    entity: 'ConJur'
    source_date: '2026-08-07'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Fonte secundária. Andamento no portal do STF não consultado.'
  - classification: FATO
    claim: 'Análise informa processos suspensos, piso exigível e autuações mantidas.'
    reference: 'https://perman.adv.br/exigivel-mas-nem-tanto-a-realidade-sub-judice-do-piso-minimo-do-frete/'
    entity: 'Perman Advogados'
    source_date: '2026-08-27'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Fonte secundária; data de referência da informação. Situação posterior não confirmada.'
  - classification: FATO
    claim: 'ADI 6.031: constitucional a indenização do art. 8º da Lei 10.209/2001.'
    reference: 'https://legis.senado.leg.br/norma/32050332'
    entity: 'Senado Federal'
    source_date: '2020-03-26'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Data do acórdão; inteiro teor não lido.'
  - classification: FATO
    claim: 'Leitura de que frota própria com carga própria fica fora do CIOT.'
    reference: 'https://simplifique.contmatic.com.br/blogs/ciot-para-frota-propria'
    entity: 'Contmatic'
    source_date: 'SEM DADO'
    checked_at: '2026-12-23T11:24:48Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada entre 16/10 e 23/12/2026; conferir no original antes de citar literalmente. Fonte secundária; sem confirmação expressa na página da ANTT.'
  - classification: FATO
    claim: 'Perguntas frequentes sobre pagamento de frete: TAC e equiparados não podem receber em dinheiro ou carta-frete.'
    reference: 'https://www.gov.br/antt/pt-br/assuntos/cargas/pagamento-eletronico-de-fretes-pef-ciot/perguntas-frequentes-pef'
    entity: 'ANTT'
    source_date: '2026-07-03'
    checked_at: '2026-12-23T11:27:12Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada. Data informada na página.'
  - classification: FATO
    claim: 'A ANTT prepara a 9ª revisão da metodologia do piso, com avanço previsto entre o fim de 2026 e o início de 2027.'
    reference: 'https://www.gov.br/antt/pt-br/assuntos/ultimas-noticias-antt/antt-prepara-nova-revisao-dos-pisos-minimos-do-frete-com-foco-nas-diferentes-realidades-do-transporte-de-cargas'
    entity: 'ANTT'
    source_date: '2026-11-17'
    checked_at: '2026-12-23T11:27:12Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada. Previsão da agência; texto da nova regra não localizado.'
  - classification: FATO
    claim: 'Em 19/12/2026, a Portaria SUROC 22/2026 ainda era tratada como a tabela em vigor.'
    reference: 'https://www.eba.com.br/2026/12/19/retrospectiva-2026-do-frete-8-mudancas-que-marcaram-o-ano/'
    entity: 'EBA'
    source_date: '2026-12-19'
    checked_at: '2026-12-23T11:27:12Z'
    limit: 'Lido por ferramenta que extrai trechos, em cópia guardada. Material de empresa do setor, fonte secundária.'
  - classification: HIPÓTESE
    claim: 'A Indústria Exemplo, a rota, a proposta, o pedágio, as datas da viagem e as regras internas são modelo editorial.'
    reference: 'Modelo editorial; contas e datas conferidas em Python em 23/12/2026: 500 × 7,5347 = 3.767,35; + 671,93 = 4.439,28; 4.600 − 320 = 4.280; 4.439,28 − 4.280 = 159,28; 4.600 − 4.439,28 = 160,72; 4.439,28 + 320 = 4.759,28; 5 eixos = 4.071,76; tabela C = 3.477,37; 2 × 4.439,28 = 8.878,56.'
    entity: 'Torno'
    limit: 'Não representam cliente, sistema entregue nem orientação jurídica. O exemplo supõe a Portaria SUROC 22/2026 em vigor em janeiro de 2027.'
---

*Leitura estimada: 14 minutos.*

**Antes do embarque, o sistema precisa responder a três perguntas: quem gera o CIOT desta viagem, se o frete sem pedágio alcança o piso mínimo e se o vale-pedágio foi fornecido à parte.** Com CIOT, piso mínimo de frete e pedágio conferidos juntos, um valor abaixo do piso aparece na cotação. Conferidos separados, ele aparece com o caminhão na doca, quando corrigir ficou difícil.

CIOT é o código que identifica a operação de transporte na ANTT. A [Lei 13.703/2018, art. 7º](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13703.htm), com a redação da Lei 15.485/2026, exige o registro prévio de toda operação remunerada de transporte rodoviário de cargas.

**Antes do aceite, faça três provas:** uma proposta com pedágio embutido, uma viagem com um eixo a menos no cadastro e um dado errado descoberto menos de 24 horas antes do início.

Este artigo não é parecer jurídico nem recomenda software. A empresa, a rota e a proposta do exemplo são inventadas. Os coeficientes do piso vêm da última portaria que localizei.

## Quem gera o CIOT em cada arranjo

Quatro siglas ajudam. **TAC** é o transportador autônomo. **ETC** é a empresa de transporte. **CTC** é a cooperativa. **RNTRC** é o registro de todos eles na ANTT.

A resposta depende de quem você contratou e de quem vai dirigir:

| Arranjo | Quem gera | Por qual meio |
|---|---|---|
| Embarcador contrata TAC ou equiparado | O embarcador | Instituição de pagamento habilitada |
| Embarcador contrata ETC, que executa a viagem | A ETC | Sistema da ANTT ou instituição de pagamento |
| ETC contratada subcontrata TAC | A ETC que subcontratou | Instituição de pagamento |
| ETC contratada subcontrata outra ETC | A ETC que executa | Sistema da ANTT ou instituição de pagamento |

Nas linhas 2 e 4, a ETC é a que não se equipara a TAC. Na linha 3, o equiparado conta como TAC. As fontes são o [art. 7º da lei](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13703.htm), a [Portaria SUROC 6/2026, art. 3º](https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&tipo=POR&numeroAto=00000006&seqAto=000&valorAno=2026&orgao=SUROC%2FANTT%2FMT&cod_modulo=623&cod_menu=9230) e a [página da ANTT sobre o CIOT](https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1).

![Placa rodoviária verde intitulada Quem gera o CIOT, com uma estrada que se divide em quatro saídas. Saída 1: embarcador contrata TAC ou equiparado; gera o embarcador, por instituição de pagamento. Saída 2: embarcador contrata ETC, que executa; gera a ETC, pelo sistema da ANTT ou por instituição de pagamento. Saída 3: ETC subcontrata TAC; gera a ETC que subcontratou, por instituição de pagamento. Saída 4: ETC subcontrata outra ETC; gera a ETC que executa, pelo sistema da ANTT ou por instituição de pagamento. Placa menor abaixo: empresa pequena pode ser equiparada a TAC; confira a frota no RNTRC.](./torno-ciot-placa-quem-gera.svg)

*Resumo da Lei 13.703/2018, art. 7º, e da Portaria SUROC 6/2026, art. 3º. Ilustração original Torno Studio, 2026.*

**O erro provável está no equiparado.** Pela [Portaria 6, art. 8º](https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&tipo=POR&numeroAto=00000006&seqAto=000&valorAno=2026&orgao=SUROC%2FANTT%2FMT&cod_modulo=623&cod_menu=9230), a ETC com até três veículos no RNTRC e todas as cooperativas são equiparadas ao TAC. Uma transportadora com CNPJ pode, portanto, deixar a geração com você. A portaria admite delegar a tarefa a essa ETC ou à cooperativa, mas avisa que isso não exime o contratante das obrigações e penalidades (art. 3º, § 1º). Você delega a geração, não a responsabilidade.

Recomendo que o cadastro guarde o tipo de transportador e a quantidade de veículos com a data da consulta. O arranjo é calculado por viagem, porque a frota muda e a subcontratação pode surgir depois do pedido.

Se a ETC gera, você ainda precisa do número, da data e dos dados declarados antes de liberar a carga. Peça isso no contrato.

## O que validar, e em que ordem

A Portaria 6 pede dados do contratante, do contratado, dos veículos, da carga, da origem, do destino, do frete e do pagamento. A lei acrescenta o prazo de quitação.

A ordem abaixo é recomendação minha. Cada etapa usa um dado que a anterior já fixou.

| Ordem | Validação | Se falhar |
|---|---|---|
| 1 | Arranjo definido e RNTRC ativo | Não cota |
| 2 | Origem, destino, distância e sua fonte | Pede correção |
| 3 | Veículos da composição e total de eixos | Pede correção |
| 4 | Tipo de carga e tabela do piso | Fila da logística |
| 5 | Pedágio da rota separado do frete | Volta a compras |
| 6 | Frete sem pedágio igual ou maior que o piso | Bloqueia |
| 7 | Forma, conta e prazo de pagamento | Bloqueia a geração |
| 8 | Conferência final e geração do CIOT | Fila com prazo |
| 9 | Vale-pedágio fornecido | Não embarca |
| 10 | MDF-e autorizado com o CIOT | Não sai |

O CIOT só vale depois que a ANTT recebe os dados, e o recebimento não atesta que a operação está conforme (Portaria 6, arts. 4º e 5º). Por isso, "CIOT gerado" e "viagem conferida" devem ser situações diferentes na tela.

A cotação e o pedido ficam no [processo de compras](https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/). A distância e as paradas podem vir da [roteirização](https://tornostudio.com/blog/roteirizacao-entregas-rotas-sistema-aceite/). Guarde qual fonte de distância foi usada: dois mapas podem dar dois pisos.

## Como calcular o piso com a tabela certa

A fórmula está na [Resolução ANTT 5.867/2020, art. 5º](https://www.normasbrasil.com.br/norma/resolucao-5867-2020_388948.html):

**piso = distância × coeficiente de deslocamento (CCD) + coeficiente de carga e descarga (CC)**

Li essa resolução em cópia que parece parada em 2022. Confirme a redação atual antes de programar. Nessa cópia:

- a tabela A vale para lotação com a composição completa; a B, só para a unidade de tração;
- as tabelas C e D são as equivalentes para alto desempenho;
- contam todos os eixos da composição, suspensos ou não;
- lucro, pedágio, despesas administrativas e tributos ficam fora do piso;
- o retorno vazio, quando obrigatório, tem cálculo próprio.

**A tabela muda com frequência.** A [lei, art. 5º](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13703.htm), prevê atualização até 20 de janeiro e 20 de julho. Prevê também um ajuste extraordinário quando o combustível varia 5% ou mais.

A última que localizei é a [Portaria SUROC 22, de 28/09/2026](https://www.contadores.cnt.br/legislacoes/portaria-suroc-no-22-de-28-09-2026.html), lida em cópia da CNT. As fontes divergem sobre o início da vigência: 30/09 ou 01/10/2026. Não encontrei portaria posterior, e uma [retrospectiva do setor de 19/12/2026](https://www.eba.com.br/2026/12/19/retrospectiva-2026-do-frete-8-mudancas-que-marcaram-o-ano/) ainda a trata como a tabela em vigor. Não confirmei isso em fonte oficial. Confira no site da ANTT no dia do uso.

A metodologia também pode mudar. Em novembro, a ANTT informou que [prepara nova revisão das regras do piso](https://www.gov.br/antt/pt-br/assuntos/ultimas-noticias-antt/antt-prepara-nova-revisao-dos-pisos-minimos-do-frete-com-foco-nas-diferentes-realidades-do-transporte-de-cargas), entre o fim de 2026 e o início de 2027. Deixe a fórmula parametrizada, e não só os coeficientes.

Para o sistema, isso vira quatro requisitos:

1. Cada coeficiente tem portaria, tabela, tipo de carga, eixos, início e fim de vigência.
2. A tabela nova entra como versão nova, com autor e segunda conferência.
3. Cada viagem guarda a versão usada e a conta completa.
4. A troca de tabela recalcula as viagens ainda não iniciadas e avisa quais ficaram abaixo.

Falta uma decisão: qual data escolhe a tabela? Contratação, geração do CIOT e início da viagem podem cair em vigências diferentes. A Portaria 6 só responde para a contingência: a fiscalização considera a data prevista de início (art. 15, § 2º). Para os demais casos, não localizei regra expressa. Leve ao jurídico e grave a regra aprovada. Até lá, uma saída prudente é exigir o maior dos pisos.

### Lotação e fracionada

O bloqueio automático pelo piso alcança a carga lotação. A Portaria 6 traz duas regras que parecem iguais. A operação com um único contratante é cadastrada como lotação (art. 7º, § 1º). Porém, ter um único contratante, isoladamente, não caracteriza lotação para o piso (art. 15, § 3º).

Minha leitura: use dois campos, "tipo de cadastro no CIOT" e "piso aplicável". Quem preenche o segundo precisa de um critério escrito pelo jurídico.

## Exemplo fictício: a proposta de R$ 4.600,00

A **Indústria Exemplo** contrata um TAC com cavalo e carreta próprios para uma viagem de lotação. São 500 km, carga geral, seis eixos e tabela A. A viagem começa na terça, 12/01/2027, e o exemplo supõe que a Portaria SUROC 22/2026 ainda esteja em vigor.

| Item | Conta | Valor |
|---|---|---|
| Deslocamento | 500 × R$ 7,5347 | R$ 3.767,35 |
| Carga e descarga | Coeficiente fixo | R$ 671,93 |
| **Piso, sem pedágio** | 3.767,35 + 671,93 | **R$ 4.439,28** |

A proposta chega por mensagem: "R$ 4.600,00 com pedágio incluso". O pedágio da rota é R$ 320,00.

**A comparação ingênua aprova.** Ela compara R$ 4.600,00 com R$ 4.439,28 e encontra uma folga de R$ 160,72. Mas o primeiro valor tem pedágio e o segundo não.

**A comparação correta bloqueia.** Sem o pedágio, o frete é de R$ 4.280,00. Faltam R$ 159,28 para o piso.

![Barra horizontal com o selo exemplo fictício, intitulada R$ 4.600,00 com pedágio incluso não alcança o piso. A barra da proposta soma R$ 4.600,00 e se divide em frete, R$ 4.280,00, e pedágio, R$ 320,00. Abaixo, a barra do piso mede R$ 4.439,28, formada por deslocamento, 500 km vezes 7,5347, R$ 3.767,35, e carga e descarga, R$ 671,93. Uma linha vertical marca o piso e cruza o trecho do pedágio. Entre o fim do frete e a linha, a diferença destacada em vermelho: faltam R$ 159,28. Duas notas: comparação ingênua, 4.600,00 contra 4.439,28, passa com folga de R$ 160,72; comparação correta, 4.280,00 contra 4.439,28, bloqueia. Rodapé: tabela A, carga geral, 6 eixos, Portaria SUROC 22/2026.](./torno-ciot-pedagio-embutido.svg)

*Exemplo fictício: rota, proposta e pedágio inventados; coeficientes da Portaria SUROC 22/2026. Ilustração original Torno Studio, 2026.*

Para seguir, o frete precisa subir para pelo menos R$ 4.439,28, com os R$ 320,00 de vale-pedágio à parte. O custo dos dois itens passa a R$ 4.759,28.

Declarar os R$ 4.600,00 como frete faria o bloqueio automático passar, com um valor que não corresponde ao frete combinado. A [Resolução 6.078/2026](https://www.contadores.cnt.br/legislacoes/resolucao-antt-no-6078-de-24-03-2026.html) inclui entre as infrações o dado divergente usado para burlar a regra.

Outros dois erros escondem a mesma falta:

- **Cinco eixos em vez de seis.** O piso cai para R$ 4.071,76, e os R$ 4.280,00 passam.
- **Tabela C em vez de A.** O piso cai para R$ 3.477,37, e os R$ 4.280,00 também passam.

## Vale-pedágio separado do frete

A [Lei 10.209/2001](https://www.planalto.gov.br/ccivil_03/Leis/LEIS_2001/L10209.htm) atribui o pedágio ao embarcador e diz que o vale-pedágio não integra o frete. Quem subcontrata também pode ficar com essa obrigação. As [perguntas frequentes da ANTT](https://www.gov.br/antt/pt-br/assuntos/cargas/vale-pedagio-obrigatorio/perguntas-frequentes-vpo) acrescentam:

- o fornecimento é antecipado, até o embarque;
- só valem os modelos de fornecedoras habilitadas, e dinheiro não é aceito;
- cláusula que dispensa o vale não produz efeito para a agência;
- há exceções, como carga fracionada com mais de um embarcador, carga própria em veículo próprio e veículo vazio, salvo quando o contrato obriga a rodar vazio.

A [Resolução 6.024/2023](https://www.lex.com.br/resolucao-antt-no-6-024-de-3-de-agosto-de-2023/) exige cobrir todas as praças da rota contratada, na categoria do veículo.

No sistema, o vale tem valor, rota, categoria, fornecedora, data, hora e identificador, o IDVPO. Mudou a rota ou a quantidade de eixos, o valor é recalculado. A conferência do pedágio cobrado no CT-e continua na [auditoria de frete](https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/).

## Os prazos que comandam o projeto

Para lotação, a [Portaria 6, art. 18](https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&tipo=POR&numeroAto=00000006&seqAto=000&valorAno=2026&orgao=SUROC%2FANTT%2FMT&cod_modulo=623&cod_menu=9230), permite duas ações depois de gerar o CIOT:

- **cancelar**, até 24 horas antes da data de início da operação;
- **encerrar**, até 5 dias após o término previsto. Depois disso, o encerramento é automático.

O cancelamento também é vedado quando há consulta de fiscalização ou auditoria sobre a operação.

Não encontrei retificação para lotação no texto. Um [blog do setor](https://braincargo.com.br/blog/cancelar-encerrar-retificar-ciot/) diz que ela não é permitida. A carga fracionada pode ser retificada até o encerramento.

**A consequência de projeto é direta:** um eixo errado, percebido no dia do embarque, já não tem cancelamento no prazo. A conferência precisa terminar antes da geração. A geração, por sua vez, deve deixar algumas horas úteis antes do limite.

![Linha do tempo da viagem, com o selo exemplo fictício, intitulada Depois de segunda, 8h, não dá mais para cancelar. Sete marcos em janeiro de 2027. Quinta 07/01, 10h: validar arranjo, eixos, piso e pedágio. Sexta 08/01, 14h: gerar o CIOT. Segunda 11/01, 8h: limite de cancelamento, 24 h antes do início. Segunda 11/01, 15h: vale-pedágio fornecido; o limite é o embarque. Terça 12/01, 7h30: MDF-e autorizado com o CIOT; início da viagem às 8h. Quarta 13/01, 18h: término previsto. Segunda 18/01: limite para encerrar, 5 dias após o término previsto. O trecho entre sexta 14h e segunda 8h aparece em verde, com a legenda ainda cancela. O trecho entre segunda 8h e terça 8h aparece em vermelho, com a legenda erro sem cancelamento no prazo.](./torno-ciot-regua-viagem.svg)

*Exemplo fictício, com prazos da Portaria SUROC 6/2026 para lotação, contados em horas e dias corridos. Ilustração original Torno Studio, 2026.*

No exemplo, o CIOT sai na sexta, 08/01, às 14h. O limite para cancelar é segunda, 11/01, às 8h. Quase todo esse intervalo é fim de semana. Se ninguém confere na sexta, a janela existe só no papel.

A norma fala em "data do início". Confirme com a instituição de pagamento se o sistema dela conta a hora declarada ou a data, e se os 5 dias são corridos. Se contar só a data, o limite do exemplo pode recuar para a 0h de segunda. Na dúvida, configure o alerta pela leitura mais curta. Veja também [datas e fusos em prazos](https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/).

**Contingência é só para falha técnica.** A transmissão deve ocorrer em até 168 horas da geração, conforme os arts. 25 e 26. A contingência não dispensa o piso.

## O CIOT dentro do MDF-e

A lei manda vincular o CIOT ao MDF-e. Segundo análise do escritório [Lefosse](https://lefosse.com/noticias/alerta/a-partir-de-23-de-novembro-mdf-e-podera-ser-rejeitado-pela-ausencia-de-ciot-com-impactos-sobre-operacoes-de-transporte-de-cargas/) e material da [NDD](https://ndd.tech/logistica-blog/ciot-no-mdf-e/), a SEFAZ aplica desde 23/11/2026 a **Rejeição 684** nas operações abrangidas quando falta o CIOT. Não li a nota técnica original.

Duas limitações importam:

1. A regra confere se o CIOT está presente. Ela não confere o valor do frete.
2. Pelas mesmas fontes, quem emite como transportador de carga própria só entra na regra se informar o tipo de transportador.

O segundo ponto afeta o embarcador que emite o MDF-e ao contratar um autônomo. Um campo em branco pode deixar passar um documento sem CIOT. Recomendo que seu sistema bloqueie antes, sem depender da SEFAZ.

O IDVPO também vai no MDF-e, no campo nCompra, segundo a [ANTT](https://www.gov.br/antt/pt-br/assuntos/cargas/vale-pedagio-obrigatorio/perguntas-frequentes-vpo). A emissão, os eventos e o encerramento do manifesto estão no artigo sobre [MDF-e](https://tornostudio.com/blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/). Encerrar o MDF-e e encerrar o CIOT são ações separadas.

## Pagamento do frete

Para TAC e equiparados, a [Lei 11.442/2007, art. 5º-A](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/Lei/L11442.htm), exige pagamento em conta e veda outros meios. As [perguntas frequentes da ANTT sobre pagamento](https://www.gov.br/antt/pt-br/assuntos/cargas/pagamento-eletronico-de-fretes-pef-ciot/perguntas-frequentes-pef) citam dinheiro e carta-frete entre os proibidos. A conta pode ser do próprio TAC ou, por indicação dele, de cônjuge, companheiro ou parente até o segundo grau. O contratante não pode impor a conta.

O prazo máximo de quitação é de 30 dias úteis e deve constar do CIOT, pelo [art. 7º, § 12, da Lei 13.703](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13703.htm). Uma condição comercial de 60 dias precisa ser barrada na cotação. Peça ao jurídico o marco inicial da contagem.

Antes de liberar o título para o [pagamento em lote](https://tornostudio.com/blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/), compare valor pago, valor declarado, titular da conta e prazo. Desconto feito depois da viagem merece bloqueio próprio, porque pode levar o frete para baixo do piso.

## Sanções e o que está em disputa

| Situação | Consequência prevista | Fonte |
|---|---|---|
| Descumprir o registro da operação | Multa de R$ 10.500 | [Lei 13.703, art. 7º, § 7º](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13703.htm) |
| Pagar abaixo do piso | Indenização ao transportador de até 2 vezes o piso aplicável, além de sanção administrativa | Lei 13.703, art. 5º, § 4º |
| Contratar abaixo do piso com reincidência | Multa majorada de até R$ 1 milhão | Lei 13.703, art. 5º-E |
| Não fornecer o vale-pedágio | Multa de R$ 3.000 por veículo e viagem | [Resolução 6.024, art. 23](https://www.lex.com.br/resolucao-antt-no-6-024-de-3-de-agosto-de-2023/) |
| Mesmo caso, na esfera civil | Indenização de 2 vezes o frete | [Lei 10.209, art. 8º](https://www.planalto.gov.br/ccivil_03/Leis/LEIS_2001/L10209.htm) |

No exemplo, até 2 vezes o piso significa até R$ 8.878,56, por uma falta de R$ 159,28. É o teto, em conta minha.

Três ressalvas:

- **Multa-base do piso.** Só li seu cálculo em cópia antiga da Resolução 5.867. Por isso, não reproduzo o valor.
- **Transição.** A [Lei 15.485/2026, art. 9º](https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15485.htm), reserva as novas penalidades a fatos posteriores aos atos que as regulamentarem. Não confirmei se a multa majorada já está regulamentada.
- **Alcance.** O [Mattos Filho](https://www.mattosfilho.com.br/unico/lei-descumprimento-pisos-frete-rodoviario/) associa as sanções progressivas aos transportadores. O art. 5º-E fala em "contratar ou subcontratar", o que me parece incluir o embarcador. A suspensão do RNTRC atinge quem tem o registro.

**No STF, a constitucionalidade do piso segue em aberto, até onde localizei.** Em fontes secundárias de [agosto de 2026](https://conjur.com.br/2026-ago-07/nova-lei-do-frete-nao-resolve-controversia-sobre-constitucionalidade-do-piso-minimo/), a ADI 5.956 e as ações ligadas a ela ainda não tinham julgamento de mérito. Uma [análise do mesmo mês](https://perman.adv.br/exigivel-mas-nem-tanto-a-realidade-sub-judice-do-piso-minimo-do-frete/) informa que processos sobre o tema estão suspensos, mas o piso continua exigível e a ANTT continua autuando. Não consultei o andamento no portal do tribunal.

O vale-pedágio tem situação diferente. Em 2020, na [ADI 6.031](https://legis.senado.leg.br/norma/32050332), o STF considerou constitucional a indenização de 2 vezes o frete.

Recomendação: mantenha a regra do piso ativa e parametrizada. Se uma decisão mudar o cenário, o jurídico altera a vigência, sem apagar o histórico.

## Exceções, alçadas e permissões

Nem todo bloqueio deve ter botão de liberar. A divisão abaixo é recomendação minha:

| Situação | Tratamento | Quem decide |
|---|---|---|
| Frete abaixo do piso aplicável | Sem liberação; renegocia | Ninguém libera |
| Falta de CIOT ou de vale-pedágio exigível | Sem embarque | Ninguém libera |
| Falha técnica na geração | Contingência, com prazo de transmissão | Logística, com aviso ao fiscal |
| Piso marcado como não aplicável | Exige motivo e norma | Jurídico |
| Distância diferente da fonte padrão | Exige justificativa | Gestor de logística |
| Erro após o limite de cancelamento | Embarque parado até decisão | Fiscal e jurídico |

A exceção segue o [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/), com [substituto definido](https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/).

Nas [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/), separe quatro poderes:

- compras negocia e não altera coeficiente;
- logística informa rota e veículo e não marca o piso como inaplicável;
- fiscal gera ou confere CIOT e MDF-e e não muda o frete;
- financeiro paga o valor declarado e não troca a conta sozinho.

TI administra a integração, com acesso restrito a CPF e dados bancários.

## O que guardar de cada viagem

Este pacote é recomendação editorial. Não encontrei lista legal equivalente nem prazo de guarda imposto ao embarcador para CIOT e vale-pedágio.

- arranjo, tipo de transportador e situação do RNTRC na data;
- memória do piso: portaria, tabela, carga, eixos, distância, fonte, coeficientes e resultado;
- proposta original e frete separado do pedágio;
- CIOT, dados enviados, resposta e horário;
- IDVPO, valor, rota e data;
- MDF-e com os dois identificadores;
- comprovante de pagamento e titular da conta;
- chegada e saída no cliente, úteis para discutir [estadia](https://www.gov.br/antt/pt-br/assuntos/cargas/carga-descarga);
- tentativas bloqueadas, exceções e autores.

A [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/) guarda também o que foi recusado. O prazo de retenção cabe ao jurídico e ao fiscal.

## Critérios de aceite

Rode os casos em homologação, com dados fictícios. O método está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Caso de teste | Resultado esperado | Evidência |
|---|---|---|
| 500 km, 6 eixos, tabela A, carga geral | Piso de R$ 4.439,28 | Memória de cálculo |
| R$ 4.600,00 com R$ 320,00 de pedágio | Bloqueia; faltam R$ 159,28 | Tela da cotação |
| Frete de R$ 4.439,28 e depois de R$ 4.439,27 | Aprova o primeiro e bloqueia o segundo | Registro |
| Composição de 6 eixos cadastrada com 5 | Acusa divergência com os veículos | Alerta |
| Tabela C sem justificativa | Não calcula; pede análise | Fila |
| ETC com três veículos no RNTRC | Trata como equiparada; embarcador gera | Ficha da viagem |
| ETC executa a própria viagem | Aguarda CIOT da ETC antes da carga | Pendência |
| Tabela nova antes do início da viagem | Aplica a regra de data aprovada e avisa | Lista recalculada |
| Reabrir viagem de tabela anterior | Mantém portaria e valor da época | Comparativo |
| Cancelar na segunda, 11/01, às 7h | Envia o pedido e grava a resposta | Protocolo |
| Cancelar na segunda, 11/01, às 9h | Informa prazo vencido e abre decisão | Tarefa |
| ANTT não responde e o usuário repete o envio | Não cria dois CIOTs | Registro da integração |
| CIOT gerado, vale-pedágio ausente | Embarque bloqueado | Painel da doca |
| MDF-e do embarcador sem tipo de transportador | Bloqueia antes da SEFAZ | Mensagem |
| Prazo de pagamento de 31 dias úteis | Bloqueia a geração | Registro |
| Desconto de R$ 100,00 no título do exemplo | Bloqueia; R$ 4.339,28 fica abaixo do piso | Trilha |
| CIOT aberto em 18/01/2027 | Alerta no último dia para encerrar | Notificação |

Os valores supõem a Portaria SUROC 22/2026 em vigor. Os casos de cancelamento e de encerramento supõem contagem em horas e em dias corridos; ajuste-os à regra confirmada com a instituição de pagamento.

O reenvio sem duplicidade tem regras próprias, descritas em [evento duplicado em integração](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/).

## O que decidir antes de contratar o sistema

1. Quantas viagens por mês são de TAC, equiparado e ETC?
2. Qual instituição de pagamento gera o CIOT, e o que a integração dela permite cancelar e consultar?
3. Qual é a fonte oficial de distância da empresa?
4. Quem publica a tabela nova, e quem confere?
5. Que data define a tabela aplicável à viagem?
6. Quem classifica lotação, tipo de carga e alto desempenho?
7. Com quanta antecedência o CIOT precisa sair para sobrar janela de correção?
8. Quem emite o MDF-e em cada arranjo?
9. O que acontece quando a ANTT, a instituição de pagamento ou a SEFAZ está fora do ar?
10. Alguém consegue liberar carga ou pagamento por fora do fluxo?

Comece pela décima. Se a portaria libera o caminhão sem consultar o sistema, as nove respostas anteriores perdem efeito.

## Perguntas frequentes

### Contratei uma transportadora. Ainda preciso me preocupar com o CIOT?

Sim. A ETC que executa a viagem gera o código, mas ela pode ser equiparada a TAC, e então a geração é sua. Nos demais casos, confira o CIOT antes da carga.

### Frota própria com carga própria precisa de CIOT?

A lei trata de transporte remunerado. A [página da ANTT](https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1) não aborda esse caso expressamente. A leitura de que ele está fora vem de [fonte secundária](https://simplifique.contmatic.com.br/blogs/ciot-para-frota-propria). Confirme com o fiscal.

### Carga fracionada precisa de CIOT?

Sim, quando há transporte remunerado. A Portaria 6 tem cadastro e prazos próprios para ela. O bloqueio pelo piso é outra pergunta e alcança a lotação.

## Próximo passo

Separe cinco viagens recentes: uma com TAC, uma com transportadora pequena, uma com ETC, uma fracionada e uma que deu problema. Junte proposta, CIOT, pedágio, MDF-e e pagamento de cada uma. Com isso, a [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar o fluxo em regras escritas, integrações e testes de aceite. A interpretação das normas continua com o seu jurídico e o seu fiscal.

*Fontes consultadas em 23 de dezembro de 2026, em parte por cópias guardadas desde outubro: Leis 10.209/2001, 11.442/2007, 13.703/2018 e 15.485/2026, no Planalto; Portaria SUROC 6/2026, no ANTTLegis; Portaria SUROC 22/2026 e Resolução ANTT 6.078/2026, em cópias da CNT; Resolução ANTT 5.867/2020, em cópia do Normas Brasil que parece desatualizada; Resolução ANTT 6.024/2023, em cópia da Lex; páginas da ANTT sobre CIOT, pagamento de frete, vale-pedágio, carga e descarga e revisão do piso; registro da ADI 6.031 no Senado; análises de Lefosse, Mattos Filho, Perman e ConJur; materiais de NDD, BrainCargo, Contmatic e EBA. A nota técnica do MDF-e, a Resolução ANTT 6.090/2026 e o andamento das ações no STF não foram lidos no original. Confirme a tabela vigente e o texto das normas antes de usar.*
