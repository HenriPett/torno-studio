---
content_id: torno-artigo-pt-20261204-demurrage-detention
intent_id: buyer-container-demurrage-detention-control-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Controle de demurrage e detention no sistema: regra por armador, dia 1, faixas, eventos, suspensão com prova, alertas, conferência da fatura, contestação, câmbio, rateio, provisão e critérios de aceite'
h1: 'Demurrage e detention: como controlar o contêiner e conferir a fatura no sistema'
seo_title: 'Controle de demurrage: regras, fatura e aceite | Torno'
seo_description: 'Controle de demurrage no sistema: cadastre a regra do armador, prove cada evento, confira a fatura por faixa e teste a contagem antes do aceite.'
summary: 'Roteiro para comércio exterior, logística, financeiro e TI definirem o controle de demurrage e detention antes de contratar ou aceitar um sistema: contêiner, processo e contrato, versão da regra por armador, dia 1, faixas, eventos com evidência, suspensão, alertas, conferência da fatura linha a linha, contestação, câmbio, rateio, provisão, exportação, permissões e testes com resultado conhecido.'
primary_question: 'Que regras e provas o sistema precisa guardar para calcular a demurrage de cada contêiner, conferir a fatura do armador e contestar a diferença?'
proposed_path: /blog/demurrage-detention-conteiner-sistema-aceite/
canonical_url: https://tornostudio.com/blog/demurrage-detention-conteiner-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: Comércio exterior, logística, financeiro e TI de empresas que importam ou exportam em contêiner.
buyer_stage: Especificação, contratação e aceite do sistema que controla prazos e cobranças de contêiner.
scope: 'Vocabulário; contêiner, processo e contrato; versão da regra; dia 1, dia da devolução, dias corridos e faixas; eventos e evidências; suspensão; alertas; conferência da fatura; contestação; câmbio; rateio; provisão; exportação; permissões e trilha; exemplo fictício; aceite.'
not_scope: 'Parecer jurídico, tributário ou contábil; validade de cobrança em caso concreto; cálculo de prescrição; comparação de armadores ou de tarifas; armazenagem e THC; regras de outros países; escolha ou comparação de software.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-24T15:16:07Z'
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
  - path: https://tornostudio.com/blog/duimp-importacao-catalogo-produtos-sistema-aceite/
    reason: Trata a declaração de importação e o custo; aqui a contagem e a cobrança do contêiner.
  - path: https://tornostudio.com/blog/gestao-contratos-vencimento-renovacao-sistema-aceite/
    reason: Trata versões, aditivos e datas de contratos; aqui a condição de cada armador.
  - path: https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/
    reason: Trata datas, fusos e cortes; aqui o dia em que o evento conta.
  - path: https://tornostudio.com/blog/integracao-eventos-fora-ordem/
    reason: Trata eventos que chegam atrasados; aqui a correção de descarga e devolução.
  - path: https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/
    reason: Trata a conferência do frete rodoviário; aqui a fatura do armador.
  - path: https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/
    reason: Trata arredondamento; aqui a conversão e o rateio entre processos.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Trata a matriz geral de perfis; aqui quem altera evento, regra e pagamento.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo do registro; aqui as mudanças que alteram a cobrança.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar contratos e faturas em regras e testes.
claims_and_sources:
  - classification: FATO
    claim: 'Resolução ANTAQ 62/2021: a sobre-estadia é o valor devido pelos dias que passam da livre estadia, no embarque ou na devolução (art. 2º, XXII); regras, valores e dias livres devem ser disponibilizados até a confirmação da reserva de praça (art. 19); marcos de contagem no embarque e no desembarque (art. 20); fim da responsabilidade, suspensão da livre estadia, não suspensão da sobre-estadia iniciada por caso fortuito ou força maior e informação do valor diário (art. 21).'
    reference: 'https://www.normasbrasil.com.br/norma/resolucao-62-2021_456573.html'
    entity: 'Resolução ANTAQ 62/2021, reprodução do site Normas Brasil'
    source_date: '2021-11-30'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. A norma foi lida em reprodução privada, e não no texto oficial compilado. A página do Diário Oficial foi localizada e não abriu. Não foi possível provar que não houve alteração pontual. A ferramenta devolveu parte dos artigos em citação e parte em resumo.'
  - classification: FATO
    claim: 'Acórdão 521/2025-ANTAQ: não há sobre-estadia quando o excesso decorre de falha do transportador, do terminal por ele indicado ou do depósito de vazios; nesses casos a contagem fica suspensa, mesmo já iniciada, desde a primeira tentativa frustrada comprovada até haver condição efetiva de recebimento; caso fortuito ou força maior no período de livre estadia suspende a livre estadia; o agente intermediário apresenta os valores efetivamente cobrados pelo transportador.'
    reference: 'https://pesquisa.in.gov.br/imprensa/servlet/INPDFViewer?jornal=515&pagina=132&data=06/08/2025&captchafield=firstAccess'
    entity: 'ANTAQ, Diário Oficial da União, seção 1, p. 132'
    source_date: '2025-08-06'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Entendimento da agência; não garante resultado em juízo. A redação deixa dúvida entre a data da tentativa e a data da comprovação; o artigo pede as duas.'
  - classification: FATO
    claim: 'Relatório preliminar da ANTAQ: detention antes do embarque e demurrage depois da descarga; atrasos de órgãos públicos como risco do usuário, segundo o Acórdão 713/2025; dúvida sobre como comprovar a tentativa frustrada de devolução.'
    reference: 'https://www.gov.br/antaq/pt-br/acesso-a-informacao/participacao-social/tomada-de-subsidio-1/RelatriodeAIRPreliminarTema2.6.pdf/@@display-file/file'
    entity: 'ANTAQ, Relatório de AIR preliminar, Tema 2.6'
    source_date: '2026-09-24'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. O arquivo extraído termina no item 8.3.11; o trecho seguinte não foi lido. É relatório preliminar, sem força de norma. O Acórdão 713/2025 foi conhecido só pelo relato do relatório.'
  - classification: FATO
    claim: 'O serviço oficial de denúncia à ANTAQ pede fatura detalhada, conhecimento de embarque, comprovante de pagamento, se houve, comprovante de contestação ao credor, em regra com pelo menos 30 dias, e um registro por reserva de praça, com o número do MBL na importação; há etapa obrigatória de autocomposição de 15 dias, prorrogável.'
    reference: 'https://www.gov.br/pt-br/servicos/registrar-denuncia-sobre-cobrancas-de-servicos-que-envolvem-o-transporte-aquaviario-de-carga-em-conteineres?origem=servico'
    entity: 'ANTAQ, Portal gov.br'
    source_date: 'SEM DADO'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Os requisitos podem mudar; conferir a página antes de protocolar.'
  - classification: FATO
    claim: 'Regra de armador: na importação no Brasil, a Maersk conta demurrage e detention combinados a partir da data da descarga, em dias corridos, e fora das rotas reguladas pela FMC usa a data prevista de saída do navio do porto de embarque para definir a cobrança.'
    reference: 'https://www.maersk.com/pt-br/local-information/latin-america/brazil/import'
    entity: 'Maersk, página local do Brasil'
    source_date: 'SEM DADO'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Cópia de 25/10/2026. Condição pública do armador; o contrato do importador pode prever outra.'
  - classification: FATO
    claim: 'Regra de armador: em acordo com free time estendido, a Maersk cobra os dias adicionais pela faixa correspondente à contagem de dias, sem voltar automaticamente à primeira faixa.'
    reference: 'https://maersk.com/pt-br/News/Articles/2019/08/26/import-combined-demurrage-detention-tariff-calculation'
    entity: 'Maersk, aviso ao cliente'
    source_date: '2019-08-26'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Vale para importação no Brasil, embarques desde 15/08/2019. A tabela de exemplo não apareceu na leitura.'
  - classification: FATO
    claim: 'Regra de armador: a MSC informa que, sem pagamento até o vencimento da fatura, condições especiais são consideradas nulas, incluindo diárias especiais e free time.'
    reference: 'https://www.msc.com/pt/local-information/america/brazil?office=msc-santos'
    entity: 'MSC, página local do Brasil'
    source_date: 'SEM DADO'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Condição publicada pelo armador; a validade em um caso concreto é assunto jurídico.'
  - classification: FATO
    claim: 'Regra de armador: na importação no Brasil, a Hapag-Lloyd começa o free time no dia seguinte à descarga e conta o dia do evento como dia inteiro.'
    reference: 'https://www.hapag-lloyd.com/content/dam/website/downloads/detention_demurrage/LBR_Detention_Demurrage_english_08272025_MHD_V2.pdf'
    entity: 'Hapag-Lloyd, tarifa de demurrage e detention'
    source_date: '2025-08-27'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Data deduzida do nome do arquivo. Valores das faixas não usados, porque a tabela ficou ilegível.'
  - classification: FATO
    claim: 'Regra de armador: a CMA CGM conta os dias livres da data de chegada do navio no terminal portuário, em dias corridos.'
    reference: 'https://image.customer.cmacgm-group.com/lib/fe36117175640479761078/m/2/6a226521-2a78-497b-b703-cd14fe0b9969.pdf'
    entity: 'CMA CGM, folha de sobre-estadia'
    source_date: 'SEM DADO'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Folha sem data; vigência não confirmada.'
  - classification: FATO
    claim: 'A DCSA nomeia eventos de equipamento como descarga, gate in e gate out, com classificadores planejado, estimado e real e indicador de vazio ou carregado.'
    reference: 'https://dcsa.org/wp-content/uploads/2021/10/20210917_DCSA_Event-naming-convention-2.2.pdf'
    entity: 'DCSA, convenção de nomes de eventos 2.2'
    source_date: '2021-09-17'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Data deduzida do nome do arquivo. Versões posteriores não verificadas. A regra de só encerrar com evento real é recomendação da Torno.'
  - classification: FATO
    claim: 'O número do contêiner tem código do proprietário, categoria, seis algarismos de série e um dígito verificador, que serve para detectar erro de digitação ou leitura.'
    reference: 'https://www.bic-code.org/check-digit-calculator/'
    entity: 'BIC, Bureau International des Containers'
    source_date: 'SEM DADO'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. A norma ISO 6346 não foi lida.'
  - classification: FATO
    claim: 'STJ, Tema 1.035: prescreve em 5 anos a cobrança de sobre-estadia de contêiner previamente estabelecida em contrato de transporte marítimo unimodal.'
    reference: 'https://www.stj.jus.br/docs_internet/processo/precedentes/2020/55_boletim_precedentes_stj_20201116.pdf'
    entity: 'Superior Tribunal de Justiça, boletim de precedentes'
    source_date: '2020-11-16'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. A tese não trata de outros casos. O artigo não calcula prescrição.'
  - classification: FATO
    claim: 'STJ, Quarta Turma, REsp 1.577.138: sobre-estadia prevista como cláusula penal de valor preestabelecido deve ser limitada ao valor do contêiner, salvo prova de danos materiais adicionais.'
    reference: 'https://scon.stj.jus.br/jurisprudencia/externo/informativo/?acao=pesquisarumaedicao&livre=%270862%27.cod.'
    entity: 'Superior Tribunal de Justiça, Informativo 862'
    source_date: '2025-09-02'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Data do julgamento. Decisão de turma, fora do rito dos repetitivos. Não foi verificado se houve recurso posterior.'
  - classification: FATO
    claim: 'A ANTAQ abriu em setembro de 2026 tomada de subsídios sobre a sobre-estadia de contêineres.'
    reference: 'https://www.gov.br/antaq/pt-br/noticias/tomada-de-subsidios-recebe-contribuicoes-para-analise-da-sobrestadia-de-conteineres'
    entity: 'ANTAQ, notícia'
    source_date: '2026-09-23'
    checked_at: '2026-12-24T15:17:50Z'
    limit: 'Reaberto em 24/12/2026 com ferramenta que extrai e resume, em geral de cópia guardada. Não foi localizada norma nova nem minuta até 24/12/2026; a ausência na busca não prova que não exista.'
  - classification: HIPÓTESE
    claim: 'A Importadora Exemplo, o contêiner XXXU123456-1, o contrato, as faixas, as datas, o câmbio, o rateio, a exportação e os testes são modelo editorial.'
    reference: 'Modelo editorial; contas refeitas em Python em 24/12/2026. Empresa: 26 dias, 16 cobrados, 5 × 80 + 5 × 120 + 6 × 160 = 1.960. Fatura: 30 dias, 20 cobrados, 400 + 600 + 10 × 160 = 2.600. Fatura corrigida só no dia 1: 29 dias, 2.440. Fatura corrigida só na suspensão: 27 dias, 2.120. Diferença 640 = 160 + 480 nas duas ordens. Devolução em 30/12: 1.000; em 31/12: 1.160. Livre estadia de 15 dias: 1.560 com faixa contada do dia 1 e 1.160 com faixa contada do primeiro dia excedente. Câmbio 5,40: 10.584,00, 14.040,00 e 3.456,00. Rateio 60/40: 1.176 e 784. Exportação: 9 dias, 4 × 70 = 280; até 15/01, 12 dias, 7 × 70 = 490. Dígito verificador calculado: 1.'
    entity: Torno
    limit: 'Não representam cliente, armador, tarifa vigente, sistema entregue nem resultado real. As datas de janeiro de 2027 são simulação.'
---

*Leitura estimada: 14 minutos.*

**O controle de demurrage calcula, contêiner por contêiner, quantos dias passaram da livre estadia e quanto isso custa. Para a conta resistir à fatura do armador, o sistema precisa guardar a regra do contrato, os eventos com prova e as suspensões aceitas ou contestadas.**

**Antes do aceite, peça três provas:** uma fatura antiga recalculada com a regra da época, uma devolução no último dia livre e uma recusa do depósito de vazios registrada com evidência.

Duas contas podem partir da mesma devolução e chegar a valores diferentes. No exemplo deste roteiro, uma dá US$ 1.960 e a outra, US$ 2.600. O roteiro serve para quem vai contratar, configurar ou aceitar esse controle. As recomendações são minhas. A empresa, o contêiner, a tarifa e os números do exemplo são inventados. O texto não é parecer jurídico.

## O exemplo: um contêiner, duas contas

A **Importadora Exemplo** recebe o contêiner XXXU123456-1, de 40 pés, para carga seca. O contrato fictício diz:

- 10 dias de livre estadia, em dias corridos;
- o dia 1 é o dia seguinte à descarga;
- as faixas contam desde o dia 1: dias 11 a 15 a US$ 80, dias 16 a 20 a US$ 120, dia 21 em diante a US$ 160;
- o dia da devolução conta;
- a tarifa que vale é a da data de saída do navio.

O navio chega em 09/12/2026 e a descarga ocorre em 10/12. A partir daqui, é simulação: em 05/01/2027 a empresa tenta devolver o vazio, e o depósito indicado pelo armador recusa. A empresa envia a prova ao credor no mesmo dia. O depósito volta a receber em 08/01, e a devolução acontece nesse dia.

| | Conta da empresa | Fatura |
|---|---|---|
| Dia 1 | 11/12/2026 | 10/12/2026 |
| Último dia livre | 20/12/2026 | 19/12/2026 |
| Dias suspensos | 05, 06 e 07/01 | Nenhum |
| Dias contados até 08/01 | 26 | 30 |
| Dias cobrados | 16 | 20 |
| Faixa de US$ 80 | 5 dias, US$ 400 | 5 dias, US$ 400 |
| Faixa de US$ 120 | 5 dias, US$ 600 | 5 dias, US$ 600 |
| Faixa de US$ 160 | 6 dias, US$ 960 | 10 dias, US$ 1.600 |
| **Total** | **US$ 1.960** | **US$ 2.600** |

![Exemplo fictício. Dois calendários de 10/12/2026 a 08/01/2027, de segunda a domingo, para o mesmo contêiner, marcados com letra e padrão. Contagem da empresa: 10/12, quinta-feira, é a descarga, fora da contagem; dias livres de 11/12 a 20/12; US$ 80 por dia de 21/12 a 25/12; US$ 120 de 26/12 a 30/12; US$ 160 de 31/12 a 04/01 e em 08/01; suspensos 05, 06 e 07/01. São 16 dias cobrados, US$ 1.960. Contagem da fatura: dias livres de 10/12 a 19/12; US$ 80 de 20/12 a 24/12; US$ 120 de 25/12 a 29/12; US$ 160 de 30/12 a 08/01, sem suspensão. São 20 dias cobrados, US$ 2.600.](./torno-demurrage-calendario-contagem.svg)

*No exemplo fictício, o dia inicial e a suspensão mudam a conta de US$ 1.960 para US$ 2.600. Ilustração original Torno Studio, 2026.*

A diferença é de US$ 640.

## Demurrage e detention: o nome muda conforme o armador

A [Resolução ANTAQ 62/2021](https://www.normasbrasil.com.br/norma/resolucao-62-2021_456573.html) usa um termo só, sobre-estadia. É o valor devido pelos dias que passam da livre estadia, tanto no embarque quanto na devolução.

No mercado, os nomes variam. Um [relatório preliminar da ANTAQ](https://www.gov.br/antaq/pt-br/acesso-a-informacao/participacao-social/tomada-de-subsidio-1/RelatriodeAIRPreliminarTema2.6.pdf/@@display-file/file) chama de detention a cobrança antes do embarque e de demurrage a que vem depois da descarga. A [Maersk](https://www.maersk.com/pt-br/local-information/latin-america/brazil/import) publica as duas combinadas na importação brasileira.

**O sistema deve guardar o nome usado na fatura e calcular pelo sentido, pelos eventos e pelo contrato.**

Armazenagem é outra cobrança, com outra regra. Mantenha-a em campo separado.

## Contêiner, processo e contrato são três cadastros

Uma planilha com uma linha por processo de importação falha quando um processo tem cinco contêineres, ou quando um contêiner leva carga de dois processos.

| Cadastro | O que guarda | Relação |
|---|---|---|
| Contêiner em uso | Número, tipo, conhecimento de embarque, eventos | Um registro por viagem |
| Processo | Pedido, declaração, centro de custo, responsável | Pode ter vários contêineres, e o contrário |
| Contrato | Armador ou agente, regra, vigência, documento | Vale para vários embarques |

O mesmo contêiner pode voltar meses depois. Por isso, a chave é o número somado ao conhecimento de embarque (BL). O número sozinho não basta.

O número tem um [dígito verificador](https://www.bic-code.org/check-digit-calculator/), que ajuda a pegar erro de digitação ou de leitura. Ele não prova que o contêiner pertence àquele BL.

A declaração de importação fica no roteiro sobre [Duimp](https://tornostudio.com/blog/duimp-importacao-catalogo-produtos-sistema-aceite/).

## A regra do armador: versão, dia 1 e faixas

Pela [Resolução 62](https://www.normasbrasil.com.br/norma/resolucao-62-2021_456573.html), as regras, os valores e os dias livres devem ser disponibilizados até a confirmação da reserva de praça. Guarde esse documento ligado ao embarque. Cada regra cadastrada precisa de armador ou agente, sentido, tipo de contêiner, vigência e dos parâmetros abaixo.

| Parâmetro | Pergunta | No exemplo |
|---|---|---|
| Evento inicial | O que abre a contagem? | Descarga |
| Dia 1 | É o dia do evento ou o seguinte? | O seguinte |
| Dia da devolução | Conta ou não? | Conta |
| Calendário | Corridos ou úteis? | Corridos |
| Base da faixa | Conta do dia 1 ou do primeiro dia excedente? | Do dia 1 |
| Vigência | Que data escolhe a versão da tarifa? | Saída do navio |

### O dia 1 não é igual para todos

A resolução conta a livre estadia do desembarque [a partir do dia seguinte à entrega da carga no local acordado](https://www.normasbrasil.com.br/norma/resolucao-62-2021_456573.html). As páginas dos armadores trazem outros marcos:

- a [CMA CGM](https://image.customer.cmacgm-group.com/lib/fe36117175640479761078/m/2/6a226521-2a78-497b-b703-cd14fe0b9969.pdf) conta da chegada do navio ao terminal;
- a [Maersk](https://www.maersk.com/pt-br/local-information/latin-america/brazil/import) conta da data da descarga;
- a [Hapag-Lloyd](https://www.hapag-lloyd.com/content/dam/website/downloads/detention_demurrage/LBR_Detention_Demurrage_english_08272025_MHD_V2.pdf) conta do dia seguinte à descarga.

São condições publicadas, e o seu contrato pode dizer outra coisa. Aplicando os três marcos ao mesmo contêiner fictício, com 10 dias livres:

| Regra | Dia 1 | Último dia livre |
|---|---|---|
| Chegada do navio | 09/12 | 18/12 |
| Descarga | 10/12 | 19/12 |
| Dia seguinte à descarga | 11/12 | 20/12 |

![Exemplo fictício. Três trilhos de datas, de 09/12 a 20/12/2026, para o mesmo contêiner, com 10 dias livres: o navio chega em 09/12 e a descarga é em 10/12. Regra 1, chegada do navio: o dia 1 é 09/12 e o último dia livre é 18/12. Regra 2, descarga: o dia 1 é 10/12 e o último livre é 19/12. Regra 3, dia seguinte à descarga: o dia 1 é 11/12 e o último livre é 20/12.](./torno-demurrage-dia-um-regras.svg)

*A regra que define o dia 1 desloca o último dia livre; vale a que estiver no contrato. Ilustração original Torno Studio, 2026.*

Se a regra do armador conflita com a resolução, quem decide como tratar é o jurídico. Registre essa decisão na versão da regra.

### A faixa pode começar no meio

Suponha que a empresa negocie 15 dias livres e mantenha a mesma tabela. São 26 dias contados e 11 cobrados. Há duas leituras:

- faixa contada desde o dia 1: 5 dias a US$ 120 e 6 a US$ 160, total de **US$ 1.560**;
- faixa contada desde o primeiro dia excedente: 5 dias a US$ 80, 5 a US$ 120 e 1 a US$ 160, total de **US$ 1.160**.

A [Maersk](https://maersk.com/pt-br/News/Articles/2019/08/26/import-combined-demurrage-detention-tariff-calculation) informa que, em acordos com free time estendido na importação brasileira, os dias adicionais seguem a contagem correspondente. A cobrança não volta automaticamente à primeira faixa. **Mais dias livres não garantem a diária mais baixa.**

### Que versão da tarifa vale

A data da fatura raramente deveria escolher a tarifa. A [Maersk](https://www.maersk.com/pt-br/local-information/latin-america/brazil/import), nas rotas fora da regulação dos Estados Unidos, usa a data prevista de saída do navio do porto de embarque. Cadastre qual data manda em cada contrato.

Regra nova gera versão nova. O cálculo antigo continua preso à versão com que foi feito. Veja também [gestão de contratos](https://tornostudio.com/blog/gestao-contratos-vencimento-renovacao-sistema-aceite/).

## Eventos: cada estado precisa de prova

O contêiner muda de estado quando um evento ocorre, sem escolha manual em uma lista.

| Estado | Evento que leva a ele | Evidência |
|---|---|---|
| A caminho | Embarque confirmado | BL |
| Em livre estadia | Marco do dia 1 | Registro de descarga ou chegada |
| Em sobre-estadia | Fim dos dias livres | Cálculo com versão da regra |
| Suspenso | Tentativa frustrada comprovada | Recusa, protocolo, agendamento negado |
| Devolvido | Entrada do vazio no local acordado | Minuta ou comprovante do depósito |
| Faturado | Recebimento da fatura | Documento do credor |
| Em contestação | Envio ao credor | Protocolo e anexos |
| Encerrado | Pagamento, estorno ou acordo | Comprovante |

Recomendo duas sequências: uma física, até a devolução, e outra financeira, da fatura ao encerramento.

A [DCSA](https://dcsa.org/wp-content/uploads/2021/10/20210917_DCSA_Event-naming-convention-2.2.pdf), associação de padrões do transporte de contêineres, separa eventos planejados, estimados e reais, e indica se o contêiner está vazio ou carregado. Recomendo uma regra simples: **só evento real abre ou encerra a contagem**. O estimado serve para alerta e previsão.

Uma entrada em terminal sem indicação de vazio ou cheio, ou sem local, é ambígua. Ela vai para uma fila de conferência.

Cada evento guarda data, hora, fuso, local, fonte, anexo e autor. Uma devolução às 23:30 de 08/01 em Santos já é 09/01 em horário universal. A contagem usa o dia do local, como explico em [datas e fusos](https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/). Quando a data da descarga é corrigida, o registro anterior permanece e o cálculo ganha nova versão. O mesmo vale para [eventos que chegam fora de ordem](https://tornostudio.com/blog/integracao-eventos-fora-ordem/).

## Suspensão: duas regras que não se misturam

A pergunta que muda a resposta é se os dias livres já tinham acabado.

| Situação | Durante a livre estadia | Com a sobre-estadia já iniciada |
|---|---|---|
| Falha do transportador ou do depósito de vazios | Suspende, pela [Resolução 62](https://www.normasbrasil.com.br/norma/resolucao-62-2021_456573.html), art. 21, § 2º | Suspende, pelo [Acórdão 521/2025](https://pesquisa.in.gov.br/imprensa/servlet/INPDFViewer?jornal=515&pagina=132&data=06/08/2025&captchafield=firstAccess), desde a primeira tentativa frustrada comprovada |
| Caso fortuito ou força maior | Suspende, salvo responsabilidade assumida expressamente (art. 21, § 2º) | Não suspende, pelo art. 21, § 3º |
| Atraso de órgão público | Não suspende automaticamente | Não suspende automaticamente |

A resolução inclui, durante a livre estadia, o fato do proprietário do contêiner. O acórdão inclui a falha do terminal indicado pelo transportador. A suspensão do acórdão dura até o transportador oferecer condição efetiva de recebimento. É entendimento da agência, e o credor pode discutir a cobrança na Justiça.

A última linha vem do [relatório preliminar da ANTAQ](https://www.gov.br/antaq/pt-br/acesso-a-informacao/participacao-social/tomada-de-subsidio-1/RelatriodeAIRPreliminarTema2.6.pdf/@@display-file/file). Segundo ele, o Acórdão 713/2025 trata atrasos de órgãos como a Receita Federal como risco do usuário. Li o relato, e não o acórdão. No sistema, canal de conferência ou exigência de órgão pode ser motivo de atraso, sem parar o relógio.

No exemplo, a livre estadia terminou em 20/12 e a recusa ocorreu em 05/01. Vale a coluna da direita. A empresa suspende 05, 06 e 07/01 e volta a contar em 08/01, quando o depósito reabre. Contar o próprio dia 08/01 é uma convenção do contrato fictício.

**A caixa "suspender" não basta.** O registro pede:

1. motivo, de uma lista fechada;
2. parte a quem a falha é atribuída;
3. data e hora da primeira tentativa;
4. data em que a prova foi enviada ao credor;
5. data em que o recebimento voltou;
6. evidência anexada;
7. quem lançou e quem aprovou;
8. situação: proposta, aceita pelo credor ou contestada.

Recomendo separar as datas 3 e 4 porque a redação do acórdão pode gerar discussão entre tentar e comprovar.

A prova é o ponto fraco. O próprio [relatório da ANTAQ](https://www.gov.br/antaq/pt-br/acesso-a-informacao/participacao-social/tomada-de-subsidio-1/RelatriodeAIRPreliminarTema2.6.pdf/@@display-file/file) questiona como o usuário comprovaria a tentativa, já que o terminal ou o depósito não fornece documento que configure a recusa. Oriente o motorista antes da viagem: foto com data e local, tela do agendamento negado, mensagem do depósito e nome de quem atendeu.

## Alertas por data e por custo

Avisar no último dia livre é tarde. Recomendo cinco alertas, cada um com dono e substituto:

- **data-limite de devolução**, com antecedência igual ao tempo real da operação;
- **contêiner sem devolução agendada** perto dessa data;
- **mudança de faixa**, alguns dias antes;
- **custo previsto acima de um limite** em dinheiro;
- **prazo de contestação e vencimento da fatura**.

O alerta por custo ajuda a escolher prioridades. Pela regra da empresa, devolver em 30/12 custaria US$ 1.000. Em 31/12, já na terceira faixa, US$ 1.160. A partir daí, cada dia soma US$ 160. Com dez contêineres parados, a lista deve mostrar o custo de mais um dia em cada um.

Mostre sempre se o valor é previsto ou apurado.

## Conferência da fatura, linha a linha

Para contestar, a empresa precisa saber de onde vem a diferença. O sistema lança cada linha da fatura, calcula a sua versão e compara contêiner, BL, dia 1, dias livres, suspensões, dias por faixa, diária, moeda e câmbio.

![Ilustração de folha de conferência, exemplo fictício. Faixa de US$ 80 por dia: empresa 5 dias, US$ 400; fatura 5 dias, US$ 400; confere. Faixa de US$ 120: empresa 5 dias, US$ 600; fatura 5 dias, US$ 600; confere. Faixa de US$ 160: empresa 6 dias, US$ 960; fatura 10 dias, US$ 1.600; diverge. Total: empresa 16 dias, US$ 1.960; fatura 20 dias, US$ 2.600; diverge. A diferença de US$ 640 soma US$ 160 do dia inicial adiantado, que leva 1 dia a mais à faixa de US$ 160, e US$ 480 da suspensão não aplicada, 3 dias de US$ 160.](./torno-demurrage-fatura-conferida.svg)

*Conferir faixa a faixa mostra onde está a diferença de US$ 640 do exemplo fictício. Ilustração original Torno Studio, 2026.*

Os US$ 640 do exemplo se dividem assim:

| Causa | Dias | Diária | Valor |
|---|---|---|---|
| Dia 1 contado na descarga | 1 | US$ 160 | US$ 160 |
| Suspensão ignorada | 3 | US$ 160 | US$ 480 |
| **Total** | **4** | | **US$ 640** |

O dia a mais no começo custa US$ 160, e não US$ 80. Ele empurra a contagem inteira, e quem cresce é a última faixa. Multiplicar o dia extra pela primeira diária reduziria essa parcela à metade.

Use uma lista fechada de causas: dia 1, dias contados, suspensão, faixa, diária, versão da tarifa, câmbio, contêiner de outro BL e cobrança repetida. Quando a cobrança vem por agente intermediário, o [Acórdão 521/2025](https://pesquisa.in.gov.br/imprensa/servlet/INPDFViewer?jornal=515&pagina=132&data=06/08/2025&captchafield=firstAccess) diz que ele deve apresentar os valores efetivamente cobrados pelo transportador.

A lógica é parecida com a da [auditoria de frete](https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/): valor esperado, valor cobrado, causa e decisão.

## Contestação com prazo e situação

Abra uma contestação por fatura e ligue cada item ao contêiner e ao BL. Ela guarda valor cobrado, valor reconhecido, valor contestado, causa, prova, data de envio, protocolo, prazo e resposta.

As situações podem ser: em preparo, enviada, respondida, aceita, aceita em parte, recusada e encaminhada. No exemplo, a empresa reconhece US$ 1.960 e contesta US$ 640.

**O prazo do credor e o vencimento são datas diferentes.** Abrir a contestação não autoriza o sistema a presumir que o vencimento parou. A [MSC](https://www.msc.com/pt/local-information/america/brazil?office=msc-santos), por exemplo, informa que condições especiais, inclusive o free time, são consideradas nulas se a fatura não for paga até o vencimento. O financeiro precisa ver esse risco antes de reter o pagamento. A decisão de pagar em parte, pagar com ressalva ou reter cabe ao financeiro com o jurídico.

Se não houver acordo, o [serviço de denúncia da ANTAQ](https://www.gov.br/pt-br/servicos/registrar-denuncia-sobre-cobrancas-de-servicos-que-envolvem-o-transporte-aquaviario-de-carga-em-conteineres?origem=servico) pede fatura detalhada, conhecimento de embarque, comprovante de pagamento, se houve, e comprovante da contestação, em regra feita há pelo menos 30 dias. Antes da fiscalização, há uma etapa obrigatória de autocomposição, de 15 dias prorrogáveis. Cada registro trata de uma reserva de praça. Na importação, usa-se o número do BL principal (MBL). O sistema deve exportar esse dossiê por MBL.

Dois pontos do STJ merecem apenas um aviso ao jurídico:

- o [Tema 1.035](https://www.stj.jus.br/docs_internet/processo/precedentes/2020/55_boletim_precedentes_stj_20201116.pdf) fixa em 5 anos a prescrição da cobrança de sobre-estadia previamente estabelecida em contrato de transporte marítimo unimodal;
- a Quarta Turma, no [REsp 1.577.138](https://scon.stj.jus.br/jurisprudencia/externo/informativo/?acao=pesquisarumaedicao&livre=%270862%27.cod.), limitou a cobrança prevista como cláusula penal ao valor do contêiner, salvo prova de danos adicionais. A decisão não é repetitiva.

Não transforme nenhum dos dois em desconto ou baixa automática.

## Câmbio, rateio e provisão

**Câmbio.** Guarde o valor em dólar, a taxa, a fonte, a data e a cláusula que as define. Não achei, nas páginas dos armadores que li, uma regra de conversão que sirva de padrão. O contrato fictício usa a taxa informada pelo credor na emissão da fatura, R$ 5,40. A conta da empresa dá R$ 10.584,00; a fatura, R$ 14.040,00; a diferença, R$ 3.456,00.

**Rateio.** O contêiner do exemplo leva carga de dois processos. O critério, escolhido antes, é o volume: 60% e 40%. Os US$ 1.960 viram US$ 1.176 e US$ 784. Peso, valor ou divisão manual também são possíveis, com motivo registrado. A soma das partes precisa fechar com o total, inclusive no centavo. Veja como definir isso em [valores e arredondamento](https://tornostudio.com/blog/valores-monetarios-arredondamento-sistema/).

**Provisão.** Em 31/12/2026, o contêiner simulado ainda não foi devolvido e nenhuma fatura chegou. A conta da empresa já soma US$ 1.160. O sistema deve entregar ao financeiro a lista de contêineres abertos, com valor acumulado, versão da regra e data de corte. A contabilidade decide o reconhecimento e a taxa. Quando a fatura chega, a estimativa é baixada, sem ficar somada ao valor real.

## Detention na exportação tem contagem própria

Na exportação, o relógio começa em outra ponta. Pela [Resolução 62](https://www.normasbrasil.com.br/norma/resolucao-62-2021_456573.html), a livre estadia do embarque conta da retirada do vazio. A responsabilidade termina com a entrada do contêiner cheio na instalação portuária. Se o embarcador adia o embarque ou dá causa ao adiamento, a contagem só se encerra no embarque efetivo.

Uma simulação separada: 5 dias livres, dia 1 na retirada, US$ 70 por dia excedente. O vazio sai em 04/01/2027 e o cheio entra no porto em 12/01. São 9 dias, 4 cobrados, **US$ 280**. Se a exportadora adiar o embarque para 15/01, passam a ser 12 dias, 7 cobrados, **US$ 490**.

Crie uma regra por sentido, com eventos próprios. Registre também quem causou o adiamento, porque a mudança pode ter partido do armador.

## Permissões e trilha

Quem lança o evento não deveria aprovar sozinho a economia que ele gera:

| Papel | Pode | Não pode |
|---|---|---|
| Logística | Lançar evento, anexar prova, propor suspensão | Aprovar a própria suspensão |
| Comércio exterior | Cadastrar regra, conferir fatura, abrir contestação | Mudar regra já usada em cálculo |
| Gestor da área | Aprovar versão da regra e suspensão | Aprovar o que ele mesmo lançou |
| Financeiro | Aprovar pagamento e registrar câmbio | Alterar evento ou dias contados |
| Jurídico | Registrar parecer e encaminhar disputa | Editar o cálculo |
| Despachante ou transportador | Enviar evento e foto dos seus processos | Ver tarifa ou processo de terceiros |
| TI | Corrigir integração e reprocessar | Alterar resultado à mão |

Monte os perfis com o roteiro de [matriz de permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/). A [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/) registra valor anterior, valor novo, autor, hora e motivo de cada mudança em regra, evento, suspensão, câmbio, rateio e fatura.

## Checklist de aceite

Rode os testes em homologação, com dados fictícios. Salvo indicação, use o contrato do exemplo. O método está em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Nº | Entrada | Resultado esperado |
|---|---|---|
| 1 | Descarga em 10/12, recusa de 05 a 07/01, devolução em 08/01 | 26 dias contados, 16 cobrados, US$ 1.960 |
| 2 | Fatura com dia 1 em 10/12 e sem suspensão | US$ 2.600; diferença de US$ 640 aberta em 160 + 480 |
| 3 | Devolução em 20/12 | Zero |
| 4 | Devolução em 21/12 | 1 dia, US$ 80 |
| 5 | Devolução em 25/12 e em 26/12 | US$ 400 e US$ 520 |
| 6 | Devolução em 31/12 e em 01/01 | US$ 1.160 e US$ 1.320, sem reiniciar na virada do ano |
| 7 | Três regras de dia 1 para o mesmo contêiner | Último dia livre em 18/12, 19/12 e 20/12 |
| 8 | 15 dias livres, com as duas bases de faixa | US$ 1.560 e US$ 1.160 |
| 9 | Força maior em 15 e 16/12, sem risco assumido | Último dia livre passa para 22/12 |
| 10 | Força maior em 26 e 27/12 | Contagem segue sem suspensão |
| 11 | Atraso de órgão público em 15/12 | Motivo registrado; contagem segue |
| 12 | Suspensão sem anexo ou aprovada por quem lançou | Recusada e registrada na trilha |
| 13 | Devolução estimada para 30/12, sem evento real | Contagem aberta; previsão de US$ 1.000 |
| 14 | Devolução às 23:30 de 08/01, horário de Brasília | Conta como 08/01 |
| 15 | Mesmo evento de devolução recebido duas vezes | Uma devolução; valor igual |
| 16 | Tarifa nova publicada depois da saída do navio | Cálculo mantém a versão anterior |
| 17 | Data de descarga corrigida após o cálculo | Nova versão; a anterior continua visível |
| 18 | Contêiner XXXU123456-2 | Barrado pelo dígito verificador |
| 19 | Mesmo contêiner e período em duas faturas | Alerta de cobrança repetida |
| 20 | US$ 1.960 a R$ 5,40, rateio 60/40 | R$ 10.584,00; partes de R$ 6.350,40 e R$ 4.233,60 |
| 21 | Exportação com entrada em 12/01; depois, adiamento a 15/01 pela exportadora | US$ 280 e US$ 490 |

Depois, recalcule faturas reais já encerradas, com a tarifa da época. Explique cada divergência antes de ligar os alertas para a operação.

## Limites: o que o sistema não decide

O cálculo mostra dias, valores e provas. Ele não decide se a cobrança é válida nem garante que o armador, a agência ou um juiz aceite a suspensão.

A regra também pode mudar. A ANTAQ abriu em setembro de 2026 uma [tomada de subsídios sobre a sobre-estadia](https://www.gov.br/antaq/pt-br/noticias/tomada-de-subsidios-recebe-contribuicoes-para-analise-da-sobrestadia-de-conteineres), com base em um relatório preliminar. Não localizei norma nova nem minuta até 24/12/2026. Deixe os motivos de suspensão e os prazos em cadastro com vigência, para que uma mudança não exija reescrever o cálculo.

## Perguntas frequentes

### Qual é a diferença entre demurrage e detention?

No uso descrito pela ANTAQ, detention aparece antes do embarque e demurrage, depois da descarga. Alguns armadores combinam as duas. Confira qual período e quais eventos a fatura cobre.

### Uma planilha resolve?

Pode resolver com poucos contêineres e um contrato. Fica difícil de conferir com várias versões de regra e mais de uma pessoa alterando datas.

## Próximo passo

Separe cinco faturas encerradas, de armadores diferentes se possível. Para cada uma, reúna o contrato, a prova da descarga e a prova da devolução. Refaça a conta dia por dia. Com essa lista, a [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar contratos e faturas em regras, integrações e testes de aceite.

*Fontes da pesquisa de 24 de dezembro de 2026, lidas em parte por cópias guardadas e com ferramenta que resume: Resolução ANTAQ 62/2021, em reprodução do site Normas Brasil; Acórdão 521/2025, no Diário Oficial; relatório preliminar, notícia e serviço de denúncia da ANTAQ; STJ; páginas e tarifas da Maersk, MSC, Hapag-Lloyd e CMA CGM; DCSA e BIC. Não li o texto oficial compilado da Resolução 62 nem o Acórdão 713/2025. As condições dos armadores mudam; confira a versão que vale para o seu embarque.*
