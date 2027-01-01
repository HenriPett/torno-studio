---
content_id: torno-artigo-pt-20270101-cota-pcd-aprendiz
intent_id: buyer-disability-apprentice-quota-calculation-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Cota PcD e cota de aprendizes: cálculo da base, faixa, arredondamento, quem preenche a cota, ordem da dispensa, prova e critérios de aceite do sistema'
h1: 'Cota PcD: cálculo, cota de aprendizes e o que testar no sistema'
seo_title: 'Cota PcD: cálculo, aprendizes e aceite do sistema | Torno'
seo_description: 'Cota PcD: cálculo da base, da faixa e da fração, diferença para a cota de aprendizes e 14 testes para conferir o sistema antes do aceite.'
summary: 'Roteiro para RH, DP, jurídico e TI calcularem a cota de pessoas com deficiência e a de aprendizes sem misturar as bases: quem entra, quem preenche a vaga, fração, exemplo fictício com três estabelecimentos, erros comuns, ordem entre dispensa e contratação, fim do infoCota no eSocial, situação do Estatuto do Aprendiz em 01/01/2027, laudo, LGPD e 14 testes com resultado esperado.'
primary_question: 'Como calcular a cota de pessoas com deficiência e a de aprendizes, e o que o sistema precisa acertar, bloquear e provar antes do aceite?'
proposed_path: /blog/cota-pcd-aprendizes-calculo-sistema-aceite/
canonical_url: https://tornostudio.com/blog/cota-pcd-aprendizes-calculo-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: 'RH, departamento pessoal, jurídico e TI de empresas com 200 ou mais pessoas que controlam as cotas por planilha, módulo de folha ou sistema próprio.'
buyer_stage: 'Especificação, contratação e aceite de planilha controlada, módulo de folha ou desenvolvimento sob medida.'
scope: 'Base, faixa, fração e preenchimento da cota de pessoas com deficiência; base por estabelecimento da cota de aprendizes; exemplo fictício; erros de cálculo; dispensa e substituição; laudo, eSocial, certidão e LGPD; situação do Estatuto do Aprendiz em 01/01/2027; aceite; escolha da solução.'
not_scope: 'Parecer jurídico; valor de multa; defesa em fiscalização; caracterização médica da deficiência; negociação coletiva; prazos de admissão no eSocial; regras futuras do Estatuto do Aprendiz aplicadas como vigentes; ranking de software; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2027-01-01T21:14:00Z'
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
  - path: https://tornostudio.com/blog/admissao-funcionarios-esocial-sistema-aceite/
    reason: 'Trata etapas e prazos da admissão; aqui só o efeito do novo vínculo nas cotas.'
  - path: https://tornostudio.com/blog/relatorio-transparencia-salarial-dados-folha-sistema-aceite/
    reason: 'Trata CBO errada e a diferença entre alteração e retificação no eSocial; aqui a CBO define a base de aprendizes.'
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: 'Explica como definir permissões; aqui aplicadas a laudo e tipo de deficiência.'
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: 'Explica autoria e histórico; aqui aplicados a parâmetros, exceções e consultas ao laudo.'
  - path: https://tornostudio.com/blog/acessibilidade-software-sob-medida-aceite/
    reason: 'Trata o teste de uso do software por pessoas com deficiência, fora do escopo deste cálculo.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/blog/importacao-planilhas-sistema-tratar-erros/
    reason: 'Trata erros de carga; aqui a migração do controle de cotas.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar as regras de cota em requisitos e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'Lei 8.213/1991, art. 93: obrigação a partir de 100 empregados; faixas de 2% a 5%; §1º, dispensa somente após a contratação de outro trabalhador com deficiência ou reabilitado; §3º, só contratação direta conta, excluído o aprendiz com deficiência.'
    reference: 'https://www.legjur.com/legislacao/art/lei_00082131991-93'
    entity: 'LegJur, reprodução da Lei 8.213/1991'
    source_date: '1991, com alterações da Lei 13.146/2015'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Reprodução privada; o texto no Planalto não abriu.'
  - classification: FATO
    claim: 'Portaria Consolidada MTE 1/2025, arts. 34 a 37: base PcD com todos os estabelecimentos no país, inclusões, exclusões, quem não preenche a cota, fração como mais um; base de aprendizes; certidões feitas com dados do eSocial e sem impedir a fiscalização.'
    reference: 'https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/PDFPortariaMTEConsolidadan1de17dedezembrode2025compiladaem20.01.2026.pdf'
    entity: 'Ministério do Trabalho e Emprego'
    source_date: '2025-12-17, compilada em 2026-01-20'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Os arts. 33 a 38 regulam as certidões; são o critério escrito do MTE, não a origem legal das cotas.'
  - classification: FATO
    claim: 'IN MTP 2/2021: totalidade dos estabelecimentos na base PcD (art. 86); laudo por profissional de saúde de nível superior e certificado do INSS (arts. 89 e 90); aprendiz a partir de sete empregados nas funções que demandam formação profissional (art. 62, §1º).'
    reference: 'https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/colegiados-do-trabalho/INSTRUONORMATIVAN2DE8DENOVEMBRODE2021versoretificada.pdf'
    entity: 'Ministério do Trabalho e Previdência'
    source_date: '2021-11-08'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Não confirmado se esses artigos foram alterados depois de 2021.'
  - classification: FATO
    claim: 'TST, 4ª Turma, processo 20074-34.2013.5.04.0018: afastados, inclusive por auxílio-doença e auxílio-doença acidentário, ficaram fora da base da cota PcD.'
    reference: 'https://conjur.com.br/2024-out-22/empresa-de-onibus-nao-precisa-incluir-afastados-em-cotas-pcd/'
    entity: 'Consultor Jurídico'
    source_date: '2024-10-22'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Notícia; acórdão não lido. Decisão de turma, não tese vinculante.'
  - classification: FATO
    claim: 'Tema 312 do TST, afetado em setembro de 2025: necessidade de contratar substituto quando a empresa já cumpre a cota.'
    reference: 'https://portal.trt3.jus.br/internet/jurisprudencia/incidentes-suscitados-irr-iac-arginc-tst/downloads/acordao-de-afetacao-tema-312.pdf'
    entity: 'TST, acórdão de afetação hospedado pelo TRT da 3ª Região'
    source_date: '2025-09'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Mostra a afetação, não o julgamento.'
  - classification: FATO
    claim: 'Artigo de outubro de 2026 trata o Tema 312 como ainda sem tese.'
    reference: 'https://www.migalhas.com.br/depeso/466080/descumprimento-da-cota-de-pcds-impede-a-dispensa-sem-justa-causa'
    entity: 'Migalhas'
    source_date: '2026-10-08'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Artigo de opinião. Situação depois de 08/10/2026 não conferida; rechecar antes da publicação.'
  - classification: FATO
    claim: 'CLT, art. 429: aprendizes entre 5% e 15% dos trabalhadores de cada estabelecimento cujas funções demandem formação profissional; fração dá lugar a um aprendiz.'
    reference: 'https://juridico.ai/leis/clt/art-429/'
    entity: 'Juridico AI, reprodução da CLT'
    source_date: 'SEM DADO'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Reprodução privada; o texto no Planalto não foi lido.'
  - classification: FATO
    claim: 'Decreto 11.479/2023, que altera o Decreto 9.579/2018: a CBO define as funções que demandam formação profissional, inclusive as proibidas a menores de 18 anos; revoga a exclusão de intermitentes e afastados trazida em 2022.'
    reference: 'https://planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11479.htm'
    entity: 'Presidência da República'
    source_date: '2023'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Não localizado decreto posterior que altere esses artigos; é resultado de busca, não certeza.'
  - classification: FATO
    claim: 'Decreto 9.579/2018, art. 56: microempresas, empresas de pequeno porte e entidades sem fins lucrativos de educação profissional dispensadas da cota de aprendizes.'
    reference: 'https://www.legjur.com/legislacao/nivel/dec_00095792018/-secao-v-da-contratacao-de-aprendiz'
    entity: 'LegJur, reprodução do Decreto 9.579/2018'
    source_date: '2018'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Reprodução privada.'
  - classification: FATO
    claim: 'Manual da Aprendizagem Profissional: a exclusão olha a exigência da função, não o diploma da pessoa; afastados com benefício do INSS ficam fora da base.'
    reference: 'https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/aprendizagem-profissional/arquivos-aprendizagem-profissional/manual-da-aprendizagem-profissional-semlogo-1.pdf'
    entity: 'Ministério do Trabalho e Emprego'
    source_date: '2024'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Anterior à Portaria Consolidada, que só cita incapacidade permanente.'
  - classification: FATO
    claim: 'PL 6461/2019 enviado à sanção em 18/12/2026, com prazo até 11/01/2027.'
    reference: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/174061'
    entity: 'Senado Federal'
    source_date: '2026-12-18'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Situação em 01/01/2027; rechecar no dia da publicação.'
  - classification: FATO
    claim: 'Ficha do PL 6461/2019 na Câmara: aguardando sanção.'
    reference: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2234260'
    entity: 'Câmara dos Deputados'
    source_date: '2026-12'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Situação em 01/01/2027; rechecar no dia da publicação.'
  - classification: FATO
    claim: 'O texto aprovado retira da base de aprendizes funções incompatíveis com menores de 18 anos, externas, com formação específica e de safra.'
    reference: 'https://www.camara.leg.br/noticias/1330505-camara-aprova-projeto-que-cria-o-estatuto-do-aprendiz'
    entity: 'Agência Câmara'
    source_date: '2026-12-16, atualizada em 2026-12-21'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Notícia oficial; redação final do projeto não lida.'
  - classification: FATO
    claim: 'Vigência prevista para 120 dias após a publicação no texto que foi da Câmara ao Senado.'
    reference: 'https://legis.senado.leg.br/sdleg-getter/documento?mime=application%2Fpdf&disposition=inline&dm=10218690'
    entity: 'Senado Federal, texto recebido da Câmara'
    source_date: '2026'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Versão anterior à emenda do Senado; redação final não lida.'
  - classification: FATO
    claim: 'Nota Técnica S-1.3 07/2026: o campo infoCota deixa de ser informado em S-2200 e S-2205, em produção desde 26/10/2026.'
    reference: 'https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais/nota-tecnica-s-1-3-07-2026-rev.pdf'
    entity: 'eSocial'
    source_date: '2026'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. A nota não explica o motivo nem como o MTE apura o preenchimento desde então.'
  - classification: FATO
    claim: 'Aprendiz é informado no eSocial na categoria 103, com S-2200 obrigatório.'
    reference: 'https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais/mos-s-1-3-consolidada-ate-a-no-s-1-3-07-2026.pdf'
    entity: 'eSocial, Manual de Orientação S-1.3'
    source_date: '2026'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra.'
  - classification: FATO
    claim: 'A certidão da cota PcD é emitida por CNPJ e pode ser consultada por qualquer pessoa.'
    reference: 'https://www.gov.br/pt-br/servicos/emissao-de-certidao-cota-pcd'
    entity: 'Governo Federal'
    source_date: 'SEM DADO'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Cálculo interno e periodicidade da certidão não confirmados.'
  - classification: FATO
    claim: 'Orientação Técnica SIT 22/2026: laudo que traz somente o CID não basta.'
    reference: 'https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/sit-no-22-de-2026-cota-pcd-fibromialgia-htm-1.html'
    entity: 'Secretaria de Inspeção do Trabalho'
    source_date: '2026-05-28'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. A orientação trata de fibromialgia.'
  - classification: FATO
    claim: 'Orientações da Auditoria para o laudo caracterizador: descrição funcional, tipo de impedimento, exames por tipo e concordância expressa do trabalhador.'
    reference: 'https://documentos.ufca.edu.br/wp-folder/wp-content/uploads/2026/02/Orientac%CC%A7o%CC%83es-para-Laudo-caracterizador-da-deficie%CC%82ncia-Auditoria-Fiscal-do-Trabalho-202510.pdf'
    entity: 'Auditoria Fiscal do Trabalho, cópia hospedada pela UFCA'
    source_date: '2025-10'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Cópia em site de universidade; não informa validade do laudo.'
  - classification: FATO
    claim: 'TST, 6ª Turma, RRAg-319-26.2018.5.13.0009: condenação por dano moral coletivo afastada diante do esforço de contratar, com a obrigação de reservar e divulgar as vagas mantida.'
    reference: 'https://www.lex.com.br/empresa-que-tentou-contratar-pcds-e-nao-conseguiu-afasta-condenacao/'
    entity: 'Lex'
    source_date: '2025-03-05'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Notícia; acórdão não lido. Não é dispensa da cota.'
  - classification: FATO
    claim: 'TST, 3ª Turma: multa mantida; anúncios insuficientes e feirão posterior à notificação.'
    reference: 'https://granadeiro.adv.br/clipping/empresa-de-limpeza-e-multada-por-descumprir-cota-para-pessoas-com-deficiencia/'
    entity: 'Granadeiro Advogados, clipping'
    source_date: '2026-10-14'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Notícia reproduzida; acórdão não lido.'
  - classification: FATO
    claim: 'LGPD: dado de saúde é sensível (art. 5º, II); tratamento possível para cumprir obrigação legal (art. 11, II, a); limitação ao mínimo necessário (art. 6º, III).'
    reference: 'https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm'
    entity: 'Presidência da República'
    source_date: '2018-08-14, compilada'
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. A escolha da base legal em cada uso cabe ao jurídico.'
  - classification: HIPÓTESE
    claim: 'A Metalúrgica Serra Clara, seus estabelecimentos, números, datas, erros e testes são modelo editorial.'
    reference: 'Modelo editorial; contas executadas em Python em 01/01/2027. Base PcD 501, 4% = 20,04, cota 21; contam 20, falta 1. Aprendizes: bases 241, 127 e 40; mínimos 13, 7 e 2; faltam 7. Sem 11 afastados: 490, cota 15. Dispensa em 22/03/2027 e substituta em 05/04/2027: 14 dias. Lei publicada em 11/01/2027 mais 120 dias: 11/05/2027.'
    entity: Torno
    checked_at: '2027-01-01T21:11:00Z'
    limit: 'Não representam cliente, empresa nem sistema entregue. Contar o primeiro dia no prazo de 90 dias, bloquear a dispensa por padrão, guardar parâmetros com vigência e ocultar o tipo de deficiência do gestor são regras propostas. Sem revisão jurídica externa.'
---

*Leitura estimada: 11 minutos.*

**Na cota PcD, o cálculo parte da empresa inteira: some os empregados de todos os estabelecimentos, retire aprendizes e afastados por incapacidade permanente, aplique o percentual da faixa e arredonde qualquer fração para cima.** A cota de aprendizes usa outra base, calculada em cada estabelecimento. Misturar as duas é o primeiro erro a procurar no sistema.

Uma pessoa pode mudar muito o resultado. Com base de 500, a cota de pessoas com deficiência (PcD) é 15. Com 501, é 21.

**Limites deste texto.** Não houve revisão jurídica externa. As fontes foram consultadas em 01/01/2027, e parte delas reproduz a lei em site privado. Onde há divergência, a decisão é do seu jurídico. A empresa do exemplo é fictícia.

## As duas cotas lado a lado

| | Pessoas com deficiência | Aprendizes |
|---|---|---|
| Onde se calcula | Empresa inteira, no país | Cada estabelecimento |
| Quem entra na base | Empregados, inclusive intermitentes, pessoas com deficiência e reabilitados | Empregados em funções que demandam formação profissional |
| Quem sai da base | Aprendizes e afastados por incapacidade permanente | Aprendizes, temporários, afastados por incapacidade permanente, funções de nível técnico ou superior, direção, gerência e confiança |
| Percentual | 2% a 5%, conforme a faixa | Mínimo de 5%, máximo de 15% |
| Quando começa | 100 empregados | 7 empregados nessas funções |
| Fração | Mais uma vaga | Mais um aprendiz |

O critério escrito está nos arts. 36 e 37 da [Portaria Consolidada MTE 1/2025](https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/PDFPortariaMTEConsolidadan1de17dedezembrode2025compiladaem20.01.2026.pdf), que regula as certidões. As obrigações vêm da [Lei 8.213, art. 93](https://www.legjur.com/legislacao/art/lei_00082131991-93), e da [CLT, art. 429](https://juridico.ai/leis/clt/art-429/). O mínimo de sete está na [IN 2/2021](https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/colegiados-do-trabalho/INSTRUONORMATIVAN2DE8DENOVEMBRODE2021versoretificada.pdf).

## O que mudou e o que ainda não mudou

**O campo infoCota saiu do eSocial.** Desde 26/10/2026, ele não é mais informado nos eventos S-2200 e S-2205, segundo a [Nota Técnica 07/2026](https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais/nota-tecnica-s-1-3-07-2026-rev.pdf). Um roteiro que manda marcar esse campo está desatualizado. O sistema ainda precisa saber quem conta para a cota, mas agora como dado interno, com motivo. A nota não explica como o MTE passou a apurar o preenchimento.

**O Estatuto do Aprendiz ainda é projeto.** Em 01/01/2027, o PL 6461/2019 aguardava sanção, conforme a [ficha da Câmara](https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2234260). O prazo vai até 11/01/2027, segundo o [Senado](https://www25.senado.leg.br/web/atividade/materias/-/materia/174061). Confira a situação no dia em que você ler isto.

O texto aprovado reduz a base de aprendizes. Ele retira, entre outras, funções incompatíveis com menores de 18 anos, segundo a [Agência Câmara](https://www.camara.leg.br/noticias/1330505-camara-aprova-projeto-que-cria-o-estatuto-do-aprendiz). A versão que foi [da Câmara ao Senado](https://legis.senado.leg.br/sdleg-getter/documento?mime=application%2Fpdf&disposition=inline&dm=10218690) previa vigência 120 dias após a publicação. Não li a redação final.

Para o sistema, a consequência é simples: cada regra precisa de data de início. Simule o texto novo em separado e calcule a cota real com a regra vigente.

## Cota PcD: da base ao número de vagas

O percentual da faixa vale para a base inteira. Não funciona como a tabela do imposto de renda, em que cada parte tem sua alíquota.

| Base da empresa | Percentual | Menor e maior cota da faixa |
|---|---:|---:|
| 100 a 200 | 2% | 2 a 4 |
| 201 a 500 | 3% | 7 a 15 |
| 501 a 1.000 | 4% | 21 a 40 |
| 1.001 ou mais | 5% | a partir de 51 |

![Exemplo fictício. Dois degraus de blocos, um bloco por vaga da cota PcD. Com base de 500 empregados, 3% dão 15 vagas. Com base de 501, 4% dão 20,04, e a fração leva a cota a 21. Uma pessoa a mais na base acrescenta 6 vagas.](./torno-cota-degrau-501.svg)

*Uma pessoa a mais na base muda a faixa e acrescenta seis vagas à cota. Ilustração original Torno Studio, 2027.*

Estar na base e preencher a cota são perguntas diferentes:

| Vínculo | Entra na base PcD? | Preenche a cota PcD? |
|---|---|---|
| Empregado com deficiência ou reabilitado | Sim | Sim |
| Intermitente com deficiência | Sim | Não |
| Aprendiz com deficiência | Não | Não |
| Afastado por incapacidade permanente | Não | Não |

Por isso, o cadastro precisa de dois campos calculados, cada um com motivo. Um único campo PcD, sim ou não, não resolve.

### Afastado temporário: decisão do jurídico

A Portaria só retira da base PcD o afastado por incapacidade permanente. Já a [4ª Turma do TST](https://conjur.com.br/2024-out-22/empresa-de-onibus-nao-precisa-incluir-afastados-em-cotas-pcd/) também excluiu quem estava com o contrato suspenso por auxílio-doença, comum ou acidentário. É decisão de turma, sem efeito vinculante.

O sistema não deve escolher sozinho. Crie um parâmetro com responsável, fundamento e vigência. No exemplo abaixo, ele separa uma cota de 21 de uma de 15.

## Aprendizes: uma conta por estabelecimento

A Classificação Brasileira de Ocupações (CBO) mostra quais funções demandam formação profissional. Entram até as proibidas a menores de 18 anos, conforme o [Decreto 11.479/2023](https://planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11479.htm). Uma CBO errada, portanto, muda a cota. O artigo sobre [transparência salarial](https://tornostudio.com/blog/relatorio-transparencia-salarial-dados-folha-sistema-aceite/) mostra como corrigir esse campo no eSocial.

Três cuidados:

- **Olhe a função, não o diploma.** Uma pessoa formada em engenharia que ocupa função sem essa exigência continua na base, como explica o [Manual da Aprendizagem](https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/aprendizagem-profissional/arquivos-aprendizagem-profissional/manual-da-aprendizagem-profissional-semlogo-1.pdf).
- **Não compense filiais.** Cada CNPJ tem sua própria cota, segundo o mesmo Manual. Aprendiz a mais em uma não cobre a falta em outra.
- **Confira o porte da empresa.** Microempresas e empresas de pequeno porte [não são obrigadas](https://www.legjur.com/legislacao/nivel/dec_00095792018/-secao-v-da-contratacao-de-aprendiz).

Aqui também há divergência sobre afastados. O Manual, de 2024, retira quem recebe benefício do INSS. A Portaria, mais recente, só cita incapacidade permanente. Crie um parâmetro só para aprendizes, separado do que vale para a cota PcD.

## Exemplo fictício com três estabelecimentos

A Metalúrgica Serra Clara não existe. Ela tem 522 contratos, entre eles 6 intermitentes e 11 afastados temporários, e não é microempresa nem empresa de pequeno porte.

| | Matriz | Filial B | Filial C | Total |
|---|---:|---:|---:|---:|
| Contratos | 320 | 152 | 50 | 522 |
| Aprendizes | −9 | −4 | −3 | −16 |
| Incapacidade permanente | −3 | −1 | −1 | −5 |
| **Base PcD** | 308 | 147 | 46 | **501** |
| Função de nível técnico ou superior | −52 | −14 | −3 | −69 |
| Direção, gerência e confiança | −15 | −6 | −3 | −24 |
| **Base de aprendizes** | 241 | 127 | 40 | não se usa |
| 5% da base | 12,05 | 6,35 | 2,00 | |
| **Mínimo de aprendizes** | 13 | 7 | 2 | 22 |
| Aprendizes atuais | 9 | 4 | 3 | 16 |
| Saldo | −4 | −3 | +1 | **faltam 7** |

Na cota PcD, 4% de 501 são 20,04. A cota é **21**.

O cadastro lista 24 pessoas com deficiência ou reabilitadas. Quatro não preenchem a cota: duas são aprendizes, uma é intermitente e uma está afastada por incapacidade permanente. Contam 20. **Falta 1.**

![Exemplo fictício. Do cadastro à cota: 24 pessoas com deficiência ou reabilitadas no cadastro. Não preenchem a cota 2 aprendizes, 1 intermitente e 1 pessoa afastada por incapacidade permanente. Contam 20. A cota é 21 e falta 1 contratação.](./torno-cota-peneira-cadastro.svg)

*Exemplo fictício: o total do cadastro não é o total que preenche a cota. Ilustração original Torno Studio, 2027.*

Nos aprendizes, faltam 7, e não 6. O aprendiz a mais da Filial C não cobre as outras unidades.

## Erros que mudam o resultado

| Erro | Resultado errado | Correto |
|---|---|---|
| Calcular PcD por CNPJ de filial | 10 + 3 + 0 = 13 | 21 |
| Arredondar 20,04 para 20 | 20 | 21 |
| Aplicar faixas progressivas | 14 | 21 |
| Contar as 24 pessoas do cadastro | Sobram 3 | Falta 1 |
| Tirar os 6 intermitentes da base | 495, cota 15 | 501, cota 21 |
| Calcular aprendizes pela empresa toda | 21, faltariam 5 | 22, faltam 7 |
| Calcular aprendizes sobre todos os contratos | 27 | 22 |

**Há um erro que se esconde.** Quem esquece de retirar aprendizes e incapacidade permanente calcula sobre 522 e também chega a 21. O acerto é coincidência. Com 521 contratos e as mesmas exclusões, a base correta é 500 e a cota é 15, mas o sistema com defeito continua mostrando 21. Peça para ver a base, não só a cota.

Já as leituras sobre afastados não são erro. A empresa fictícia tem 11 afastados temporários. Sem eles, a base PcD cai para 490, e a cota, para 15.

## Dispensa: a ordem das datas importa

Pela [Lei 8.213, art. 93, §1º](https://www.legjur.com/legislacao/art/lei_00082131991-93), dois desligamentos só podem ocorrer **depois** da contratação de outra pessoa com deficiência ou reabilitada:

- a dispensa sem justa causa em contrato por prazo indeterminado;
- o fim de contrato por prazo determinado de mais de 90 dias.

Siga o exemplo fictício. Em 15/03/2027, a empresa contrata uma pessoa com deficiência: base 502, cota 21, contam 21, saldo zero.

| Ordem | Primeiro evento | Segundo evento | Efeito |
|---|---|---|---|
| Certa | 05/04: contrata a substituta, saldo +1 | 06/04: dispensa, saldo 0 | Nenhum dia descoberto |
| Errada | 22/03: dispensa, saldo −1 | 05/04: contrata, saldo 0 | 14 dias descobertos |

![Exemplo fictício. Calendário de março e abril de 2027. Dispensa de pessoa com deficiência em 22/03 e contratação da substituta em 05/04. De 22/03 a 04/04, o saldo da cota é menos 1, por 14 dias. Em 30/04, contam 21 para uma cota de 21, com saldo zero, e a consulta dessa data não mostra a falta.](./torno-cota-calendario-substituta.svg)

*Exemplo fictício: contratar depois da dispensa deixa 14 dias descobertos. Ilustração original Torno Studio, 2027.*

Um relatório tirado só em 30/04 mostraria saldo zero nos dois casos. Por isso, o sistema deve guardar o saldo por dia.

**E se a empresa já cumpre a cota com folga?** Se a lei exige substituto nesse caso é a questão do [Tema 312 do TST](https://portal.trt3.jus.br/internet/jurisprudencia/incidentes-suscitados-irr-iac-arginc-tst/downloads/acordao-de-afetacao-tema-312.pdf). Um [artigo de outubro de 2026](https://www.migalhas.com.br/depeso/466080/descumprimento-da-cota-de-pcds-impede-a-dispensa-sem-justa-causa) ainda o tratava como pendente. Recomendo bloquear por padrão e deixar a liberação só com o jurídico, com motivo registrado.

## O que guardar como prova

**Laudo.** A [IN 2/2021](https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/colegiados-do-trabalho/INSTRUONORMATIVAN2DE8DENOVEMBRODE2021versoretificada.pdf) pede laudo de profissional de saúde de nível superior ou, para reabilitados, certificado do INSS. Só o código da doença (CID) não basta, como diz a [orientação de 2026 sobre fibromialgia](https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/sit-no-22-de-2026-cota-pcd-fibromialgia-htm-1.html). A [orientação da Auditoria](https://documentos.ufca.edu.br/wp-folder/wp-content/uploads/2026/02/Orientac%CC%A7o%CC%83es-para-Laudo-caracterizador-da-deficie%CC%82ncia-Auditoria-Fiscal-do-Trabalho-202510.pdf) inclui descrição funcional e concordância da pessoa.

**eSocial e certidão.** O aprendiz entra na [categoria 103](https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais/mos-s-1-3-consolidada-ate-a-no-s-1-3-07-2026.pdf). As etapas do envio estão no artigo sobre [admissão](https://tornostudio.com/blog/admissao-funcionarios-esocial-sistema-aceite/). A [certidão da cota PcD](https://www.gov.br/pt-br/servicos/emissao-de-certidao-cota-pcd) é consultada por CNPJ. Pelo art. 34 da [Portaria Consolidada](https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/PDFPortariaMTEConsolidadan1de17dedezembrode2025compiladaem20.01.2026.pdf), ela usa só os dados do eSocial e não impede a fiscalização. Compare-a com o cálculo interno e guarde a data dos dados.

**Tentativas de contratar.** Registre vaga, canal, data, candidatos e resultado. O TST já [afastou uma condenação por dano moral coletivo](https://www.lex.com.br/empresa-que-tentou-contratar-pcds-e-nao-conseguiu-afasta-condenacao/) de empresa que comprovou esforço, mas manteve a obrigação de reservar as vagas. Em [outro caso](https://granadeiro.adv.br/clipping/empresa-de-limpeza-e-multada-por-descumprir-cota-para-pessoas-com-deficiencia/), anúncios insuficientes e um feirão feito após a notificação não evitaram a multa.

**Dado sensível.** Informação de saúde é [dado sensível na LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm). O gestor pode ver o saldo da cota sem ver laudo, CID ou tipo de deficiência. Defina isso nas [permissões de acesso](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/) e registre cada consulta na [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/). Base legal e prazo de guarda são decisões do jurídico.

## 14 testes de aceite

Use dados fictícios em ambiente de teste. Para escrever outros casos, veja [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Nº | Entrada | Resultado esperado |
|---|---|---|
| 1 | Base PcD de 99 e de 100 | Cota 0 e 2 |
| 2 | Base de 200 e de 201 | Cota 4 e 7 |
| 3 | Base de 500 e de 501 | Cota 15 e 21 |
| 4 | Base de 1.000 e de 1.001 | Cota 40 e 51 |
| 5 | Exemplo completo, três estabelecimentos | Base 501 e cota única de 21, sem cota PcD por filial |
| 6 | 521 contratos, 16 aprendizes e 5 incapacidades permanentes | Base 500, cota 15; se mostrar 21, reprova |
| 7 | 24 pessoas no cadastro PcD | Contam 20, falta 1; lista as 4 restantes com motivo |
| 8 | Admitir intermitente com deficiência | Base +1; preenchimento +0 |
| 9 | Aprendizes do exemplo | Mínimos 13, 7 e 2; faltam 7; sobra da Filial C não abate |
| 10 | Estabelecimento com base 6 e 7; pessoa com diploma superior em função que não o exige | 0 e 1 aprendiz; a pessoa continua na base |
| 11 | Mudar o parâmetro PcD de afastado temporário | De 501 e 21 para 490 e 15; grava autor, data e fundamento; meses fechados não mudam |
| 12 | Dispensa sem justa causa de pessoa com deficiência em 22/03, sem substituta; fim de contrato por prazo determinado de 90 e de 91 dias | Bloqueia até a contratação de 05/04, salvo exceção do jurídico com motivo; 90 dias não aciona a regra, 91 aciona |
| 13 | No exemplo, efetivar um aprendiz com deficiência; gerar S-2200 e S-2205 | Sai da cota de aprendizes, em que passam a faltar 8 se a nova função demandar formação profissional; base PcD 502, cota 21, contam 21, saldo 0; eventos sem infoCota |
| 14 | Gestor sem perfil tenta abrir um laudo; cadastrar regra de aprendiz com vigência futura | Vê só os números e a tentativa fica registrada; o cálculo de hoje não muda |

**Recomendo reprovar o aceite** se qualquer um falhar. No teste 12, a contagem inclui o primeiro dia do contrato; confirme esse critério com o jurídico.

## Planilha, módulo da folha ou sob medida

**Planilha** pode bastar com um estabelecimento e pouca movimentação, desde que laudos fiquem fora dela. **Módulo da folha** merece a primeira avaliação nos demais casos: leve os testes 6, 7 e 12 à demonstração. **Sob medida** cabe quando há várias folhas ou quando falta ligar cálculo, bloqueio da dispensa e evidências.

Antes de migrar, trate os [erros da planilha](https://tornostudio.com/blog/importacao-planilhas-sistema-tratar-erros/). Se empregados com deficiência vão usar o sistema, inclua testes de [acessibilidade](https://tornostudio.com/blog/acessibilidade-software-sob-medida-aceite/).

## Perguntas frequentes

**Aprendiz com deficiência conta nas duas cotas?** Não. Conta só na de aprendizes, enquanto durar esse contrato.

**Não encontrar candidatos dispensa a cota?** Não conte com isso. As tentativas documentadas ajudam na defesa, mas a obrigação continua.

**Qual é a multa em 2027?** Não localizei a portaria com os valores de 2027. Por isso, não publico número. Confirme com o jurídico.

## O que não foi conferido

- A redação final do Estatuto do Aprendiz e o que aconteceu depois de 01/01/2027.
- O andamento do Tema 312 depois do artigo de outubro de 2026 citado acima.
- Como o MTE calcula a certidão desde o fim do infoCota.
- Alterações na IN 2/2021 posteriores à versão lida.

## Próximo passo

Refaça a conta do último mês fechado. Anote a base, cada exclusão e cada pessoa que preenche a cota, com motivo. Depois, compare com o que o sistema mostra. Leve as diferenças à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) para transformá-las em requisitos e testes.

*Fontes consultadas em 1º de janeiro de 2027 com ferramenta que extrai e resume, às vezes de cópia armazenada, sem leitura integral. Empresa, pessoas, datas e números do exemplo são fictícios. Este texto não é parecer jurídico.*
