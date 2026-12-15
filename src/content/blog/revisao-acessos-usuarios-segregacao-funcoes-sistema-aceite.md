---
content_id: torno-artigo-pt-20261215-revisao-acessos
intent_id: buyer-periodic-user-access-review-sod-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Revisão periódica de acessos (recertificação de acessos) e segregação de funções num sistema interno ou software sob medida, do lado da indústria ou empresa média ou grande (200 pessoas ou mais) que especifica, contrata ou aceita o sistema (TI e segurança da informação, controladoria, auditoria interna, compliance, financeiro, suprimentos e donos de processo): inventário de contas e perfis com quem concedeu e quando; quem revisa o quê (gestor da pessoa e dono do sistema ou do perfil); campanha com escopo, prazo, lembrete e escalonamento; decisão manter, revogar ou ajustar, com motivo; quem não responde; contas órfãs, genéricas ou compartilhadas, de serviço e de integração, e privilegiadas; conflitos de funções incompatíveis (cadastrar fornecedor e aprovar pagamento; criar e aprovar pedido); exceção com controle compensatório e validade; efeito real da revogação (sessões, tokens de API, tarefas agendadas, aprovações pendentes); evidência exportável para auditoria; permissões de quem conduz a campanha; trilha; exemplo fictício e critérios de aceite'
h1: 'Revisão de acessos e segregação de funções no sistema: campanha, revogação, evidência e o que testar antes de aceitar'
seo_title: 'Revisão de acessos e segregação de funções | Torno'
seo_description: 'Revisão de acessos num sistema interno: inventário, quem revisa, prazo, quem não responde, contas órfãs e de serviço, conflitos de funções e evidência.'
summary: 'Roteiro para TI e segurança da informação, controladoria, auditoria interna, compliance, financeiro, suprimentos e donos de processo de indústrias e empresas médias e grandes que revisam acessos numa planilha exportada do sistema e vão especificar, contratar ou aceitar a revisão periódica de acessos (recertificação) num sistema interno ou sob medida: inventário de contas e perfis com quem concedeu e quando; tipos de conta (pessoais, genéricas, de serviço e integração, administradores, órfãs); quem revisa o quê; campanha com prazo, lembrete e escalonamento; manter, revogar ou ajustar com motivo; o que acontece com quem não responde; segregação de funções como regra de pares de perfis incompatíveis e como regra no momento da ação; exceção com controle compensatório e validade; o que a revogação precisa desligar (sessões, tokens de API, tarefas agendadas, aprovações pendentes); evidência exportável; permissões de quem conduz a campanha; trilha; quem decide cada regra; e critérios de aceite com um exemplo fictício de dezembro de 2026 conferido em Python. Referências: NIST SP 800-53 Rev. 5 (AC-2, AC-5, AC-6), CIS Controls v8.1 (controles 5 e 6), LGPD (arts. 6º e 46) e o modelo de política de gestão de identidades do PPSI 2.0, com documentação de um fornecedor de identidade como exemplo de modelagem. Sem parecer jurídico, sem recomendar software nem fornecedor.'
primary_question: 'O que uma indústria ou empresa média ou grande precisa especificar e testar num sistema interno ou sob medida para que a revisão periódica de acessos parta de um inventário completo de contas e perfis com quem concedeu e quando, seja feita pela pessoa certa (gestor ou dono do perfil) dentro de um prazo com lembrete e escalonamento, registre manter, revogar ou ajustar com motivo, trate quem não responde e as contas órfãs, genéricas, de serviço e privilegiadas, encontre e resolva conflitos de funções incompatíveis ou os aceite como exceção com controle compensatório e validade, desligue de fato o que foi revogado (sessões, tokens, tarefas agendadas e aprovações pendentes) e gere evidência exportável de quem revisou o quê, quando e com que resultado, antes de aceitar o sistema?'
proposed_path: /blog/revisao-acessos-usuarios-segregacao-funcoes-sistema-aceite/
canonical_url: https://tornostudio.com/blog/revisao-acessos-usuarios-segregacao-funcoes-sistema-aceite/
url_owner: 'Torno; destino editorial proposto, ainda não publicado.'
audience: 'TI e segurança da informação, controladoria, auditoria interna, compliance, financeiro, suprimentos e donos de processo de indústrias e empresas médias e grandes (200 pessoas ou mais) que especificam, contratam ou aceitam um sistema interno ou sob medida (ou um módulo de ERP adaptado) e precisam revisar periodicamente quem tem acesso a quê, com segregação de funções.'
buyer_stage: 'Especificação, contratação e aceite, ao trocar a planilha de revisão de acessos exportada do sistema por uma campanha dentro dele, ao preparar uma auditoria interna ou externa, ao migrar perfis de um sistema antigo, ao integrar o sistema ao login corporativo, ou depois de descobrir uma conta de ex-funcionário ou de ex-fornecedor ainda ativa, ou alguém que criava e aprovava o próprio pedido.'
scope: 'Revisão periódica de acessos (recertificação) dentro de um sistema interno ou sob medida; inventário de contas e atribuições de perfil com origem, concessor, data e motivo; tipos de conta (pessoal, genérica ou compartilhada, serviço e integração, administrador, órfã) e dormente; papéis de revisor (gestor da pessoa, dono do perfil, dono do sistema) e revisor substituto; campanha com escopo, prazo, lembrete e escalonamento; decisão manter, revogar ou ajustar, com motivo; regra para quem não responde; segregação de funções como pares de perfis incompatíveis e como regra no momento da ação; exceção com controle compensatório, dono e validade; efeito da revogação em sessões, tokens de API, tarefas agendadas e aprovações pendentes; evidência exportável; permissões de quem conduz a campanha; trilha; quem decide cada regra; critérios de aceite com dados fictícios; NIST SP 800-53 Rev. 5 (AC-2, AC-5, AC-6, lidos em publicações do NIST e na reprodução do FedRAMP), glossário do NIST, CIS Controls v8.1 (controles 5 e 6), LGPD (art. 6º, VII e X, e art. 46), modelo de política do PPSI 2.0 e documentação de um fornecedor de identidade como exemplo de modelagem.'
not_scope: 'Parecer jurídico, regulatório ou de auditoria, inclusive se a empresa está sujeita a SOX, a ISO/IEC 27001 ou a outra norma, que periodicidade ela é obrigada a seguir e se uma evidência basta para um auditor; texto do Anexo A da ISO/IEC 27001:2022, que é paga e não foi lida; definição dos perfis e da matriz de permissões (coberta em outro artigo); login único, provisionamento e desligamento pelo provedor de identidade, autenticação de dois fatores e recuperação de senha; conteúdo de um registro de auditoria, regras gerais de aprovação, substituto do aprovador e exportação de dados em detalhe (cobertos em outros artigos); gestão de acesso privilegiado com cofre de senhas e gravação de sessão; política de RH de admissão e desligamento; pedido do titular na LGPD; escolha, recomendação ou comparação de ferramenta de governança de identidade, ERP ou fornecedor (a documentação de um fornecedor aparece só como exemplo de modelagem); preço de sistema; qualquer resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-15T11:40:00Z'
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
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Define perfis, ações, escopo e a matriz de permissões; aqui a revisão periódica de quem recebeu esses perfis, sem redefinir a matriz.
  - path: https://tornostudio.com/blog/login-unico-sso-sistema-interno-aceite/
    reason: Trata login único, provisionamento e desligamento pelo provedor de identidade, e a sessão que continua aberta; aqui a revisão das permissões dentro do sistema, que o login único não faz sozinho.
  - path: https://tornostudio.com/blog/autenticacao-dois-fatores-sistema-requisitos-aceite/
    reason: Trata o segundo fator; aqui só a fronteira, para contas administradoras.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo de um registro de auditoria; aqui os eventos da campanha, da concessão e da revogação.
  - path: https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/
    reason: Trata as regras gerais de aprovação; aqui a segregação de funções no momento da ação (quem criou não aprova o mesmo registro).
  - path: https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/
    reason: Trata o substituto do aprovador ausente; aqui o revisor ausente e as aprovações pendentes de quem teve o acesso revogado.
  - path: https://tornostudio.com/blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/
    reason: Trata a segregação entre cadastro de dados bancários, montagem, aprovação e envio do lote; aqui a revisão periódica que confere se essa segregação continua valendo para as contas reais.
  - path: https://tornostudio.com/blog/controle-orcamentario-orcado-realizado-centro-custo-sistema-aceite/
    reason: Cita a segregação de funções entre as atividades de controle (COSO); aqui a revisão das contas que a sustentam.
  - path: https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/
    reason: Trata requisição, cotação e pedido de compra; aqui o conflito entre criar e aprovar pedido.
  - path: https://tornostudio.com/blog/exportacao-dados-sistema-aceite/
    reason: Trata o contrato de campos e a conferência de uma exportação; aqui a exportação da evidência da campanha.
  - path: https://tornostudio.com/blog/agente-ia-erp-permissoes-acoes/
    reason: Trata as ações que um agente de IA pode executar no ERP; aqui a conta do agente como conta de integração que também entra na revisão.
  - path: https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/
    reason: Trata o pedido do titular na LGPD; aqui só a fronteira, porque a evidência da campanha também contém dados pessoais.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios de aceite verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a planilha de revisão de acessos em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'A página oficial da NIST SP 800-53 Rev. 5, "Security and Privacy Controls for Information Systems and Organizations", informa publicação em setembro de 2020, com atualizações até 10/12/2020, e menciona a versão 5.2.0 do catálogo de controles, de 27/08/2025.'
    reference: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
    entity: 'National Institute of Standards and Technology (NIST), Computer Security Resource Center'
    source_date: '2020-12-10'
    checked_at: '2026-12-15T11:30:00Z'
    limit: 'Lida por ferramenta a partir de cópia armazenada de 14/12/2026. O PDF principal (nvlpubs.nist.gov) foi lido só até o início do capítulo 2: a ferramenta trunca o arquivo antes dos controles AC, e o download direto foi bloqueado pela rede. Norma de referência do governo federal dos EUA; não obriga empresa privada brasileira.'
  - classification: FATO
    claim: 'No PDF derivado do OSCAL publicado pelo NIST (cabeçalho "NIST SP 800-53 Revision 5.1"), o controle AC-2 (Account Management) manda notificar os gestores de contas, em prazos definidos pela organização, quando contas deixam de ser necessárias, quando usuários são desligados ou transferidos e quando muda a necessidade de conhecer (item h); "Review accounts for compliance with account management requirements [Assignment: organization-defined frequency]" (item j); estabelecer processo para trocar autenticadores de contas compartilhadas ou de grupo quando alguém sai do grupo (item k); e alinhar a gestão de contas aos processos de desligamento e transferência de pessoal (item l). O AC-2(3) manda desabilitar contas, em prazo definido, quando expiraram, "Are no longer associated with a user or individual", violam a política ou ficaram inativas por período definido. O AC-2(7) manda administrar contas privilegiadas por esquema de papéis ou atributos, monitorar atribuições e mudanças e "Revoke access when privileged role or attribute assignments are no longer appropriate".'
    reference: https://csrc.nist.gov/CSRC/media/Projects/risk-management/800-53%20Downloads/800-53r5/SP_800-53_v5_1-derived-OSCAL.pdf
    entity: 'NIST, SP 800-53 Rev. 5.1, PDF derivado de dados OSCAL, csrc.nist.gov'
    source_date: null
    checked_at: '2026-12-15T11:30:00Z'
    limit: 'Lido por ferramenta que devolve paráfrase e trechos curtos, a partir de cópia armazenada de 14/12/2026; a ferramenta lê só os primeiros 120 mil caracteres, até o AC-3(14), e por isso o AC-5 e o AC-6 não foram lidos neste arquivo. Sem data visível no texto lido (SEM DADO). O "organization-defined" significa que a frequência e os prazos são escolha de cada organização.'
  - classification: FATO
    claim: 'A página de controles da família Access Control do FedRAMP (Consolidated Rules for 2026), que declara usar o catálogo OSCAL oficial da NIST SP 800-53 Rev. 5 (versão 5.2.0) e indica catálogo modificado em 11/05/2026, reproduz o AC-5 (Separation of Duties): "Identify and document [Assignment: organization-defined duties of individuals]; and" "Define system access authorizations to support separation of duties."; o AC-6(5): "Restrict privileged accounts on the system to [Assignment: organization-defined personnel or roles]."; e o AC-6(7) (Review of User Privileges), que manda revisar, em frequência definida, os privilégios de papéis e classes de usuários definidos e "Reassign or remove privileges, if necessary, to correctly reflect organizational mission and business needs."'
    reference: https://fedramp.gov/2026/reference/controls/access-control/
    entity: 'FedRAMP (GSA, governo dos EUA), "Access Control", reprodução do catálogo NIST SP 800-53 Rev. 5'
    source_date: '2026-05-11'
    checked_at: '2026-12-15T11:30:00Z'
    limit: 'Reprodução do texto do NIST por outro órgão do governo dos EUA, não a página do NIST; lida por ferramenta que devolve paráfrase e trechos curtos, até 100 mil dos 120 mil caracteres. A página não traz a discussão do AC-5. O texto do AC-6(7), item a, veio em paráfrase.'
  - classification: FATO
    claim: 'O glossário do NIST define separação de funções como o princípio de que nenhum usuário deve receber privilégios suficientes para usar o sistema de forma indevida sozinho; diz que pode ser aplicada de forma estática ou dinâmica ("by enforcing the control at access time"), e dá como exemplo de separação dinâmica a regra de duas pessoas, em que o segundo usuário pode ser qualquer usuário autorizado diferente do primeiro.'
    reference: https://csrc.nist.gov/glossary/term/separation_of_duty
    entity: 'NIST, CSRC Glossary, "separation of duty", fonte NIST SP 800-192'
    source_date: null
    checked_at: '2026-12-15T11:30:00Z'
    limit: 'Lido por ferramenta a partir de cópia armazenada de 15/12/2026. Página sem data visível (SEM DADO).'
  - classification: FATO
    claim: 'A especificação de avaliação dos CIS Controls v8.1, controle 5 (Account Management), diz no safeguard 5.1 "Validate that all active accounts are authorized, on a recurring schedule at a minimum quarterly, or more frequently."; no 5.3, "Delete or disable any dormant accounts after a period of 45 days of inactivity, where supported."; no 5.4, "Restrict administrator privileges to dedicated administrator accounts on enterprise assets."; e no 5.5 pede inventário de contas de serviço revisado "on a recurring schedule at a minimum quarterly, or more frequently". No controle 6 (Access Control Management), o 6.1 pede processo documentado de concessão de acesso, o 6.2 processo de revogação, com a observação "Disabling accounts, instead of deleting accounts, may be necessary to preserve audit trails.", e o 6.8 pede definir e manter controle de acesso por papéis, com revisões de controle de acesso que validem que todos os privilégios estão autorizados "on a recurring schedule at a minimum annually, or more frequently".'
    reference: https://cas.docs.cisecurity.org/en/latest/source/Controls5/
    entity: 'Center for Internet Security (CIS), "CIS Controls Assessment Specification for Controls v8.1", controles 5 e 6 (https://cas.docs.cisecurity.org/en/latest/source/Controls6/)'
    source_date: null
    checked_at: '2026-12-15T11:30:00Z'
    limit: 'Lidas por ferramenta a partir de cópias armazenadas de 14 e 15/12/2026; páginas sem data visível (SEM DADO). Referência de boas práticas, não obrigação legal. A versão v8 da mesma especificação (cas8.docs.cisecurity.org) traz os mesmos números para 5.1 e 5.3.'
  - classification: FATO
    claim: 'A página da ISO sobre a ISO/IEC 27001:2022 informa edição 3, publicada em 25/10/2022, com uma emenda (Amd 1:2024, "Climate action changes"); a norma é vendida (PDF a 155 francos suíços) e a página não mostra os títulos dos controles do Anexo A.'
    reference: https://www.iso.org/standard/27001
    entity: 'International Organization for Standardization (ISO), página da ISO/IEC 27001:2022'
    source_date: '2022-10-25'
    checked_at: '2026-12-15T11:30:00Z'
    limit: 'Lida por ferramenta a partir de cópia armazenada de 15/12/2026. O texto da norma e do Anexo A não foi lido; o artigo não cita controle, número nem texto do Anexo A.'
  - classification: FATO
    claim: 'A LGPD (Lei nº 13.709/2018) traz entre os princípios a segurança, "utilização de medidas técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados" (art. 6º, VII), e a responsabilização e prestação de contas, "demonstração, pelo agente, da adoção de medidas eficazes e capazes de comprovar a observância e o cumprimento das normas" (art. 6º, X); e diz que "Os agentes de tratamento devem adotar medidas de segurança, técnicas e administrativas aptas a proteger os dados pessoais" de acessos não autorizados e de situações acidentais ou ilícitas (art. 46, caput).'
    reference: https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/Lei/L13709.htm
    entity: 'Presidência da República, Planalto, Lei nº 13.709/2018, texto com alterações'
    source_date: null
    checked_at: '2026-12-15T11:30:00Z'
    limit: 'Lido por ferramenta que devolve paráfrase e trechos curtos; texto com anotações de alterações; data da última alteração não conferida (SEM DADO). A lei não fala em revisão periódica de acessos nem em segregação de funções; a ligação é leitura minha, não parecer jurídico.'
  - classification: FATO
    claim: 'O modelo de Política de Gestão de Identidades e de Controle de Acesso do PPSI 2.0, da Secretaria de Governo Digital do Ministério da Gestão e da Inovação em Serviços Públicos (versão 1.0, Brasília, 24 de agosto de 2026), lista a segregação de funções entre os princípios (art. 4º, II); pede inventário atualizado das contas de acesso gerenciadas e revisões periódicas de sua adequação (art. 9); e diz que os direitos de acesso concedidos devem ser revisados periodicamente e sempre que houver mudança de função, movimentação ou desligamento (art. 23). Não fixa prazo em dias para a revisão nem para contas inativas.'
    reference: https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos/modelo-de-politica-de-gestao-de-identidades-de-controle-de-acesso-v1-0-240826.pdf
    entity: 'Secretaria de Governo Digital, MGI, Programa de Privacidade e Segurança da Informação (PPSI 2.0)'
    source_date: '2026-08-24'
    checked_at: '2026-12-15T11:30:00Z'
    limit: 'Lido por ferramenta a partir de cópia armazenada de 20/11/2026; arts. 9 e 23 lidos em paráfrase. Modelo para órgãos e entidades da administração pública federal, a adaptar por cada órgão; não obriga empresa privada e aparece aqui como referência pública de prática.'
  - classification: FATO
    claim: 'Na documentação de um fornecedor de identidade, a revisão de acesso pode ter como revisores donos de grupo, usuários ou grupos escolhidos, a própria pessoa ou os gestores dos usuários, com revisores substitutos quando o usuário não tem gestor no diretório ou o grupo não tem dono; tem duração em dias e recorrência (semanal, mensal, trimestral ou anual); pode exigir justificativa para aprovar ou negar; envia lembretes na metade da revisão; oferece, para quem não responde, as opções nenhuma mudança, remover acesso, aprovar acesso ou seguir a recomendação do sistema; recomenda negar o acesso de quem não entrou nos últimos 30 dias; e pode aplicar automaticamente a remoção de quem foi negado ao fim da revisão, ou exigir aplicação manual.'
    reference: https://learn.microsoft.com/entra/id-governance/create-access-review
    entity: 'Microsoft Learn, "Create an access review of groups and applications in Microsoft Entra ID" e "What are access reviews?" (https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview), ambas atualizadas em 12/03/2026'
    source_date: '2026-03-12'
    checked_at: '2026-12-15T11:30:00Z'
    limit: 'Documentação de fornecedor, lida por ferramenta a partir de cópias armazenadas de 11 e 12/12/2026. Citada só como exemplo de como uma regra de revisão pode ser modelada; não é recomendação do produto nem padrão de mercado. Algumas opções dependem de licença, segundo a própria página. A página de criação tem metadado de atualização 2026-12-08 divergente da data visível (12/03/2026); vale a visível. As frequências de recorrência (semanal, mensal, trimestral, anual) estão no texto da visão geral; na página de criação aparecem só em imagem.'
  - classification: HIPÓTESE
    claim: 'A Exemplo Fundição e Usinagem Ltda., o sistema interno de compras e pagamentos, as pessoas Patrícia L., Rogério A., Fernanda S., Otávio M. e Cláudio N., os perfis P1 a P8, as regras de incompatibilidade, a campanha de dezembro de 2026 e todos os números são modelo editorial, não empresa, pessoa, sistema ou campanha reais.'
    reference: 'Modelo editorial deste artigo; conferido em Python em 15/12/2026: dias da semana (seg 30/11/2026, ter 01/12, qua 02/12, sex 04/12, sáb 05/12, dom 06/12, seg 07/12, ter 08/12, qui 10/12, sex 11/12, sáb 12/12, dom 13/12, seg 14/12, ter 15/12, qua 30/06/2027, qui 01/07/2027); lembrete em 08/12 = dois dias úteis antes do prazo de 10/12; escalonamento de dois dias úteis = sex 11/12 e seg 14/12; inventário 368 pessoais + 6 genéricas + 9 de serviço e integração + 11 administradoras + 18 órfãs = 412; não pessoais 6 + 9 + 11 + 18 = 44; pessoais 301 manter + 38 ajustar + 17 revogar + 12 sem resposta no prazo = 368; escalonamento 6 manter + 3 revogar = 9, restam 3 suspensas; resultado por tipo: pessoais 307/38/20/3, genéricas 1/1/4/0, serviço 6/2/1/0, administradores 4/2/5/0, órfãs 0/2/16/0; totais manter 318, ajustar 45, revogar 46, suspensas 3, soma 412; conflitos 5 + 2 + 3 + 1 + 1 + 1 + 1 = 14, dos quais 11 resolvidos por ajuste e 3 aceitos como exceção; 13 pares incompatíveis (6 entre perfis de negócio e 7 do P8 com cada perfil de negócio); revisores 49 + 2 + 1 = 52.'
    entity: Torno
    limit: 'Periodicidade, prazos, regra de suspensão, pares incompatíveis, exceções e controles compensatórios são escolhas do exemplo, não orientação jurídica, de auditoria ou de segurança nem comportamento padrão de software.'
---

*Leitura estimada: 24 minutos.*

**Um sistema que faz revisão de acessos precisa garantir cinco coisas: partir de um inventário completo de contas e perfis, com quem concedeu cada perfil e quando; mandar cada conta a quem sabe responder (gestor da pessoa, dono do perfil ou dono do sistema), com prazo, lembrete e escalonamento; registrar manter, revogar ou ajustar com motivo, com regra escrita para quem não responde; aceitar conflitos de segregação de funções só como exceção com controle compensatório, dono e validade; e desligar de verdade o que foi revogado (sessões abertas, tokens de API, tarefas agendadas, aprovações pendentes), com evidência exportável de quem revisou o quê, quando e com que resultado. Antes de aceitar, rode uma campanha inteira no ambiente de teste com uma cópia do inventário real, incluindo um revisor que não responde, uma conta órfã, uma conta de integração com token ativo e uma pessoa que cria e aprova o próprio pedido.**

**Este artigo não é parecer jurídico nem de auditoria e não recomenda ferramenta de governança de identidade, ERP nem fornecedor.** A que norma a empresa está sujeita, que periodicidade seguir e se uma evidência basta para o auditor são decisões dela com o jurídico, a auditoria e a segurança da informação; aqui está o que o sistema precisa fazer para que essas decisões valham para todas as contas e deixem rastro. A empresa, as pessoas e os números do exemplo são inventados.

## O que a planilha de revisão faz e o sistema precisa fazer melhor

Um formato comum: uma vez por ano, a TI exporta usuários e perfis para uma planilha, separa por departamento e manda aos gestores pedindo "confirme quem ainda precisa". Uns respondem "ok", alguns riscam nomes, outros não respondem. A TI remove o riscado quando dá tempo, e a planilha vai para a auditoria.

Funciona até alguém perguntar:

- A lista do gestor tinha todas as contas ou só as com departamento? De quem é a conta "compras.filial"?
- O gestor marcou "manter" para alguém que cadastra fornecedor e aprova pagamento. Alguém viu?
- O consultor que saiu em agosto teve a conta removida. E o token de API que ele gerou?
- Quem não respondeu foi cobrado? O que aconteceu com as contas da equipe dele?

O sistema precisa responder com registro, não com a caixa de e-mail de quem conduziu.

### Norma, prática pública, documentação de fornecedor, interpretação e recomendação

- **Norma e referência técnica.** NIST SP 800-53 Rev. 5 (AC-2, AC-5 e AC-6) e CIS Controls v8.1 (controles 5 e 6), referências de boas práticas, não lei brasileira; a LGPD (arts. 6º e 46), lida no Planalto. A lista completa, com o que não consegui ler, está no fim.
- **Prática pública.** O modelo de política de gestão de identidades do PPSI 2.0, do governo federal, escrito para órgãos públicos.
- **Documentação de fornecedor.** Páginas de um fornecedor de identidade, citadas como exemplo de modelagem, sem recomendação.
- **Interpretação e recomendação.** "Na minha leitura" é interpretação; "recomendação da Torno" e "o sistema precisa" são sugestão de modelagem, não norma nem padrão de mercado.

A ISO/IEC 27001:2022 aparece muito nessas conversas. A [página da ISO](https://www.iso.org/standard/27001) mostra a terceira edição, de outubro de 2022, com uma emenda de 2024; a norma é vendida e eu não li o Anexo A, por isso não cito controle dela.

## Onde este artigo termina e começam os outros

Aqui o assunto é **a revisão periódica de quem tem acesso a quê, dentro do sistema**, e a segregação de funções que ela confere. Os vizinhos:

- **Quais perfis existem e o que cada um pode fazer**: [permissões de acesso](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/). A revisão parte dessa matriz; não a redesenha.
- **Quem entra e como sai pelo login corporativo**: [login único (SSO)](https://tornostudio.com/blog/login-unico-sso-sistema-interno-aceite/), que decide quem entra, mas não se quem continua na empresa ainda precisa de cada perfil; o segundo fator, em [autenticação de dois fatores](https://tornostudio.com/blog/autenticacao-dois-fatores-sistema-requisitos-aceite/).
- **Aprovação**: [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/) e [substituto do aprovador](https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/).
- **Segregação dentro de um processo**: [pagamento a fornecedores](https://tornostudio.com/blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/), [requisição, cotação e pedido](https://tornostudio.com/blog/requisicao-cotacao-pedido-compra-sistema-aceite/) e [controle orçamentário](https://tornostudio.com/blog/controle-orcamentario-orcado-realizado-centro-custo-sistema-aceite/).
- **Registro e arquivo**: [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/) e [exportação de dados](https://tornostudio.com/blog/exportacao-dados-sistema-aceite/).

Ficam fora: ferramenta de governança de identidade, cofre de senhas, política de RH e a pergunta "minha empresa é obrigada a isso?".

## Revisão de acessos, recertificação e segregação de funções

**Revisão de acessos** (ou **recertificação de acessos**, ou revisão periódica de usuários e perfis) é a confirmação periódica, por quem tem autoridade, de que cada conta ainda deve existir e cada perfil atribuído a ela ainda é necessário, com decisão registrada: manter, revogar ou ajustar.

O [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) trata disso em mais de um controle. No [AC-2 (Account Management)](https://csrc.nist.gov/CSRC/media/Projects/risk-management/800-53%20Downloads/800-53r5/SP_800-53_v5_1-derived-OSCAL.pdf), o item j pede "Review accounts for compliance with account management requirements" numa frequência definida pela organização; o item h pede avisar os gestores de contas quando uma conta deixa de ser necessária, quando a pessoa é desligada ou transferida e quando muda o uso do sistema ou o que ela precisa conhecer; o item l, alinhar a gestão de contas ao desligamento e à transferência de pessoal. No AC-6(7), reproduzido pelo [FedRAMP a partir do catálogo do NIST](https://fedramp.gov/2026/reference/controls/access-control/), a revisão é dos privilégios de papéis e classes de usuários, para "Reassign or remove privileges, if necessary".

**Segregação de funções** é não deixar uma só pessoa fazer as etapas que deveriam conferir umas às outras. O [glossário do NIST](https://csrc.nist.gov/glossary/term/separation_of_duty) define como o princípio de que nenhum usuário deve ter privilégios suficientes para usar o sistema de forma indevida sozinho, e distingue duas formas: **estática**, quando a regra impede a combinação de perfis, e **dinâmica**, aplicada "at access time", como a regra de duas pessoas em que o segundo usuário precisa ser diferente do primeiro. O AC-5, na reprodução do FedRAMP, pede identificar e documentar as funções e "Define system access authorizations to support separation of duties."

Na minha leitura, as duas pedem coisas diferentes do sistema, e a revisão periódica só enxerga a primeira:

- **Estática**: "ninguém tem ao mesmo tempo o perfil de cadastrar fornecedor e o de aprovar pagamento". Regra sobre atribuições, que a revisão confere.
- **Dinâmica**: "quem criou este pedido não aprova este pedido". Regra no momento da ação, que vale mesmo para quem tem os dois perfis; fica no [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/), não na campanha.

Com só a dinâmica, pessoas acumulam perfis incompatíveis por anos sem ninguém ver; com só a estática, trava a filial pequena onde duas pessoas fazem tudo. As duas precisam estar especificadas.

A LGPD não fala em revisão de acessos, mas pede [medidas técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/Lei/L13709.htm) (art. 6º, VII, e art. 46) e a demonstração da adoção de medidas eficazes (art. 6º, X). Na minha leitura, uma revisão com evidência é uma forma de fazer essa demonstração; se basta é pergunta para o jurídico e o encarregado.

## O inventário: cada conta, cada perfil, quem concedeu e quando

A revisão é tão boa quanto a lista revisada. A planilha é um retrato com o filtro que alguém escolheu: só contas ativas, só as que têm departamento, só um módulo.

No [CIS Controls v8.1](https://cas.docs.cisecurity.org/en/latest/source/Controls5/), o safeguard 5.1 pede inventário de todas as contas e "Validate that all active accounts are authorized, on a recurring schedule at a minimum quarterly, or more frequently." O [modelo de política do PPSI 2.0](https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos/modelo-de-politica-de-gestao-de-identidades-de-controle-de-acesso-v1-0-240826.pdf), pede inventário atualizado das contas e revisões periódicas de sua adequação (art. 9).

Recomendação da Torno:

- **A unidade da revisão é a atribuição, não a conta**: "esta conta tem este perfil, neste escopo". Quem quer tirar um perfil não pode ser obrigado a manter ou revogar tudo.
- **Cada atribuição tem origem**: quem concedeu, quando, por qual pedido e com que motivo. Perfil migrado sem registro aparece como "origem desconhecida" e só é mantido com decisão explícita.
- **Cada conta tem tipo e dono**: pessoal (ligada ao cadastro do RH e ao gestor), genérica, de serviço, de integração, administradora. Conta sem dono é marcada como órfã, e não some do relatório.
- **Último uso visível.** O CIS (5.3) pede desativar ou excluir contas dormentes "after a period of 45 days of inactivity, where supported"; o prazo é da empresa, mas o revisor precisa ver o dado.
- **O inventário da campanha é congelado** numa fotografia datada; o que foi concedido depois entra na próxima revisão.
- **O inventário inclui o que não aparece na tela de usuários**: tokens de API, chaves de integração, contas de tarefas agendadas e de robôs.

## Que contas entram: pessoais, genéricas, de serviço, administradoras e órfãs

Cada tipo de conta tem uma pergunta e um revisor diferentes.

| Tipo | A pergunta da revisão | Quem responde | Sinal de problema |
|---|---|---|---|
| Pessoal | A pessoa ainda precisa de cada perfil, no escopo atual? | Gestor; dono do perfil, se sensível | Pessoa transferida, afastada ou desligada; perfil sem uso ou incompatível |
| Genérica ou compartilhada | Por que esta conta existe e quem responde pelo que ela fez? | Dono do sistema | Mais de uma pessoa usa a mesma senha; nenhuma ação pode ser atribuída a alguém |
| Serviço e integração | Que sistema a usa, com que escopo, e quem são os donos técnico e de negócio? | Dono do sistema, com a TI | Integração desativada com credencial ativa; administrador numa integração que só lê |
| Administradora | Quem administra, por quê, e precisa ser conta separada da conta do dia a dia? | Dono do sistema, nunca o próprio administrador | Administrador que também aprova pagamentos; contas de ex-fornecedores de software |
| Órfã | De quem era e pode ser revogada? | Dono do sistema, com o RH | Conta de desligado; conta sem vínculo com nenhum cadastro |

No NIST, o AC-2 pede trocar as credenciais de contas compartilhadas quando alguém sai do grupo (item k); o AC-2(3), desabilitar contas que "Are no longer associated with a user or individual"; o AC-2(7), revogar atribuições privilegiadas que deixaram de ser apropriadas; o AC-6(5), restringir contas privilegiadas a pessoas ou papéis definidos. O CIS pede revisar as contas de serviço ao menos a cada trimestre (5.5) e administrar em contas dedicadas (5.4).

Recomendação da Torno:

- **Conta genérica é exceção com prazo.** Se precisa existir (um terminal de consulta no chão de fábrica, por exemplo): dono nomeado, só leitura, origem restrita, validade e troca da senha quando alguém sai do grupo.
- **Conta de integração tem dois donos**: o técnico, que sabe onde está a credencial, e o de negócio, que responde pelo que a integração faz. A conta de um [agente de IA conectado ao ERP](https://tornostudio.com/blog/agente-ia-erp-permissoes-acoes/) é conta de integração e entra na mesma revisão.
- **Administrador não revisa a si mesmo.** A lista de administradores vai ao dono do sistema, de fora da TI.
- **Conta órfã não espera a campanha.** Se a empresa escolher essa regra, o sistema a bloqueia assim que for encontrada; a campanha garante que nenhuma escape.

## Quem revisa o quê

O gestor sabe se a pessoa ainda está na função, mas não o que o perfil "Aprovador nível 2 - FIN" permite; o dono do perfil sabe o que ele faz, mas não se a pessoa mudou de área. Uma camada só falha num dos lados.

Na documentação de um fornecedor de identidade, a [criação de uma revisão de acesso](https://learn.microsoft.com/entra/id-governance/create-access-review) aceita como revisores donos de grupo, pessoas escolhidas, a própria pessoa ou os gestores, com revisores substitutos para quem não tem gestor no diretório: exemplo de que "quem revisa" é configuração com regra, não recomendação do produto.

Recomendação da Torno:

- **Gestor revisa a pessoa; dono do perfil revisa o perfil sensível** (que move dinheiro, altera cadastro de fornecedor ou administra o sistema), numa segunda etapa.
- **O gestor vem do cadastro do RH ou do diretório**, não de uma planilha; sem gestor válido, a linha vai ao revisor substituto da campanha.
- **Ninguém revisa o próprio acesso**: a linha vai ao substituto.
- **O revisor vê o que precisa para decidir**: cargo e área atuais, perfil em linguagem de negócio, escopo, quem concedeu e quando, último uso e conflitos. Uma tela com só "jsilva, FIN_APR_N2" vira "manter" automático.
- **Revisor ausente tem substituto**, definido antes, com registro de que foi o substituto quem decidiu, como no [substituto do aprovador](https://tornostudio.com/blog/substituto-aprovador-ausencia-sistema-aceite/).

## A campanha: escopo, prazo, lembrete e escalonamento

Uma campanha é a revisão como evento com começo e fim: o quê, por quem, até quando e o que acontece quando o prazo passa. Quanto à frequência, as referências deixam para a organização ou dão um mínimo. O NIST usa "organization-defined frequency" no AC-2 e no AC-6(7). O CIS pede validar contas ativas e contas de serviço ao menos a cada trimestre (5.1 e 5.5) e, no [controle de acesso por papéis (6.8)](https://cas.docs.cisecurity.org/en/latest/source/Controls6/), revisões que confirmem que todos os privilégios estão autorizados ao menos uma vez por ano. O modelo do PPSI pede revisão periódica e sempre que houver mudança de função, movimentação ou desligamento (art. 23), sem fixar prazo. Na [visão geral do fornecedor citado](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview), a recorrência vai de semanal a anual. Na minha leitura, o sistema precisa aceitar periodicidades diferentes por grupo de contas (administradores e perfis sensíveis com mais frequência) e revisões disparadas por evento, como uma transferência.

Recomendação da Torno:

- **Campanha tem cadastro**: escopo, data da fotografia, revisores por tipo de linha, prazo de cada etapa (o escalonamento tem prazo próprio), regra para quem não responde e quem conduz.
- **Lembrete automático, com dia escrito.** No fornecedor citado, ele sai na metade da revisão; o que importa é não depender de alguém lembrar.
- **Escalonamento escrito.** Passado o prazo, a linha vai ao gestor do gestor ou ao dono do sistema, e o atraso fica no nome do revisor original.
- **Painel de andamento** por revisor e área: decididas, pendentes, vencidas.

![Gráfico de Gantt com o selo exemplo fictício, intitulado A campanha de revisão, dia a dia, com o subtítulo 30/11 a 15/12/2026, 412 contas, 52 revisores. Eixo horizontal com os dias de 30 de novembro a 15 de dezembro de 2026, com os fins de semana de 5 e 6 e de 12 e 13 de dezembro sombreados em cinza. Nove linhas. Inventário congelado, 412 contas: losango preto em 30/11. Dono do sistema e TI, 44 contas não pessoais: barra azul de 01 a 04/12, com losango vermelho em 02/12. Gestores, 368 contas pessoais: barra azul de 01 a 10/12. Donos de perfil, 47 contas sensíveis: barra azul de 02 a 11/12. Lembrete, 19 revisores, 74 contas: losango laranja em 08/12. Prazo, 12 contas sem resposta: losango vermelho em 10/12. Escalonado ao gestor do gestor, 9 decididas: barra laranja de 11 a 14/12. 3 contas suspensas por falta de resposta: losango vermelho em 14/12. Decisões aplicadas, efeito conferido, evidência: barra verde em 15/12. Legenda: azul revisão, laranja cobrança, verde aplicação; losango é marco do dia e faixa cinza é fim de semana. Notas: em 02/12, órfãs e administradores de ex-fornecedores revogados no dia da decisão; resumo de efeito em 15/12: 7 sessões encerradas, 2 tokens de API revogados, 1 tarefa agendada desligada e 4 aprovações pendentes redirecionadas. Rodapé: empresa, pessoas, datas e números inventados; prazos e regra de suspensão são escolhas do exemplo.](./torno-acessos-campanha-gantt.svg)

*Exemplo fictício: empresa, pessoas, datas e números inventados; prazos, lembrete e regra de suspensão são escolhas do exemplo, não exigência de norma. Ilustração original Torno, 2026.*

## Manter, revogar ou ajustar, com motivo

Na planilha, a decisão é "ok" ou um risco no nome. O sistema precisa de três decisões e de um motivo que outra pessoa entenda depois.

Recomendação da Torno:

- **Três decisões, por atribuição.** Manter; revogar (a conta ou o perfil sai); ajustar (o perfil muda de escopo ou é trocado por um menor, como de "editar" para "consultar" ou de "todas as filiais" para "filial 2").
- **Motivo obrigatório para revogar e ajustar, e para manter quando há alerta** (perfil sem uso, de origem desconhecida ou em conflito). O fornecedor citado permite exigir justificativa para aprovar ou negar; exigir só nos alertas evita 300 "ok" escritos.
- **Código de motivo mais texto livre** ("mudou de área", "não usa", "conflito de funções"): o código permite relatório; o texto explica o caso.
- **Decisão em lote, com limite**: linhas com alerta, uma a uma.
- **Depois que a etapa fecha, correção é nova solicitação de acesso**, não edição silenciosa da campanha.
- **Revogar é desativar, não apagar.** O CIS observa, no safeguard 6.2, que "Disabling accounts, instead of deleting accounts, may be necessary to preserve audit trails."

## Quem não responde

Na planilha, o gestor que não devolveu o e-mail deixou todas as contas da equipe como estavam. Na [documentação do fornecedor citado](https://learn.microsoft.com/entra/id-governance/create-access-review), a opção "If reviewers don't respond" tem quatro escolhas: não mudar nada, remover o acesso, aprovar o acesso ou seguir a recomendação do sistema (entre elas, negar quem não entrou nos últimos 30 dias); o resultado é aplicado automaticamente ao fim da revisão ou manualmente. Na minha leitura, essa regra é cadastro da campanha, escolhida antes, não decisão de quem conduz depois do prazo. Cada opção tem custo:

| Regra para a linha sem resposta | O que protege | O que arrisca |
|---|---|---|
| Nada muda | A operação: ninguém perde acesso por atraso do gestor | A revisão vira opcional; "sem resposta" equivale a "manter" |
| Manter automaticamente | Só a operação | Pior: o sistema registra uma decisão que ninguém tomou |
| Revogar ou suspender | O acesso: o que não foi confirmado não continua | Parar alguém que precisava, na véspera de um fechamento |
| Escalonar e depois suspender | As duas coisas, com atraso controlado | Exige prazo de escalonamento e regra de reativação |

Recomendação da Torno:

- **"Sem resposta" é um resultado próprio, nunca vira "manter"**: a evidência mostra a linha como não revisada, com o nome do revisor.
- **Escalonar primeiro, suspender depois, para contas pessoais.** Suspender é bloquear o login e guardar os perfis, para reativar só com decisão e motivo. Revogar direto cabe para contas órfãs ou sem uso há muito tempo.
- **Contas privilegiadas e de integração não ficam sem resposta**: o dono do sistema decide no prazo, porque parar uma integração por um e-mail ignorado custa caro demais.
- **Aviso antes de suspender**, à pessoa e ao gestor.

## Segregação de funções: os pares incompatíveis

Em compras e pagamentos, dois conflitos comuns: quem cadastra o fornecedor (ou altera os dados bancários dele) e também aprova o pagamento pode criar um fornecedor e pagá-lo; quem cria o pedido de compra e também o aprova dispensa a conferência. O [artigo sobre pagamento a fornecedores](https://tornostudio.com/blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/) trata da segregação entre as etapas do lote; aqui a pergunta é se as contas reais, depois de anos de concessões, ainda respeitam a regra.

Recomendação da Torno:

- **A regra de incompatibilidade é cadastro.** Uma tabela de pares de perfis (ou de ações) que não podem estar com a mesma pessoa, com motivo, dono da regra e nível de risco, e não a memória de quem conhece o sistema.
- **A regra olha a pessoa, não a conta**: duas contas da mesma pessoa somam perfis.
- **O conflito aparece na concessão**, para o dono da regra decidir; a campanha acha os que entraram por outro caminho (migração, concessão manual, mudança na regra).
- **O conflito aparece para o revisor**, com o par, e exige decisão: retirar um perfil ou aceitar como exceção.
- **Mudar a regra recalcula** quem está em conflito, sem esperar a próxima campanha.
- **A segregação no momento da ação continua necessária**: "quem criou não aprova o mesmo registro" é regra do [fluxo de aprovação](https://tornostudio.com/blog/fluxo-aprovacao-sistema-regras/).

![Matriz triangular com o selo exemplo fictício, intitulada Conflitos de funções: perfil × perfil, com o subtítulo contas com os dois perfis ao mesmo tempo, sistema de compras e pagamentos. Colunas P1 a P7 e linhas P2 a P8. Perfis: P1 cadastrar fornecedor; P2 alterar dados bancários; P3 criar pedido de compra; P4 aprovar pedido de compra; P5 registrar recebimento; P6 lançar título a pagar; P7 aprovar pagamento; P8 administrar usuários e perfis. Células vermelhas cheias, pares incompatíveis com contas encontradas: P7 com P1, 2 contas; P7 com P2, 1; P4 com P3, 5, com asterisco; P5 com P4, 1, com asterisco; P7 com P6, 3; P8 com P1, 1; P8 com P7, 1. Células vermelhas claras com zero, pares incompatíveis sem nenhuma conta: P6 com P5 e P8 com P2, P3, P4, P5 e P6. As demais células, em cinza, são combinações permitidas. Resumo: 14 contas com conflito na campanha; 11 resolvidas retirando um dos perfis; 3 aceitas como exceção, marcadas com asterisco, na filial, com controle compensatório e validade até 30/06/2027. Rodapé: empresa, perfis, regras e números inventados; quais pares são incompatíveis é decisão da empresa, não regra legal.](./torno-acessos-matriz-conflitos.svg)

*Exemplo fictício: empresa, perfis, pares incompatíveis e números inventados; quais pares conflitam é decisão de cada empresa, não regra legal nem padrão de mercado. Ilustração original Torno, 2026.*

## Exceção aceita: controle compensatório e validade

Nem todo conflito pode ser desfeito: numa filial pequena, o comprador também aprova pedidos pequenos porque não há outra pessoa. Proibir trava a operação; ignorar torna a regra decorativa. O caminho do meio é a exceção registrada.

Recomendação da Torno:

- **Exceção tem dono, motivo, controle compensatório e validade.** "Aceito por Rogério A., dono do sistema, motivo: filial sem segundo comprador; controle: relatório semanal de pedidos criados e aprovados pela mesma pessoa, conferido pela controladoria; válida até 30/06/2027."
- **O controle compensatório é verificável**: se é um relatório, o sistema o gera e registra quem o conferiu.
- **A exceção pode ter limite** de valor, escopo ou tempo, aplicado pelo sistema.
- **Vencida, a exceção volta a ser conflito**; não vira permanente por esquecimento.
- **Quem aceita é o dono da regra de segregação**, não o beneficiário nem só o gestor dele.

## O que a revogação precisa desligar de verdade

Revogar no cadastro é fácil; o difícil é o que a conta deixou funcionando. O [artigo sobre login único](https://tornostudio.com/blog/login-unico-sso-sistema-interno-aceite/) trata da sessão que continua aberta depois do desligamento no provedor de identidade; aqui a lista é maior, porque a revisão também revoga perfis, contas de integração e contas locais.

Recomendação da Torno:

- **Sessões abertas** perdem o acesso no prazo combinado; a próxima ação já é verificada com as permissões novas, não "na próxima vez que ele entrar".
- **Tokens de API e chaves** emitidos pela conta caem com ela.
- **Tarefas agendadas e relatórios recorrentes** que rodam com as credenciais da pessoa são desligados ou passam a um novo dono, com registro.
- **Aprovações pendentes** de quem perdeu o perfil vão ao substituto ou voltam à fila, com aviso, em vez de ficarem paradas.
- **Delegações e substituições** da pessoa caem junto.
- **Confirmação do efeito**: por conta revogada, ajustada ou suspensa, o sistema mostra o que foi encerrado, e esse resumo entra na evidência.

## Evidência para auditoria

A pergunta da auditoria, interna ou externa, tende a ser: o que foi revisado, por quem, quando, com que resultado, e se o resultado foi aplicado. Na minha leitura, é também o que permite a demonstração pedida pelo art. 6º, X, da LGPD, citado acima.

Recomendação da Torno:

- **Evidência gerada pelo sistema, não montada à mão**, com data e hora e identificador da campanha.
- **Campos mínimos por linha**: conta, pessoa, tipo, perfil e escopo; quem concedeu e quando; último uso; revisor designado e quem decidiu; decisão, motivo, data e hora; conflito e exceção; data de aplicação e efeito.
- **Resumo da campanha**: escopo, fotografia, revisores, prazos, lembretes, escalonamentos, linhas sem resposta e totais.
- **O arquivo bate com a tela**: tantas linhas quanto o inventário congelado (conferência em [exportação de dados](https://tornostudio.com/blog/exportacao-dados-sistema-aceite/)).
- **Campanha fechada é só leitura**; correção posterior é nova revisão, ligada à anterior.
- **A evidência contém dados pessoais** (nomes, cargos e acessos de empregados). Quem exporta e por quanto tempo o arquivo é guardado são decisões da empresa; o pedido de um titular é outro processo, tratado em [pedido do titular na LGPD](https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/).

## Quem conduz a campanha também tem limites

Quem conduz a campanha (governança de TI, segurança da informação ou controles internos) vê tudo e cobra todo mundo; se também decidir linhas ou alterar perfis, a revisão perde o sentido. Como recomendação da Torno, uma matriz de partida para discutir com cada área (a matriz geral de perfis do sistema está em [permissões de acesso](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/)):

| Ação | Quem conduz a campanha | Gestor da pessoa | Dono do perfil | Dono do sistema | Administrador do sistema (TI) | Auditoria interna |
|---|---|---|---|---|---|---|
| Cadastrar campanha, escopo e prazos | Sim | Não | Não | Aprova | Não | Consulta |
| Cadastrar regra de incompatibilidade | Não | Não | Propõe | Sim | Não | Consulta |
| Decidir linha de conta pessoal | Não | Sim, só da sua equipe | Sim, segunda etapa do perfil sensível | Sim, como substituto | Não | Não |
| Decidir conta genérica, de serviço, administradora ou órfã | Não | Não | Não | Sim | Não, nem a própria | Não |
| Decidir a própria conta | Não | Não | Não | Não | Não | Não |
| Aceitar exceção de conflito | Não | Não | Não | Sim, dono da regra | Não | Consulta |
| Enviar lembrete e escalonar | Sim | Não | Não | Não | Não | Não |
| Aplicar as decisões | Não | Não | Não | Não | Executa, com registro | Não |
| Exportar evidência | Sim | Não | Não | Sim | Não | Sim |

O administrador executa as revogações, mas não as decide; aplicação automática fica registrada como automática. A conta de quem conduz a campanha é revisada pelo gestor dela, como qualquer outra.

## Trilha

Além dos campos da evidência, a trilha registra cada concessão (quem, quando, por qual pedido), cada mudança na regra de incompatibilidade, cada designação e substituição de revisor, cada lembrete e escalonamento, cada exceção aceita, renovada ou vencida com as conferências do controle compensatório, cada revogação com seu efeito e cada exportação, com quem exportou. O conteúdo de um bom registro está em [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/).

## Quem decide cada regra

| Regra | Quem decide | O que o sistema faz | O que a Torno testa |
|---|---|---|---|
| Periodicidade por grupo de contas | Segurança da informação, com auditoria interna e dono do sistema | Cria campanhas na recorrência cadastrada | Administradores e perfis sensíveis revisados com mais frequência |
| Prazos, lembrete e escalonamento | Quem conduz, com aprovação do dono do sistema | Envia lembrete e escalona sozinho | Lembrete no dia cadastrado; escalonamento no dia seguinte ao prazo |
| Regra para quem não responde | Dono do sistema, com segurança da informação | Aplica a regra; nunca registra "manter" | 3 contas suspensas, sem perfis apagados |
| Pares de perfis incompatíveis | Controladoria e auditoria interna, com os donos de processo | Detecta na concessão, na campanha e na mudança da regra | Par novo lista quem fica em conflito |
| Exceção e controle compensatório | Dono da regra de segregação | Exige dono, controle e validade; reabre no vencimento | Exceção vencida volta como conflito |
| Efeito da revogação | TI, com os donos de processo | Encerra sessões, tokens e tarefas; redireciona aprovações | Token revogado para de funcionar |

## Critérios de aceite com dados fictícios

**Início do exemplo fictício.** A **Exemplo Fundição e Usinagem Ltda.**, indústria com cerca de 700 empregados, uma matriz e uma filial, tem um **sistema interno de compras e pagamentos**, feito sob medida e integrado ao ERP. **Patrícia L.**, de governança de TI, conduz a campanha; **Rogério A.**, gerente de controladoria, é o dono do sistema e da regra de segregação; **Fernanda S.**, gerente financeira, é dona dos perfis de pagamento; **Otávio M.**, gerente de suprimentos, dono dos perfis de compras; **Cláudio N.**, coordenador de TI, administra o sistema. Datas, dias da semana e contas foram conferidos em Python.

Perfis do sistema (escolhas do exemplo): P1 cadastrar fornecedor; P2 alterar dados bancários do fornecedor; P3 criar pedido de compra; P4 aprovar pedido de compra; P5 registrar recebimento; P6 lançar título a pagar; P7 aprovar pagamento; P8 administrar usuários e perfis. Rogério cadastrou 13 pares incompatíveis: P1 e P7, P2 e P7, P3 e P4, P4 e P5, P5 e P6, P6 e P7, e o P8 com cada um dos sete perfis de negócio.

Regras da empresa fictícia: campanha semestral para todas as contas; contas pessoais com o gestor e, se tiverem perfil sensível (P1, P2, P4, P7 ou P8), numa segunda etapa com o dono do perfil; contas genéricas, de serviço e integração, administradoras e órfãs com o dono do sistema; prazo dos gestores de dez dias corridos; lembrete dois dias úteis antes do fim do prazo; escalonamento ao gestor do gestor por mais dois dias úteis; ao fim, conta pessoal sem decisão é **suspensa** (login bloqueado, perfis guardados), nunca mantida; contas órfãs e administradoras de ex-fornecedores são revogadas no dia da decisão. Isso é escolha do exemplo, não orientação.

Na **segunda, 30/11/2026**, Patrícia congela o inventário: **412 contas**, sendo 368 pessoais, 6 genéricas, 9 de serviço e integração, 11 administradoras e 18 órfãs (sem vínculo com nenhum cadastro ativo do RH). Das pessoais, 29 não tinham login havia mais de 90 dias; 57 contas tinham ao menos um perfil de "origem desconhecida", da migração do sistema antigo em 2024. O sistema detecta 14 contas com conflito de funções.

### O que aconteceu

- **Terça, 01/12.** A campanha abre para **52 revisores**: 49 gestores, Fernanda e Otávio como donos de perfil e Rogério como dono do sistema. Cláudio apoia Rogério nas contas de serviço e integração, sem decidir linhas; a conta administradora dele vai a Rogério.
- **Quarta, 02/12.** Rogério revoga 16 contas órfãs e 5 contas administradoras de desenvolvedores e consultores de um fornecedor de software cujo contrato terminou em 2025. Duas órfãs eram de pessoas que mudaram de matrícula; ele as vincula aos cadastros certos (ajuste).
- **Sexta, 04/12.** Fecha a etapa das 44 contas não pessoais. Genéricas: 4 revogadas e trocadas por contas pessoais, 1 reduzida a consulta e 1 (o terminal de consulta da expedição) mantida como exceção com validade. Serviço e integração: 6 mantidas com dono técnico e de negócio, 2 com perfil reduzido (uma delas, a integração com o banco, tinha o P8 sem usá-lo) e 1, de uma integração desativada em 2025 mas com token ainda ativo, revogada. Administradoras: 4 mantidas, 2 reduzidas a suporte só de consulta e as 5 revogadas em 02/12.
- **Terça, 08/12.** Lembrete automático a 19 revisores com 74 contas pendentes.
- **Quinta, 10/12.** Fim do prazo dos gestores: 356 contas pessoais decididas (301 manter, 38 ajustar, 17 revogar, 11 das quais estavam entre as 29 sem uso); **12 sem resposta**, de 4 gestores.
- **Sexta, 11/12.** Os donos de perfil fecham a segunda etapa das 47 contas com perfis sensíveis, sem mudar esses totais. Dos 14 conflitos, 11 terminam com um perfil retirado (estão entre os ajustes já contados). Os 3 restantes são da filial: dois compradores que também aprovam pedidos (P3 e P4) e o almoxarife-chefe, que aprova pedidos e registra recebimento (P4 e P5). Rogério aceita os três como exceção, só para pedidos até R$ 5.000,00: até esse valor, os compradores podem aprovar o próprio pedido e o almoxarife-chefe pode registrar o recebimento de um pedido que aprovou; controle compensatório, um relatório semanal desses casos conferido pela controladoria às segundas; validade até **quarta, 30/06/2027**. As 12 linhas sem resposta são escalonadas aos gestores dos gestores, com prazo até segunda.
- **Segunda, 14/12.** Escalonamento: 9 contas decididas (6 manter, 3 revogar). **3 contas suspensas** por falta de resposta, com aviso às pessoas e aos gestores.
- **Terça, 15/12.** Cláudio aplica as decisões restantes. O resumo de efeito da campanha (revogações de 02/12, ajustes e suspensões incluídos) mostra: **7 sessões encerradas**, **2 tokens de API revogados** (o da integração desativada e um token pessoal de um consultor), **1 tarefa agendada desligada** (exportação semanal de pedidos, criada por um consultor, para um e-mail fora da empresa) e **4 aprovações pendentes redirecionadas** ao substituto de quem perdeu o P4. Patrícia fecha a campanha e exporta a evidência.

Resultado: **318 manter** (3 com exceção de conflito e 1 genérica em exceção), **45 ajustar**, **46 revogar** e **3 suspensas**, total 412.

![Diagrama de fluxo com o selo exemplo fictício, intitulado Para onde foram as 412 contas, com o subtítulo decisão final por tipo de conta, campanha de dezembro de 2026. À esquerda, cinco tipos de conta: pessoais 368, genéricas 6, serviço e integração 9, administradores 11 e órfãs 18. À direita, quatro decisões: manter 318, em verde; ajustar 45, em azul; revogar 46, em vermelho; suspensa 3, em laranja. Faixas com espessura proporcional ligam cada tipo às decisões: pessoais, 307 manter, 38 ajustar, 20 revogar e 3 suspensas; genéricas, 1 manter, 1 ajustar e 4 revogar; serviço e integração, 6 manter, 2 ajustar e 1 revogar; administradores, 4 manter, 2 ajustar e 5 revogar; órfãs, 2 ajustar e 16 revogar. Notas: ajustar é perfil retirado ou reduzido, ou conta órfã vinculada a um dono, e 11 dos 45 ajustes resolveram conflitos de funções; suspensa é conta bloqueada sem apagar perfis, até decisão do dono do sistema. Rodapé: fluxos de 1 a 2 contas desenhados com espessura mínima; empresa e números inventados.](./torno-acessos-fluxo-decisoes.svg)

*Exemplo fictício: empresa, tipos de conta e números inventados; as faixas de 1 e 2 contas estão desenhadas com espessura mínima para ficarem visíveis. Ilustração original Torno, 2026.*

### Os cenários

| Cenário | Resultado esperado | Evidência |
|---|---|---|
| Inventário congelado em 30/11 | 412 contas por tipo (368, 6, 9, 11 e 18), com dono, último uso e quem concedeu cada perfil; 57 contas com perfil de origem desconhecida marcadas | Fotografia da campanha |
| Distribuição das linhas | Pessoais ao gestor do cadastro do RH; sensíveis também ao dono do perfil; não pessoais ao dono do sistema; nenhuma administradora a Cláudio | Lista de revisores por linha |
| Simulação: gestor tenta decidir a própria conta | Negado; a linha vai ao substituto | Trilha |
| Simulação: gestor mantém em lote 20 linhas, 2 com alerta | 18 mantidas; as 2 com alerta exigem decisão e motivo uma a uma | Tela e trilha |
| Órfãs e administradores de ex-fornecedores em 02/12 | Desativados no mesmo dia, não apagados; histórico preservado | Situação da conta e trilha |
| Conta de integração desativada em 2025 | Revogada; o token ativo dela para de funcionar | Chamada de teste recusada |
| 12 contas sem resposta em 10/12 | Escalonadas em 11/12; nenhuma registrada como "manter" | Linhas e trilha |
| 3 contas ainda sem resposta em 14/12 | Suspensas com aviso; perfis guardados; reativação só com decisão e motivo | Situação da conta |
| 14 conflitos detectados | Marcados na linha com o par; 11 resolvidos por ajuste | Relatório de conflitos |
| 3 exceções aceitas em 11/12 | Dono, motivo, limite de R$ 5.000,00, controle compensatório e validade até 30/06/2027 | Cadastro da exceção |
| Simulação: comprador da filial com exceção tenta aprovar o próprio pedido de R$ 7.200,00 | Negado: acima do limite da exceção | Tela e trilha |
| Simulação: comprador da filial aprova o próprio pedido de R$ 3.100,00 | Permitido pela exceção e listado no relatório semanal da segunda-feira seguinte | Relatório da controladoria |
| Simulação: chega 01/07/2027 | As 3 exceções vencem e voltam como conflito para Rogério | Lista de conflitos |
| Resumo de efeito em 15/12 | 7 sessões encerradas, 2 tokens revogados, 1 tarefa agendada desligada, 4 aprovações redirecionadas | Resumo de efeito por conta |
| Simulação: pessoa revogada com sessão aberta tenta aprovar um pedido | Negado na própria sessão | Tela e trilha |
| Exportação da evidência | 412 linhas, uma por conta, com os campos mínimos; resumo com totais 318, 45, 46 e 3 | Arquivo exportado |
| Simulação: Patrícia tenta decidir uma linha | Negado: quem conduz não decide | Trilha |

*Fim do exemplo fictício. Empresa, pessoas, sistema, perfis, regras, prazos e números são modelo editorial, sem cliente real nem sistema entregue; as escolhas do exemplo não são orientação jurídica, de auditoria ou de segurança nem comportamento padrão de software.*

Antes de aceitar, rode no ambiente de teste uma campanha inteira com o inventário real (nomes trocados, se preciso). Cada conta fora do inventário, linha sem revisor, "sem resposta" que vira "manter", conflito que ninguém viu e token que funciona depois da revogação é um requisito. Para transformar cada regra em teste, há um método em [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

## Perguntas frequentes

### O que é revisão de acessos?

É a confirmação periódica, pelo gestor da pessoa e, nos perfis sensíveis, pelo dono do perfil, de que cada conta e cada perfil ainda são necessários, com decisão registrada: manter, revogar ou ajustar.

### Com que frequência revisar os acessos?

Depende da empresa e das normas a que ela está sujeita. O NIST deixa a frequência para a organização; o CIS Controls v8.1 pede validar contas ativas e de serviço ao menos a cada trimestre. Recomendação da Torno: o sistema precisa aceitar frequências diferentes por grupo de contas e revisões disparadas por transferência ou desligamento.

### O que fazer com o gestor que não responde?

Ter uma regra escrita antes da campanha: lembrete, escalonamento e, para contas pessoais, suspensão ao fim do prazo. O "sem resposta" nunca pode ser registrado como "manter".

### O que é conflito de segregação de funções?

É a mesma pessoa ter dois perfis que deveriam conferir um ao outro, como cadastrar fornecedor e aprovar pagamento, ou criar e aprovar pedido de compra. Quais pares são incompatíveis é decisão da empresa, registrada no sistema como regra.

Para transformar a planilha de revisão em regras escritas e critérios de aceite, leve à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) a última planilha com as respostas dos gestores, a lista de perfis com o que cada um permite, as contas genéricas e de integração que você conhece e os pares de funções que a auditoria já apontou como incompatíveis.

*Fontes consultadas em 15 de dezembro de 2026: NIST, página da SP 800-53 Rev. 5 (setembro de 2020, atualizada até 10/12/2020); NIST, SP 800-53 Rev. 5.1 em PDF derivado de OSCAL, AC-2 (sem data visível); FedRAMP, família Access Control, reprodução do catálogo NIST (modificado em 11/05/2026), AC-5, AC-6(5) e AC-6(7); NIST, glossário, "separation of duty" (sem data); CIS, "CIS Controls Assessment Specification for Controls v8.1", controles 5 e 6 (sem data); ISO, página da ISO/IEC 27001:2022 (edição de 25/10/2022); Planalto, Lei nº 13.709/2018, arts. 6º e 46; Secretaria de Governo Digital, modelo de Política de Gestão de Identidades e de Controle de Acesso do PPSI 2.0 (versão 1.0, 24/08/2026); Microsoft Learn, criação e visão geral das revisões de acesso no Microsoft Entra ID (atualizadas em 12/03/2026), como documentação de fornecedor. Não lidos: o AC-5 e o AC-6 no próprio site do NIST (lidos só na reprodução do FedRAMP) e a discussão do AC-5; o texto da ISO/IEC 27001:2022 e de seu Anexo A, que é pago; normas de auditoria como SOX e PCAOB, que não são citadas.*
