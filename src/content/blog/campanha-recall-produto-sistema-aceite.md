---
content_id: torno-artigo-pt-20261223-campanha-recall
intent_id: buyer-recall-campaign-affected-units-contact-completion-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'Campanha de recall depois da decisão: prazos, lista de unidades afetadas por versão, detentor do produto, contato, atendimento, certificado, índice de comparecimento, relatórios, ampliação e critérios de aceite'
h1: 'Campanha de recall: o que o sistema precisa registrar e o que testar no aceite'
seo_title: 'Campanha de recall: dados, índice e aceite | Torno'
seo_description: 'Campanha de recall no sistema: como congelar a lista de unidades, separar contato de atendimento, calcular o índice e testar os relatórios.'
summary: 'Roteiro para qualidade, pós-venda, jurídico e TI depois da decisão de recall: prazos e o que dispara cada um, dados da Portaria 618/2019 em campos, lista de unidades por versão, localização de quem está com o produto, contato, atendimento, certificado, índice de comparecimento, relatórios, ampliação da campanha, LGPD e testes de aceite.'
primary_question: Depois de decidir o recall, o que o sistema precisa registrar sobre unidades, contatos, atendimentos e relatórios, e como testar isso antes do aceite?
proposed_path: /blog/campanha-recall-produto-sistema-aceite/
canonical_url: https://tornostudio.com/blog/campanha-recall-produto-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: Qualidade, pós-venda, jurídico e TI de fabricantes e importadores de produtos duráveis de consumo.
buyer_stage: Especificação, contratação e aceite do sistema que controla a campanha de recall.
scope: Prazos após a investigação e a decisão; campos da comunicação; lista de unidades por versão; quem está com o produto; contato e aviso coletivo; atendimento e certificado; índice de comparecimento; relatórios periódico e final; ampliação; LGPD, permissões e trilha; exemplo fictício; aceite.
not_scope: Parecer jurídico; decisão de fazer ou não o recall; análise técnica do defeito; plano de mídia; alimentos, medicamentos e outros setores com regra própria; rotina completa de veículos; escolha ou comparação de software; garantia de conformidade.
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2026-12-23T21:15:47Z'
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
    reason: Trata lote, bloqueio e simulado de recolhimento; aqui a campanha depois da decisão.
  - path: https://tornostudio.com/blog/ordem-servico-assistencia-tecnica-sistema-aceite/
    reason: Trata a ordem de serviço; aqui o atendimento gratuito do recall e seu certificado.
  - path: https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/
    reason: Trata a mesclagem de clientes; aqui a contagem de consumidores sem duplicar pessoas.
  - path: https://tornostudio.com/blog/integracao-marketplace-estoque-pedidos-aceite/
    reason: Trata pedidos de marketplace; aqui o que o canal devolve sobre o comprador.
  - path: https://tornostudio.com/blog/emails-sistema-envio-entrega-falha/
    reason: Trata envio, entrega e falha de e-mail; aqui o resultado da tentativa de contato.
  - path: https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/
    reason: Trata datas, fusos e cortes; aqui os prazos em horas, dias úteis e quadrimestres.
  - path: https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/
    reason: Trata pedidos do titular; aqui os dados pessoais usados na campanha.
  - path: https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/
    reason: Trata a matriz geral de perfis; aqui a separação entre qualidade, pós-venda, jurídico e TI.
  - path: https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/
    reason: Trata o conteúdo do registro; aqui os eventos da lista, do atendimento e do relatório.
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: Explica como transformar regras em critérios verificáveis.
  - path: https://tornostudio.com/diagnostico/
    reason: Conversa inicial para transformar a campanha em regras escritas e critérios de aceite.
claims_and_sources:
  - classification: FATO
    claim: 'Portaria MJSP 618/2019: 24 horas para comunicar o início da investigação, que dura em regra até dez dias úteis (art. 2º); dois dias úteis da decisão para comunicar o chamamento (art. 3º); até quinze dias úteis, contados do protocolo da campanha, para juntar dados depois, se deferido; cinco dias úteis para manifestação da Senacon; certificado (art. 7º); relatórios quadrimestrais e final (art. 8º); ampliação determinada pela Senacon (art. 9º); dever de reparo mantido após dispensa de relatórios (art. 10).'
    reference: https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/defesadoconsumidor/Biblioteca/legislacao-upload/portaria_mjsp_n-_618_2019.pdf
    entity: Ministério da Justiça e Segurança Pública
    source_date: '2019-07-01'
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. O PDF não define início do período de referência, fórmula do índice nem ampliação voluntária, segundo a leitura feita. Texto consolidado e ausência de alteração posterior a 2020 não conferidos no DOU.'
  - classification: FATO
    claim: 'Campos da comunicação (art. 3º, § 1º, I a XI), aviso no site por cinco anos (art. 4º, § 4º), relatório periódico em produtos e relatório final em consumidores (art. 8º, I e II) e acidentes posteriores (art. 13).'
    reference: https://www.contabeis.com.br/legislacao/5011754/portaria-mj-618-2019/
    entity: Portal Contábeis, reprodução da Portaria MJSP 618/2019
    source_date: '2019-07-01'
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Reprodução não oficial, usada para conferir o PDF do Ministério. A tradução em campos de sistema é da Torno.'
  - classification: FATO
    claim: 'Vigência da Portaria 618/2019, marcada como vigente com alteração pela Portaria Senacon 20/2020.'
    reference: https://legislacao.regoola.io/portaria-no-618-de-1o-de-julho-de-2019-mj
    entity: Regoola, base secundária
    source_date: SEM DADO
    checked_at: '2026-12-23T21:09:34Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Vem da pesquisa editorial de 23/12/2026; não reaberto na redação. Fonte secundária; confirmar com o jurídico.'
  - classification: FATO
    claim: 'Portaria Senacon 20/2020: petição com número SEI, total de afetados, atendimentos no período e na campanha e índice de comparecimento (art. 2º); arquivo compatível com Excel com atendimentos nacionais e por UF em ordem alfabética (art. 3º); modelo a ser disponibilizado (art. 4º).'
    reference: https://bibliotecadigital.mj.gov.br/bitstream/1/986/2/PRT_SENACON_2020_20.html
    entity: Secretaria Nacional do Consumidor, Biblioteca Digital do MJ
    source_date: '2020-06-22'
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Não traz fórmula do índice nas leituras feitas. Se a planilha é do período ou acumulada não ficou claro; o artigo propõe manter as duas. A página de perguntas frequentes do Ministério aponta uma tabela para download, não aberta nem conferida.'
  - classification: FATO
    claim: 'CDC: comunicação imediata às autoridades e aos consumidores (art. 10, § 1º); omissão é crime (art. 64).'
    reference: https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm
    entity: Presidência da República, Planalto
    source_date: '1990-09-11'
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente.'
  - classification: FATO
    claim: 'FAQ do Ministério: aviso no site sempre obrigatório; o consumidor pode exigir reparo ou troca enquanto o risco persistir; arquivamento não desobriga de reparar, substituir ou ressarcir; percentuais citados para veículos e bens não duráveis.'
    reference: https://www.gov.br/mj/pt-br/acesso-a-informacao/perguntas-frequentes/consumidor/consumo-seguro-e-saude
    entity: Ministério da Justiça e Segurança Pública
    source_date: SEM DADO
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. A página cita notas técnicas que não foram lidas no original e traz percentuais divergentes para veículos. Não há percentual para duráveis que não sejam veículos na leitura feita; o item de 50% fala em "demais bens não duráveis" e pode conter erro de redação. Guia de escritório de advocacia cita 50% para outros duráveis; não usado.'
  - classification: FATO
    claim: 'Não há prazo fixo para iniciar o atendimento; quando ele ainda não pode começar, a campanha é feita em etapas.'
    reference: https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/Anexos/PerguntaseRespostasVF1.pdf
    entity: Secretaria Nacional do Consumidor
    source_date: SEM DADO
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Documento de perguntas e respostas sem data anotada.'
  - classification: FATO
    claim: 'Citando a CPSC, dos Estados Unidos, a OCDE registra correção pelo consumidor de 50% com alerta direto e de 6% com comunicado à imprensa; a taxa geral de 65% inclui fabricantes, distribuidores e varejo.'
    reference: https://one.oecd.org/document/DSTI/CP/CPS(2018)1/FINAL/en/pdf
    entity: OCDE
    source_date: '2018-12-17'
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Os 50% e 6% são do ano fiscal de 2016 dos Estados Unidos, p. 19; os 65%, de casos encerrados entre 2013 e 2016, p. 17. O documento não detalha o cálculo; não é previsão para o Brasil.'
  - classification: FATO
    claim: 'Veículos: comunicação individual e guarda de comprovantes (art. 3º), universo atendido no máximo a cada quinze dias (art. 5º) e registro no Renavam em até quinze dias (art. 6º, § 1º).'
    reference: https://www.migalhas.com.br/arquivos/2019/7/art20190703-03.pdf
    entity: Portaria Conjunta 3/2019, cópia publicada pelo Migalhas
    source_date: '2019-07'
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Cópia não oficial. Vigência atual não conferida. Dia da publicação não anotado.'
  - classification: FATO
    claim: 'CTB, art. 131, § 4º: recall de veículo não atendido em um ano consta do Certificado de Licenciamento Anual, para campanhas desde 01/10/2019.'
    reference: https://planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14229.htm
    entity: Presidência da República, Planalto
    source_date: '2021-10-21'
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Usado só na caixa de veículos.'
  - classification: FATO
    claim: 'CTB, art. 131, § 5º: depois da inclusão no certificado, o veículo só é licenciado com comprovação do atendimento.'
    reference: https://ctbdigital.com.br/artigo/art131/
    entity: CTB Digital, reprodução do Código de Trânsito Brasileiro
    source_date: '2020-10-13'
    checked_at: '2026-12-23T21:18:00Z'
    limit: 'Lido por ferramenta que resume. Reprodução não oficial; parágrafo incluído pela Lei 14.071/2020 e mantido pela Lei 14.229/2021. Usado só na caixa de veículos.'
  - classification: FATO
    claim: 'Recall em Números: tabela de índices de atendimento com afetados, atendidos e percentual (p. 11); em automóveis, 4.584.144 ÷ 9.504.580 = 48,23%.'
    reference: https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/Anexos/copy_of_BoletimVersoFinal1.pdf
    entity: Secretaria Nacional do Consumidor
    source_date: '2019'
    checked_at: '2026-12-23T21:18:00Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada. O boletim não explica a fórmula; a correspondência com atendidos ÷ afetados é conta da Torno. Não diz se estoque e exportação entram.'
  - classification: FATO
    claim: 'LGPD: finalidade e necessidade (art. 6º, I e III), obrigação legal e proteção da vida (art. 7º, II e VII), conservação (art. 16, I) e operador (art. 39).'
    reference: https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
    entity: Presidência da República, Planalto
    source_date: '2018-08-14'
    checked_at: '2026-12-23T21:12:42Z'
    limit: 'Lido por ferramenta que resume, em cópia guardada; conferir no original antes de citar literalmente. Aplicar esses artigos à campanha é leitura da Torno e precisa de validação jurídica. Orientação específica da ANPD não localizada; não houve busca exaustiva.'
  - classification: HIPÓTESE
    claim: A Fabricante Exemplo, a chaleira CH-17, as séries, os lotes, as datas, as quantidades, os testes e as regras internas são modelo editorial.
    reference: 'Modelo editorial; contas conferidas em Python em 23/12/2026: 12.000 − 500 = 11.500 = 900 + 1.600 + 9.000; 2.000 − 100 = 1.900 = 300 + 200 + 1.400; 14.000 − 600 = 13.400 = 1.200 + 1.800 + 10.400; 7.000 = 2.400 + 1.600 + 1.300 + 840 + 600 + 260 = 5.850 + 890 + 260; 4.680 = 4.420 + 260 = 3.780 + 900; 10.400 − 4.680 = 5.720 = 3.400 + 890 + 1.430; 4.680 − 500 = 4.180 = 3.940 + 2 × 90 + 3 × 20, de 4.050 consumidores; 3.150 + 2.730 = 5.880 = 4.680 + 1.200; 4.680/10.400 = 45,0%; 5.880/11.600 = 50,7%; 5.880/13.400 = 43,9%; 2.250/9.000 = 25,0%; 3.150/9.900 = 31,8%; 3.150/11.500 = 27,4%; 3.150/13.400 = 23,5%.'
    entity: Torno
    limit: Não representam cliente, sistema entregue, campanha real nem orientação jurídica. Dias úteis contados sem feriado; quadrimestres e escolha do índice são premissas do exemplo.
---

*Leitura estimada: 12 minutos.*

**Uma campanha de recall precisa de um sistema que responda, para cada unidade afetada: em que versão da lista ela entrou, quem está com ela, quem foi contatado e qual atendimento foi concluído.** Os relatórios saem desses registros.

**Antes do aceite, faça três provas:** uma série no limite do intervalo, uma unidade atendida duas vezes e uma ampliação da lista depois de um relatório enviado.

Este roteiro começa depois da decisão. Para achar o lote, bloquear o saldo e fazer o simulado, veja [estoque por lote e validade](https://tornostudio.com/blog/estoque-lote-validade-fefo-sistema-aceite/). O foco aqui é produto durável de consumo. Não é parecer jurídico nem recomenda software. A empresa e os números do exemplo são inventados.

## Os prazos e o que dispara cada um

O Código de Defesa do Consumidor manda [comunicar imediatamente](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) as autoridades e os consumidores quando o fornecedor descobre o perigo com o produto já no mercado (art. 10, § 1º). A omissão é crime (art. 64). A [Portaria MJSP 618/2019](https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/defesadoconsumidor/Biblioteca/legislacao-upload/portaria_mjsp_n-_618_2019.pdf) detalha o procedimento junto à Senacon, a Secretaria Nacional do Consumidor.

| Evento que dispara | Prazo na Portaria 618/2019 | O que guardar |
|---|---|---|
| A empresa sabe da possibilidade de perigo e começa a investigar | 24 horas para comunicar a investigação (art. 2º) | Data e hora da ciência, autor, protocolo |
| Investigação aberta | Até 10 dias úteis, salvo extensão justificada (art. 2º) | Início, conclusão, justificativa |
| **Decisão de fazer o recall** | 2 dias úteis para comunicar a Senacon e o órgão regulador (art. 3º) | Data da decisão, ata, protocolo |
| Pedido aceito para juntar dados depois | Prazo fixado pela Senacon, de até 15 dias úteis do protocolo da campanha (art. 3º) | Campo pendente, prazo, responsável |
| Fim do período de referência | Último dia útil do mês seguinte (art. 8º) | Período, versão da lista, arquivo enviado |

**As 24 horas e os 2 dias úteis não são alternativas.** O primeiro prazo se liga à investigação; o segundo, à decisão. Um campo único "data do recall" perde os dois marcos. Recomendo eventos separados, com hora e fuso. A contagem segue uma regra aprovada pelo jurídico, inclusive nos feriados. Veja [datas e prazos no sistema](https://tornostudio.com/blog/datas-fusos-sistema-prazos-relatorios/).

A Senacon tem 5 dias úteis para se manifestar. O início do atendimento não tem prazo fixo, segundo as [perguntas e respostas da secretaria](https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/Anexos/PerguntaseRespostasVF1.pdf), que preveem campanha em etapas quando o atendimento ainda não pode começar: primeiro o aviso do risco, depois um novo aviso com o reparo disponível.

## Os dados da comunicação, campo por campo

O art. 3º, § 1º, da portaria lista o conteúdo da comunicação. A tabela segue uma [reprodução do texto](https://www.contabeis.com.br/legislacao/5011754/portaria-mj-618-2019/); a tradução em campos é minha.

| Inciso | O que pede | Campos no sistema |
|---|---|---|
| I | Fornecedor | Razão social, CNPJ, contato, procurador |
| II | Produto e componente | Marca, modelo, lote, série, fabricação inicial e final, foto |
| III | Defeito | Descrição técnica, data e modo de detecção |
| IV | Riscos | Texto aprovado, versão, aprovador |
| V | Quantidade | Unidades afetadas, inclusive em estoque; consumidores atingidos |
| VI | Distribuição | Unidades por UF; países de exportação |
| VII | Providências | Medidas adotadas e propostas, com data |
| VIII | Acidentes | Local, data, vítimas, danos, processos, providências |
| IX a XI | Mídia, atendimento e aviso de risco | Planos e modelo do aviso, por versão |

- **Unidade e consumidor são contagens diferentes.** O inciso V pede as duas. Quando o número de consumidores for estimado, marque "estimado" e guarde o método.
- **Acidente pode aparecer depois da comunicação.** O art. 13 pede informação também sobre esses casos. O chamado de pós-venda precisa de um campo "houve acidente?" que avise o jurídico.

## A lista de unidades afetadas, congelada por versão

A lista deve ter uma linha por unidade quando existe número de série. Intervalo serve para definir a regra, não para controlar o atendimento.

O exemplo segue até o fim do artigo. A **Fabricante Exemplo** produz a chaleira elétrica CH-17. O termostato pode não desligar, e a base superaquece. A decisão de recall sai na segunda-feira, 02/03/2026. O prazo de 2 dias úteis termina na quarta, 04/03/2026.

A versão 1 cobre o lote L2509, das séries CH17-120001 a CH17-132000, inclusive as pontas. São 12.000 números. Duas exceções saem da conta:

- 380 unidades, de CH17-125001 a CH17-125380, montadas com termostato de outro fornecedor;
- 120 unidades sucateadas na linha, antes da venda.

Sobram 11.500 afetadas. Em agosto, a empresa descobre que o mesmo termostato foi usado em parte do lote seguinte. A versão 2 acrescenta as séries CH17-132001 a CH17-134000, com 100 sucateadas.

| Unidades | Versão 1 | Acréscimo | Versão 2 |
|---|---|---|---|
| Fabricadas no intervalo | 12.000 | 2.000 | 14.000 |
| Exceções | 500 | 100 | 600 |
| **Afetadas** | **11.500** | **1.900** | **13.400** |
| Em estoque próprio na data da versão | 900 | 300 | 1.200 |
| Exportadas | 1.600 | 200 | 1.800 |
| Vendidas no país | 9.000 | 1.400 | 10.400 |

As três últimas linhas somam as afetadas em cada coluna. A de estoque é uma fotografia da data em que a unidade entrou na lista. Se o saldo for atualizado todo dia, a conta deixa de fechar.

Para cada versão, recomendo guardar:

1. a regra: lotes, séries inicial e final e se as pontas entram;
2. as exceções, uma a uma, com motivo e evidência da qualidade;
3. o arquivo com as unidades e uma impressão digital, o hash;
4. autor, aprovador, data e motivo.

Se o produto não tem série, o controle fica por lote e nota. Nesse caso, o sistema não prova que duas trocas são de duas unidades diferentes.

## Quem está com o produto

A nota fiscal mostra para quem você vendeu, nem sempre quem usa a chaleira. Em 31/10/2026, o quadro das 10.400 unidades vendidas no país é este:

| Como a unidade foi localizada | Unidades |
|---|---|
| Venda direta, com nota do consumidor | 2.400 |
| Registro de garantia | 1.600 |
| Marketplace, com contato pelo canal | 1.300 |
| Revenda informou o comprador | 840 |
| Ainda na prateleira da revenda | 600 |
| Consumidor se apresentou após o aviso coletivo | 260 |
| **Localizadas** | **7.000** |
| **Não localizadas** | **3.400** |

Cada unidade entra em uma linha só. Compra no site com garantia registrada conta uma vez. Escreva a ordem de prioridade entre as fontes e guarde as duas evidências.

**Marketplace.** O canal pode entregar um contato intermediado, em vez do e-mail do comprador. Registre o que ele aceita enviar e que prova devolve. A [integração com marketplace](https://tornostudio.com/blog/integracao-marketplace-estoque-pedidos-aceite/) precisa conservar o número do pedido.

**Segundo dono.** O produto foi doado ou revendido. O sistema troca o detentor atual, com data e origem da informação, e conserva o anterior. Exigir nota em nome de quem se apresenta é regra a validar com o jurídico. O risco acompanha o produto.

**Não localizado.** É uma situação válida, com motivo: sem cadastro, contato inválido ou revenda que não respondeu. Não apague a unidade nem a tire do denominador.

**Descartado.** Use situação própria. Na minha leitura, a declaração do consumidor não equivale a produto recolhido ou reparado.

![Painel de 1.040 quadradinhos com o selo exemplo fictício, intitulado Onde estão as 10.400 chaleiras vendidas no país. Cada quadradinho vale 10 unidades. Bloco verde: 468 quadradinhos, 4.680 unidades atendidas. Bloco azul: 143 quadradinhos, 1.430 unidades com contato confirmado e sem atendimento. Bloco amarelo: 89 quadradinhos, 890 unidades localizadas sem contato confirmado. Bloco cinza hachurado: 340 quadradinhos, 3.400 unidades não localizadas. Uma chave reúne azul, amarelo e cinza: 5.720 unidades ainda em aberto. Rodapé: situação em 31/10/2026, lista na versão 2; estoque e exportadas ficam fora deste painel.](./torno-recall-painel-unidades.svg)

*Exemplo fictício: produto, quantidades e situações inventados; cada quadradinho equivale a 10 unidades. Ilustração original Torno Studio, 2026.*

## Contato individual, aviso coletivo e atendimento

São três registros. O [art. 6º, § 3º](https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/defesadoconsumidor/Biblioteca/legislacao-upload/portaria_mjsp_n-_618_2019.pdf) diz que falar diretamente com cada consumidor não dispensa a comunicação coletiva. O Ministério informa que o aviso no site da empresa é [sempre obrigatório](https://www.gov.br/mj/pt-br/acesso-a-informacao/perguntas-frequentes/consumidor/consumo-seguro-e-saude). Pela portaria, ele fica disponível por 5 anos (art. 4º, § 4º).

| Registro | Uma linha por | O que prova |
|---|---|---|
| Aviso coletivo | Veiculação | Meio, período, texto usado, comprovante |
| Tentativa de contato | Mensagem, carta ou ligação | Canal, destino, data, resultado |
| Atendimento | Unidade | Série, medida, data, certificado |

A [OCDE cita dados dos Estados Unidos](https://one.oecd.org/document/DSTI/CP/CPS%282018%291/FINAL/en/pdf) com correção pelo consumidor de 50% quando há alerta direto e de 6% com comunicado à imprensa (p. 19). São dados de 2016, não uma previsão para a sua campanha.

Separe também os resultados da tentativa: enviado, entregue, falhou, respondido, recusado. "Enviado" não prova que alguém leu. Veja [envio e falha de e-mails](https://tornostudio.com/blog/emails-sistema-envio-entrega-falha/).

No exemplo, 5.850 unidades têm contato confirmado: o detentor respondeu. Outras 890 foram localizadas, mas ninguém respondeu. As 260 restantes vieram pelo aviso coletivo, sem contato individual anterior.

Das 5.850, 4.420 foram atendidas. Com as 260 que se apresentaram, são **4.680 atendimentos no mercado**. Restam 5.720 unidades em aberto:

- 1.430 com contato confirmado e sem atendimento;
- 890 localizadas sem resposta;
- 3.400 não localizadas.

Cada grupo pede ação diferente: agenda, novo canal ou nova busca.

## Atendimento e certificado

O atendimento começa pela série. O sistema confere se ela está na versão vigente, se é exceção e se já foi atendida.

A portaria trata de reparo ou substituição gratuita (art. 10). As orientações do Ministério mencionam também [ressarcimento](https://www.gov.br/mj/pt-br/acesso-a-informacao/perguntas-frequentes/consumidor/consumo-seguro-e-saude). Qual medida cabe em cada caso é decisão jurídica e técnica.

No exemplo, 3.780 unidades receberam uma base nova e 900 foram trocadas por inteiro. Na troca, ligue a série recolhida à entregue. A antiga precisa de destino registrado, com comprovante.

O [art. 7º](https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/defesadoconsumidor/Biblioteca/legislacao-upload/portaria_mjsp_n-_618_2019.pdf) exige certificado em papel ou meio eletrônico, com local, data, horário, duração e medida adotada. Recomendo acrescentar série e número da campanha. A duração exige início e fim, que a [ordem de serviço](https://tornostudio.com/blog/ordem-servico-assistencia-tecnica-sistema-aceite/) já pode registrar. Use um tipo próprio de OS, sem orçamento e sem cobrança.

## Índice de comparecimento: a fórmula precisa estar escrita

"Índice de comparecimento" é o termo da norma. O uso corrente é "taxa de atendimento". A [Portaria Senacon 20/2020](https://bibliotecadigital.mj.gov.br/bitstream/1/986/2/PRT_SENACON_2020_20.html) pede o índice no relatório. Não encontrei fórmula nem nela nem na Portaria 618. O boletim [Recall em Números](https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor/Anexos/copy_of_BoletimVersoFinal1.pdf), de 2019, traz percentuais que correspondem a atendidos divididos por afetados (p. 11), sem explicar o que entra em cada total. A separação a seguir é minha.

Além dos 4.680 atendimentos no mercado, a empresa corrigiu as 1.200 unidades de estoque. São 5.880 no total. As 1.800 exportadas são tratadas pelos importadores e não têm atendimento no Brasil. O mesmo dia produz três números:

| Índice em 31/10/2026 | Numerador | Denominador | Resultado |
|---|---|---|---|
| Só campo | 4.680 | 10.400 vendidas no país | 45,0% |
| Campo e estoque | 5.880 | 11.600 no país | 50,7% |
| Total afetado | 5.880 | 13.400 afetadas | 43,9% |

![Três jarras graduadas de mesma altura com o selo exemplo fictício, intituladas A mesma campanha, três índices. Jarra 1, só campo: cheia até 45,0%, com a conta 4.680 dividido por 10.400. Jarra 2, campo mais estoque: cheia até 50,7%, com a conta 5.880 dividido por 11.600. Jarra 3, total afetado: cheia até 43,9%, com a conta 5.880 dividido por 13.400, que inclui 1.800 exportadas. Rodapé: escreva a fórmula ao lado do número.](./torno-recall-jarras-indice.svg)

*Exemplo fictício: quantidades inventadas; as três fórmulas são recortes propostos no artigo, não definição oficial. Ilustração original Torno Studio, 2026.*

**O índice com estoque sobe sem que nenhum consumidor tenha sido atendido.** O risco na casa das pessoas aparece melhor no primeiro índice.

Recomendo calcular os três e mostrar cada fórmula. No exemplo, o relatório usa 43,9%, porque quem lê consegue refazer a conta com os totais do próprio documento, na mesma lógica do boletim. O índice de campo vai em nota. A escolha real cabe ao jurídico, se preciso após consulta à Senacon.

### Unidade ou consumidor

Das 4.680 unidades atendidas no mercado, 500 foram recolhidas na prateleira da revenda. As outras 4.180 estavam com consumidores. Só que eles são 4.050: 3.940 tinham uma chaleira, 90 tinham duas e 20 tinham três.

O relatório periódico conta produtos. O final pede consumidores. Um [cadastro duplicado](https://tornostudio.com/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/) também distorce a conta.

## Relatório periódico e relatório final

O relatório periódico é **quadrimestral**, de quatro em quatro meses (art. 8º, § 1º). A Senacon pode exigir intervalo menor. A Portaria 618 pede os produtos recolhidos ou reparados, inclusive os de estoque, por UF. Os [arts. 2º e 3º da Portaria 20/2020](https://bibliotecadigital.mj.gov.br/bitstream/1/986/2/PRT_SENACON_2020_20.html) definem o que enviar.

**Na petição (art. 2º):**

| Item | Relatório 1 | Relatório 2 |
|---|---|---|
| Número do procedimento no SEI | O da campanha | O mesmo |
| Total de produtos afetados | 11.500 | 13.400 |
| Atendimentos no período | 3.150 | 2.730 |
| Atendimentos em toda a campanha | 3.150 | 5.880 |
| Índice de comparecimento, total afetado | 27,4% | 43,9% |

O relatório 1 cobre 01/03 a 30/06/2026 e vence em 31/07/2026. O 2 cobre 01/07 a 31/10/2026 e vence em 30/11/2026. A portaria não esclarece quando começa o primeiro período. Os quadrimestres do exemplo são uma premissa; confirme os seus no processo.

**Na planilha (art. 3º):** arquivo compatível com Excel, primeiro o total nacional e depois as UFs em ordem alfabética.

| Local | Período 1 | Período 2 | Acumulado |
|---|---|---|---|
| **Nacional** | **3.150** | **2.730** | **5.880** |
| Minas Gerais | 300 | 320 | 620 |
| Paraná | 370 | 390 | 760 |
| Rio de Janeiro | 250 | 290 | 540 |
| Rio Grande do Sul | 230 | 250 | 480 |
| Santa Catarina | 1.190 | 600 | 1.790 |
| São Paulo | 810 | 880 | 1.690 |

O exemplo só tem vendas em seis estados. Santa Catarina inclui o estoque da fábrica: 900 unidades no primeiro período e 300 no segundo. Não ficou claro para mim se a planilha oficial pede o período ou o acumulado. Guarde os dois. O art. 4º prevê um modelo de arquivo no site do Ministério. A [página de perguntas frequentes](https://www.gov.br/mj/pt-br/acesso-a-informacao/perguntas-frequentes/consumidor/consumo-seguro-e-saude) aponta uma tabela para download, que não consegui abrir. Confira-a antes de fixar o formato.

Decida também qual UF vale: a do atendimento, a do consumidor ou a da venda.

**O relatório final muda a unidade de medida.** O art. 8º, II, pede consumidores atingidos, em número e percentual, no total e por UF. Pede ainda a justificativa para o que não foi recolhido ou reparado e como o consumidor soube do aviso. Esse último dado precisa ser perguntado em cada atendimento.

Depois do quinto ano, a empresa pode pedir dispensa ou prazo maior para os relatórios periódicos. O dever de reparar ou substituir de graça continua (art. 10). O sistema precisa aceitar uma série afetada no sexto ano.

## Quando a campanha é ampliada

Em 10/08/2026, a Fabricante Exemplo decide incluir as séries do lote seguinte. O relatório 1 saiu em 31/07/2026, com 11.500 afetadas.

Se o sistema trocar o total, a segunda via do relatório 1 passa a mostrar 23,5% em vez de 27,4%. Só o denominador mudou.

![Duas folhas de relatório lado a lado com o selo exemplo fictício, intituladas A lista cresceu, o relatório enviado ficou igual. Folha da esquerda, com carimbo enviado em 31/07/2026: relatório 1, período de 01/03 a 30/06/2026, lista versão 1, séries CH17-120001 a CH17-132000, 11.500 afetadas, 3.150 atendimentos no período, 3.150 na campanha, índice 27,4%. Folha da direita, com carimbo enviado em 30/11/2026: relatório 2, período de 01/07 a 31/10/2026, lista versão 2, séries CH17-120001 a CH17-134000, 13.400 afetadas, 2.730 atendimentos no período, 5.880 na campanha, índice 43,9%. Acima das folhas, uma etiqueta: 10/08/2026, ampliação, mais 1.900 unidades afetadas. A folha da esquerda tem um cadeado.](./torno-recall-folhas-versao.svg)

*Exemplo fictício: séries, datas e quantidades inventadas; o índice usa o total afetado de cada versão. Ilustração original Torno Studio, 2026.*

Recomendo quatro regras:

1. Relatório enviado guarda o arquivo exato, a versão da lista e o protocolo.
2. A ampliação cria uma versão nova, com motivo e data da decisão.
3. O relatório seguinte usa a versão nova e explica a mudança do total.
4. Erro em relatório enviado gera retificação, com o original preservado.

**Há um efeito fácil de esquecer.** Entre março e agosto, alguém consultou a série CH17-132500 no site e leu "não afetada". Com a versão 2, a resposta mudou. Ofereça na consulta um contato opcional para aviso futuro. Na ampliação, o sistema lista essas pessoas primeiro.

A portaria fala em ampliação determinada pela Senacon quando o resultado é insatisfatório (art. 9º). Nas leituras que fiz, ela não descreve a ampliação por iniciativa da empresa. Avise o jurídico no mesmo dia. Ele define se há nova investigação, nova comunicação ou complemento, e quais prazos correm.

## LGPD, permissões e trilha

A [LGPD](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) prevê bases como obrigação legal e proteção da vida (art. 7º, II e VII). Na minha leitura, elas podem sustentar o contato de segurança. O jurídico confirma. Finalidade e necessidade continuam valendo: a lista do recall não vira lista de promoção.

- **Colete pouco.** Série, contato, endereço de coleta e medida resolvem a maioria dos casos. Dados de vítimas ficam em área restrita.
- **Compartilhe por partes.** A assistência vê os atendimentos dela. A revenda vê as unidades que comprou.
- **Defina a guarda.** O dever de atender não termina com o quinto ano. O prazo de cada dado precisa de decisão escrita. Veja também o [pedido do titular](https://tornostudio.com/blog/lgpd-pedido-titular-sistema-aceite/).

Nas [permissões](https://tornostudio.com/blog/permissoes-acesso-software-regras-negocio/), separe os papéis. A qualidade define séries e exceções. O pós-venda registra contato e atendimento, sem mudar a lista. O jurídico aprova textos e relatórios. A TI cuida das integrações, sem alterar situação de unidade.

A [trilha de auditoria](https://tornostudio.com/blog/trilha-auditoria-sistema-requisitos-negocio/) registra versão da lista, exceção, troca de detentor, atendimento, cancelamento, certificado e envio de relatório. Cancelar um atendimento exige motivo e reduz o total do período aberto. Se ele já foi enviado, abre retificação.

### Se o produto é veículo

A rotina muda. A [Portaria Conjunta 3/2019](https://www.migalhas.com.br/arquivos/2019/7/art20190703-03.pdf) prevê aviso individual ao proprietário, guarda dos comprovantes, atualização do universo atendido no máximo a cada 15 dias e registro no Renavam em até 15 dias após o serviço. Recall não atendido em um ano [consta do documento de licenciamento](https://planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14229.htm), para campanhas desde 01/10/2019. Depois disso, o licenciamento depende de [comprovar o atendimento](https://ctbdigital.com.br/artigo/art131/) (CTB, art. 131, § 5º).

## Critérios de aceite

Os testes são desenho meu, a partir das regras citadas. Rode-os em homologação, com dados fictícios. Método: [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/).

| Caso de teste | Resultado esperado | Evidência |
|---|---|---|
| Decisão em 02/03/2026, segunda-feira | Prazo de comunicação em 04/03/2026, separado do prazo de 24 horas | Linha do tempo |
| Séries CH17-120000 e CH17-120001 | Primeira fora, segunda dentro | Consulta |
| Série CH17-125200 | Fora: outro termostato | Ficha da exceção |
| Série CH17-132001 na versão 1 e na 2 | Fora na 1, dentro na 2 | Duas consultas |
| Totais da versão 2 | 1.200 + 1.800 + 10.400 = 13.400 | Lista |
| Unidade com venda direta e garantia | Conta uma vez entre as 7.000 localizadas | Ficha da unidade |
| Quatro mensagens e uma resposta | Quatro tentativas, uma unidade contatada, nenhum atendimento | Histórico |
| Segundo dono apresenta série afetada | Atende e conserva o detentor anterior | Histórico |
| Mesma série atendida de novo | Bloqueia ou abre retorno; total não muda | Mensagem |
| Troca por unidade nova | Liga as duas séries e conta uma | Certificado |
| Atendimento sem hora de término | Não emite certificado | Mensagem |
| Consumidor com três unidades | Três atendimentos, um consumidor | Dois totais |
| Índices em 31/10/2026 | 45,0%, 50,7% e 43,9%, com fórmula | Painel |
| Planilha do relatório 2 | UFs somam 2.730; períodos somam 5.880 | Arquivo |
| Segunda via do relatório 1 após a ampliação | 11.500 e 27,4%, com arquivo idêntico ao enviado | Hash |
| Quem consultou CH17-132500 em maio e deixou contato | Entra na fila de aviso da versão 2 | Lista |
| Atendente tenta incluir exceção | Nega e registra a tentativa | Trilha |
| Série afetada apresentada no sexto ano | Atende | Certificado |

Peça a base dos testes em arquivo aberto e refaça as somas fora do sistema.

## O que fica fora do sistema

O software guarda fatos e calcula totais. Ele não decide se o defeito exige recall, qual medida corrige o risco, se o plano de mídia basta nem se a campanha pode ser encerrada. Também não garante conformidade. Alimentos, medicamentos e outros setores têm regras próprias.

## O que decidir antes de contratar

1. A série está gravada no produto e ligada à nota de venda?
2. Quem aprova a lista, a exceção e a ampliação?
3. Que dados cada revenda e marketplace pode devolver, e em quanto tempo?
4. O que conta como contato confirmado?
5. Que evidência encerra um atendimento?
6. Qual fórmula de índice vai ao relatório, e quem a aprovou?
7. Que UF será usada na planilha?
8. Quem responde por unidades exportadas, e por quanto tempo guardar os dados?

Comece pela primeira. Sem ligação entre série e venda, a campanha depende de o consumidor ver o aviso.

## Perguntas frequentes

### O recall acaba depois de cinco anos?

Não automaticamente. Esse prazo aparece na permanência do aviso no site e no pedido de dispensa dos relatórios. Segundo o [Ministério](https://www.gov.br/mj/pt-br/acesso-a-informacao/perguntas-frequentes/consumidor/consumo-seguro-e-saude), o consumidor pode exigir reparo ou troca enquanto o risco persistir.

### Existe um índice mínimo para encerrar a campanha?

Não encontrei percentual para duráveis que não sejam veículos. A página do Ministério cita percentuais para veículos e bens não duráveis, com valores divergentes no caso dos veículos e redação que pede confirmação. Casos fora da nota técnica citada nessa página são analisados um a um. Não use esses percentuais como meta geral.

## Próximo passo

Simule a campanha com um lote vendido no ano passado. Conte quantas unidades têm detentor conhecido e calcule os três índices. Com esse material, a [conversa de diagnóstico](https://tornostudio.com/diagnostico/) serve para transformar o fluxo em regras escritas, integrações e testes de aceite. As decisões legais continuam com o seu jurídico.

*Fontes consultadas em 23 de dezembro de 2026, em parte por cópias guardadas: Portaria MJSP 618/2019, no PDF do Ministério e em reprodução do Contábeis; Portaria Senacon 20/2020, na Biblioteca Digital do Ministério; Código de Defesa do Consumidor, LGPD e Lei 14.229/2021, no Planalto; perguntas frequentes do Ministério, perguntas e respostas e boletim Recall em Números, da Senacon; art. 131 do CTB, no CTB Digital; relatório da OCDE de 2018; Portaria Conjunta 3/2019, em cópia do Migalhas. Uma [base secundária](https://legislacao.regoola.io/portaria-no-618-de-1o-de-julho-de-2019-mj) marca a Portaria 618 como vigente, com alteração de 2020. Não conferi o Diário Oficial para descartar mudança posterior, nem li as notas técnicas da Senacon no original.*
