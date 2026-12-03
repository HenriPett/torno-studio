---
content_id: torno-artigo-pt-20261203-mdfe-manifesto
intent_id: buyer-mdfe-manifest-issue-close-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'MDF-e no sistema da empresa, para indústrias e distribuidoras médias e grandes com frota própria que emitem NF-e e transportam a própria carga, e para transportadoras que emitem CT-e: quando o sistema pede um MDF-e; vínculo com a viagem, o carregamento e os documentos (NF-e ou CT-e); um MDF-e por UF de descarregamento; veículo, condutor, RNTRC e CIOT quando se aplicam; percurso e UFs; eventos de encerramento, inclusão de condutor, inclusão de DF-e e cancelamento, com os prazos da norma; contingência; MDF-e esquecido sem encerrar e o bloqueio que isso causa; painel de pendências; permissões; trilha; quem decide e critérios de aceite'
h1: 'MDF-e no sistema da empresa: o que definir e testar, da emissão ao encerramento'
seo_title: 'MDF-e no sistema: emissão, encerramento e aceite | Torno'
seo_description: 'MDF-e no sistema da empresa: quando emitir, vínculo com NF-e e CT-e, condutor, percurso, eventos e prazos, MDF-e não encerrado e critérios de aceite.'
summary: 'Roteiro para responsáveis de logística e expedição, fiscal e TI de indústrias e distribuidoras com frota própria, e de transportadoras, que querem emitir e encerrar o MDF-e dentro do próprio sistema (sob medida, ERP, TMS ou emissor integrado): como decidir, por UF e por tipo de operação, quando a viagem pede um MDF-e; como fazer o MDF-e nascer da viagem e do carregamento, com os documentos que estão no caminhão; como tratar um MDF-e por UF de descarregamento; o que cadastrar de veículo e condutor, e quando RNTRC e CIOT entram; como registrar inclusão de condutor e de documento; quando ainda dá para cancelar e quando só resta encerrar; como operar em contingência; como impedir que um MDF-e esquecido bloqueie a emissão da empresa inteira; quem decide; e critérios de aceite (cenário, resultado esperado, evidência) com um exemplo fictício de dezembro de 2026, com prazos, pesos e contagens conferidos em Python.'
primary_question: 'O que uma indústria, distribuidora ou transportadora precisa definir e testar no sistema que emite o MDF-e para que cada viagem que exige o manifesto tenha um MDF-e autorizado antes de sair, com os documentos, o veículo, o condutor e as UFs certos; para que troca de motorista, documento incluído, cancelamento e contingência sigam as regras e os prazos do Ajuste SINIEF 21/2010 e da UF; e para que nenhum MDF-e fique aberto depois da entrega a ponto de bloquear novas emissões, antes de aceitar o sistema?'
proposed_path: /blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/
canonical_url: https://tornostudio.com/blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'Gerentes e supervisores de logística, expedição e transporte; gestores de frota; analistas e coordenadores fiscais; controladoria; TI; e quem vai implementar o sistema, em indústrias e distribuidoras médias e grandes (200 ou mais pessoas) com frota própria ou que contratam transportador autônomo, e em transportadoras que emitem CT-e.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar o emissor avulso de MDF-e operado à mão por emissão integrada à expedição, ao encomendar um módulo sob medida, ao adaptar o ERP ou o TMS ou ao revisar o processo depois de um bloqueio de emissão por MDF-e não encerrado.'
scope: 'MDF-e rodoviário emitido pela própria empresa: decisão de quando emitir, por UF e por tipo de operação, como regra mantida pelo fiscal; vínculo do MDF-e com a viagem, o carregamento e as NF-e ou CT-e; um MDF-e por UF de descarregamento; veículo, condutor, RNTRC e CIOT como campos condicionados; percurso e UFs; eventos de encerramento, inclusão de condutor, inclusão de DF-e e cancelamento, com os prazos da norma; nova emissão em troca de veículo e transbordo; contingência; consulta e painel de MDF-e não encerrados; prazos com hora e fuso; permissões; trilha; quem decide; critérios de aceite com dados fictícios.'
not_scope: 'Parecer fiscal, tributário ou jurídico, inclusive se uma operação concreta exige MDF-e, qual UF exige em operação interna, qual o enquadramento de uma carga e o que fazer diante de uma autuação; texto vigente de cada regra de validação e de cada nota técnica do MDF-e (o artigo cita o que foi lido e com que data); emissão da NF-e e do CT-e, cancelamento e carta de correção desses documentos; auditoria do CT-e recebido de transportadora contratada; comprovante de entrega; gestão de frota, jornada do motorista e tempo de direção; cálculo do piso mínimo de frete, pagamento eletrônico de frete e seguro de carga; modais aéreo, aquaviário e ferroviário; escolha, comparação ou recomendação de ERP, TMS, emissor, certificado ou fornecedor; preço de sistema.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-03T21:15:00Z'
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
    reason: Trata separação, conferência por volume e fechamento da carga; aqui o carregamento fechado que dá origem ao MDF-e.
  - path: https://tornostudio.com/blog/balanca-rodoviaria-pesagem-integracao-sistema-aceite/
    reason: Trata a pesagem de saída e o vínculo do ticket com a NF-e; aqui só o momento em que o caminhão pesado e conferido pode ganhar o MDF-e.
  - path: https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/
    reason: Trata a emissão da NF-e e os grupos novos de IBS e CBS; aqui a NF-e já autorizada que o MDF-e relaciona.
  - path: https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/
    reason: Trata o CT-e recebido da transportadora contratada; aqui o MDF-e que a própria empresa emite, e a fronteira com o que a transportadora emite.
  - path: https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/
    reason: Trata o comprovante de entrega; aqui o comprovante como gatilho para encerrar o MDF-e.
  - path: https://tornostudio.com/blog/gestao-frota-abastecimento-multas-sistema-aceite/
    reason: Trata o cadastro de veículo e condutor, CNH e documentos; aqui os dados que o MDF-e lê desse cadastro.
  - path: https://tornostudio.com/blog/controle-visitantes-prestadores-portaria-sistema-aceite/
    reason: Trata a portaria e o registro de entrada e saída; aqui a saída do caminhão como o momento que fecha a janela de cancelamento.
  - path: https://tornostudio.com/blog/certificado-digital-a1-vencimento-sistema-aceite/
    reason: Trata o vencimento do certificado digital; aqui o certificado que assina MDF-e e eventos, inclusive o encerramento.
  - path: https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/
    reason: Trata operação sem conexão em geral; aqui a contingência do MDF-e, com prazo de transmissão.
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: Trata eventos de integração duplicados; aqui a resposta da autorização que chega duas vezes ou não chega.
  - path: https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/
    reason: Trata datas, fusos e prazos em geral; aqui o prazo de 24 horas para cancelar e os 30 dias de MDF-e aberto.
  - path: https://tornostudio.com/blog/monitoramento-software-alertas-fluxo-critico/
    reason: Trata alertas para fluxos críticos; aqui o alerta de MDF-e aberto depois da entrega.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis e regras de acesso em geral; aqui quem emite, cancela, encerra e muda a tabela de obrigatoriedade.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui emissão, eventos, rejeições e contingência.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a expedição, as viagens e os MDF-e de hoje em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'O Ajuste SINIEF 21/2010, na reprodução atualizada do LegisWeb, diz na cláusula terceira que o MDF-e deve ser emitido no término do carregamento e antes do início do transporte (redação do Ajuste SINIEF 45/2023); pelo contribuinte emitente de CT-e (inciso I, redação do Ajuste SINIEF 10/2017) e pelo emitente de NF-e no transporte de bens ou mercadorias em veículos próprios ou arrendados, ou mediante contratação de transportador autônomo de cargas (inciso II, redação do Ajuste SINIEF 9/2015); que deve ser emitido um MDF-e distinto para cada UF de descarregamento (§ 2º, redação do Ajuste SINIEF 5/2026, com efeitos a partir de 01/06/2026), com exceções no § 2º-A (Ajuste SINIEF 27/2025); que a UF pode exigir o MDF-e em operações internas (§ 8º, Ajuste SINIEF 3/2017); que, a critério da UF, no transporte intermunicipal da hipótese do inciso II, pode haver inclusão de NF-e após o início da viagem por evento (§ 9º, Ajuste SINIEF 21/2018); que há nova emissão em transbordo, redespacho, subcontratação, troca de veículo ou contêiner, inclusão de carga e retenção imprevista (§ 1º, Ajuste SINIEF 20/2014); e, na cláusula terceira-A, lista exceções (veículo novo não emplacado, MEI, não inscritos no ICMS, produtor rural com NFA-e, entre outras).'
    reference: https://www.legisweb.com.br/legislacao/?id=240
    entity: 'CONFAZ, Ajuste SINIEF 21/2010, em reprodução do LegisWeb (conferida também na reprodução do Normas Legais/Normas Brasil, https://www.normasbrasil.com.br/norma/ajuste-21-2010_240.html)'
    source_date: '2026-09-04'
    checked_at: '2026-12-03T21:00:00Z'
    limit: 'Reproduções de terceiros, não o texto do CONFAZ, cuja página não abriu nesta sessão (acesso recusado pela ferramenta). A data da fonte é a da alteração mais recente que a reprodução do LegisWeb lista (Ajuste SINIEF 32/2026, de 04/09/2026, sobre a cláusula quarta); a página não tem data de atualização própria, e a ferramenta apontou inconsistências de numeração na reprodução. A reprodução do Normas Brasil está desatualizada (última alteração listada de 2022). Lidas por ferramenta que devolve paráfrase e trechos curtos. Não é parecer sobre a obrigatoriedade num caso concreto.'
  - classification: FATO
    claim: 'Na mesma reprodução do Ajuste SINIEF 21/2010: a cláusula décima segunda permite emitir em contingência quando não for possível transmitir ou obter a autorização, com o DAMDFE impresso em papel comum com a expressão "Contingência" e transmissão do MDF-e em até 168 horas contadas da emissão (redação do Ajuste SINIEF 12/2013); a cláusula décima terceira permite o cancelamento em prazo não superior a 24 horas da autorização de uso, desde que não tenha iniciado o transporte (Ajuste SINIEF 12/2013), com pedido fora do prazo a critério da UF (§ 7º); a cláusula décima quarta diz que o encerramento deve ocorrer ao término do último descarregamento, em transbordo, redespacho, subcontratação ou substituição de veículo ou contêiner, em retenção imprevista e parcial da carga e na inclusão de mercadorias para a mesma UF de descarregamento (Ajuste SINIEF 17/2020), sem fixar prazo em horas ou dias, e o § 1º permite o encerramento de ofício pela administração tributária (Ajuste SINIEF 4/2018); a cláusula décima quarta-A exige o evento de inclusão de motorista sempre que houver troca, substituição ou inclusão de motorista (Ajuste SINIEF 20/2014); a cláusula décima quarta-B trata do evento de inclusão de DF-e na hipótese do § 9º da cláusula terceira (Ajuste SINIEF 21/2018); a cláusula décima segunda-A lista os eventos, entre eles a alteração do pagamento do serviço de transporte (Ajuste SINIEF 8/2022), e a décima segunda-B torna obrigatórios para o emitente o cancelamento, o encerramento, a inclusão de motorista e a inclusão de DF-e.'
    reference: https://www.legisweb.com.br/legislacao/?id=240
    entity: 'CONFAZ, Ajuste SINIEF 21/2010, em reprodução do LegisWeb'
    source_date: '2026-09-04'
    checked_at: '2026-12-03T21:00:00Z'
    limit: 'Mesmos limites do item anterior. A numeração das cláusulas veio da reprodução; a ferramenta indicou que a reprodução repete numerações em notas de redação antiga.'
  - classification: FATO
    claim: 'A Nota Técnica 2015/001 do MDF-e (outubro de 2014, produção prevista para 01/02/2015), hospedada no portal da Sefaz-SP, criou a regra G055a, código 686, que rejeita a emissão no modal rodoviário quando existe MDF-e não encerrado para o CNPJ do emitente com mais de 30 dias desde a autorização; alterou a regra G055, código 610, para verificar MDF-e não encerrado para a placa principal, com mesmo CNPJ base do emitente, mesma placa, mesma UF de carregamento e de descarregamento e data de emissão diferente; criou o serviço de Consulta MDF-e Não Encerrados, acessível só pelo CNPJ do emitente; e alterou o prazo de transmissão em contingência de 24 para 168 horas.'
    reference: https://portal.fazenda.sp.gov.br/servicos/mdfe/Downloads/MDFe_Nota_Tecnica_2015_001.pdf
    entity: 'Projeto MDF-e, Nota Técnica 2015/001, cópia no portal da Secretaria da Fazenda de São Paulo'
    source_date: '2014-10-01'
    checked_at: '2026-12-03T21:00:00Z'
    limit: 'Nota técnica de 2014; as regras de validação podem ter mudado em versões posteriores do MOC (o esquema vigente indicado por terceiros é o 3.00b, com notas de 2025), que não li porque o Portal Nacional do MDF-e (dfe-portal.svrs.rs.gov.br) recusou o acesso nesta sessão. Documentação de fornecedores cita hoje a rejeição 611, "Existe MDF-e não encerrado para esta placa, tipo de emitente e UF de descarregamento" (Alterdata, https://ajuda.alterdata.com.br/prosoftdfe/e1194-rejeicao-611-existe-mdfe-nao-encerrado-para-esta-placa-tipo-de-emitente-e-uf-de-descarregamento-149128386.html, sem data), cuja condição exata não conferi em fonte oficial. Lida por ferramenta que devolve paráfrase e trechos curtos.'
  - classification: FATO
    claim: 'O Portal de Serviços da Receita Estadual do Rio Grande do Sul diz que a empresa deve transmitir o encerramento assim que o transporte terminar e que, se o MDF-e não for encerrado após 30 dias, a emissão será bloqueada para a empresa até que ela faça a transmissão; diz que a consulta de MDF-e emitidos e não encerrados pode ser feita no Portal Nacional do MDF-e; e, à pergunta se é obrigatório emitir o MDF-e em operações com carga própria, responde que sim, sempre que o transporte for intermunicipal ou interestadual.'
    reference: https://atendimento.receita.rs.gov.br/mensagem-de-erro-existe-df-e-nao-encerrado
    entity: 'Receita Estadual do Rio Grande do Sul, páginas "Mensagem de erro Existe DF-e não encerrado", "Como verificar quais MDF-es estão emitidos e não encerrados" (https://atendimento.receita.rs.gov.br/como-verificar-quais-mdf-es-estao-emitidos-e-nao-encerrados) e "É obrigatório emitir o MDF-e em operações com carga própria?" (https://atendimento.receita.rs.gov.br/e-obrigatorio-emitir-o-mdf-e-em-operacoes-com-carga-propria)'
    source_date: '2023-07-27'
    checked_at: '2026-12-03T21:00:00Z'
    limit: 'Páginas publicadas em 27/07/2023, com modificação em 04/11/2026 segundo os metadados. A resposta sobre carga própria é da UF do Rio Grande do Sul e não vale automaticamente para outras UFs. Lidas por ferramenta que devolve paráfrase e trechos curtos.'
  - classification: FATO
    claim: 'A Resposta à Consulta Tributária 33978/2026 da Sefaz-SP (ato de 13/08/2026, publicado em 14/08/2026) conclui, para emitente de CT-e em transporte intermunicipal de carga lotação, com início e término em São Paulo e um único CT-e, que não há obrigatoriedade de emitir o MDF-e, porque a Portaria CAT 102/2013, art. 2º, I, obriga a emissão no transporte interestadual e intermunicipal de carga fracionada e no interestadual de carga lotação; e lembra a nova emissão em transbordo, redespacho ou substituição de veículo.'
    reference: https://legislacao.fazenda.sp.gov.br/Paginas/RC33978_2026.aspx
    entity: 'Secretaria da Fazenda e Planejamento de São Paulo, Resposta à Consulta Tributária 33978/2026'
    source_date: '2026-08-13'
    checked_at: '2026-12-03T21:00:00Z'
    limit: 'Resposta a uma consulta concreta, de emitente de CT-e, que só vincula a consulente; não trata de carga própria com NF-e. Não li a Portaria CAT 102/2013 (a página não abriu nesta sessão). Citada só para mostrar que a regra de operação interna muda de UF para UF.'
  - classification: FATO
    claim: 'A página da Secretaria da Economia de Goiás sobre o MDF-e (última atualização em 04/09/2019) diz que em Goiás o MDF-e deve ser emitido também em operações internas, intermunicipais e intramunicipais; descreve o carregamento posterior com inclusão de documentos por evento; diz que o encerramento ao final do percurso é responsabilidade e obrigação do emitente e que MDF-e pendentes de encerramento podem impedir novas emissões; e descreve a contingência como decisão do contribuinte, sem autorização prévia, com transmissão em até 168 horas.'
    reference: https://goias.gov.br/economia/mdf-e-manifesto-eletronico-de-documentos-fiscais/
    entity: 'Secretaria de Estado da Economia de Goiás'
    source_date: '2019-09-04'
    checked_at: '2026-12-03T21:00:00Z'
    limit: 'Página de 2019, de uma UF; não conferi se a regra de Goiás mudou depois. Lida por ferramenta que devolve paráfrase e trechos curtos.'
  - classification: FATO
    claim: 'O Anexo I do Manual de Orientação do Contribuinte do MDF-e, versão 3.00a (abril de 2019), descreve o grupo de condutores do veículo de tração com ocorrência de 1 a 10, o campo tpEmis com os valores 1 (normal) e 2 (contingência), o indicador de MDF-e com inclusão da carga posterior à emissão por evento de inclusão de DF-e, o RNTRC do grupo infANTT como registro do emitente junto à ANTT para exercer a atividade de transportador rodoviário de cargas e o grupo infCIOT com ocorrência de 0 a n.'
    reference: https://tdn.totvs.com/download/attachments/634507282/MOC_MDFe_Anexo%20I_Leiaute_v3.00a.pdf?api=v2
    entity: 'Projeto MDF-e, MOC Anexo I, Leiaute do MDF-e, versão 3.00a, em cópia hospedada pela TOTVS (TDN)'
    source_date: '2019-04-01'
    checked_at: '2026-12-03T21:00:00Z'
    limit: 'Versão de 2019, em cópia de fornecedor; o leiaute vigente (3.00b, com notas técnicas posteriores) não foi lido porque o Portal Nacional do MDF-e recusou o acesso. O trecho lido não trazia as regras de validação com código. Usado só para nomear grupos do leiaute, com a ressalva de versão.'
  - classification: FATO
    claim: 'A Lei 11.442/2007 regula o transporte rodoviário de cargas por conta de terceiros e mediante remuneração (art. 1º) e exige inscrição prévia no registro da ANTT, com revalidação anual (art. 2º, redação da Lei 15.485/2026). A página da ANTT "CIOT para todos" (publicada em 14/05/2026, atualizada em 03/12/2026) diz que o CIOT é obrigatório para todas as operações de transporte remunerado de cargas a partir de 24/05/2026, com dispensas para veículos não emplacados e cargas especiais, e que, na contratação de TAC ou equiparado, o CIOT é emitido por quem contratou o transporte, por instituição de pagamento.'
    reference: https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1
    entity: 'ANTT, página CIOT para todos; Presidência da República, Lei 11.442/2007 (https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/Lei/L11442.htm)'
    source_date: '2026-12-03'
    checked_at: '2026-12-03T21:00:00Z'
    limit: 'A página da ANTT não trata da carga própria transportada em veículo próprio. Não li as Resoluções ANTT 5.862/2019, 6.078/2026 e 6.090/2026 nem a Portaria SUROC 6/2026, citadas pela página. Não é parecer sobre quando a empresa precisa de RNTRC ou CIOT.'
  - classification: HIPÓTESE
    claim: 'A tabela de obrigatoriedade por UF e tipo de operação mantida pelo fiscal, o MDF-e gerado a partir da viagem e do carregamento, a pré-checagem interna de MDF-e aberto do mesmo veículo e do mesmo emitente, o fechamento da janela de cancelamento na saída registrada na portaria, o encerramento sugerido pelo comprovante de entrega e confirmado por pessoa, o painel de pendências com idade e alertas, a contingência como estado com dono e contagem regressiva, os perfis de permissão e os critérios de aceite são recomendação de modelagem da Torno, não norma, regra de validação da SEFAZ nem comportamento de emissor de mercado.'
    reference: Modelo editorial deste artigo.
    entity: Torno
    checked_at: '2026-12-03T21:10:00Z'
    limit: 'Cada empresa precisa decidir e escrever as próprias regras com o fiscal, a logística e a TI; a obrigatoriedade e os campos exigidos dependem da UF, da operação e do leiaute vigente.'
  - classification: HIPÓTESE
    claim: 'A Tintas Exemplo Ltda., seu CD em Campinas (SP), os veículos V-01, V-02 e V-03, as pessoas Luciana F., Rogério T., Joaquim R., Ana P., Sérgio L. e Marcelo D., as viagens V-288 e V-301 a V-305, os MDF-e 1187 e 1201 a 1206, as NF-e 88.401 a 88.415, os pesos, os horários, a indisponibilidade de autorização e as regras internas da empresa fictícia são modelo editorial, não parecer, empresa real nem comportamento de sistema real.'
    reference: Modelo editorial deste artigo; dias da semana, intervalos (12 min, 24 h 29 min, 32 dias 14 h 50 min, 31 dias 15 h 55 min, 13 h 50 min, 14 h 32 min), limite de 168 horas, somas de peso por MDF-e e por veículo e contagens de indicadores conferidos em Python em 03/12/2026.
    entity: Torno
    limit: Não representam empresa, pessoa, veículo, documento fiscal ou sistema reais; as escolhas do exemplo não são orientação fiscal.
---

*Leitura estimada: 16 minutos.*

**Antes de colocar o MDF-e dentro do sistema, escreva e aprove seis regras: quais viagens pedem MDF-e, por UF e por tipo de operação, numa tabela que o fiscal mantém e o sistema aplica; o MDF-e nasce da viagem e do carregamento fechado, com as NF-e ou CT-e que estão no caminhão, um por UF de descarregamento, e é autorizado antes de o caminhão sair; veículo e condutor vêm do cadastro, e troca de motorista vira evento antes de o novo motorista dirigir; cancelar só vale nas primeiras 24 horas e antes de o transporte começar, e depois disso só resta encerrar; contingência é um estado com dono e prazo, não um botão; e todo MDF-e aberto tem idade, dono e alerta, porque um MDF-e esquecido pode travar a emissão do mesmo veículo e, depois de 30 dias, a da empresa inteira. Depois, teste cada regra com uma semana de exemplo que tenha uma nota tirada do caminhão antes da saída, uma troca de motorista no meio da rota, uma viagem com duas UFs de descarregamento, uma queda da autorização e um MDF-e de um mês atrás que ninguém encerrou.**

**Este artigo não é parecer fiscal.** Cito o que li no Ajuste SINIEF 21/2010 (em reprodução de terceiro), numa nota técnica do MDF-e, no manual de leiaute, em páginas da Receita Estadual do Rio Grande do Sul, da Sefaz-SP e da Secretaria da Economia de Goiás, na Lei 11.442/2007 e na página da ANTT sobre o CIOT, com a fonte e a data de leitura. O Portal Nacional do MDF-e não abriu nesta pesquisa; por isso digo onde uma regra veio de documento antigo ou de documentação de fornecedor. Se a sua operação exige MDF-e, quais campos são obrigatórios e o que fazer num caso concreto é pergunta para o fiscal ou o contador da empresa. Não recomendo ERP, TMS, emissor nem fornecedor. A empresa, as pessoas, os veículos e os documentos do exemplo são inventados.

## O que dá errado quando o MDF-e fica fora do fluxo

O MDF-e, Manifesto Eletrônico de Documentos Fiscais, relaciona os documentos fiscais que viajam num mesmo veículo. Em muita empresa com frota própria, ele é emitido num emissor à parte, por alguém do fiscal ou da expedição, digitando placa, motorista e chaves de NF-e. Funciona até o dia em que:

- o caminhão está carregado, o motorista está na cabine, e o MDF-e não sai porque **um manifesto de um mês atrás nunca foi encerrado**;
- uma nota é tirada do caminhão depois que o MDF-e foi autorizado, e ninguém lembra de cancelar e emitir de novo antes da saída;
- o motorista é trocado no meio da rota e o MDF-e continua com o nome do primeiro;
- uma viagem leva carga para duas UFs e sai com um MDF-e só;
- alguém tenta cancelar um MDF-e no dia seguinte, com o caminhão já descarregado, porque "foi emitido errado".

Um bom sistema **sabe quais viagens pedem MDF-e**, **monta o MDF-e a partir do que foi carregado**, **não deixa o caminhão sair sem autorização ou contingência registrada**, **registra cada evento no prazo** e **mostra cada MDF-e aberto com idade e dono**.

### Norma, documentação, interpretação e recomendação

- **Norma.** O Ajuste SINIEF 21/2010, do CONFAZ, institui o MDF-e e diz quem emite, quando emitir, quando cancelar e quando encerrar. As UFs complementam: a operação interna, por exemplo, fica a critério de cada uma. As notas técnicas e o Manual de Orientação do Contribuinte (MOC) definem o leiaute e as regras de validação que a SEFAZ aplica na autorização.
- **Documentação de terceiros.** Onde não consegui ler a regra na fonte oficial, cito a nota técnica antiga que li, ou documentação de fornecedor de emissor, e digo isso.
- **Interpretação.** Onde escrevo "na minha leitura", é leitura minha da norma, não parecer.
- **Recomendação da Torno.** Onde escrevo "recomendo" ou descrevo o que "o sistema precisa" fazer, é sugestão de modelagem.

## Onde este artigo termina e começam os outros

Este artigo começa quando a carga está separada, conferida e com as notas autorizadas, e termina quando o MDF-e daquela viagem está encerrado. Os vizinhos têm texto próprio:

- **Antes.** Separação, conferência por volume e fechamento da carga estão em [separação e conferência de expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/); o peso de saída, em [balança rodoviária](https://tornostudio.com/blog/balanca-rodoviaria-pesagem-integracao-sistema-aceite/); a emissão da NF-e, em [IBS e CBS na NF-e](https://tornostudio.com/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/).
- **Ao lado.** Cadastro de veículo e de condutor, CNH e documentos estão em [gestão de frota](https://tornostudio.com/blog/gestao-frota-abastecimento-multas-sistema-aceite/); o registro de saída do caminhão, em [portaria](https://tornostudio.com/blog/controle-visitantes-prestadores-portaria-sistema-aceite/); o certificado que assina tudo, em [certificado digital A1](https://tornostudio.com/blog/certificado-digital-a1-vencimento-sistema-aceite/).
- **Depois.** O comprovante de entrega está em [comprovante de entrega](https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/).
- **Quando a carga vai com transportadora.** Se a empresa contrata uma transportadora que emite CT-e, quem emite o MDF-e é, em regra, a transportadora; a conferência do CT-e recebido está em [auditoria de frete](https://tornostudio.com/blog/auditoria-frete-cte-conferencia-sistema-aceite/). Este artigo vale para a transportadora que quer emitir o próprio MDF-e no sistema dela, e para a indústria ou distribuidora que transporta a própria carga.
- **Fora do escopo.** Emissão e cancelamento da NF-e e do CT-e, cálculo do piso de frete, pagamento eletrônico de frete, seguro de carga, jornada do motorista e modais que não sejam o rodoviário.

## Quando a viagem pede um MDF-e

A cláusula terceira do Ajuste SINIEF 21/2010, na reprodução atualizada do LegisWeb, diz que o MDF-e deve ser emitido [no término do carregamento e antes do início do transporte](https://www.legisweb.com.br/legislacao/?id=240) (redação do Ajuste SINIEF 45/2023): pelo emitente de CT-e, e pelo emitente de NF-e no transporte de bens ou mercadorias em veículos próprios ou arrendados, ou mediante contratação de transportador autônomo de cargas. O mesmo texto deixa a operação interna [a critério de cada UF](https://www.legisweb.com.br/legislacao/?id=240) (§ 8º) e lista exceções na cláusula terceira-A, como veículo novo não emplacado, MEI e não inscritos no ICMS.

Na prática, a resposta muda de UF para UF, e as fontes oficiais que li mostram isso:

- A Receita Estadual do Rio Grande do Sul responde que é obrigatório emitir o MDF-e com carga própria [sempre que o transporte for intermunicipal ou interestadual](https://atendimento.receita.rs.gov.br/e-obrigatorio-emitir-o-mdf-e-em-operacoes-com-carga-propria).
- A Sefaz-SP, numa resposta a consulta de agosto de 2026 sobre um emitente de CT-e, concluiu que [o transporte intermunicipal de carga lotação, com um único CT-e, dentro de São Paulo, não exige MDF-e](https://legislacao.fazenda.sp.gov.br/Paginas/RC33978_2026.aspx), porque a regra paulista obriga no intermunicipal só a carga fracionada. A resposta vale para aquela consulente e não trata de carga própria com NF-e.
- A página de Goiás sobre o MDF-e, de 2019, diz que lá ele deve ser emitido [também em operações internas, intermunicipais e intramunicipais](https://goias.gov.br/economia/mdf-e-manifesto-eletronico-de-documentos-fiscais/).

Por isso, recomendo que o sistema **não tente adivinhar**. O fiscal mantém uma **tabela de obrigatoriedade**, com uma linha por combinação que a empresa pratica: UF de origem, UF de destino, interna ou interestadual, carga própria com NF-e ou serviço com CT-e, veículo próprio, arrendado ou TAC. Cada linha diz "exige", "não exige" ou "perguntar ao fiscal", e tem a fonte que o fiscal usou e a data em que conferiu. O sistema:

- aplica a tabela a cada viagem e mostra a resposta na tela da expedição, com a linha que a gerou;
- **bloqueia a liberação da viagem** quando a linha diz "exige" e não há MDF-e autorizado ou em contingência registrada;
- quando a combinação não está na tabela, trata como "perguntar ao fiscal", e não como "não exige";
- guarda a versão da tabela usada em cada viagem, porque a regra muda (a cláusula terceira mudou em 2023, em 2025 e em 2026, pela reprodução que li).

## O MDF-e nasce da viagem, não da digitação

O erro mais comum de um MDF-e é ter documento demais ou de menos. Recomendo que ele seja gerado a partir de duas coisas que o sistema já tem: a **viagem** (veículo, condutor, origem, destinos, data prevista) e o **carregamento fechado** (as NF-e ou os CT-e que entraram no caminhão).

- **Só documento autorizado entra.** NF-e rejeitada, denegada ou cancelada não aparece na lista para o MDF-e.
- **O que entra no MDF-e é o que foi carregado**, não o que foi planejado. Se a conferência de carregamento tirou uma nota, ela sai da viagem antes do MDF-e. A conferência por volume está em [separação e conferência de expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/).
- **Peso e valor da carga são somados das notas**, não digitados. Diferença entre a soma e a pesagem de saída é assunto da [balança](https://tornostudio.com/blog/balanca-rodoviaria-pesagem-integracao-sistema-aceite/), não do MDF-e.
- **O momento de emitir é o fim do carregamento.** O sistema pode preparar o MDF-e antes, mas só transmite quando o carregamento é fechado, e a portaria só libera a saída com o MDF-e autorizado ou com a contingência registrada.

### Um MDF-e por UF de descarregamento

Pela reprodução que li, o § 2º da cláusula terceira diz que [deve ser emitido um MDF-e distinto para cada UF de descarregamento](https://www.legisweb.com.br/legislacao/?id=240) (redação do Ajuste SINIEF 5/2026, com efeitos a partir de 01/06/2026), e o § 2º-A abre exceções em que pode haver mais de um MDF-e pela mesma UF de descarregamento (carga própria somada a carga de terceiros, e TAC com contratantes diferentes). Para o sistema, isso quer dizer:

- uma viagem que descarrega em duas UFs gera **dois MDF-e**, cada um com os documentos daquela UF;
- o MDF-e da UF mais distante leva as UFs de percurso por onde o caminhão passa;
- a tela da viagem mostra todos os MDF-e dela, e a viagem só termina quando todos estão encerrados.

### Nova emissão no meio do caminho

O § 1º da cláusula terceira exige [nova emissão em transbordo, redespacho, subcontratação, troca de veículo ou de contêiner, inclusão de carga e retenção imprevista](https://www.legisweb.com.br/legislacao/?id=240), e a cláusula décima quarta pede o encerramento do MDF-e anterior nessas situações. No sistema, recomendo um fluxo próprio, "troca de veículo", que encerra o MDF-e do veículo que quebrou e gera o do veículo que segue, com os mesmos documentos e a ligação entre os dois na trilha. Fazer isso à mão, num emissor separado, é a forma mais rápida de deixar o primeiro aberto.

## Veículo, condutor, RNTRC e CIOT

O MDF-e lê do cadastro o veículo de tração, os reboques e o condutor. O cadastro, com CNH e validade, está em [gestão de frota](https://tornostudio.com/blog/gestao-frota-abastecimento-multas-sistema-aceite/). O que o MDF-e acrescenta:

- **Condutor com CPF e nome do cadastro**, nunca digitado. O manual de leiaute na versão 3.00a, de 2019, descreve o grupo de condutores [com ocorrência de 1 a 10](https://tdn.totvs.com/download/attachments/634507282/MOC_MDFe_Anexo%20I_Leiaute_v3.00a.pdf?api=v2); não li a versão vigente, e o limite pode ter mudado.
- **Inclusão de condutor é evento, e é obrigatória.** A cláusula décima quarta-A diz que, [sempre que houver troca, substituição ou inclusão de motorista, deve ser registrado o evento de inclusão de motorista](https://www.legisweb.com.br/legislacao/?id=240). Recomendo que o sistema registre o evento **antes** de o novo motorista assumir, com a mesma conferência de CNH e categoria que a viagem fez na saída.
- **RNTRC.** A Lei 11.442/2007 regula o transporte rodoviário de cargas [por conta de terceiros e mediante remuneração e exige inscrição prévia no registro da ANTT](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/Lei/L11442.htm). O leiaute 3.00a descreve o RNTRC como registro do emitente junto à ANTT para exercer a atividade de transportador. Na minha leitura, uma indústria que leva a própria carga em veículo próprio não é transportadora nesse sentido, mas uma transportadora é, e um TAC contratado também. Quando o RNTRC entra, e de quem, é uma linha da tabela do fiscal, não um campo que o operador decide.
- **CIOT.** A página da ANTT, atualizada em 03/12/2026, diz que o CIOT é [obrigatório para todas as operações de transporte remunerado de cargas a partir de 24/05/2026](https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1) e que, na contratação de TAC, é emitido por quem contratou, por instituição de pagamento. A página não trata da carga própria. Se a empresa contrata TAC, o sistema precisa receber o CIOT da operação antes do MDF-e; como gerar o CIOT e pagar o frete fica fora deste artigo.

## Percurso e UFs

Para cada MDF-e, o sistema precisa ter: UF e município de carregamento, UF e municípios de descarregamento, e as UFs por onde o caminhão passa entre um e outro. Recomendo que o percurso venha da rota da viagem, com uma regra simples para o caso comum (a sequência de UFs entre a origem e o destino) e a possibilidade de o planejador corrigir, com motivo, quando a rota real é outra. Percurso errado não costuma impedir a autorização, mas é o tipo de dado que ninguém confere até uma fiscalização no caminho.

## Os eventos e os prazos

| Evento | Quando | O que li na norma | O que o sistema faz |
|---|---|---|---|
| Cancelamento | MDF-e emitido por engano, viagem desfeita, nota tirada antes da saída | Prazo não superior a 24 horas da autorização, desde que o transporte não tenha começado (cláusula décima terceira); fora do prazo, a critério da UF | Mostra a contagem regressiva; fecha a opção na saída registrada na portaria ou nas 24 horas, o que vier primeiro |
| Encerramento | Fim do último descarregamento; transbordo, redespacho, troca de veículo; retenção da carga; inclusão de carga para a mesma UF (cláusula décima quarta) | Sem prazo em horas ou dias no texto do Ajuste; pode ser encerrado de ofício pelo fisco (§ 1º) | Sugere o encerramento quando o comprovante de entrega do último destino chega; pessoa confirma; painel de abertos |
| Inclusão de condutor | Troca, substituição ou inclusão de motorista (cláusula décima quarta-A) | Obrigatório para o emitente (cláusula décima segunda-B) | Exige o evento antes de o novo motorista dirigir; confere a CNH do cadastro |
| Inclusão de DF-e | NF-e incluída depois do início da viagem, no transporte intermunicipal, a critério da UF (§ 9º da cláusula terceira e cláusula décima quarta-B) | Só nas UFs e operações que permitem | Só habilita onde a tabela do fiscal diz que pode; fora disso, encerrar e emitir novo |

Três observações sobre essa tabela.

**Cancelar e encerrar são coisas diferentes.** O texto que li permite cancelar [em prazo não superior a vinte e quatro horas, desde que não tenha iniciado o transporte](https://www.legisweb.com.br/legislacao/?id=240). Depois que o caminhão saiu, o MDF-e emitido com erro não se cancela: encerra-se, e emite-se outro se a viagem continuar. Recomendo que o sistema use a saída registrada na portaria como sinal de "transporte iniciado", e que nunca mostre "cancelar" depois dela.

**O prazo de 24 horas é de relógio, não de dia.** MDF-e autorizado às 07:31 de terça pode ser cancelado, se o transporte não começou, até 07:31 de quarta, não "até o fim de quarta". Hora da autorização e fuso de cada UF são o tipo de detalhe tratado em [datas e fusos](https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/).

**Encerramento não tem prazo no Ajuste, mas tem consequência.** Ver a seção sobre MDF-e esquecido.

## Contingência

Quando não é possível transmitir o MDF-e ou obter a autorização, a cláusula décima segunda permite [emitir em contingência, imprimir o DAMDFE em papel comum com a expressão "Contingência" e transmitir o MDF-e em até 168 horas contadas da emissão](https://www.legisweb.com.br/legislacao/?id=240). A página de Goiás descreve a contingência como [decisão do contribuinte, sem autorização prévia do fisco, com risco de rejeição posterior](https://goias.gov.br/economia/mdf-e-manifesto-eletronico-de-documentos-fiscais/). Recomendo que a contingência seja tratada como estado:

- **quem decide entrar** é um perfil (fiscal ou supervisor de expedição), com motivo, não o operador que clicou três vezes e não teve resposta;
- **cada MDF-e em contingência tem contagem regressiva** até as 168 horas, e o sistema tenta transmitir assim que o serviço volta;
- **rejeição na transmissão posterior** vira pendência do fiscal no mesmo dia, porque o caminhão já saiu com o DAMDFE em papel;
- **a numeração é a mesma** do MDF-e emitido em contingência, e o sistema não reaproveita número já transmitido em modo normal;
- **resposta que chega duas vezes**, ou não chega, é tratada pelo identificador do documento, como em qualquer [evento duplicado de integração](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/).

O desenho geral de operação sem conexão está em [sistema sem internet](https://tornostudio.com/blog/sistema-sem-internet-dados-sincronizacao/). Certificado vencido não é contingência: é falha que o sistema avisa com antecedência, como em [certificado digital A1](https://tornostudio.com/blog/certificado-digital-a1-vencimento-sistema-aceite/).

## MDF-e esquecido sem encerrar

Esta é a regra que mais causa caminhão parado. A Receita Estadual do Rio Grande do Sul diz que a empresa deve encerrar assim que o transporte terminar e que, [se o MDF-e não for encerrado após 30 dias, a emissão será bloqueada para a empresa até que ela faça a transmissão](https://atendimento.receita.rs.gov.br/mensagem-de-erro-existe-df-e-nao-encerrado). Goiás diz que [MDF-e pendentes de encerramento podem impedir novas emissões](https://goias.gov.br/economia/mdf-e-manifesto-eletronico-de-documentos-fiscais/).

As regras de validação que li são da Nota Técnica 2015/001, de 2014, e podem ter mudado: ela criou a [rejeição 686, para MDF-e não encerrado há mais de 30 dias desde a autorização para o CNPJ do emitente, e alterou a rejeição 610, para MDF-e não encerrado da mesma placa, com mesma UF de carregamento e de descarregamento e data de emissão diferente](https://portal.fazenda.sp.gov.br/servicos/mdfe/Downloads/MDFe_Nota_Tecnica_2015_001.pdf). Documentação de fornecedor cita hoje a rejeição 611, [MDF-e não encerrado para esta placa, tipo de emitente e UF de descarregamento](https://ajuda.alterdata.com.br/prosoftdfe/e1194-rejeicao-611-existe-mdfe-nao-encerrado-para-esta-placa-tipo-de-emitente-e-uf-de-descarregamento-149128386.html); não conferi a condição vigente na fonte oficial. Para o sistema, o que importa é: **MDF-e aberto depois da entrega pode travar o mesmo veículo, e, passado um mês, a empresa inteira.**

A mesma nota técnica criou o serviço de [consulta de MDF-e não encerrados, acessível só pelo CNPJ do emitente](https://portal.fazenda.sp.gov.br/servicos/mdfe/Downloads/MDFe_Nota_Tecnica_2015_001.pdf). Recomendo:

- **Um painel de MDF-e abertos**, com veículo, UFs, hora da autorização, situação da entrega e idade, ordenado do mais velho para o mais novo.
- **Conferência diária com a SEFAZ.** O painel compara a lista do sistema com a consulta de não encerrados; MDF-e aberto na SEFAZ que o sistema não conhece (emitido num emissor antigo, por exemplo) aparece como alerta.
- **Encerramento sugerido pelo comprovante de entrega.** Quando o comprovante do último destino de um MDF-e chega, o sistema sugere o encerramento, com município e data, e uma pessoa confirma. O comprovante está em [comprovante de entrega](https://tornostudio.com/blog/comprovante-entrega-canhoto-digital-sistema-aceite/).
- **Alertas com dono e escalada**, como em qualquer [fluxo crítico](https://tornostudio.com/blog/monitoramento-software-alertas-fluxo-critico/): MDF-e aberto horas depois da entrega confirmada avisa o fiscal; aberto um dia depois da chegada prevista sem comprovante avisa a expedição; aberto há muitos dias avisa a gerência. Os números são decisão da empresa.
- **Pré-checagem antes de emitir.** Antes de transmitir um MDF-e novo, o sistema confere se há MDF-e aberto do mesmo veículo em outra viagem e se há algum MDF-e aberto há mais de 25 dias, e mostra a pendência com o atalho para encerrar. É mais barato descobrir isso no escritório do que com o caminhão carregado.

## Permissões

Quem pode fazer o quê, como recomendação da Torno:

| Ação | Expedição | Supervisor de expedição | Fiscal | TI | Gerência de logística |
|---|---|---|---|---|---|
| Preparar e transmitir o MDF-e da viagem | Sim | Sim | Sim | Não | Não |
| Liberar a saída sem MDF-e quando a tabela diz "exige" | Não | Não | Não | Não | Não |
| Registrar inclusão de condutor | Sim, do cadastro | Sim | Sim | Não | Não |
| Cancelar dentro do prazo e antes da saída | Não | Sim, com motivo | Sim | Não | Não |
| Encerrar | Sim, com comprovante | Sim | Sim | Não | Não |
| Entrar em contingência | Não | Sim, com motivo | Sim | Não | Vê |
| Alterar a tabela de obrigatoriedade | Não | Não | Sim, com fonte e data | Não | Vê |
| Habilitar inclusão de DF-e para uma UF | Não | Não | Sim | Não | Não |
| Configurar certificado e ambiente | Não | Não | Não | Sim | Não |

A matriz geral de perfis está em [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/).

## Trilha

A trilha de cada MDF-e responde: qual viagem e qual carregamento o originaram; qual linha da tabela de obrigatoriedade foi aplicada, em que versão; quais documentos entraram e quais saíram antes da emissão; quem transmitiu, quando, e o que a SEFAZ respondeu, inclusive rejeições com código e mensagem; cada evento com quem pediu, a hora e o protocolo; cada entrada e saída de contingência com motivo; e o comprovante que justificou o encerramento. O conteúdo de um bom registro está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| Quais viagens exigem MDF-e, por UF e operação | Fiscal | Aplica a tabela; trata combinação ausente como "perguntar" | Viagem para UF fora da tabela |
| Momento de emitir | Fiscal e expedição | Transmite no fechamento do carregamento | Nota tirada antes da saída |
| Um MDF-e por UF de descarregamento | Norma, lida pelo fiscal | Gera um por UF; viagem só termina com todos encerrados | Viagem com duas UFs |
| RNTRC e CIOT | Fiscal e jurídico | Exige os campos só nas linhas em que se aplicam | Viagem própria e viagem com TAC |
| Troca de motorista | Logística | Evento antes de o novo motorista dirigir | Troca no meio da rota |
| Inclusão de DF-e | Fiscal | Só onde a tabela permite | Inclusão em UF que não permite |
| Cancelar ou encerrar | Norma, aplicada pelo fiscal | Fecha o cancelamento na saída ou em 24 horas | Cancelamento no dia seguinte |
| Contingência | Fiscal e supervisor | Estado com motivo e prazo de 168 horas | Queda da autorização |
| Alertas de MDF-e aberto | Fiscal e logística | Painel, escalada e pré-checagem | MDF-e de um mês atrás |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A Tintas Exemplo Ltda. fabrica tintas e vernizes em Campinas (SP) e tem cerca de 350 pessoas. Entrega para revendas de São Paulo, Minas Gerais, Paraná e Santa Catarina com três caminhões próprios (V-01, V-02 e V-03) e, para as rotas maiores, com transportadoras que emitem CT-e e o próprio MDF-e. No exemplo, a empresa emite NF-e e MDF-e da carga própria, com veículo próprio. A empresa, as pessoas, os veículos, as notas e os horários são inventados; datas, prazos, pesos e contagens foram conferidos em Python.

Pessoas: **Luciana F.**, analista fiscal; **Rogério T.**, supervisor de expedição; **Joaquim R.**, **Ana P.**, **Sérgio L.** e **Marcelo D.**, motoristas.

Regras da empresa fictícia (escolhas do exemplo, não orientação fiscal):

- Tabela de obrigatoriedade mantida por Luciana: todas as viagens interestaduais da empresa, com carga própria e veículo próprio, exigem MDF-e; as viagens internas seguem uma linha própria por UF, fora deste exemplo.
- Inclusão de DF-e: **não usar**, por decisão do fiscal; documento novo depois da saída é encerramento e novo MDF-e.
- Saída na portaria fecha a opção de cancelar.
- Alertas: MDF-e aberto **2 horas** depois do comprovante do último destino avisa Luciana; **24 horas** depois da chegada prevista sem comprovante avisa Rogério.
- Pré-checagem antes de emitir: MDF-e aberto do mesmo veículo, de outra viagem, bloqueia a emissão nova no próprio sistema, mesmo que a UF seja outra (os MDF-e de UFs diferentes da mesma viagem não se bloqueiam); MDF-e aberto há mais de 25 dias aparece em vermelho no painel.

### A pendência que ninguém viu

O MDF-e 1187, da viagem V-288 (veículo V-02, Campinas para Minas Gerais), foi autorizado na quinta, 05/11/2026, às 16:20. A entrega foi na sexta, 06/11, às 15:30. Ninguém encerrou: a empresa ainda emitia o MDF-e num emissor à parte, sem painel. Trinta dias depois da autorização, no sábado, 05/12, às 16:20, o MDF-e passou do limite.

### Terça-feira, 08/12/2026: o dia

| Hora | O que acontece | O que o sistema faz |
|---|---|---|
| 07:10 | Primeira tentativa de emitir o MDF-e da viagem V-301 | Rejeição: MDF-e não encerrado há mais de 30 dias para o emitente (o 1187, aberto há 32 dias e 14 horas). Nenhum caminhão da empresa consegue sair com MDF-e novo |
| 07:25 | Luciana encerra o 1187, com o comprovante de entrega de 06/11 anexado na trilha interna | Encerramento autorizado, 31 dias e 15 horas e 55 minutos depois da entrega |
| 07:31 | V-301 (V-03, Joaquim R.): 4 NF-e para Uberaba e Uberlândia (MG), 7.800 kg | MDF-e 1201 autorizado; saída às 07:40 |
| 07:50 | V-302 (V-01, Sérgio L.): 3 NF-e para o Paraná (Londrina e Curitiba), 5.400 kg | MDF-e 1202 autorizado |
| 07:52 | V-302: 1 NF-e para Joinville (SC), 2.050 kg, percurso pelo Paraná | MDF-e 1203 autorizado: segundo MDF-e da mesma viagem, porque é outra UF de descarregamento |
| 07:58 | A revenda de Curitiba cancela o pedido da NF-e 88.410 (1.150 kg); a carga sai do caminhão | A viagem fica com 6.300 kg; o MDF-e 1202 não corresponde mais ao que está no caminhão |
| 08:02 | Rogério cancela o 1202, 12 minutos depois da autorização, caminhão ainda no pátio | Cancelamento autorizado |
| 08:06 | Novo MDF-e para o Paraná, com 2 NF-e e 4.250 kg | MDF-e 1204 autorizado; saída às 08:10, que fecha a opção de cancelar o 1203 e o 1204 |
| 13:05 | Em Uberaba, Ana P. vai assumir o V-03 no lugar de Joaquim R. | Evento de inclusão de condutor no 1201, com a CNH de Ana conferida no cadastro, antes de ela dirigir |
| 14:40 | V-303 (V-02, Marcelo D.): 1 NF-e para Poços de Caldas (MG), 3.600 kg; o serviço de autorização não responde | Luciana registra a contingência, com motivo; DAMDFE impresso com "Contingência"; prazo até terça, 15/12, às 14:40 |
| 16:05 | O serviço volta | O MDF-e 1205 é transmitido e autorizado, 1 hora e 25 minutos depois da emissão em contingência |

### Quarta, 09/12, e quinta, 10/12: os encerramentos

- **1205 (Poços de Caldas):** entrega às 09:10 de quarta; encerrado às 09:30, 20 minutos depois.
- **1204 (Paraná):** último descarregamento em Curitiba às 10:20 de quarta; encerrado às 10:50, 30 minutos depois.
- **1201 (Minas Gerais):** último descarregamento em Uberlândia às 11:15 de quarta; encerrado às 11:40, 25 minutos depois.
- **1203 (Santa Catarina):** entrega em Joinville às 17:40 de quarta, com comprovante. O alerta de 2 horas foi para Luciana às 19:40, depois do expediente, e ficou para o dia seguinte.

![Mapa esquemático das viagens da Tintas Exemplo Ltda. em terça 08/12/2026, com o selo exemplo fictício. Quatro retângulos representam as UFs: Minas Gerais no alto, São Paulo no meio, Paraná abaixo e Santa Catarina embaixo. A origem é Campinas, em São Paulo. Três linhas saem de Campinas. A primeira, do veículo V-03, vai a Uberaba e Uberlândia, em Minas Gerais, com o MDF-e 1201, 4 NF-e e 7.800 kg, autorizado às 07:31; no ponto de Uberaba, um círculo com a nota 13:05 troca de condutor; o cartão do 1201 lista inclusão de condutor terça às 13:05, último descarregamento quarta às 11:15 e encerramento às 11:40. A segunda, do veículo V-02, vai a Poços de Caldas, em Minas Gerais, com o MDF-e 1205, 1 NF-e e 3.600 kg, emitido em contingência às 14:40, autorizado às 16:05 e encerrado quarta às 09:30. A terceira, do veículo V-01, vai a Londrina e Curitiba, no Paraná, e segue para Joinville, em Santa Catarina. No começo dessa linha, um MDF-e 1202 riscado, com a nota cancelado às 08:02, 12 minutos depois da autorização, NF-e 88.410 retirada antes da saída. No Paraná, o MDF-e 1204, 2 NF-e e 4.250 kg, encerrado quarta às 10:50. Em Santa Catarina, o MDF-e 1203, 1 NF-e e 2.050 kg, percurso pelo Paraná, entregue quarta às 17:40 e encerrado só quinta às 08:12, marcado em vermelho. A legenda diz que o tracejado vermelho é encerrado com atraso, e uma nota no rodapé diz: a viagem do V-01 leva dois MDF-e, um para o Paraná e um para Santa Catarina, cada um só com as notas da própria UF.](./torno-mdfe-mapa-percurso.svg)

*Exemplo fictício: empresa, veículos, notas, pesos e horários inventados; o desenho é esquemático, sem escala nem rota real, e a divisão em um MDF-e por UF de descarregamento segue a leitura do Ajuste SINIEF 21/2010 feita neste artigo, não parecer fiscal. Ilustração original Torno, 2026.*

Na quinta, 10/12, às 07:30, o painel mostrava um único MDF-e aberto, o 1203, entregue havia 13 horas e 50 minutos. Às 07:50, Rogério tentou emitir o MDF-e da viagem V-305, de novo com o V-01 para Santa Catarina. A pré-checagem do sistema bloqueou a transmissão e mostrou o 1203 com o atalho para encerrar. Luciana encerrou o 1203 às 08:12, 14 horas e 32 minutos depois da entrega, e o MDF-e 1206 da V-305 foi autorizado às 08:15.

![Painel de MDF-e abertos e encerrados da Tintas Exemplo Ltda., com o selo exemplo fictício, como estava na quinta 10/12/2026 às 07:30. Na parte de cima, uma linha em vermelho: MDF-e 1203, veículo V-01, UF de descarregamento Santa Catarina, autorizado terça 08/12 às 07:52, entregue quarta às 17:40 com comprovante, aberto há 13 h 50 min desde a entrega, ação encerrar; ao lado, um aviso: viagem V-305 do V-01 para Santa Catarina aguardando, emissão bloqueada pela pré-checagem até o encerramento do 1203. Abaixo, os MDF-e encerrados desde terça 08/12, com barras horizontais do tempo entre o último descarregamento e o encerramento: 1205, Minas Gerais, 20 minutos; 1201, Minas Gerais, 25 minutos; 1204, Paraná, 30 minutos. Uma linha separada, com barra cortada por não caber na escala, mostra o 1187, Minas Gerais, encerrado terça às 07:25, 31 dias, 15 horas e 55 minutos depois da entrega, com a nota: passou de 30 dias desde a autorização e bloqueou a emissão da empresa na terça às 07:10. No rodapé, as regras da empresa fictícia: alerta ao fiscal 2 horas depois do comprovante do último destino; alerta à expedição 24 horas depois da chegada prevista sem comprovante; vermelho para MDF-e aberto há mais de 25 dias; conferência diária com a consulta de não encerrados da SEFAZ.](./torno-mdfe-painel-pendencias.svg)

*Exemplo fictício: MDF-e, veículos, horários e limites de alerta inventados; as regras do painel e da pré-checagem são recomendação de modelagem da Torno e escolha da empresa fictícia, não regra de validação da SEFAZ. Intervalos conferidos em Python. Ilustração original Torno, 2026.*

O 1187 é a armadilha do exemplo. A entrega tinha sido feita, o cliente tinha recebido, a nota estava certa; faltava um evento que ninguém via. Na terça às 07:10, um caminhão carregado no pátio, e com ele a frota inteira, dependia de um documento de um mês atrás.

![Três trilhos horizontais com os prazos do MDF-e no exemplo da Tintas Exemplo Ltda., com o selo exemplo fictício. Primeiro trilho, MDF-e 1201: autorização terça 08/12 às 07:31; uma faixa verde, cancelar, que termina na saída da portaria às 07:40; daí em diante, uma faixa cinza, só encerrar; inclusão de condutor terça às 13:05; última descarga quarta às 11:15; encerramento às 11:40. Duas notas: o limite de 24 horas, quarta às 07:31, não chegou a valer, porque a saída veio antes; simulação, cancelar quarta às 08:00, 24 horas e 29 minutos depois, recusado. Segundo trilho, MDF-e 1205 em contingência: DAMDFE impresso terça às 14:40; faixa laranja, transmitir, até a autorização terça às 16:05, 1 hora e 25 minutos depois; encerrado quarta às 09:30; faixa clara, folga até o limite de 168 horas, terça 15/12 às 14:40, depois do qual o prazo de transmissão estaria vencido. Terceiro trilho, MDF-e 1187 esquecido: autorização quinta 05/11 às 16:20; entrega sexta 06/11 às 15:30; faixa aberto sem motivo até os 30 dias desde a autorização, no sábado 05/12 às 16:20; faixa empresa bloqueada daí em diante; emissão recusada terça 08/12 às 07:10, com o 1187 aberto havia 32 dias, 14 horas e 50 minutos; encerrado às 07:25. Rodapé: prazos de 24 horas e de 168 horas lidos no Ajuste SINIEF 21/2010; bloqueio de 30 dias lido na Nota Técnica 2015/001 e na Receita Estadual do Rio Grande do Sul.](./torno-mdfe-trilho-prazos.svg)

*Exemplo fictício: horários e documentos inventados; os prazos de 24 e de 168 horas e o bloqueio de 30 dias vêm das fontes citadas no texto, em reprodução de terceiro ou em nota técnica de 2014, e precisam ser conferidos pelo fiscal na versão vigente. Intervalos conferidos em Python. Ilustração original Torno, 2026.*

### Os números do período

- **MDF-e autorizados de terça a quinta**: 6 (1201 a 1206), um deles em contingência (1205).
- **Cancelados**: 1 (1202), 12 minutos depois da autorização, antes da saída.
- **Encerrados**: 5 (1187, 1201, 1203, 1204 e 1205); o 1206 segue em viagem.
- **Tempo entre o último descarregamento e o encerramento**: 20, 25 e 30 minutos nos três encerrados no mesmo dia; 14 horas e 32 minutos no 1203; 31 dias, 15 horas e 55 minutos no 1187.
- **Inclusões de condutor**: 1, antes de a nova motorista dirigir.
- **Bloqueio pela SEFAZ**: emissão da empresa inteira, das 07:10 às 07:25 de terça. **Bloqueio pela pré-checagem interna**: 1 viagem (V-305), das 07:50 às 08:12 de quinta.
- **Peso por veículo na terça**: V-03 com 7.800 kg; V-01 com 6.300 kg depois da retirada da NF-e 88.410 (eram 7.450 kg); V-02 com 3.600 kg.

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Simulação: viagem para uma UF que não está na tabela de obrigatoriedade | Tratada como "perguntar ao fiscal"; saída bloqueada até a resposta | Tela da viagem e trilha |
| Simulação: liberar a saída do V-303 sem MDF-e e sem contingência | Recusado para todos os perfis | Tela da portaria |
| Emissão às 07:10 de terça com o 1187 aberto | Rejeição registrada com código e mensagem; o painel aponta o 1187 | Trilha da transmissão |
| Simulação: emissão nova com MDF-e aberto há 26 dias, antes do limite | Pré-checagem mostra o MDF-e em vermelho com o atalho para encerrar | Tela da expedição |
| Viagem V-302 com Paraná e Santa Catarina | Dois MDF-e (1202 e 1203), cada um com as notas da sua UF; o de Santa Catarina com percurso pelo Paraná | XML autorizado e tela da viagem |
| NF-e 88.410 retirada às 07:58 | Sistema aponta que o 1202 não corresponde mais ao carregamento | Tela da viagem |
| Cancelamento do 1202 às 08:02 | Autorizado; novo MDF-e 1204 com 2 NF-e e 4.250 kg | Trilha e XML |
| Simulação: cancelar o 1201 na quarta às 08:00 | Opção ausente: transporte iniciado e 24 horas e 29 minutos depois da autorização; o sistema indica encerrar | Tela do MDF-e |
| Simulação: cancelar o 1204 às 08:20 de terça, dentro das 24 horas, mas depois da saída | Opção ausente pela saída registrada às 08:10 | Tela e registro da portaria |
| Troca de motorista às 13:05 | Evento de inclusão de condutor autorizado antes de Ana dirigir; CNH do cadastro | Trilha do evento |
| Simulação: incluir condutor sem CNH válida no cadastro | Recusado no sistema, antes da transmissão | Tela |
| Simulação: incluir NF-e no 1203 depois da saída | Recusado: inclusão de DF-e desabilitada pela tabela; o sistema indica encerrar e emitir novo | Tela |
| Simulação: troca de veículo por quebra do V-03 em Uberaba | Encerramento do 1201 e novo MDF-e para o veículo que segue, com os mesmos documentos e a ligação na trilha | Trilha dos dois MDF-e |
| Contingência às 14:40 | Registrada por Luciana com motivo; DAMDFE com "Contingência"; contagem até 15/12 às 14:40 | Trilha e DAMDFE |
| Transmissão às 16:05 | MDF-e 1205 autorizado com a mesma numeração; contingência encerrada | Trilha |
| Simulação: resposta de autorização do 1205 recebida duas vezes | Um único MDF-e autorizado na base | Log da integração |
| Comprovante de Joinville às 17:40 de quarta | Encerramento do 1203 sugerido; alerta a Luciana às 19:40 | Painel e log do alerta |
| Emissão da V-305 às 07:50 de quinta | Bloqueada pela pré-checagem até o encerramento do 1203 às 08:12; 1206 autorizado às 08:15 | Tela e trilha |
| Simulação: MDF-e aberto na SEFAZ emitido fora do sistema | Aparece no painel como "desconhecido" na conferência diária | Relatório da conferência |
| Indicadores do período | 6 autorizados, 1 cancelado, 5 encerrados, 1 em contingência, 1 inclusão de condutor, 1 bloqueio interno | Relatório, recalculado a partir da trilha |

*Fim do exemplo fictício. Empresa, pessoas, veículos, notas, pesos e horários são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo são da empresa fictícia, não orientação fiscal nem comportamento padrão de emissor, ERP ou TMS.*

Antes de aceitar, pegue os MDF-e dos últimos três meses e tente responder com o sistema: quantos ficaram abertos mais de um dia depois da entrega, e por quê; quantos foram cancelados, e quanto tempo depois da autorização; quantas trocas de motorista houve sem evento; quantas viagens saíram em contingência e quanto tempo levaram para ser transmitidas; e se a lista de MDF-e abertos do sistema bate com a consulta da SEFAZ. As perguntas sem resposta são os requisitos. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é MDF-e?

É o Manifesto Eletrônico de Documentos Fiscais: um documento eletrônico que relaciona as NF-e ou os CT-e transportados num mesmo veículo, emitido no fim do carregamento e antes do início do transporte. Ele é autorizado pela SEFAZ e acompanhado de eventos, como encerramento, inclusão de condutor e cancelamento.

### Indústria com frota própria precisa emitir MDF-e?

O Ajuste SINIEF 21/2010 inclui o emitente de NF-e que transporta em veículo próprio ou arrendado, ou que contrata transportador autônomo. Se a sua operação concreta exige, depende da UF, de a viagem ser interna ou interestadual e das exceções previstas; a Receita do Rio Grande do Sul e a Sefaz-SP, por exemplo, respondem de formas diferentes sobre a operação interna, em situações diferentes (carga própria no RS, CT-e de carga lotação em SP). Quem responde é o fiscal da empresa, e a resposta vira uma linha da tabela que o sistema aplica.

### Qual o prazo para cancelar um MDF-e?

Pelo texto que li, até 24 horas da autorização, desde que o transporte não tenha começado; fora disso, só a critério da UF. Depois que o caminhão saiu, o MDF-e com erro não se cancela: encerra-se e, se a viagem continua, emite-se outro.

### Qual o prazo para encerrar um MDF-e?

O Ajuste não fixa prazo em dias; diz que o encerramento deve ocorrer no fim do último descarregamento e em situações como troca de veículo e transbordo. A consequência de não encerrar está nas regras de validação: MDF-e aberto pode impedir nova emissão para o mesmo veículo, e, segundo a Receita do Rio Grande do Sul, depois de 30 dias a emissão fica bloqueada para a empresa. Encerre assim que a entrega terminar.

### Como incluir condutor no MDF-e?

Por evento de inclusão de condutor, registrado pelo emitente sempre que houver troca, substituição ou inclusão de motorista. No sistema, o evento deve partir do cadastro de condutores, com CNH conferida, e ser registrado antes de o novo motorista assumir.

Para transformar a sua expedição e os MDF-e de hoje em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) a lista das viagens de uma semana com origem, destinos e UFs, a resposta do fiscal sobre quais delas exigem MDF-e, os MDF-e abertos que a consulta da SEFAZ mostra hoje e o último caso de caminhão parado por documento.

*Fontes consultadas em 3 de dezembro de 2026: Ajuste SINIEF 21/2010, cláusulas terceira, terceira-A, décima segunda, décima segunda-A, décima segunda-B, décima terceira, décima quarta, décima quarta-A e décima quarta-B, em reprodução atualizada do LegisWeb (alteração mais recente listada: Ajuste SINIEF 32/2026), conferida na reprodução do Normas Brasil; Nota Técnica 2015/001 do MDF-e (outubro de 2014), no portal da Sefaz-SP; MOC do MDF-e, Anexo I, leiaute 3.00a (abril de 2019), em cópia hospedada pela TOTVS; páginas da Receita Estadual do Rio Grande do Sul sobre MDF-e não encerrado, consulta de não encerrados e carga própria (publicadas em 27/07/2023); Resposta à Consulta Tributária 33978/2026 da Sefaz-SP (13/08/2026); página da Secretaria da Economia de Goiás sobre o MDF-e (04/09/2019); Lei 11.442/2007, arts. 1º e 2º, no Planalto; página "CIOT para todos" da ANTT (atualizada em 03/12/2026); página de ajuda da Alterdata sobre a rejeição 611. Não lidos: o texto do Ajuste no site do CONFAZ, o Portal Nacional do MDF-e, o MOC e as regras de validação vigentes (versão 3.00b e notas técnicas posteriores), a Portaria CAT 102/2013 (páginas que não abriram nesta sessão), as resoluções da ANTT citadas pela página do CIOT e a legislação de cada UF além das três citadas.*
