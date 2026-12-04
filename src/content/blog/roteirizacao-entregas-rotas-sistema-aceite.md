---
content_id: torno-artigo-pt-20261204-roteirizacao-entregas
intent_id: buyer-delivery-routing-planning-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Roteirização de entregas no sistema da empresa, para indústrias e distribuidoras médias e grandes com frota própria ou agregada: quais pedidos entram na rota (corte comercial, liberação de crédito, endereço validado, separação); janela de entrega e horário de recebimento do cliente; tempo de serviço por parada; capacidade do veículo em peso, volume e paletes e tipo de veículo; restrição de circulação urbana, com a ZMRC e o VUC de São Paulo como exemplo; jornada e tempo de direção do motorista (CTB art. 67-C, Lei 13.103/2015 e ADI 5322) como restrição do roteiro; sequência, prioridade e entregas que o otimizador deixa de fora; carregamento na ordem inversa da entrega; geocodificação e endereço errado; planejado × realizado; replanejamento por pedido urgente, veículo quebrado e cliente fechado; permissões; trilha; quem decide e critérios de aceite'
h1: 'Roteirização de entregas no sistema: o que definir e testar antes de aceitar'
seo_title: 'Roteirização de entregas: regras e aceite | Torno'
seo_description: 'Roteirização de entregas no sistema: pedidos que entram na rota, janela de entrega, capacidade, ZMRC e VUC, tempo de direção, replanejamento e aceite.'
summary: 'Roteiro para responsáveis de logística, transporte e expedição, comercial, financeiro, jurídico e TI de indústrias e distribuidoras com frota própria ou agregada que querem planejar rotas de entrega dentro do próprio sistema (sob medida, ERP, TMS ou roteirizador integrado): como decidir quais pedidos entram na rota do dia; como cadastrar janela de entrega, horário de recebimento e tempo de serviço por cliente; como tratar capacidade em peso, volume e paletes e o tipo de veículo; como transformar restrição de circulação urbana, como a ZMRC de São Paulo, numa tabela que o sistema aplica; como usar jornada e tempo de direção do motorista como restrição do plano, sem dar parecer trabalhista; como validar o que o otimizador propõe e o que ele deixa de fora; como ligar a rota à separação e ao carregamento na ordem inversa; como tratar endereço mal geocodificado; como comparar planejado e realizado; como replanejar com pedido urgente, veículo quebrado e cliente fechado; quem decide; e critérios de aceite (cenário, resultado esperado, evidência) com um exemplo fictício de dezembro de 2026, com horários, pesos, volumes e jornadas conferidos em Python.'
primary_question: 'O que uma indústria ou distribuidora com frota própria ou agregada precisa definir e testar no sistema que planeja as rotas de entrega para que só entrem na rota pedidos liberados e com endereço confiável; para que cada rota respeite a janela do cliente, a capacidade do veículo, a restrição de circulação da cidade e os limites de jornada e de tempo de direção do motorista; para que o carregamento siga a ordem inversa da entrega; e para que pedido urgente, veículo quebrado e cliente fechado sejam replanejados com regra, dono e trilha, antes de aceitar o sistema?'
proposed_path: /blog/roteirizacao-entregas-rotas-sistema-aceite/
canonical_url: https://tornostudio.com/blog/roteirizacao-entregas-rotas-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Gerentes e coordenadores de logística, transporte e expedição; analistas de roteirização; gestores de frota; comercial e atendimento ao cliente; financeiro (crédito); jurídico e RH (jornada do motorista); TI; e quem vai implementar o sistema, em indústrias e distribuidoras médias e grandes (200 ou mais pessoas) que entregam com frota própria ou agregada.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a rota montada em planilha e mapa por roteirização dentro do sistema, ao encomendar um módulo sob medida, ao integrar um roteirizador ao ERP ou ao TMS ou ao revisar o processo depois de uma sequência de entregas fora da janela, multas de circulação ou rotas que não cabem na jornada.'
scope: 'Planejamento de rotas de entrega rodoviária com frota própria ou agregada: critérios de entrada do pedido na rota (corte, crédito, endereço, saldo e separação); janela de entrega, horário de recebimento e tempo de serviço por cliente; capacidade em peso, volume e paletes e tipo de veículo; restrição de circulação urbana como tabela mantida pela empresa, com a ZMRC e o VUC de São Paulo como exemplo; jornada e tempo de direção como parâmetros do plano; validação da proposta do otimizador e das entregas não atendidas; sequência e prioridade; vínculo com separação e carregamento na ordem inversa; geocodificação; planejado × realizado; replanejamento; permissões; trilha; quem decide; critérios de aceite com dados fictícios.'
not_scope: 'Parecer jurídico, trabalhista ou de trânsito, inclusive se a regra de tempo de direção se aplica a um motorista, veículo ou contrato concreto, como contar horas extras e tempo de espera, o que fazer diante de autuação e como pedir autorização de circulação; controle e registro da jornada do motorista (ponto, diário de bordo, tacógrafo); restrições de circulação de outras cidades e regras de produtos perigosos; algoritmo de otimização, cálculo de matriz de tempos e escolha de mapa; rastreamento contínuo de veículo; comprovante de entrega (coberto em outro artigo); separação, conferência e romaneio (coberto em outro artigo); emissão de MDF-e (coberta em outro artigo); cadastro de veículo, manutenção e multas (coberto em outro artigo); frete de transportadora, CT-e e cotação; distribuição de peso por eixo e amarração de carga; recomendação, comparação ou escolha de roteirizador, TMS, ERP, mapa ou fornecedor; preço de sistema.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-04T11:50:00Z'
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
  - path: https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/
    reason: Trata quando o pedido pode ser separado, separação por onda e rota, conferência e romaneio; aqui a rota que define a onda e a ordem de carregamento.
  - path: https://tornostudio.com/blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/
    reason: Trata o MDF-e que nasce da viagem e do carregamento fechado; aqui a rota que vira essa viagem.
  - path: https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/
    reason: Trata o comprovante de entrega, a ocorrência de ausência e a reentrega; aqui o realizado que volta para o plano.
  - path: https://tornostudio.com/blog/gestao-frota-abastecimento-multas-sistema-aceite/
    reason: Trata o cadastro de veículo e condutor e o que bloqueia a saída; aqui a capacidade e o tipo de veículo que o roteiro lê desse cadastro.
  - path: https://tornostudio.com/blog/agendamento-docas-recebimento-sistema-aceite/
    reason: Trata janelas de doca no recebimento da própria empresa e o tempo de espera do motorista; aqui a janela do cliente que recebe a entrega.
  - path: https://tornostudio.com/blog/ponto-eletronico-rep-p-portaria-671-sistema-aceite/
    reason: Trata o controle de ponto em geral e exclui a jornada do motorista; aqui a jornada só como limite do plano, não como controle.
  - path: https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/
    reason: Trata cadastro duplicado de clientes; aqui o endereço e o ponto de entrega que o roteiro usa.
  - path: https://tornostudio.com/blog/edicao-simultanea-sistema-conflitos/
    reason: Trata duas pessoas salvando o mesmo registro; aqui dois planejadores mexendo na mesma rota.
  - path: https://tornostudio.com/blog/whatsapp-sistema-avisos-automaticos-aceite/
    reason: Trata avisos automáticos ao cliente; aqui o aviso de previsão de chegada depois de um replanejamento.
  - path: https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/
    reason: Trata indicadores que não batem; aqui a definição escrita de entrega no prazo e na janela.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso em geral; aqui quem monta, aprova, muda e libera a rota.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui versões do roteiro, exceções e replanejamentos.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar as rotas de hoje em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'A Lei 13.103/2015, no texto publicado no Planalto, dá ao art. 67-C do Código de Trânsito Brasileiro esta redação: é vedado ao motorista profissional dirigir por mais de 5 horas e meia ininterruptas veículos de transporte rodoviário coletivo de passageiros ou de transporte rodoviário de cargas (caput); serão observados 30 minutos para descanso dentro de cada 6 horas na condução de veículo de transporte de carga, facultado o fracionamento, desde que não ultrapassadas 5 horas e meia contínuas no exercício da condução (§ 1º); em situações excepcionais de inobservância justificada, devidamente registradas, o tempo de direção pode ser elevado pelo período necessário para chegar a lugar seguro (§ 2º); o condutor deve observar, dentro de 24 horas, o mínimo de 11 horas de descanso (§ 3º); tempo de direção é apenas o período em que o condutor está efetivamente ao volante (§ 4º); o condutor só inicia viagem após cumprir o descanso do § 3º (§ 6º); e nenhum transportador, embarcador ou consignatário ordenará a motorista a seu serviço, ainda que subcontratado, que conduza sem observar o § 6º (§ 7º). O art. 67-E diz que o motorista é responsável por controlar e registrar o tempo de condução, por registrador, diário de bordo, papeleta, ficha de trabalho externo ou meios eletrônicos instalados no veículo, conforme norma do Contran.'
    reference: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13103.htm
    entity: 'Presidência da República, Lei 13.103, de 2 de março de 2015 (texto no Planalto, que não substitui o publicado no DOU de 03/03/2015)'
    source_date: '2015-03-02'
    checked_at: '2026-12-04T11:10:00Z'
    limit: 'Li a redação dada pela Lei 13.103/2015, não o CTB compilado vigente: a página compilada do CTB no Planalto (https://www.planalto.gov.br/ccivil_03/leis/l9503Compilado.htm) abriu só até o início do Capítulo III-A, e a cópia direta foi recusada pelo proxy. Não li a resolução do Contran sobre fiscalização do tempo de direção, que define a quais veículos e como a regra é fiscalizada. Lida por ferramenta que devolve paráfrase e trechos curtos. Não é parecer sobre um caso concreto.'
  - classification: FATO
    claim: 'Na mesma Lei 13.103/2015, o art. 235-C da CLT fixa a jornada diária do motorista profissional empregado em 8 horas, admitida prorrogação por até 2 horas extraordinárias ou, mediante convenção ou acordo coletivo, por até 4 horas (caput); assegura intervalo mínimo de 1 hora para refeição, que pode coincidir com a parada obrigatória do CTB (§ 2º); e assegura 11 horas de descanso dentro de 24 horas (§ 3º). O art. 2º, V, b, da lei prevê jornada controlada e registrada de maneira fidedigna por diário de bordo, papeleta, ficha de trabalho externo ou sistema e meios eletrônicos instalados nos veículos, a critério do empregador.'
    reference: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13103.htm
    entity: 'Presidência da República, Lei 13.103/2015 (alterações na CLT)'
    source_date: '2015-03-02'
    checked_at: '2026-12-04T11:10:00Z'
    limit: 'Redação de 2015, sem as anotações da ADI 5322 (ver item seguinte). Não li o texto compilado vigente da CLT. Não trata de agregado, autônomo ou subcontratado, que têm regime próprio. Não é parecer trabalhista.'
  - classification: FATO
    claim: 'A norma atualizada da Lei 13.103/2015 no portal da Câmara dos Deputados anota como declaradas inconstitucionais pelo STF na ADI 5322 (publicação no DOU de 12/07/2023), entre outras, a expressão do § 3º do art. 67-C do CTB que permitia fracionar as 11 horas de descanso, usufruí-las no veículo e fazê-las coincidir com os intervalos do § 1º, e a expressão equivalente do § 3º do art. 235-C da CLT; e a expressão "e o tempo de espera" do § 1º do art. 235-C. A notícia do STF de 05/07/2023 diz que o Plenário invalidou 11 dispositivos da lei, entre eles os que permitiam reduzir o descanso mínimo por fracionamento e fazê-lo coincidir com paradas obrigatórias, e o descanso em veículo em movimento.'
    reference: https://www2.camara.leg.br/legin/fed/lei/2015/lei-13103-2-marco-2015-780193-normaatualizada-pl.pdf
    entity: 'Câmara dos Deputados, Lei 13.103/2015, norma atualizada; Supremo Tribunal Federal, notícia de 05/07/2023 (https://noticias.stf.jus.br/postsnoticias/stf-invalida-dispositivos-da-lei-dos-caminhoneiros-sobre-tempo-de-espera-jornada-e-descanso/)'
    source_date: '2023-07-12'
    checked_at: '2026-12-04T11:15:00Z'
    limit: 'Não li o acórdão de mérito nem o dos embargos de declaração (que, segundo outro artigo deste blog, modularam os efeitos a partir da publicação da ata do julgamento de mérito). A notícia do STF não detalha cada parágrafo; a correspondência por parágrafo vem da anotação da Câmara. Lidas por ferramenta que devolve paráfrase e trechos curtos. Não é parecer sobre a aplicação a uma relação de trabalho.'
  - classification: FATO
    claim: 'O Decreto 56.920/2016 do Município de São Paulo (08/04/2016, publicado no DOC de 09/04/2016) define a Zona de Máxima Restrição de Circulação (ZMRC) como área com restrição ao trânsito de caminhões que concentra núcleos de comércio e serviços, a ser delimitada por ato da Secretaria Municipal de Transportes; define o VUC como caminhão de pequeno porte, com dimensões e características definidas em ato da mesma secretaria; diz que o trânsito de caminhões é restrito na ZMRC, na ZERC e nas VER conforme ato específico; exige cadastro prévio no DSV dos caminhões com acesso excepcionalmente permitido; prevê a Autorização Especial de Trânsito de Caminhão (AETC); e revoga, entre outros, o Decreto 48.338/2007.'
    reference: https://www.saopaulo.sp.leg.br/iah/txt/decretos/D56920.html
    entity: 'Município de São Paulo, Decreto 56.920/2016, em texto compilado da Câmara Municipal de São Paulo'
    source_date: '2016-04-08'
    checked_at: '2026-12-04T11:20:00Z'
    limit: 'Texto compilado da Câmara Municipal, que não substitui o DOC. Não conferi alterações posteriores ao decreto no Catálogo de Legislação Municipal da prefeitura, cuja página não abriu nesta sessão (redirecionamento em laço). Lido por ferramenta que devolve paráfrase e trechos curtos.'
  - classification: FATO
    claim: 'A Portaria 137/18-SMT.GAB da Secretaria Municipal de Mobilidade e Transportes de São Paulo (publicada no DOC de 04/08/2018) fixa a restrição a caminhões na ZMRC de segunda a sexta, das 5 às 21 horas, e aos sábados, das 10 às 14 horas, excetuados os feriados (art. 1º); define o VUC, para seus efeitos, como caminhão com largura máxima de 2,20 m, comprimento máximo de 7,20 m e fabricação a partir de janeiro de 2005 (art. 18, § 1º); autoriza o VUC na ZMRC, na ZERC e em parte das VER por período integral, mediante AETC (art. 18), com Comprovante de Vistoria de Caminhões (CVC) emitido pela CET e idade máxima de 15 anos para cadastro (art. 18, §§ 2º e 3º); e revoga a Portaria 031/16. A página da CET sobre a ZMRC, sem data visível, repete os horários de restrição (2ª a 6ª, das 5 às 21 h; sábados, das 10 às 14 h), lista o VUC como autorizado em período integral mediante cadastro e CVC e cita a Portaria 137/18.'
    reference: https://www.cetsp.com.br/media/722444/p-137_18.pdf
    entity: 'Secretaria Municipal de Mobilidade e Transportes de São Paulo, Portaria 137/18-SMT.GAB, em PDF hospedado pela CET; CET, página Zona de Máxima Restrição de Circulação – ZMRC (https://www.cetsp.com.br/consultas/caminhoes/locais-com-restricao-ao-caminhao/zona-de-maxima-restricao-de-circulacao-zmrc.aspx)'
    source_date: '2018-08-04'
    checked_at: '2026-12-04T11:25:00Z'
    limit: 'Não confirmei em fonte oficial datada que a Portaria 137/18 não foi alterada depois de 2018; a página da CET que a cita não tem data. Feriados ficam fora da restrição segundo a portaria; regras de outras vias (VER, ZERC, Marginais), de produtos perigosos e de exceções temporárias não foram lidas. Lidas por ferramenta que devolve paráfrase e trechos curtos. Não é orientação sobre como obter a AETC.'
  - classification: FATO
    claim: 'O art. 24, II, do CTB, na página compilada do Planalto (redação da Lei 14.071/2020), atribui aos órgãos e entidades executivos de trânsito dos municípios planejar, projetar, regulamentar e operar o trânsito de veículos, de pedestres e de animais.'
    reference: https://www.planalto.gov.br/ccivil_03/leis/l9503Compilado.htm
    entity: 'Presidência da República, Lei 9.503/1997 (CTB), texto compilado'
    source_date: '2024-01-01'
    checked_at: '2026-12-04T11:12:00Z'
    limit: 'A data da fonte é aproximada: a página lista a Lei 14.861/2024 como alteração mais recente e não tem data de atualização própria. A ferramenta leu só a primeira parte da página. Citado só para dizer que restrição de circulação é regra municipal, diferente em cada cidade.'
  - classification: FATO
    claim: 'A documentação da biblioteca de otimização OR-Tools, do Google, descreve o problema de roteirização com janelas de tempo como visitas que devem ocorrer dentro de um intervalo pedido e diz que o modelo precisa permitir tempo de espera por causa das janelas (página atualizada em 28/08/2024); e diz que, quando as restrições tornam o problema inviável, por exemplo quando a demanda total excede a capacidade total dos veículos, os veículos precisam deixar de visitar alguns locais, com uma penalidade por visita descartada, e que penalidades pequenas podem fazer o otimizador descartar mais visitas do que o necessário (página atualizada em 18/03/2026).'
    reference: https://developers.google.com/optimization/routing/penalties
    entity: 'Google, documentação do OR-Tools: Penalties and Dropping Visits; Vehicle Routing Problem with Time Windows (https://developers.google.com/optimization/routing/vrptw)'
    source_date: '2026-03-18'
    checked_at: '2026-12-04T11:30:00Z'
    limit: 'Documentação técnica de uma biblioteca de código aberto, citada só para mostrar como o problema costuma ser modelado; não é recomendação de ferramenta nem descrição de roteirizador comercial. A página de janelas de tempo não descreve tempo de serviço por parada separado.'
  - classification: HIPÓTESE
    claim: 'As regras de entrada do pedido na rota, o cadastro de janela e de tempo de serviço por cliente, a tabela de restrições de circulação mantida pela empresa, os limites de jornada e de direção como parâmetros aprovados pelo jurídico, a regra conservadora de descanso a cada 5 horas e meia de direção acumulada, a lista obrigatória de entregas não atendidas, a validação da proposta do otimizador, o carregamento na ordem inversa, a quarentena de endereço mal geocodificado, a comparação planejado × realizado com duas medidas, as versões do roteiro, os perfis de permissão e os critérios de aceite são recomendação de modelagem da Torno, não norma nem comportamento de roteirizador de mercado.'
    reference: Modelo editorial deste artigo.
    entity: Torno
    checked_at: '2026-12-04T11:45:00Z'
    limit: 'Cada empresa precisa decidir e escrever as próprias regras com a logística, o comercial, o financeiro, o jurídico e a TI; a aplicação das regras de jornada e de circulação depende do contrato, do veículo e da cidade.'
  - classification: HIPÓTESE
    claim: 'A Distribuidora Exemplo Ltda., seu CD em Barueri (SP), os veículos V-01, C-01 e C-02 e suas capacidades, as pessoas Helena M., Marcos T., Otávio R., Bianca L., Rita S., Edson P. e Paulo V., os clientes, as entregas E-01 a E-19, o pedido da Cantina Ingá, as janelas, os tempos de deslocamento e de serviço, os pesos, os volumes, os horários e as regras internas da empresa fictícia são modelo editorial, não empresa, pessoa, cliente, rota ou sistema reais.'
    reference: Modelo editorial deste artigo; dias da semana, horários de chegada e saída, esperas, jornadas (6h20, 6h52, 7h25, 9h55, 10h35, 9h00), direção total e acumulada sem descanso (6h10, 3h15, 5h20), horário em que a direção acumulada passaria de 5h30 (14:20), somas e percentuais de peso e volume por veículo, ordem de carregamento acumulada, desvios planejado × realizado e indicadores conferidos em Python em 04/12/2026.
    entity: Torno
    limit: Não representam empresa, pessoa, cliente, veículo, rota ou sistema reais; tempos de deslocamento são inventados, sem mapa nem medição; as escolhas do exemplo não são orientação jurídica nem de trânsito.
---

*Leitura estimada: 15 minutos.*

**Antes de colocar a roteirização de entregas dentro do sistema, escreva e aprove sete regras: quais pedidos entram na rota do dia (corte, crédito liberado, endereço validado e o que a separação precisa ter concluído); a janela de entrega, o horário de recebimento e o tempo de serviço de cada cliente, no cadastro; a capacidade de cada veículo em peso, volume e paletes, e onde cada tipo de veículo pode circular e em que horário; a jornada e o tempo de direção do motorista como limites do plano, com números aprovados pelo jurídico; o que fazer com a entrega que o otimizador não encaixou; a ordem de carregamento inversa à de entrega; e quem pode mudar uma rota aprovada, com que motivo. Depois, teste com um dia de exemplo que tenha um crédito liberado depois do corte, um endereço no município errado, um veículo que estoura o volume com folga de peso, uma rota sem pausa, um pedido urgente que não cabe na jornada e um cliente fechado.**

**Este artigo não é parecer jurídico, trabalhista nem de trânsito.** Cito o que li no CTB e na CLT, na redação da Lei 13.103/2015, na anotação da ADI 5322, no decreto e na portaria de São Paulo sobre circulação de caminhões, na página da CET e na documentação de uma biblioteca de otimização, com fonte e data de leitura. A quem a regra de tempo de direção se aplica é pergunta para o jurídico e o RH. Não recomendo roteirizador, TMS, ERP, mapa nem fornecedor. A empresa, as pessoas e os clientes do exemplo são inventados.

## O que dá errado quando a rota é montada fora das regras

Em muita empresa com frota própria, a rota do dia sai da cabeça de uma pessoa experiente, com uma planilha e um mapa, ou de um roteirizador que alguém configurou uma vez e ninguém mais conferiu. Funciona até o dia em que:

- sai um pedido com crédito ainda em análise, ou um pedido liberado cinco minutos depois do corte fica de fora, e ninguém sabe qual regra valeu;
- o restaurante recebe até as 10h, o caminhão chega às 10h40 e a mercadoria volta;
- o otimizador "resolve" um dia apertado deixando três entregas de fora, e ninguém percebe até o cliente ligar;
- a carga cabe no peso do baú, mas não no volume, e a última caixa fica na doca;
- um caminhão que não é VUC é mandado para uma zona de restrição em horário proibido;
- a rota só fecha se o motorista dirigir seis horas sem pausa;
- o pedido urgente entra às 17h, e a carga que já estava no fundo do baú precisa sair primeiro.

Um bom sistema **sabe quais pedidos podem entrar**, **conhece cada cliente e cada veículo**, **valida o plano contra regras escritas**, **mostra o que ficou de fora**, **liga a rota ao carregamento** e **registra cada mudança com dono e motivo**.

### Norma, documentação, interpretação e recomendação

- **Norma.** O CTB e a CLT, na redação da Lei 13.103/2015 e com a decisão do STF na ADI 5322, tratam do tempo de direção e da jornada do motorista profissional. Restrição de circulação de caminhões nas vias da cidade é regra de cada município.
- **Documentação técnica.** Para explicar como um otimizador trata janela e capacidade, cito a documentação de uma biblioteca de código aberto. Não é recomendação nem descrição de produto.
- **Interpretação.** Onde escrevo "na minha leitura", é leitura minha da norma, não parecer.
- **Recomendação da Torno.** Onde escrevo "recomendo" ou o que "o sistema precisa" fazer, é sugestão de modelagem.

## Onde este artigo termina e começam os outros

Este artigo começa com os pedidos do dia na carteira e termina com a rota executada comparada à planejada.

- **Separação.** Quando um pedido pode ser separado, separação por onda e por rota, conferência e romaneio estão em [separação e conferência de expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/).
- **Ao lado.** Cadastro de veículo e condutor está em [gestão de frota](https://tornostudio.com/blog/gestao-frota-abastecimento-multas-sistema-aceite/); o MDF-e que nasce da viagem, em [MDF-e](https://tornostudio.com/blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/); as janelas de doca do recebimento da própria empresa, em [agendamento de docas](https://tornostudio.com/blog/agendamento-docas-recebimento-sistema-aceite/).
- **Depois.** Comprovante, ausência do recebedor e reentrega estão em [comprovante de entrega](https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/).
- **Fora do escopo.** Controle e registro da jornada do motorista (o [ponto eletrônico](https://tornostudio.com/blog/ponto-eletronico-rep-p-portaria-671-sistema-aceite/) também deixa o motorista de fora), algoritmo de otimização, rastreamento contínuo, frete de transportadora, peso por eixo e restrições de outras cidades.

## Quais pedidos entram na rota

A primeira regra é de carteira. Para cada pedido, o sistema diz se ele pode ser roteirizado para uma data, e por quê:

- **Corte comercial.** Até que horas um pedido entra na rota de amanhã? Um corte por região ou um só?
- **Crédito.** Recomendo que pedido com crédito em análise fique fora do plano: um plano com pedidos que podem cair esconde capacidade que não existe. Crédito liberado depois do corte só entra por exceção, com o nome de quem aprovou.
- **Saldo.** O pedido entra com saldo reservado, ou a falta aparece só na separação? Falta e corte de itens estão em [separação e conferência](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/).
- **Endereço validado.** Pedido cujo endereço não foi localizado com confiança não entra automaticamente (mais abaixo).
- **Separação.** Há dois desenhos comuns: roteirizar antes e separar por rota (a onda é a rota), ou separar antes e roteirizar o que está pronto. No primeiro, o critério é "liberado para separar"; no segundo, "separação concluída e conferida". O que não pode é misturar sem escrever. Em qualquer desenho, **nada é carregado sem separação conferida**.

Cada pedido fora da rota aparece numa lista com o motivo ("crédito em análise", "endereço a confirmar", "depois do corte", "sem saldo"), em vez de simplesmente não aparecer.

## Janela de entrega e horário de recebimento

A janela de entrega é o intervalo em que o cliente aceita receber. É **dado do cliente**, não lembrança do motorista:

- **uma ou mais janelas por dia da semana** (restaurante das 7h às 10h; supermercado das 7h às 12h e das 14h às 16h);
- **dias sem recebimento** (feriado local, inventário, reforma);
- **janela dura ou preferência**: a dura não pode ser violada; a preferência pode, com custo, e o otimizador trata as duas de forma diferente;
- **agendamento na doca do cliente**, quando exigido, com número por pedido;
- **quem mantém** (atendimento ou comercial) e a data da última confirmação.

A documentação do OR-Tools, uma biblioteca de otimização do Google, descreve a janela como [o intervalo em que o veículo precisa visitar o local, e o modelo admite tempo de espera para cumprir as janelas](https://developers.google.com/optimization/routing/vrptw). Essa espera precisa aparecer no plano: o caminhão parado às 6h40 esperando a janela das 7h conta na jornada planejada.

## Tempo de serviço por parada

É o tempo parado no cliente: estacionar, descarregar, conferir, assinar. Numa rota urbana pesa tanto quanto o deslocamento, e costuma ser o número mais inventado do cadastro. Recomendo um **tempo fixo por cliente** (acesso, portaria, conferência) mais, quando houver dado, um **variável por volume ou palete**; **revisão periódica pelo realizado**, com chegada e saída registradas no app de entrega; e o tempo de serviço **visível no plano**, parada a parada, para que o planejador entenda por que a rota não fecha.

## Capacidade do veículo: peso, volume, paletes e tipo

O roteiro lê do cadastro do veículo, tratado em [gestão de frota](https://tornostudio.com/blog/gestao-frota-abastecimento-multas-sistema-aceite/): **peso útil** de carga, **volume útil do baú**, **posições de palete** quando a carga vai paletizada, e **tipo de veículo** (VUC, toco, truck, carreta) e **equipamentos** (refrigeração, plataforma), que decidem onde ele entra e quais clientes atende.

As medidas são verificadas **ao mesmo tempo**. A rota que cabe no peso e não no volume é a mais comum com produtos leves, e é a que o planejador experiente "sente" e o sistema mal configurado não vê. Recomendo que o sistema bloqueie a aprovação de rota que passa de qualquer medida, mostre qual estourou e por quanto, e que nenhum perfil tenha a opção "aprovar acima da capacidade": muda a rota ou, com motivo, o cadastro.

## Restrição de circulação: o exemplo da ZMRC em São Paulo

O CTB atribui aos órgãos executivos de trânsito dos municípios [planejar, projetar, regulamentar e operar o trânsito de veículos](https://www.planalto.gov.br/ccivil_03/leis/l9503Compilado.htm) (art. 24, II). Cada cidade tem a sua regra.

Em São Paulo, o Decreto 56.920/2016 define a [Zona de Máxima Restrição de Circulação (ZMRC) como área com restrição ao trânsito de caminhões que concentra núcleos de comércio e serviços](https://www.saopaulo.sp.leg.br/iah/txt/decretos/D56920.html), deixa delimitação, horários e dimensões do VUC para ato da Secretaria de Transportes e exige cadastro prévio dos caminhões com acesso excepcional. A Portaria 137/18-SMT.GAB, publicada em agosto de 2018, fixa a restrição na ZMRC [de segunda a sexta, das 5 às 21 horas, e aos sábados, das 10 às 14 horas](https://www.cetsp.com.br/media/722444/p-137_18.pdf), exceto feriados, e define o VUC, para seus efeitos, como caminhão com até 2,20 m de largura e 7,20 m de comprimento, fabricado a partir de janeiro de 2005, autorizado na ZMRC em período integral mediante autorização especial (AETC) e vistoria da CET. A [página da CET sobre a ZMRC](https://www.cetsp.com.br/consultas/caminhoes/locais-com-restricao-ao-caminhao/zona-de-maxima-restricao-de-circulacao-zmrc.aspx), sem data visível, repete esses horários e cita a mesma portaria. Não confirmei em fonte datada que ela não mudou depois de 2018, e é exatamente o tipo de regra que precisa de dono e data de conferência.

Recomendo uma **tabela de restrições de circulação** mantida pela logística, com uma linha por regra: zona (polígono ou vias) e cidade; tipos de veículo restritos; dias e horários; exceções (VUC autorizado, feriado); veículos autorizados, com número e validade da autorização; e a fonte, com a data em que alguém conferiu. O sistema aplica a tabela a cada parada: cliente dentro de zona restrita só entra na rota de veículo permitido naquele horário. Autorização vencida tira o veículo da zona no dia seguinte, não na primeira multa.

## Jornada e tempo de direção como restrição do roteiro

Aqui a rota bonita no mapa pode ser uma rota que a empresa não pode mandar fazer.

A Lei 13.103/2015 deu ao art. 67-C do CTB esta regra: é vedado ao motorista profissional [dirigir por mais de 5 horas e meia ininterruptas](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13103.htm) veículos de transporte rodoviário de cargas; no transporte de carga, são observados 30 minutos de descanso dentro de cada 6 horas na condução, com fracionamento permitido desde que não se ultrapassem 5 horas e meia contínuas (§ 1º); tempo de direção é só o período ao volante (§ 4º); o condutor deve ter 11 horas de descanso dentro de 24 horas (§ 3º) e só inicia viagem depois de cumpri-las (§ 6º). O § 7º diz que nenhum transportador, **embarcador** ou consignatário ordenará a motorista a seu serviço, [ainda que subcontratado](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13103.htm), que conduza sem esse descanso. Na mesma lei, o art. 235-C da CLT fixa a jornada do motorista empregado em 8 horas, com até 2 horas de prorrogação (até 4 por convenção ou acordo coletivo), e 1 hora de intervalo para refeição.

O STF, na ADI 5322, derrubou trechos dessa lei. A notícia do tribunal, de julho de 2023, diz que caíram os pontos que permitiam [reduzir o descanso mínimo por fracionamento e fazê-lo coincidir com paradas obrigatórias](https://noticias.stf.jus.br/postsnoticias/stf-invalida-dispositivos-da-lei-dos-caminhoneiros-sobre-tempo-de-espera-jornada-e-descanso/); a norma atualizada no portal da Câmara anota como inconstitucional, no § 3º do art. 67-C, [a expressão que permitia fracionar as 11 horas, usufruí-las no veículo e fazê-las coincidir com os intervalos](https://www2.camara.leg.br/legin/fed/lei/2015/lei-13103-2-marco-2015-780193-normaatualizada-pl.pdf), e a expressão equivalente do § 3º do art. 235-C da CLT; o § 1º do art. 67-C, dos 30 minutos dentro de cada 6 horas, não tem anotação. O tempo de espera do motorista está tratado em [agendamento de docas](https://tornostudio.com/blog/agendamento-docas-recebimento-sistema-aceite/). Não li o CTB compilado vigente (a página abriu só em parte) nem a resolução do Contran sobre a fiscalização.

Para o sistema:

- **Limites são parâmetros, não código.** Direção contínua máxima, descanso por período de direção, jornada máxima, refeição e descanso entre jornadas ficam numa tela aprovada pelo jurídico e pelo RH, com fonte e data. Agregado e autônomo podem ter parâmetros próprios; quem decide é o jurídico.
- **O plano conta a direção, não só a distância**: tempo ao volante desde o último descanso, jornada da apresentação à prestação de contas, e esperas.
- **Descarga não é descanso.** Na minha leitura, o tempo descarregando é trabalho, não os 30 minutos do § 1º. Recomendo que o descanso seja **pausa planejada e registrada**, e que o plano sem pausa seja recusado quando a direção acumulada passar do limite configurado.
- **A rota que estoura é recusada**, com o limite e o ponto da rota, sem "aprovar mesmo assim". A exceção do § 2º (situação excepcional, registrada, para chegar a lugar seguro) acontece na estrada, não no planejamento.
- **O descanso entre jornadas entra na escala**: quem terminou ontem às 18h40 não começa hoje às 5h25 se o parâmetro for de 11 horas.

O controle e o registro da jornada (diário de bordo, papeleta, meios eletrônicos, como prevê o art. 67-E) são outro sistema. O roteiro só usa os limites para não planejar o que não pode ser cumprido.

## Sequência, prioridade e o que o otimizador deixa de fora

- **Prioridade escrita.** Quando não cabe tudo, quem fica? Cliente com nível de serviço contratado, data prometida vencida, perecível, pedido mais antigo? A ordem precisa estar escrita, não implícita no peso de uma penalidade que só a TI entende.
- **Entrega não atendida é saída, não silêncio.** A documentação do OR-Tools explica que, quando a demanda passa da capacidade, [os veículos precisam deixar de visitar alguns locais](https://developers.google.com/optimization/routing/penalties), e que penalidades pequenas podem descartar mais visitas do que o necessário. Recomendo que todo plano tenha uma **lista de não roteirizados**, com motivo, e que não possa ser aprovado sem uma decisão registrada para cada item.
- **Toda proposta é validada contra as regras**, de novo, depois de cada ajuste manual. É no ajuste manual que a regra costuma quebrar.
- **Sequência fixa** (a padaria que precisa ser a primeira, a entrega com retorno de vasilhame que precisa ser a última) é marcada no cadastro.

## Carregamento na ordem inversa da entrega

O que é entregue por último entra primeiro, no fundo do baú. O que precisa ser especificado: a **lista de carregamento sai da rota aprovada**, na ordem inversa, com acumulado de peso e volume; a **leitura na doca** recusa volume de outra rota e avisa volume fora de ordem, como em [separação e conferência](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/); **mudança de rota depois do carregamento** gera tarefa de recarregamento, não só uma linha nova no app; e a **rota carregada é a que vira viagem**, da qual nasce o [MDF-e](https://tornostudio.com/blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/) quando exigido.

## Endereço e geocodificação

O otimizador trabalha com coordenadas: endereço errado vira ponto errado, e ponto errado vira rota absurda. Recomendo o **ponto de entrega como dado do cliente**, confirmado uma vez e reutilizado; **conferência automática** (está no município do cadastro? perto do CEP?), com tolerância definida pela empresa; **quarentena** do pedido cujo ponto falha, em "endereço a confirmar", fora do roteiro automático; **endereço de entrega** separado do de faturamento; e **sugestão de revisão** quando o motorista registra a entrega longe do ponto cadastrado. Cliente cadastrado duas vezes é outro problema, tratado em [cadastro duplicado](https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/).

## Planejado × realizado

Para cada parada, o sistema guarda chegada e saída planejadas e realizadas (do app de entrega), situação e motivo do desvio. Duas medidas que não podem ter o mesmo nome:

- **Dentro da janela do cliente**: a entrega ocorreu no intervalo que o cliente aceita.
- **Dentro da tolerância do plano**: a chegada ficou a até N minutos da prevista.

Uma rota pode cumprir todas as janelas e errar todas as previsões. A definição escrita de cada indicador é assunto de [números que não batem](https://tornostudio.com/blog/dashboard-erp-numeros-divergentes-aceite/). O realizado também corrige o cadastro: tempo de serviço por cliente e deslocamento por trecho.

## Replanejamento: pedido urgente, veículo quebrado, cliente fechado

- **Pedido urgente depois da aprovação.** O sistema simula a inclusão em cada rota e mostra o efeito em janelas, capacidade, jornada e direção; se não cabe, mostra o que teria de sair. O comercial pede, a logística decide, e a entrega que sai é combinada com o cliente antes.
- **Veículo quebrado.** O sistema lista as entregas pendentes, com peso e volume, e os veículos com capacidade e jornada restantes; o coordenador escolhe; o transbordo é registrado.
- **Cliente fechado ou recusa.** O motorista registra a ocorrência com hora, foto e tentativa de contato, como em [comprovante de entrega](https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/); o sistema recalcula as próximas previsões e cria a reentrega com motivo.
- **Aviso ao cliente** quando a previsão muda além da tolerância, com as regras de [avisos automáticos](https://tornostudio.com/blog/whatsapp-sistema-avisos-automaticos-aceite/).
- **Cada mudança é uma versão**, com quem mudou, o quê e por quê. Dois planejadores na mesma rota é caso de [edição simultânea](https://tornostudio.com/blog/edicao-simultanea-sistema-conflitos/).

## Permissões

Quem pode fazer o quê, como recomendação da Torno:

| Ação | Analista de roteirização | Coordenador de logística | Comercial | Financeiro | Jurídico e RH | TI |
|---|---|---|---|---|---|---|
| Gerar e ajustar a proposta de rotas | Sim | Sim | Não | Não | Não | Não |
| Aprovar o roteiro do dia | Não | Sim | Não | Não | Não | Não |
| Incluir pedido depois do corte | Não | Sim, com motivo | Pede | Libera o crédito | Não | Não |
| Aprovar rota acima da capacidade ou dos limites de jornada | Não | Não | Não | Não | Não | Não |
| Alterar janela e tempo de serviço do cliente | Propõe | Sim | Propõe | Não | Não | Não |
| Alterar a tabela de restrições de circulação | Não | Sim, com fonte e data | Não | Não | Vê | Não |
| Alterar limites de jornada e de direção | Não | Vê | Não | Não | Sim, com fonte e data | Não |
| Confirmar ponto em quarentena | Sim | Sim | Não | Não | Não | Não |
| Configurar integração com mapa e app | Não | Não | Não | Não | Não | Sim |

A matriz geral de perfis está em [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Trilha

A trilha de cada roteiro responde: quais pedidos estavam elegíveis no corte e quais ficaram fora, com motivo; qual proposta o otimizador gerou e com quais parâmetros; cada ajuste manual, com quem, quando e o resultado da validação; quem aprovou cada versão; cada pedido urgente, com quem pediu, quem decidiu e o que saiu; cada ocorrência e replanejamento; e a versão da tabela de restrições e dos limites de jornada usada no dia. O conteúdo de um bom registro está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| Corte comercial e de crédito | Comercial, financeiro e logística | Lista pedidos fora com motivo; exceção com aprovação | Crédito liberado depois do corte |
| Janela e tempo de serviço | Atendimento e logística, com o cliente | Usa o cadastro; mostra espera e serviço | Cliente com janela curta |
| Capacidade | Frota e logística | Valida peso, volume e paletes juntos | Volume estourado com folga de peso |
| Restrição de circulação | Logística, com fonte | Aplica a tabela por zona, veículo e horário | Toco em zona restrita |
| Jornada e direção | Jurídico e RH | Recusa rota acima dos limites | Rota sem pausa; urgente que estoura a jornada |
| Prioridade e não atendidos | Logística e comercial | Lista de não roteirizados com decisão obrigatória | Dia em que não cabe tudo |
| Endereço | Atendimento | Quarentena de ponto fora da tolerância | Ponto em outro município |
| Mudança depois da aprovação | Coordenador de logística | Nova versão; recarregamento quando preciso | Urgente às 17h |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Distribuidora Exemplo Ltda. distribui alimentos e produtos de limpeza para restaurantes, padarias e mercados a partir de um CD em Barueri (SP) e tem cerca de 260 pessoas. Tem três veículos próprios: **V-01**, VUC autorizado na ZMRC, com capacidade útil cadastrada de 3.000 kg e 16,0 m³; e **C-01** e **C-02**, caminhões toco, com 6.500 kg e 36,0 m³ cada, que não entram na ZMRC no horário de restrição. Empresa, pessoas, clientes, tempos de deslocamento (sem mapa nem medição) e horários são inventados; horários, jornadas, pesos, volumes e percentuais foram conferidos em Python.

Pessoas: **Helena M.**, coordenadora de logística; **Marcos T.**, analista de roteirização; **Otávio R.**, gerente comercial; **Bianca L.**, atendimento; **Rita S.**, **Edson P.** e **Paulo V.**, motoristas empregados.

Regras da empresa fictícia (escolhas do exemplo, não orientação jurídica):

- Corte comercial às 14:00 e de crédito às 15:00 da véspera; roteiro aprovado até as 16:00; separação por rota depois da aprovação; carregamento à noite, na ordem inversa.
- Limites aprovados pelo jurídico para os motoristas empregados: jornada de até 10 horas, sem contar a refeição de 1 hora, que é planejada em toda rota acima de 6 horas; apresentação 20 minutos antes da saída e prestação de contas 20 minutos depois da chegada, dentro da jornada; pausa de descanso registrada antes de completar 5h30 de direção acumulada (a refeição conta; descarga e espera, não); 11 horas entre jornadas.
- Tolerância do plano: chegada até 30 minutos da prevista. Ponto fora do município do cadastro vai para quarentena.

### Terça, 08/12/2026: o planejamento de quarta

| Hora | O que acontece | O que o sistema faz |
|---|---|---|
| 14:00 | Corte comercial: 19 pedidos para quarta | Pedidos posteriores ficam para quinta |
| 15:00 | Corte de crédito: 18 liberados; o da Cantina Ingá segue em análise | Ingá na lista de fora: "crédito em análise" |
| 15:05 | O ponto da E-11 (Mercado Copaíba, Itapevi) cai a 9,4 km do CEP, em outro município | E-11 em quarentena |
| 15:20 | Crédito da Cantina Ingá liberado | Continua fora: Helena não abre exceção; vai para quinta |
| 15:25 | Bianca confirma o endereço da Copaíba com o cliente | Ponto corrigido; E-11 entra |
| 15:30 | Proposta automática: 3 rotas, 18 entregas, nenhuma de fora | Validação recusa o C-02: sem pausa, 6h10 de direção sem descanso; passaria de 5h30 às 14:20, no retorno |
| 15:35 | Marcos insere a refeição de 1 hora depois da E-17, em Limeira | Direção máxima sem descanso de 3h15; jornada de 9h55 |
| 15:40 | Marcos arrasta a E-07 (Atacarejo Angico, Osasco, 480 kg e 4,2 m³) do C-01 para o V-01 | Recusado: 18,3 de 16,0 m³ (114,4%), embora com 2.890 de 3.000 kg; a E-07 volta ao C-01 |
| 16:00 | Helena aprova a versão 1 | Separação por rota começa |
| 17:20 | Otávio pede a E-19: Supermercado Jequitibá, Jundiaí, quarta até as 12:00, 540 kg e 3,0 m³ | Simulação A, no C-02 depois da E-14, com tudo: fim da jornada às 17:00, 10h35. Recusada |
| 17:40 | Bianca liga para o Mercado Sucupira (E-18, Piracicaba, 980 kg e 5,2 m³), que aceita receber na quinta | Simulação B, com a E-19 e sem a E-18: retorno às 15:05, jornada de 9h00 |
| 17:50 | Helena aprova a versão 2 | E-18, já separada, fica na expedição com a rota de quinta; E-19 entra na separação |
| 20:00 | Carregamento do C-02 | Ordem inversa: E-17, E-16, E-15, E-19, E-14, E-13 |

O roteiro final de quarta tem 18 entregas, 6 por veículo:

| Veículo | Entregas | Peso | Volume | Saída | Retorno | Jornada |
|---|---|---|---|---|---|---|
| V-01 (VUC, ZMRC) | E-01 a E-06 | 2.410 kg (80,3%) | 14,1 m³ (88,1%) | 06:30 | 13:10 | 6h20 |
| C-01 (toco, Grande SP fora da capital) | E-07 a E-12 | 4.370 kg (67,2%) | 24,6 m³ (68,3%) | 06:00 | 13:45 | 7h25 |
| C-02 (toco, interior) | E-13, E-14, E-19, E-15, E-16, E-17 | 4.680 kg (72,0%) | 25,0 m³ (69,4%) | 05:45 | 15:05 | 9h00 |

![Cronograma das três rotas da Distribuidora Exemplo Ltda. na quarta 09/12/2026, versão 2, com o selo exemplo fictício, eixo das 05:00 às 17:00. V-01, VUC: sai às 06:30, entregas E-01 a E-06 entre 07:30 e 11:00, refeição das 11:00 às 12:00, retorno às 13:10, jornada de 6h20. C-01, toco: sai às 06:00, espera até as 07:00 na E-07, entregas E-07 a E-11 até 10:55, refeição até 11:55, espera até as 13:00 e E-12 até 13:20, retorno às 13:45, jornada de 7h25. C-02, toco: sai às 05:45, E-13 às 07:00, E-14 às 07:50, E-19 urgente destacada das 08:25 às 08:50, E-15, E-16 e E-17 até 11:55, refeição até 12:55, retorno às 15:05, jornada de 9h00. Abaixo de cada rota, colchetes mostram a janela de cada cliente, e todas as entregas ficam dentro. Um tracejado vermelho no C-02 mostra a simulação A recusada: com a E-18 em Piracicaba, retorno às 16:40 e jornada de 10h35, acima de 10 horas.](./torno-roteirizacao-cronograma-rotas.svg)

*Exemplo fictício: empresa, clientes, tempos de deslocamento e horários inventados, sem mapa nem medição; os limites de jornada e de direção são escolha da empresa fictícia com o jurídico, não parecer trabalhista. Horários e jornadas conferidos em Python. Ilustração original Torno, 2026.*

No C-02, a E-17, última parada, entra primeiro, junto da cabine; a E-13, primeira, entra por último, junto da porta. A E-19 entra no meio, e por isso a mudança precisou virar versão nova antes do carregamento, e não depois.

![Corte lateral do baú do C-02 da Distribuidora Exemplo Ltda., com o selo exemplo fictício, carregado na terça 08/12/2026 às 20:00. Da cabine à porta, seis blocos com ordem de carregamento e de entrega: 1º carregado e 6º entregue, E-17, 430 kg e 2,4 m³; 2º e 5º, E-16, 290 kg e 1,6 m³; 3º e 4º, E-15, 1.420 kg e 7,6 m³; 4º e 3º, E-19, urgente, 540 kg e 3,0 m³; 5º e 2º, E-14, 760 kg e 4,0 m³; 6º e 1º, E-13, 1.240 kg e 6,4 m³, junto da porta. Abaixo, o acumulado: 430, 720, 2.140, 2.680, 3.440 e 4.680 kg; 2,4, 4,0, 11,6, 14,6, 18,6 e 25,0 m³. Duas barras de capacidade: peso, 4.680 de 6.500 kg, 72,0%; volume, 25,0 de 36,0 m³, 69,4%. Fora do baú, riscada, a E-18, 980 kg e 5,2 m³, reprogramada para quinta.](./torno-roteirizacao-bau-carregamento.svg)

*Exemplo fictício: pesos, volumes e capacidade inventados; desenho esquemático, sem escala, que não trata de peso por eixo nem de amarração. Somas e percentuais conferidos em Python. Ilustração original Torno, 2026.*

### Quarta, 09/12/2026: o V-01, planejado × realizado

O C-01 e o C-02 cumpriram o plano sem ocorrência no exemplo. O V-01, com Rita S., que se apresentou às 06:10, saiu às 06:42, 12 minutos depois do previsto, por atraso na conferência de saída, e pegou 10 minutos a mais de trânsito até a primeira parada.

| Parada | Cliente | Janela | Chegada planejada | Chegada realizada | Desvio | Situação |
|---|---|---|---|---|---|---|
| E-01 | Restaurante Ipê | 07:00–10:00 | 07:30 | 07:52 | +22 min | Entregue |
| E-02 | Mercado Jatobá | 07:00–12:00 | 08:05 | 08:27 | +22 min | Entregue; serviço de 45 min, previsto 30 |
| E-03 | Restaurante Cedro | 08:30–11:00 | 08:55 | 09:32 | +37 min | Cliente fechado; 10 min de tentativa de contato |
| E-04 | Padaria Aroeira | 08:00–14:00 | 09:25 | 09:57 | +32 min | Entregue |
| E-05 | Lanchonete Peroba | 10:00–14:00 | 10:05 | 10:37 | +32 min | Entregue |
| E-06 | Mercado Jacarandá | 09:00–15:00 | 10:35 | 11:07 | +32 min | Entregue |

Às 09:42, com a ocorrência da E-03 registrada (porta fechada, foto, duas ligações sem resposta), o sistema recalculou a previsão das paradas seguintes e criou a reentrega para quinta. Os 290 kg e 1,7 m³ voltaram ao CD. O V-01 chegou às 13:42, 32 minutos depois do previsto; a jornada de Rita foi de 6h52, contra 6h20 planejadas.

![Quadro de planejado e realizado do V-01 da Distribuidora Exemplo Ltda. na quarta 09/12/2026, com o selo exemplo fictício. Seis linhas, com janela, chegada planejada, chegada realizada, desvio e uma barra do planejado ao realizado: E-01, janela 07:00 a 10:00, 07:30 e 07:52, mais 22 minutos; E-02, 07:00 a 12:00, 08:05 e 08:27, mais 22, com serviço de 45 minutos contra 30; E-03, 08:30 a 11:00, 08:55 e 09:32, mais 37, em vermelho, cliente fechado, reentrega na quinta 10/12; E-04, 08:00 a 14:00, 09:25 e 09:57, mais 32; E-05, 10:00 a 14:00, 10:05 e 10:37, mais 32; E-06, 09:00 a 15:00, 10:35 e 11:07, mais 32. E-04, E-05 e E-06 em amarelo: fora da tolerância de 30 minutos, dentro da janela. Saída 06:30 planejada e 06:42 realizada; retorno 13:10 e 13:42; jornada 6h20 e 6h52. Indicadores: dentro da janela, 5 de 5 entregues; dentro da tolerância do plano, 2 de 5.](./torno-roteirizacao-planejado-realizado.svg)

*Exemplo fictício: horários, clientes e ocorrência inventados; a tolerância de 30 minutos é escolha da empresa fictícia. Desvios e indicadores conferidos em Python. Ilustração original Torno, 2026.*

### Os números do dia

- **Pedidos no corte comercial**: 19; **barrados antes da roteirização**: 1 (Cantina Ingá, crédito em análise no corte), que foi para quinta.
- **Entregas roteirizadas**: 18, com uma inclusão urgente (E-19) e uma reprogramação aceita pelo cliente (E-18). **Entregues**: 17; **cliente fechado**: 1 (E-03).
- **Peso roteirizado**: 11.460 kg; **entregue**: 11.170 kg; **voltou ao CD**: 290 kg.
- **Recusas da validação na terça**: 3 (rota sem pausa, volume do V-01, jornada da simulação A); **quarentena de endereço**: 1, resolvida em 20 minutos.
- **V-01**: 5 de 5 entregas dentro da janela do cliente; 2 de 5 dentro da tolerância do plano.

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Crédito da Cantina Ingá liberado às 15:20, depois do corte | Fora do roteiro de quarta, com motivo; inclusão só por exceção do coordenador | Lista de fora e trilha |
| Ponto da E-11 a 9,4 km do CEP, em outro município | Quarentena até a confirmação | Tela de endereços e trilha |
| Proposta do C-02 sem pausa | Recusada: 6h10 de direção sem descanso, com 14:20 apontado como o momento em que passaria de 5h30 | Tela de validação |
| E-07 arrastada para o V-01 | Recusada pelo volume (18,3 de 16,0 m³), com o peso dentro (2.890 de 3.000 kg) e a medida que estourou na tela | Tela e trilha |
| Simulação: E-02, dentro da ZMRC, no C-01, chegada às 08:05 de quarta | Recusada pela linha da tabela de restrições (toco, dia útil, 5h às 21h), com fonte e data | Tela de validação |
| Simulação: autorização de circulação do V-01 vencida na véspera | V-01 deixa de ser oferecido para clientes da ZMRC; aviso ao coordenador | Tela e alerta |
| Simulação A: E-19 no C-02 com todas as entregas | Recusada: jornada de 10h35; o sistema mostra o que teria de sair | Tela de simulação |
| Simulação B e versão 2 | Retorno às 15:05, jornada de 9h00; versão aprovada com quem pediu e quem decidiu | Trilha das versões |
| Carregamento do C-02 | Ordem E-17, E-16, E-15, E-19, E-14, E-13; acumulado de 4.680 kg e 25,0 m³; E-18 não entra | Lista e leitura na doca |
| Simulação: volume da E-13 lido antes da E-14 | Aviso de fora de ordem | Log da leitura |
| Simulação: Paulo V. terminou a jornada anterior às 18:40 | Início às 05:25 recusado; o mais cedo é 05:40 | Tela da escala |
| Simulação: soma dos pedidos acima da capacidade da frota | Lista de não roteirizados com motivo; aprovação bloqueada até haver decisão para cada um | Tela do plano |
| Cliente fechado na E-03 às 09:32 | Ocorrência com foto e contato; previsões recalculadas; reentrega na quinta | App, trilha e roteiro de quinta |
| Simulação: C-01 quebra às 10:00, depois da E-10 | Pendentes E-11 e E-12 (1.220 kg e 6,4 m³) e veículos com capacidade e jornada restantes; transbordo registrado | Tela de replanejamento |
| Indicadores do dia | 18 roteirizadas, 17 entregues, 11.170 kg; V-01 com 5 de 5 na janela e 2 de 5 na tolerância | Relatório recalculado a partir dos registros |

*Fim do exemplo fictício. Empresa, pessoas, clientes, veículos, capacidades, tempos, pesos, volumes e horários são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo não são orientação jurídica nem de trânsito, nem comportamento padrão de roteirizador, TMS ou ERP.*

Antes de aceitar, pegue as rotas de um mês e tente responder com o sistema: quantas entregas chegaram fora da janela, e por quê; quantos pedidos ficaram fora da rota, e por qual motivo; quantas rotas passaram da capacidade em alguma medida; quantas jornadas planejadas passaram do limite; quantas vezes a rota mudou depois de aprovada, e quem mudou; e quanto o tempo de serviço real difere do cadastrado. As perguntas sem resposta são os requisitos. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é roteirização de entregas?

É o planejamento de quais entregas cada veículo faz num dia e em que ordem, respeitando a janela de cada cliente, a capacidade do veículo, as restrições de circulação e os limites de jornada e de direção do motorista. O resultado é um roteiro por veículo, com horários previstos e ordem de carregamento.

### Qual a diferença entre um sistema de roteirização e um mapa com rotas?

O mapa encontra o caminho entre pontos. O sistema de roteirização decide quais pedidos vão em qual veículo, em que ordem, e confere se o plano cabe nas regras da empresa, o que depende de cadastro: janela, tempo de serviço, capacidade, tipo de veículo e ponto de entrega confiável.

### O tempo de direção do motorista entra no planejamento de rotas de entrega?

Deve entrar como limite. A Lei 13.103/2015 deu ao CTB a regra de não dirigir mais de 5 horas e meia ininterruptas, com 30 minutos de descanso dentro de cada 6 horas na condução de carga e 11 horas de descanso em 24 horas, e a CLT limita a jornada do motorista empregado; parte da lei caiu no STF, na ADI 5322. Os números que o sistema usa são parâmetros aprovados pelo jurídico.

### Caminhão pode entregar na ZMRC de São Paulo?

Pela Portaria 137/18 que li, caminhões têm restrição na ZMRC de segunda a sexta, das 5 às 21 horas, e aos sábados, das 10 às 14 horas, exceto feriados; o VUC com autorização especial pode circular em período integral. Confira a regra vigente na CET antes de configurar, e guarde fonte e data na tabela do sistema.

Para transformar as rotas de hoje em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) os pedidos e rotas de uma semana, o cadastro de veículos com capacidade, as janelas que os clientes exigem, os limites de jornada aprovados pelo jurídico e o último dia em que a rota não fechou.

*Fontes consultadas em 4 de dezembro de 2026: Lei 13.103/2015 no Planalto (arts. 67-C e 67-E do CTB, art. 235-C da CLT e art. 2º, V, b, na redação de 2015); norma atualizada da Lei 13.103/2015 no portal da Câmara, com as anotações da ADI 5322; notícia do STF de 05/07/2023 sobre a ADI 5322; CTB compilado no Planalto (art. 24, II, em leitura parcial); Decreto 56.920/2016 de São Paulo, em texto da Câmara Municipal; Portaria 137/18-SMT.GAB, em PDF hospedado pela CET; página da CET sobre a ZMRC (sem data); documentação do OR-Tools sobre janelas de tempo (atualizada em 28/08/2024) e sobre penalidades e visitas descartadas (atualizada em 18/03/2026). Não lidos: o CTB compilado completo, os acórdãos da ADI 5322, a resolução do Contran sobre fiscalização do tempo de direção, o Catálogo de Legislação Municipal de São Paulo (redirecionamento em laço), eventuais alterações posteriores da Portaria 137/18 e as regras de outras cidades.*
