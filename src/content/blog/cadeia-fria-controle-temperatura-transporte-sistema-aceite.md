---
content_id: torno-artigo-pt-20261225-cadeia-fria-temperatura
intent_id: buyer-cold-chain-temperature-excursion-records-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Cadeia fria: faixa por produto, sensor, calibração, atraso e lacuna de leitura, excursão, temperatura cinética média, alarme, quarentena, recebimento, correção, falta de rede, fuso e critérios de aceite'
h1: 'Cadeia fria: o que o sistema precisa registrar e como testar antes de aceitar'
seo_title: 'Cadeia fria: o que registrar e testar no sistema | Torno'
seo_description: 'Cadeia fria: veja o que registrar em cada embarque, como tratar excursão de temperatura e leitura perdida e que testes fazer antes de aceitar o sistema.'
summary: 'Roteiro para qualidade, logística, farmacêutico responsável e TI definirem o controle de temperatura antes de contratar ou aceitar um sistema: o que pedem a RDC 430 e a RDC 653, faixa por produto, sensores, leitura atrasada e leitura perdida, excursão, temperatura cinética média, alarme, quarentena, recebimento e testes com resultado esperado.'
primary_question: 'O que o sistema precisa registrar na cadeia fria, e como testá-lo antes de aceitar?'
proposed_path: /blog/cadeia-fria-controle-temperatura-transporte-sistema-aceite/
canonical_url: https://tornostudio.com/blog/cadeia-fria-controle-temperatura-transporte-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: Qualidade, logística, farmacêutico responsável e TI de empresas que armazenam, transportam ou recebem produtos sensíveis à temperatura.
buyer_stage: Especificação, contratação e aceite do sistema de monitoramento de temperatura ou do módulo de cadeia fria.
scope: 'RDC 430 e RDC 653 nos pontos lidos; faixa por produto e versão; sensor, posição, intervalo e calibração; atraso e lacuna; episódio e tempo acumulado; TCM; alarme; quarentena e decisão; recebimento; correção; falta de rede; relógio e fuso; limite para alimentos; exemplo fictício; aceite; planilha, plataforma ou sob medida.'
not_scope: 'Parecer sanitário; qualificação térmica de rota, veículo ou embalagem; validação formal do sistema; avaliação de estabilidade de produto; temperaturas por categoria de alimento; escolha ou comparação de software.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-25T15:15:24Z'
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
  - path: https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/
    reason: 'Trata lote, validade e bloqueio no estoque; aqui a condição de temperatura que põe o lote em quarentena.'
  - path: https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/
    reason: 'Trata o controle da calibração; aqui o bloqueio do embarque e a busca das cargas afetadas.'
  - path: https://tornostudio.com/blog/controle-lacres-carga-sistema-aceite/
    reason: 'Trata a integridade do lacre; aqui a condição térmica da mesma carga.'
  - path: https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/
    reason: 'Trata a prova da entrega; aqui o recebimento com histórico de temperatura.'
  - path: https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/
    reason: 'Trata gravação local e sincronização; aqui a leitura que chega atrasada.'
  - path: https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/
    reason: 'Trata datas e fusos; aqui a duração do episódio em rota que muda de fuso.'
  - path: https://tornostudio.com/blog/nao-conformidade-rnc-sistema-acao-corretiva-aceite/
    reason: 'Trata a investigação e a ação corretiva; aqui a excursão que abre o registro.'
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: 'Trata o conteúdo da trilha; aqui a correção da leitura digitada.'
  - path: https://tornostudio.com/blog/monitoramento-software-alertas-fluxo-critico/
    reason: 'Trata alertas do próprio software; aqui o silêncio de um sensor.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar embarques recentes em regras e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'A RDC 430/2020 consta como vigente com alterações; exige registro das condições no recebimento (art. 56), devolução ou quarentena da carga fora dos requisitos (art. 57), identificação do veículo e, quando aplicável, do instrumento (art. 59, VII), registro do tempo do termolábil em temperatura ambiente (art. 77), monitoramento e controle de termolábeis na armazenagem e no transporte (art. 84) e guarda dos registros de monitoramento da armazenagem por ao menos dois anos (art. 43, § 3º).'
    reference: 'https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&link=S&tipo=RDC&numeroAto=00000430&seqAto=000&valorAno=2020&orgao=RDC%2FDC%2FANVISA%2FMS&cod_modulo=310&cod_menu=8542'
    entity: 'Anvisa, base AnvisaLegis'
    source_date: '2020-10-08'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Base do órgão, em cópia de 27/10/2026. Alteração posterior a essa data não foi descartada.'
  - classification: FATO
    claim: 'RDC 430/2020: definição de termolábil (art. 3º, XVI); proteção e correção justificada de registros e backup (art. 23); validação de sistema informatizado (art. 40); quarentena por sistema (art. 42, § 3º); posição, leitura intermitente e calibração de instrumentos (art. 43); deveres de quem transporta (art. 64); energia alternativa e contingência (arts. 79 e 80).'
    reference: 'https://www.saude.pr.gov.br/sites/default/arquivos_restritos/files/documento/2022-01/rdc_430-20.pdf'
    entity: 'Cópia na Secretaria da Saúde do Paraná'
    source_date: '2020-10-08'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Texto ORIGINAL, anterior à RDC 653/2022; não usado para a dispensa do art. 64, § 2º, nem para os prazos do art. 89.'
  - classification: FATO
    claim: 'A RDC 653/2022 revogou o § 2º do art. 64, que dispensava o monitoramento em transporte curto; admite eliminar o controle com condição qualificada para a rota ou justificativa do fabricante; admite monitoramento periódico em rotas de pior caso, após análise de risco.'
    reference: 'https://ses.sp.bvs.br/wp-content/uploads/2022/03/U_RS-MS-ANVISA-RDC-653_240322.pdf'
    entity: 'Anvisa, cópia na BVS da Secretaria da Saúde de São Paulo'
    source_date: '2022-03-24'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Cópia; a revogação também aparece na base AnvisaLegis. As demais condições do parágrafo revogado não foram transcritas.'
  - classification: FATO
    claim: 'Anvisa, perguntas e respostas: controle difere de monitoramento; para termolábeis, espera-se monitorar todas as operações de transporte; amostragem implica descartar termolábil cujo controle se perdeu; prazos de transição de 16/03/2023 (rotas) e 16/03/2024 (soluções); recomenda alarme associado ao instrumento.'
    reference: 'https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/certificacao-e-fiscalizacao/perguntas-e-respostas/perguntas-e-respostas-rdc-430-de-2020.pdf/@@download/file'
    entity: 'Anvisa, Perguntas e Respostas da RDC 430/2020'
    source_date: '2022-11-16'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Entendimento do órgão. A numeração das perguntas variou entre leituras e por isso não é citada.'
  - classification: FATO
    claim: 'Guia de transporte de biológicos: TCM não apropriada para 2 a 8 °C; exatidão mínima de ±0,5 °C e resolução de 0,1 °C; monitor calibrado e perto do produto; investigação imediata e completa da excursão; intervalos de até 30 minutos em estudos de qualificação.'
    reference: 'https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/publicacoes-sobre-medicamentos/guia-para-a-qualificacao-de-transporte-dos-produtos-biologicos.pdf/@@download/file'
    entity: 'Anvisa, Guia nº 02/2017, versão 2'
    source_date: '2017-04-11'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Orientação não vinculante, voltada a biológicos. O intervalo vale para qualificação, não para rotina.'
  - classification: FATO
    claim: 'A revisão da RDC 430/2020, alterada pela RDC 653/2022, é o tema 9.19 da Agenda Regulatória 2026-2027.'
    reference: 'https://www.gov.br/anvisa/pt-br/assuntos/regulamentacao/agenda-regulatoria/agenda-2026-2027/arquivos/prt_1-484_2025_ar_2026_2027.pdf/@@display-file/file'
    entity: 'Anvisa, Portaria 1.484/2025'
    source_date: '2025-12-15'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Não foi verificado se já existe minuta, consulta pública ou prazo.'
  - classification: FATO
    claim: 'OMS, Suplemento 6: sensor guarda dados durante queda de rede e energia; trilha de auditoria; alarme direcionado a pessoas, com agenda.'
    reference: 'https://log.logcluster.org/sites/default/files/2024-08/WHO%20-%20Supplement%2006%20-%20Temperature%20and%20Humidity%20Monitoring%20Systems%20for%20Fixed%20Storage%20Areas%20-%20May%202015.pdf'
    entity: 'Organização Mundial da Saúde, TRS 961, Anexo 9, Suplemento 6'
    source_date: '2015-05'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Cópia em site de terceiro. Orientação internacional para áreas fixas de armazenagem, não para veículos.'
  - classification: FATO
    claim: 'OMS, Suplemento 15: o dado do indicador de transporte vai ao relatório de chegada e orienta a entrada em estoque ou em quarentena.'
    reference: 'https://gmp-compliance.org/files/guidemgr/supplement_15_WHO_TRS961.pdf'
    entity: 'Organização Mundial da Saúde, TRS 961, Anexo 9, Suplemento 15'
    source_date: '2015-05'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Cópia em site de terceiro. Orientação internacional.'
  - classification: FATO
    claim: 'USP <1079.2>, em reprodução: constantes da TCM (83,144 kJ/mol e 8,3144 × 10⁻³ kJ/(mol·K)) e avaliação em janela de 24 horas para produto refrigerado, com TCM de até 8 °C e excursão de até 15 °C; resfriar depois não desfaz a degradação.'
    reference: 'https://trungtamthuoc.com/usp-en/mean-kinetic-temperature-in-the-evaluation-of-temperature-excursions-during-storage-and-transportation-of-drug-products'
    entity: 'Reprodução de terceiro da USP <1079.2>'
    source_date: '2026-02-28'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Texto oficial pago, não lido. Na página, a fórmula era imagem; foi escrita na forma clássica e as variáveis foram conferidas.'
  - classification: FATO
    claim: 'A TCM não substitui a obrigação de cumprir a temperatura do rótulo.'
    reference: 'https://www.gmp-compliance.org/gmp-news/mean-kinetic-temperature-mkt-calculation-benefits-and-limitations'
    entity: 'gmp-compliance.org, ECA Academy'
    source_date: '2025-10-14'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Publicação técnica de terceiro, sem força de norma.'
  - classification: FATO
    claim: 'RDC 275/2002, para indústria de alimentos: a lista de verificação trata de transporte na temperatura do rótulo, equipamento de controle quando o alimento exige condição especial, planilha de temperatura e comprovação de calibração.'
    reference: 'https://www.gov.br/servidor/pt-br/siass/centrais_conteudo/manuais/resolucao-rdc-anvisa-n-275-de-21-de-outubro-de-2002.pdf'
    entity: 'Anvisa, cópia em gov.br'
    source_date: '2002-10-21'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Alterações posteriores não foram verificadas.'
  - classification: FATO
    claim: 'RDC 216/2004, para serviço de alimentação: temperatura verificada no recebimento e monitorada no transporte do alimento preparado.'
    reference: 'https://www.legisweb.com.br/legislacao/?id=100899'
    entity: 'Anvisa, reprodução no LegisWeb'
    source_date: '2004-09-15'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Reprodução. Não se aplica a toda transportadora; alterações posteriores não foram verificadas.'
  - classification: FATO
    claim: 'Decreto 9.013/2017: estabelecimento de produtos de origem animal controla temperatura de matéria-prima, produto e ambiente (art. 73, XI); é vedada a recuperação de frio de produto que ficou em temperatura inadequada, quando houver perda das características originais de conservação (art. 80, redação do Decreto 10.468/2020).'
    reference: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/Decreto/D9013.htm'
    entity: 'Planalto'
    source_date: '2017-03-29'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Texto truncado na leitura. Os limites ficam em normas complementares não levantadas.'
  - classification: FATO
    claim: 'O Guia 33/2020 trata de trilha de auditoria, testes de aceitação, condições de falha e interfaces na validação de sistemas computadorizados.'
    reference: 'https://www.gmp-compliance.org/files/eca/userFiles/publications/Guia-para-Validacao-de-Sistemas-Computadorizados.pdf'
    entity: 'Anvisa, Guia nº 33/2020, versão 1, cópia em gmp-compliance.org'
    source_date: '2020'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Cópia. Orientação não vinculante.'
  - classification: FATO
    claim: 'Afirmação de fornecedor: a Sensorweb descreve requisitos da RDC 430, cita a RDC 653 e a validação.'
    reference: 'https://sensorweb.com.br/rdc-430-tudo-o-que-voce-precisa-saber/'
    entity: 'Sensorweb, fornecedora'
    source_date: '2026-12-16'
    checked_at: '2026-12-25T15:10:51Z'
    limit: 'Lido em 25/12/2026, na pesquisa, com ferramenta que extrai e resume, muitas vezes de cópia guardada. Página comercial; nenhuma função foi testada.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Distribuidora, Renata, Caio, o embarque, o lote, os sensores, as leituras, as regras da empresa, a decisão e os testes são modelo editorial.'
    reference: 'Modelo editorial; contas conferidas em Python em 25/12/2026. 17 leituras esperadas, 15 existentes, 2 ausentes. Fora: 3 × 30 + 1 × 30 = 120 min. Lacuna: 2 × 30 = 60 min. Dentro: 10 × 30 = 300 min. Total: 480 min. Atraso da leitura de 11h00: 101 min. Docas: 14 + 12 = 26 min. TCM de 14 leituras, sem a de 16h00: 6,37 °C; média simples 83,4 ÷ 14 = 5,96 °C. TCM de 23 h a 5 °C e 1 h a −3 °C: 4,79 °C; média 4,67 °C. 20 h a 5 °C e 4 h a 12 °C: TCM 6,65 °C. Quarentena de 16h17 a 10h30: 18 h 13 min.'
    entity: 'Torno'
    limit: 'Não representam cliente, produto, sistema entregue nem resultado real. Intervalos, prazos e margens são da empresa inventada, sem valor de recomendação sanitária.'
---

*Leitura estimada: 13 minutos.*

**Na cadeia fria, o sistema precisa guardar, por embarque: a faixa do produto, o sensor com calibração válida, cada leitura com a hora em que foi medida, as falhas de leitura, os períodos fora da faixa, o recebimento e a decisão da qualidade. Temperatura boa na chegada não apaga o que houve no caminho.**

**Antes do aceite, peça três provas:** uma excursão que chega atrasada e reabre o caso, uma hora sem leitura que continua em branco e uma carga em quarentena que a expedição não consegue liberar.

A norma brasileira de medicamentos fala em "cadeia de frio"; o mercado usa também "cadeia fria". Este roteiro serve para quem contrata, configura ou aceita o sistema. O que é sugestão minha aparece como "recomendo". A empresa e os números do exemplo são inventados. O texto não é parecer sanitário.

## O que a RDC 430 e a RDC 653 pedem

A [RDC 430/2020](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&link=S&tipo=RDC&numeroAto=00000430&seqAto=000&valorAno=2020&orgao=RDC%2FDC%2FANVISA%2FMS&cod_modulo=310&cod_menu=8542) trata de distribuição, armazenagem e transporte de medicamentos. Ela constava como vigente, com alterações, na cópia da base da Anvisa que consultei, de 27/10/2026. A alteração que identifiquei é a [RDC 653/2022](https://ses.sp.bvs.br/wp-content/uploads/2022/03/U_RS-MS-ANVISA-RDC-653_240322.pdf).

Termolábil, na norma, é o medicamento com temperatura máxima especificada de até 8 °C. Para esse grupo, monitoramento e controle valem na armazenagem e no transporte (art. 84). Controlar é manter a condição; [monitorar é verificar os dados](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/certificacao-e-fiscalizacao/perguntas-e-respostas/perguntas-e-respostas-rdc-430-de-2020.pdf/@@download/file).

| Ponto da norma | O que o sistema precisa mostrar |
|---|---|
| [Instrumento calibrado](https://www.saude.pr.gov.br/sites/default/arquivos_restritos/files/documento/2022-01/rdc_430-20.pdf) no transporte e dados entregues ao contratante (art. 64) | Número de série, validade da calibração, exportação por embarque |
| [Condições verificadas e registradas](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&link=S&tipo=RDC&numeroAto=00000430&seqAto=000&valorAno=2020&orgao=RDC%2FDC%2FANVISA%2FMS&cod_modulo=310&cod_menu=8542) no recebimento (art. 56) | Leitura, hora, pessoa, lote, validade, quantidade e integridade |
| Carga fora dos requisitos devolvida no ato ou posta em quarentena (art. 57) | Bloqueio com motivo e hora |
| Veículo e, quando aplicável, número de série do instrumento na expedição (art. 59, VII) | Vínculo entre embarque, veículo e sensor |
| Tempo total do termolábil em temperatura ambiente, na expedição e no recebimento (art. 77) | Início e fim em cada doca, com a soma |
| [Registros protegidos, correção justificada e backup](https://www.saude.pr.gov.br/sites/default/arquivos_restritos/files/documento/2022-01/rdc_430-20.pdf) (art. 23) | Trilha e cópia restaurável |
| Sistema validado antes do uso e após mudança significativa (art. 40) | Evidência de teste por versão |

A segunda coluna é minha tradução para requisito. A definição de termolábil, os artigos 23, 40, 42 e 43 e os deveres gerais do 64 foram lidos em cópia do texto original, anterior à RDC 653. Confira a redação consolidada.

### A viagem curta perdeu a dispensa

O texto original permitia, sob condições, dispensar o monitoramento em transporte de menos de 8 horas. A [RDC 653 revogou esse parágrafo](https://ses.sp.bvs.br/wp-content/uploads/2022/03/U_RS-MS-ANVISA-RDC-653_240322.pdf) (art. 64, § 2º). Cópias antigas ainda mostram a exceção.

A mesma RDC 653 admite duas flexibilidades, com condições. O **controle** pode ser eliminado com condição de transporte qualificada para a rota ou justificativa técnica do fabricante. O **monitoramento** pode ser periódico em rotas definidas como piores casos, após análise de risco. Para termolábeis, a [Anvisa espera monitoramento em todas as operações de transporte](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/certificacao-e-fiscalizacao/perguntas-e-respostas/perguntas-e-respostas-rdc-430-de-2020.pdf/@@download/file). Quem escolhe amostragem assume o descarte do produto cujo controle se perdeu.

Os [prazos de transição](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/certificacao-e-fiscalizacao/perguntas-e-respostas/perguntas-e-respostas-rdc-430-de-2020.pdf/@@download/file) terminaram em 16/03/2023, para mapear rotas, e em 16/03/2024, para adotar soluções.

### A norma está na fila de revisão

A revisão da RDC 430 é o [tema 9.19 da Agenda Regulatória 2026-2027](https://www.gov.br/anvisa/pt-br/assuntos/regulamentacao/agenda-regulatoria/agenda-2026-2027/arquivos/prt_1-484_2025_ar_2026_2027.pdf/@@display-file/file). Não verifiquei se já existe minuta ou prazo. Recomendo exigir em contrato faixas, prazos e retenção configuráveis, com histórico de cada mudança.

### Alimentos: a regra depende da operação

Não encontrei, no que li, uma regra federal única de temperatura para todo transporte de alimento. A [RDC 275/2002](https://www.gov.br/servidor/pt-br/siass/centrais_conteudo/manuais/resolucao-rdc-anvisa-n-275-de-21-de-outubro-de-2002.pdf) trata da indústria e pede, na lista de verificação, transporte na temperatura do rótulo e planilha de registro. A [RDC 216/2004](https://www.legisweb.com.br/legislacao/?id=100899) trata de serviços de alimentação. O [Decreto 9.013/2017](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/Decreto/D9013.htm) trata de produtos de origem animal e proíbe a recuperação de frio de produto que ficou em temperatura inadequada, quando houver perda das características originais de conservação (art. 80). Não levantei limites por categoria nem regras estaduais e municipais. Os limites vêm da sua área técnica.

## O que registrar antes de o caminhão sair

### Faixa por produto, com versão

Recomendo cadastrar a faixa por produto e apresentação, a partir do que o detentor do registro define. Cada faixa tem versão, vigência e autor. O embarque guarda a versão usada na saída.

Se a faixa mudar em março, o embarque de janeiro continua avaliado pela regra de janeiro. Em carga mista, use a interseção das faixas ou separe os produtos.

### Sensor, posição e calibração

Na armazenagem, a posição do instrumento segue o [estudo de qualificação térmica](https://www.saude.pr.gov.br/sites/default/arquivos_restritos/files/documento/2022-01/rdc_430-20.pdf) (art. 43, § 1º). No transporte de biológicos, um [guia da Anvisa](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/publicacoes-sobre-medicamentos/guia-para-a-qualificacao-de-transporte-dos-produtos-biologicos.pdf/@@download/file), sem força de regulamento, orienta deixar o monitor o mais perto possível do produto, com exatidão mínima de ±0,5 °C e resolução de 0,1 °C.

Registre número de série, posição e o que o sensor mede: ar, caixa ou retorno do equipamento.

![Baú de caminhão refrigerado em corte lateral, com o selo exemplo fictício, intitulado Três sensores, três temperaturas, às 11h30. À esquerda, o equipamento de frio; à direita, a porta traseira mal fechada. TL-29, no retorno de ar junto ao equipamento, marca 5,9 °C, dentro da faixa. TL-28, em uma caixa no meio da carga, marca 7,6 °C, dentro da faixa. TL-27, em uma caixa no alto, perto da porta, marca 11,2 °C, fora da faixa. O painel do equipamento repete 5,9 °C. Rodapé: faixa do produto, de 2 a 8 °C; cada sensor tem número de série, posição e calibração registrados.](./torno-cadeia-fria-bau-corte.svg)

*Exemplo fictício: o painel do equipamento mostra um valor aceitável enquanto a caixa perto da porta está fora da faixa. Ilustração original Torno Studio, 2026.*

Recomendo impedir o início do embarque quando a [calibração do instrumento](https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/) está vencida. Se um sensor for reprovado depois, o sistema precisa listar todos os embarques que o usaram desde a última calibração válida.

### Intervalo de leitura

Não encontrei na RDC 430 um número fixo de minutos. O guia de biológicos usa até 30 minutos em **estudos de qualificação**, o que não o torna regra de rotina. Defina a rotina pelo risco, com justificativa.

Com leitura a cada 30 minutos, um desvio de 20 minutos pode caber entre dois pontos e não aparecer. Grave o intervalo esperado no embarque. Sem ele, o sistema não sabe que faltou uma leitura.

## O exemplo: um embarque de oito horas

A **Exemplo Distribuidora** envia o lote L-3051, com faixa de 2 a 8 °C, no embarque E-0417. É terça, 19/01/2027, das 08h00 às 16h00. O sensor TL-27 lê a cada 30 minutos. São 16 intervalos e, portanto, **17 leituras esperadas**.

| Hora | TL-27 (°C) | Recebida pelo servidor | Situação |
|---|---|---|---|
| 08h00 a 10h00 | 4,8 / 4,9 / 5,1 / 5,0 / 5,2 | Na hora | Dentro |
| 10h30 | 8,0 | Na hora | Dentro, no limite |
| 11h00 | 9,4 | 12h41 | Fora, calor |
| 11h30 | 11,2 | 12h41 | Fora, calor |
| 12h00 | 9,0 | 12h41 | Fora, calor |
| 12h30 | 7,1 | 12h41 | Dentro |
| 13h00 e 13h30 | sem medição | nunca | Lacuna |
| 14h00 | 5,4 | Na hora | Dentro |
| 14h30 | 3,2 | Na hora | Dentro |
| 15h00 | 1,1 | Na hora | Fora, frio |
| 15h30 | 4,0 | Na hora | Dentro |
| 16h00 | 5,2 | Na hora | Dentro |

A empresa fictícia adotou uma convenção: cada leitura vale até a próxima leitura esperada. A de 16h00 fecha a viagem e não soma tempo. As contas:

- **Fora:** 3 × 30 = 90 minutos no calor e 1 × 30 = 30 no frio, total de **120**.
- **Lacuna:** 2 × 30 = **60**.
- **Dentro:** 10 × 30 = **300**.
- **Total:** 300 + 120 + 60 = **480 minutos**, ou 8 horas.

![Fita de registrador de temperatura com o selo exemplo fictício, intitulada Embarque E-0417, sensor TL-27, 19/01/2027. Eixo de 08h00 a 16h00, com a faixa de 2 a 8 °C sombreada. A curva fica entre 4,8 e 5,2 °C até 10h00, chega a 8,0 às 10h30 e passa do limite às 11h00, com 9,4, às 11h30, com 11,2, e às 12h00, com 9,0. Volta a 7,1 às 12h30. Entre 13h00 e 14h00 a fita está em branco: lacuna de 60 minutos. Retorna com 5,4 às 14h00 e 3,2 às 14h30, cai a 1,1 às 15h00, volta a 4,0 às 15h30 e termina em 5,2 às 16h00. Uma chave marca as quatro leituras de 11h00 a 12h30 recebidas só às 12h41. Rodapé: 300 minutos dentro, 120 fora, 60 sem medição, total de 480.](./torno-cadeia-fria-fita-registrador.svg)

*Exemplo fictício: a carga chegou a 5,2 °C depois de dois episódios e de uma hora sem medição. Ilustração original Torno Studio, 2026.*

## Leitura atrasada e leitura perdida

**Atraso:** o sensor mediu, guardou e enviou depois. No exemplo, o caminhão perdeu a rede às 10h50. As quatro leituras de 11h00 a 12h30 chegaram às 12h41. A primeira atrasou 101 minutos.

**Lacuna:** não houve medição. O sensor desligou, e as leituras de 13h00 e 13h30 não existem.

Recomendo guardar duas horas em cada leitura: a da medição e a do recebimento. A lacuna fica em branco. Nada de repetir o último valor nem ligar os pontos com uma reta.

Quando a leitura atrasada chega, o sistema recalcula o período. Se revelar excursão em carga já aceita, o caso reabre, com a decisão anterior preservada.

### Falta de rede e de energia

Uma [orientação da OMS](https://log.logcluster.org/sites/default/files/2024-08/WHO%20-%20Supplement%2006%20-%20Temperature%20and%20Humidity%20Monitoring%20Systems%20for%20Fixed%20Storage%20Areas%20-%20May%202015.pdf) para armazéns pede que o sensor guarde dados durante queda de rede e de energia. Recomendo aplicar a ideia ao transporte: memória para a rota mais longa, com folga, reenvio sem duplicar e alarme no próprio veículo. Veja [sistema sem internet](https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/). Avise também quando o sensor se cala, como em [monitoramento de software](https://tornostudio.com/blog/monitoramento-software-alertas-fluxo-critico/).

### Relógio e fuso

Guarde a hora em UTC, o horário universal, e exiba com o fuso do local. Quem sai às 08h00 de Campo Grande e chega a Presidente Prudente (SP) às 17h00, cada um no seu horário, viajou 8 horas. Pela diferença dos relógios, o relatório diria 9. Meça o desvio do relógio do sensor a cada sincronização e sinalize leitura com hora futura. Veja [datas e fusos](https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/).

## Excursão de temperatura: do alarme à decisão

Neste artigo, excursão é o período fora da faixa definida para o produto. Ela não significa perda automática. O [guia de biológicos](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/publicacoes-sobre-medicamentos/guia-para-a-qualificacao-de-transporte-dos-produtos-biologicos.pdf/@@download/file) orienta investigação imediata e completa.

### Episódio e tempo acumulado

O exemplo tem dois episódios. O do calor vai de 11h00 a 12h30, com máximo de 11,2 °C. O do frio vai de 15h00 a 15h30, com mínimo de 1,1 °C. O total de 120 minutos, sozinho, esconde a direção e o pico.

Guarde início, fim, extremo e lado de cada episódio. Some por lote ao longo de todos os trechos, com calor e frio separados.

Defina também quando o episódio termina. A empresa fictícia exige retorno de 0,5 °C para dentro: 7,5 °C ou menos após o calor, 2,5 °C ou mais após o frio. Sem essa margem, uma oscilação entre 7,9 e 8,1 °C pode gerar dezenas de alertas.

### Temperatura cinética média: por que não serve de atalho

A temperatura cinética média, ou TCM, resume leituras variáveis em um valor que dá mais peso ao calor. A fórmula clássica, para leituras em intervalos iguais, é:

```text
TCM (K) = (ΔH/R) ÷ ( −ln[ (e^(−ΔH/(R·T1)) + … + e^(−ΔH/(R·Tn))) ÷ n ] )
```

T é a temperatura em kelvin (°C + 273,15), e n é o número de leituras. Com os [valores usuais](https://trungtamthuoc.com/usp-en/mean-kinetic-temperature-in-the-evaluation-of-temperature-excursions-during-storage-and-transportation-of-drug-products), ΔH = 83,144 kJ/mol e R = 0,0083144 kJ/(mol·K), a razão ΔH/R é 10.000 K.

**Congelamento.** Imagine 23 horas a 5 °C e 1 hora a −3 °C. O termo de 5 °C (278,15 K) é 2,4340 × 10⁻¹⁶. O de −3 °C (270,15 K) é 0,8394 × 10⁻¹⁶. A média ponderada é (23 × 2,4340 + 0,8394) ÷ 24 = 2,3676, também × 10⁻¹⁶. O logaritmo com sinal trocado é 35,9795, e 10.000 ÷ 35,9795 = 277,94 K. A TCM é **4,79 °C**. O produto passou uma hora abaixo de zero, e o número não mostra. A fórmula descreve degradação acelerada por calor; dano por congelamento não segue essa conta.

**Calor.** Com 20 horas a 5 °C e 4 horas a 12 °C, a TCM é 6,65 °C. Fica abaixo de 8, apesar da excursão.

**No embarque E-0417,** as 14 leituras que somam tempo dão TCM de 6,37 °C e média simples de 5,96 °C. As duas ignoram a lacuna.

As fontes divergem. O [guia da Anvisa](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/medicamentos/publicacoes-sobre-medicamentos/guia-para-a-qualificacao-de-transporte-dos-produtos-biologicos.pdf/@@download/file) considera a TCM inadequada para produtos de 2 a 8 °C. A farmacopeia americana, em [reprodução de terceiro](https://trungtamthuoc.com/usp-en/mean-kinetic-temperature-in-the-evaluation-of-temperature-excursions-during-storage-and-transportation-of-drug-products), prevê avaliação em janela de 24 horas, com TCM de até 8 °C e excursão de até 15 °C. Mesmo ali, a TCM [não substitui a temperatura do rótulo](https://www.gmp-compliance.org/gmp-news/mean-kinetic-temperature-mkt-calculation-benefits-and-limitations). Recomendo exibi-la como dado auxiliar, com janela, constantes e número de leituras, e nunca usá-la para liberar carga.

### Alarme com dono

A Anvisa [recomenda alarme associado ao instrumento](https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/certificacao-e-fiscalizacao/perguntas-e-respostas/perguntas-e-respostas-rdc-430-de-2020.pdf/@@download/file) na armazenagem com mais de um ponto crítico. A [OMS](https://log.logcluster.org/sites/default/files/2024-08/WHO%20-%20Supplement%2006%20-%20Temperature%20and%20Humidity%20Monitoring%20Systems%20for%20Fixed%20Storage%20Areas%20-%20May%202015.pdf) fala em alarme dirigido a pessoas, com agenda de fim de semana e feriado. Eu acrescento quatro registros: enviado, visto, ação tomada e resolvido.

No exemplo, o alarme saiu às 12h41, quando a rede voltou, e Renata, da qualidade, confirmou às 12h46. O episódio já tinha acabado. O motorista fechou melhor a porta e baixou o ajuste do frio, o que derrubou a temperatura para 1,1 °C às 15h00. A ação corretiva também precisa de registro, porque pode causar o desvio seguinte.

### Quarentena e decisão da qualidade

Excursão, lacuna relevante ou histórico ausente devem impedir o uso e a expedição até a decisão. Usar a lacuna e o histórico ausente como gatilho é recomendação minha. A quarentena física pode ser [substituída por sistema informatizado qualificado](https://www.saude.pr.gov.br/sites/default/arquivos_restritos/files/documento/2022-01/rdc_430-20.pdf) (art. 42, § 3º), então o bloqueio precisa valer no [estoque por lote e validade](https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/).

Recomendo que só o perfil da qualidade decida, com justificativa e documento do fabricante. A investigação pode seguir no [registro de não conformidade](https://tornostudio.com/blog/nao-conformidade-rnc-sistema-acao-corretiva-aceite/).

## Recebimento: a doca confere a viagem inteira

O recebimento precisa baixar o histórico completo antes de aceitar. Na [orientação da OMS](https://gmp-compliance.org/files/guidemgr/supplement_15_WHO_TRS961.pdf), o dado do transporte entra no relatório de chegada e orienta estoque ou quarentena.

No exemplo, Caio mediu 5,2 °C às 16h06. O lote ficou 14 minutos fora do frio na expedição, das 07h38 às 07h52, e 12 no recebimento, das 16h05 às 16h17. O total é **26 minutos**. Às 16h17, o sistema pôs o lote em quarentena.

![Prancheta com a ficha do embarque e o selo exemplo fictício, intitulada E-0417, lote L-3051: da doca à decisão. Quatro blocos. Recebimento: 5,2 °C às 16h06, versão 2 da leitura, dentro da faixa. Histórico: episódio quente de 90 minutos, com máximo de 11,2 °C; episódio frio de 30 minutos, com mínimo de 1,1 °C; lacuna de 60 minutos; 26 minutos fora do frio nas docas. Situação: quarentena desde 19/01/2027, 16h17. Decisão: reprovado em 20/01/2027, 10h30, por Renata, da qualidade; motivo, fabricante sem dado de estabilidade para o episódio frio e hora sem medição. Na margem, TCM de 6,37 °C riscada como critério de liberação, com a nota só informativa.](./torno-cadeia-fria-ficha-decisao.svg)

*Exemplo fictício: a chegada estava dentro da faixa, e a decisão dependeu do histórico. Ilustração original Torno Studio, 2026.*

Renata decidiu às 10h30 do dia seguinte, 18 horas e 13 minutos depois. Reprovou o lote, porque o fabricante inventado não tinha dado para o episódio frio e faltava uma hora de medição.

Junte ao mesmo dossiê o [controle de lacres](https://tornostudio.com/blog/controle-lacres-carga-sistema-aceite/) e o [comprovante de entrega](https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/). Nenhum dos dois prova temperatura.

### Corrigir sem apagar

Caio havia digitado 2,5 em vez de 5,2 °C. Os dois valores cabem na faixa; nenhum alarme pegaria a troca. Ele corrigiu às 16h15. O sistema guardou o valor original, o novo, o motivo, o autor e a hora, como pede uma boa [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

Isso vale para dado digitado. Leitura bruta de sensor não deve ser editável; se estiver errada, recebe uma marcação com justificativa.

## Testes de aceite do sistema de cadeia fria

Os testes são recomendação minha e não substituem a validação conduzida pela qualidade. O [Guia 33/2020 da Anvisa](https://www.gmp-compliance.org/files/eca/userFiles/publications/Guia-para-Validacao-de-Sistemas-Computadorizados.pdf), não vinculante, trata de testes de aceitação e condições de falha. Rode em homologação, com o método de [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Nº | Teste | Resultado esperado |
|---|---|---|
| 1 | Enviar 8,0 e 8,1 °C; depois 2,0 e 1,9 °C | Só 8,1 e 1,9 abrem episódio; arredondamento documentado |
| 2 | Carregar o embarque E-0417 | 300 min dentro, 120 fora, 60 de lacuna; dois episódios |
| 3 | Cortar a rede e reenviar o pacote duas vezes | Leituras com a hora original, marcadas como atrasadas e sem duplicar |
| 4 | Desligar o sensor por 1 h | Lacuna em branco; alerta de silêncio; carga para avaliação |
| 5 | Entregar excursão atrasada em carga já aceita | Caso reabre; decisão anterior preservada; dono avisado |
| 6 | Simular 23 h a 5 °C e 1 h a −3 °C | Episódio frio e quarentena, com TCM de 4,79 °C |
| 7 | Iniciar embarque com calibração vencida | Bloqueio com o número de série |
| 8 | Reprovar um sensor depois do uso | Lista completa dos embarques afetados |
| 9 | Adiantar o relógio do sensor em 1 h e mudar o fuso | Desvio sinalizado; duração do episódio igual |
| 10 | Dois desvios de 20 min, com leitura a cada 5 min | Dois episódios e 40 min acumulados |
| 11 | Disparar alarme às 3h de domingo, sem resposta | Escala no prazo definido; tentativas registradas |
| 12 | Expedição tenta liberar a quarentena | Negado e registrado |
| 13 | Corrigir leitura digitada; tentar editar leitura bruta | Versão 2 com original visível; edição bruta negada |
| 14 | Mudar a faixa do produto | Embarques antigos mantêm a versão da época |
| 15 | Exportar um embarque antigo e restaurar o backup | Dossiê completo sem ajuda do fornecedor; leituras e trilha íntegras |

**Eu reprovaria o aceite** com qualquer um destes resultados: lacuna preenchida, liberação automática por TCM, leitura bruta editável ou excursão atrasada que não avisa ninguém.

## Planilha, plataforma pronta ou sob medida

**Planilha** pode atender poucos embarques, com registrador baixado na chegada e uma pessoa que confere. Ela não avisa durante a viagem.

**Plataforma pronta** é o primeiro caminho a avaliar quando o problema é medir e alertar. A [Sensorweb](https://sensorweb.com.br/rdc-430-tudo-o-que-voce-precisa-saber/), fornecedora, publica uma página sobre a RDC 430 que cita a validação. Não testei o produto. Leve os 15 testes à demonstração e pergunte quem fornece a evidência de validação, como sair com os dados brutos e o que ocorre quando o sensor se cala.

**Sob medida** entra na conversa quando leitura, estoque, transporte e decisão da qualidade vivem em sistemas separados. Comece pela integração: mantenha os sensores e construa o dossiê do embarque e o bloqueio.

## Perguntas frequentes

### A RDC 430/2020 foi revogada?

Ela constava como vigente, com as alterações da RDC 653/2022, na cópia de outubro de 2026 que consultei. A revisão está na agenda da Anvisa.

### Preciso monitorar viagem de menos de 8 horas?

A dispensa do texto original, que já tinha condições, foi revogada em 2022. Para termolábeis, a Anvisa espera monitoramento em todas as operações de transporte. Para os demais, ele pode ser periódico em rotas de pior caso, após análise de risco.

### Toda excursão condena o produto?

Não. A qualidade avalia duração, extremo, lado e dados do fabricante. Até a decisão, a carga fica bloqueada.

### Por quanto tempo guardar as leituras?

A RDC 430 fixa [pelo menos dois anos](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&link=S&tipo=RDC&numeroAto=00000430&seqAto=000&valorAno=2020&orgao=RDC%2FDC%2FANVISA%2FMS&cod_modulo=310&cod_menu=8542) para o monitoramento da armazenagem (art. 43, § 3º). Há outros prazos na norma. Defina com a qualidade e exija retenção configurável.

## Próximo passo

Separe os dez embarques refrigerados mais recentes. Conte as leituras esperadas e as existentes. Depois, veja quem decidiu sobre cada desvio e com qual documento. Com essa lista, a [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar as falhas em regras, integrações e testes de aceite.

*Fontes da pesquisa de 25 de dezembro de 2026, lidas em parte por cópias guardadas e com ferramenta que extrai e resume: Anvisa (RDC 430, RDC 653, RDC 275, RDC 216, perguntas e respostas, guias 02/2017 e 33/2020 e agenda regulatória); Decreto 9.013; OMS; reprodução da USP 1079.2; gmp-compliance.org; e Sensorweb, que é fornecedora. Não li o texto oficial da USP, que é pago, nem encontrei norma sobre atraso de transmissão, lacuna de leitura ou desvio de relógio. Não confirmei se a RDC 430 mudou entre 27/10/2026 e a data da pesquisa. Confira os textos em vigor com a qualidade antes de decidir.*
