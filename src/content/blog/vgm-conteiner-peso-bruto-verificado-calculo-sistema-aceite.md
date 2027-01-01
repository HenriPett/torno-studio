---
content_id: torno-artigo-pt-20270101-vgm-conteiner
intent_id: buyer-container-vgm-calculation-methods-system-acceptance-pt
locale: pt-BR
type: artigo
status: review
working_title: 'VGM do contêiner de exportação: métodos 1 e 2, tara, tolerância, declaração, prazo, divergência com o terminal, retificação, registros e critérios de aceite do sistema'
h1: 'VGM do contêiner: como calcular a massa bruta verificada, corrigir o envio e testar o sistema'
seo_title: 'VGM do contêiner: cálculo, prazo e sistema | Torno'
seo_description: 'VGM do contêiner: calcule a massa bruta pelo método 2, veja o que a tolerância esconde, corrija o envio e teste o sistema com 14 casos.'
summary: 'Roteiro para logística, comércio exterior e TI de exportador que vão especificar ou aceitar o controle do VGM: parcelas do método 2, escolha entre os métodos, tara da unidade, limite interno sem confundir com tolerância legal, declaração, prazo por armador, divergência com o terminal, retificação por versões, recusas, registros, exemplo fictício e 14 testes com resultado esperado.'
primary_question: 'Como calcular e enviar o VGM do contêiner, e o que o sistema precisa recusar, registrar e provar antes do aceite?'
proposed_path: /blog/vgm-conteiner-peso-bruto-verificado-calculo-sistema-aceite/
canonical_url: https://tornostudio.com/blog/vgm-conteiner-peso-bruto-verificado-calculo-sistema-aceite/
url_owner: Torno; destino editorial proposto, ainda não publicado.
audience: 'Comércio exterior, expedição, logística e TI de indústrias exportadoras que enviam VGM por planilha ou portal ou vão contratar um sistema.'
buyer_stage: 'Especificação, contratação e aceite de planilha controlada, módulo de comércio exterior, portal de armador integrado ou desenvolvimento sob medida.'
scope: 'Composição da massa bruta; métodos 1 e 2; tara marcada na unidade; tolerância e limite interno; responsável e assinatura; prazo; divergência com o terminal; retificação; massa máxima da placa; resumo de VERMAS e API; recusas; registros; exemplo fictício; aceite; escolha da solução.'
not_scope: 'Parecer jurídico ou aduaneiro; procedimento de certificação do método 2; regra completa de armador ou terminal; limite legal de peso do veículo; plano de peação; declaração de carga perigosa; leitura de indicador de balança; comparação ou ranking de software; resultado de cliente real.'
author_name: Henrique Pett
author_basis: Henrique Pett
created_at: '2027-01-01T11:27:01Z'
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
  - path: https://tornostudio.com/blog/balanca-rodoviaria-pesagem-integracao-sistema-aceite/
    reason: 'Trata bruto, tara e líquido do caminhão; aqui o ticket só entra como evidência do método 1.'
  - path: https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/
    reason: 'Trata a validade dos instrumentos; aqui a balança usada para pesar as parcelas.'
  - path: https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/
    reason: 'Trata a conferência de volumes; aqui a contagem que alimenta o método 2.'
  - path: https://tornostudio.com/blog/controle-lacres-carga-sistema-aceite/
    reason: 'Trata a custódia do lacre; aqui o lacre que fecha a composição do VGM.'
  - path: https://tornostudio.com/blog/demurrage-detention-conteiner-sistema-aceite/
    reason: 'Trata prazo e custo do contêiner; aqui só a consequência de perder o navio.'
  - path: https://tornostudio.com/blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/
    reason: 'Trata o manifesto da viagem rodoviária; o peso dele não substitui o VGM.'
  - path: https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/
    reason: 'Explica o reenvio sem duplicar; aqui aplicado à declaração de VGM.'
  - path: https://tornostudio.com/blog/criterios-aceite-mvp/
    reason: 'Explica como transformar regras em critérios verificáveis.'
  - path: https://tornostudio.com/diagnostico/
    reason: 'Conversa inicial para transformar as regras do VGM em requisitos e testes.'
claims_and_sources:
  - classification: FATO
    claim: 'Regra VI/2 da SOLAS: dois métodos para verificar a massa bruta; método 2 aprovado pela autoridade do país onde a estufagem terminou; documento assinado e entregue a tempo do plano de estiva; sem massa verificada, o contêiner não é carregado; vigor em 01/07/2016.'
    reference: 'https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/resolution%20MSC-380-94.pdf'
    entity: 'IMO, Resolução MSC.380(94)'
    source_date: '2014-11-21'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato relido na redação em 2027-01-01, por ferramenta que extrai e resume, às vezes de cópia armazenada; documento não lido na íntegra. Texto em inglês, traduzido pela Torno. Emendas posteriores não conferidas.'
  - classification: FATO
    claim: 'Composição da massa bruta; volumes selados com massa marcada; granel inadequado ao método 2; desconto de veículo e combustível; dois contêineres pesados separadamente; valor do terminal prevalece na divergência; máximo da placa não pode ser excedido; VGM não garante o embarque.'
    reference: 'https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/MSC.1%20Circ.1475.pdf'
    entity: 'IMO, circular MSC.1/Circ.1475'
    source_date: '2014'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato relido na redação em 2027-01-01, por ferramenta que extrai e resume, às vezes de cópia armazenada; documento não lido na íntegra. Orientação da IMO, lida em paráfrase. Revisões posteriores da circular não conferidas.'
  - classification: FATO
    claim: 'Portaria nº 164/DPC, de 2016: alcance, dois métodos, balança verificada, granel só pelo método 1, responsabilidade do embarcador, declaração assinada com CNPJ, CPF ou passaporte, decisão do armador na divergência; pesagem do terminal aceita se seguir o método 1 (item 4.7); sem tolerância, multa, prazo em horas ou prazo de guarda no texto lido.'
    reference: 'https://www.ibflogistics.com.br/portaria-no-164-dpc-de-25-de-maio-de-2016/'
    entity: 'Portaria nº 164/DPC, de 2016, em cópia da IBF'
    source_date: '2016-05-25'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato relido na redação em 2027-01-01, por ferramenta que extrai e resume, às vezes de cópia armazenada; documento não lido na íntegra. Cópia privada, não o DOU nem o site da Marinha. Vigência não confirmada em fonte oficial. As ausências foram apuradas por pergunta à ferramenta.'
  - classification: FATO
    claim: 'A SOLAS não dá margem de erro ao embarcador; estimar não vale; usar a tara marcada na unidade e consultar o operador em caso de falta ou dúvida; cut-off é assunto comercial.'
    reference: 'https://www.ttclub.com/media/files/tt-club/vgm/vgm-industry-faqs-us.pdf'
    entity: 'TT Club, World Shipping Council, ICHCA e GSF, perguntas frequentes sobre VGM'
    source_date: '2015-12'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato relido na redação em 2027-01-01, por ferramenta que extrai e resume, às vezes de cópia armazenada; documento não lido na íntegra. Documento do setor, não norma; anterior à vigência da regra.'
  - classification: FATO
    claim: 'Reino Unido: tolerância de fiscalização de 5% ou 500 kg, o que for maior.'
    reference: 'https://www.gov.uk/government/publications/verification-of-the-gross-mass-of-packed-containers-by-sea'
    entity: 'GOV.UK, MGN 534'
    source_date: '2020-04-28'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Vale para o Reino Unido, não para o Brasil.'
  - classification: FATO
    claim: 'Maersk, origem Brasil, desde 01/11/2024: US$ 300 por contêiner se VGM e instrução de embarque diferirem mais de 3.000 kg, se o VGM passar do máximo da placa ou ficar abaixo da tara.'
    reference: 'https://www.maersk.com/pt-br/news/articles/2024/09/16/update-wdf-weight-discrepancy-fee'
    entity: 'Maersk, aviso sobre a taxa WDF'
    source_date: '2024-09-16'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato relido na redação em 2027-01-01, por ferramenta que extrai e resume, às vezes de cópia armazenada; documento não lido na íntegra. Taxa comercial de um armador. Valor atual não confirmado; aviso global de 28/04/2026 mudou o momento da apuração, sem citar o Brasil.'
  - classification: FATO
    claim: 'A placa CSC traz a massa bruta máxima, e não a tara.'
    reference: 'https://www.wnti.co.uk/wp-content/uploads/2021/03/How-to-interpret-the-information-displayed-on-the-CSC-plate-of-an-ISO-general-purpose-container-final.pdf'
    entity: 'WNTI, guia sobre a placa CSC'
    source_date: 'SEM DADO'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Guia de associação do setor; o texto da Convenção CSC não foi lido. Outras páginas dizem que a tara está na placa.'
  - classification: FATO
    claim: 'MSC Brasil: VGM até 2 horas antes do deadline da carga; retificação possível após inspeção física; uma unidade sem VGM segura o lote; menção à Portaria 164.'
    reference: 'https://www.msc.com/bra?lang=pt-br'
    entity: 'MSC, página do Brasil'
    source_date: 'SEM DADO'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato relido na redação em 2027-01-01, por ferramenta que extrai e resume, às vezes de cópia armazenada; documento não lido na íntegra. Página sem data visível; regra de um armador, sujeita a mudança.'
  - classification: FATO
    claim: 'Hapag-Lloyd, em 2016: até 2 horas antes do deadline da carga, divulgado no site e na confirmação do booking.'
    reference: 'https://www.hapag-lloyd.com/content/dam/website/downloads/pdf/Customer%20Letter%20VGM%20deadline%20jun2016.pdf'
    entity: 'Hapag-Lloyd, carta a clientes'
    source_date: '2016-06'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Comunicado antigo; prazo atual não verificado.'
  - classification: FATO
    claim: 'TCP, em Paranaguá: comprovante de pesagem contratado pode servir de VGM; o peso mostrado no site não pode.'
    reference: 'https://www.tcp.com.br/wp-content/uploads/2026/12/antaq_TABELA-DE-PRECOS-E-SERVICOS-TCP-2027.pdf'
    entity: 'TCP, tabela de preços e serviços 2027'
    source_date: '2026-12'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Regra de um terminal; leiaute extraído com falhas, por isso nenhum preço foi citado.'
  - classification: FATO
    claim: 'VERMAS: código 9 para original, 5 para substituição e 1 para cancelamento.'
    reference: 'https://smdg.org/wp-content/uploads/MIGs/VERMAS/SMDG_MIG_VERMAS_D24A_1.1.0.pdf'
    entity: 'SMDG, guia VERMAS D.24A, versão 1.1.0'
    source_date: '2026-03-11'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Cada armador pode exigir perfil próprio de mensagem.'
  - classification: FATO
    claim: 'Primeiro padrão de API de VGM da DCSA publicado em 18/11/2025.'
    reference: 'https://dcsa.org/newsroom/vgm-standard-release'
    entity: 'DCSA, comunicado'
    source_date: '2025-11-18'
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Extrato lido em 2027-01-01 na pesquisa do artigo, por ferramenta que extrai e resume, às vezes de cópia armazenada; não reaberto na redação; documento não lido na íntegra. Adoção por armador não verificada.'
  - classification: HIPÓTESE
    claim: 'A metalúrgica, os contêineres, pesos, datas, limite interno de 1% e testes são modelo editorial.'
    reference: 'Modelo editorial; contas executadas em Python/Decimal em 01/01/2027. VGM 28.110 kg; terminal 28.320 kg; diferença 210 kg, 0,75% do declarado; líquido em vez de bruto 27.030 kg, 4,77%; método 1 28.146 kg; retificação 27.523 kg; contêiner de 20 pés 30.880 kg, excesso de 400 kg.'
    entity: Torno
    checked_at: '2027-01-01T11:27:01Z'
    limit: 'Não representam cliente, empresa nem sistema entregue. O limite de 1% é hipótese de política interna, não norma. Sem revisão de especialista em comércio exterior ou direito marítimo.'
---

*Leitura estimada: 11 minutos.*

**O VGM do contêiner é a soma de tudo o que está dentro dele com a tara, o peso do contêiner vazio.** A sigla vem de *verified gross mass*, massa bruta verificada. Você pode pesar o contêiner cheio ou pesar cada parte e somar. Estimar não vale. O sistema precisa mostrar a origem de cada peso e guardar cada versão enviada.

Uma metalúrgica fictícia deveria declarar 28.110 kg. Com o peso líquido do produto no lugar do bruto, declararia 27.030 kg: 1.080 kg a menos. O terminal mediu 28.320 kg. A diferença para o valor errado é de 4,77%, e um alerta ajustado em 5% ficaria em silêncio.

**Limites deste texto.** O exemplo é fictício. As fontes foram lidas com ferramenta que extrai e resume, e não houve revisão de especialista em comércio exterior. A norma brasileira foi lida em cópia privada. Confirme a vigência e o procedimento com a Capitania dos Portos e com o armador, a empresa que opera o navio.

## O que entra na conta do VGM

A regra internacional está na SOLAS, a convenção sobre segurança da vida humana no mar. Uma [circular da IMO](https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/MSC.1%20Circ.1475.pdf), a Organização Marítima Internacional, inclui na massa bruta a tara, os volumes, os paletes, a embalagem e o material que prende a carga. Prender a carga é a **peação**. Encher o contêiner é a **estufagem**.

Este é o contêiner de 40 pés do exemplo, estufado em 12/01/2027:

| Parcela | Conta | Peso (kg) | Origem |
|---|---|---:|---|
| Produto líquido | 800 caixas × 28,00 | 22.400 | Pesagem do lote |
| Embalagem | 800 × 1,35 | 1.080 | Pesagem |
| Paletes | 20 × 24,5 | 490 | Pesagem do dia |
| Filme e cantoneira | 20 × 0,9 | 18 | Pesagem |
| Peação e estiva | madeira 148 + cintas 22 + bolsas de ar 12 | 182 | Pesagem |
| **Carga total** | | **24.170** | |
| Tara marcada na unidade | Leitura na porta | 3.940 | Foto |
| **VGM** | 24.170 + 3.940 | **28.110** | |

![Exemplo fictício. As parcelas do VGM de um contêiner, método 2: produto líquido, 22.400 kg; embalagem, 1.080 kg; paletes, 490 kg; filme e cantoneira, 18 kg; peação e estiva, 182 kg; tara marcada na unidade, 3.940 kg. Total: 28.110 kg. Uma aba solta mostra que, sem a peação, o VGM sairia 27.928 kg.](./torno-vgm-conteiner-planificado.svg)

*Exemplo fictício: o VGM só fecha quando todas as parcelas estão presentes. Ilustração original Torno Studio, 2027.*

A quantidade de caixas vem da [conferência da expedição](https://tornostudio.com/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/). Se o pedido mudou e a contagem não acompanhou, a soma estará certa para uma carga que não existe.

O peso do produto no cadastro costuma ser o líquido, usado em venda e nota. Crie um campo separado para o bruto.

## Método 1 ou método 2: qual usar

A [Resolução MSC.380(94)](https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/resolution%20MSC-380-94.pdf), que alterou a SOLAS, prevê dois caminhos:

| | Método 1 | Método 2 |
|---|---|---|
| O que se pesa | O contêiner cheio e fechado | Cada volume, palete e material |
| De onde vem a tara | Já está na pesagem | Da marcação na unidade |
| Serve melhor para | Granel (obrigatório), carga variada ou pouca informação por item | Volumes padronizados e pesados na fábrica |
| Risco comum | Não descontar veículo ou combustível | Esquecer uma parcela |

No Brasil, o texto de referência é a [Portaria nº 164/DPC, de 2016](https://www.ibflogistics.com.br/portaria-no-164-dpc-de-25-de-maio-de-2016/). DPC é a Diretoria de Portos e Costas, da Marinha. Pela cópia lida, a portaria alcança contêiner cheio embarcado no país, para exportação ou cabotagem, em navio sujeito à SOLAS. Cabotagem é o transporte entre portos brasileiros. Há três regras que o sistema deve conhecer:

- **Granel só pelo método 1.** Sucata e grãos soltos são exemplos.
- **Um peso por contêiner.** Dois contêineres no mesmo veículo são pesados separadamente.
- **Volume selado na origem** e com massa marcada de forma permanente não precisa ser pesado de novo.

**O método 2 tem uma dúvida aberta.** A SOLAS exige que ele seja aprovado pela autoridade do país onde a estufagem terminou. A cópia da portaria exige balança aprovada e verificada pelo Inmetro, mas não descreve um procedimento de certificação. Pergunte à Capitania e ao armador o que aceitam. Mantenha também a [validade da balança](https://tornostudio.com/blog/calibracao-instrumentos-medicao-sistema-aceite/) ligada a cada pesagem.

### Conferir um método com o outro

O conjunto do exemplo passou por uma balança e marcou 44.098 kg. O motorista estava fora:

```text
44.098 - cavalo 8.800 - carreta 6.900 - combustível 252 = 28.146 kg
```

São 36 kg acima do método 2. Aqui, a tara do cavalo não inclui combustível. Sem descontá-lo, o resultado subiria para 28.398 kg. O registro do ticket está no artigo sobre [balança rodoviária](https://tornostudio.com/blog/balanca-rodoviaria-pesagem-integracao-sistema-aceite/).

Com dois contêineres de 20 pés, de 17.240 kg e 12.860 kg, a soma é 30.100 kg, já sem o veículo. Dividir por dois daria 15.050 kg para cada um: um erro de 2.190 kg em ambos.

## A tara é a da unidade, não a média do tipo

Contêineres do mesmo tamanho têm taras diferentes. O [guia de perguntas do setor](https://www.ttclub.com/media/files/tt-club/vgm/vgm-industry-faqs-us.pdf), assinado pelo TT Club e outras entidades, manda usar a tara marcada no próprio contêiner. Se ela faltar ou parecer errada, consulte o operador da unidade.

Não confunda essa marcação com a placa de segurança CSC, da convenção sobre contêineres seguros. Segundo um [guia da WNTI](https://www.wnti.co.uk/wp-content/uploads/2021/03/How-to-interpret-the-information-displayed-on-the-CSC-plate-of-an-ISO-general-purpose-container-final.pdf), a placa traz a massa bruta máxima, não a tara. Peça foto das duas.

No exemplo, uma tara genérica de 3.750 kg tiraria 190 kg do VGM. O erro se repetiria em todo embarque que usasse o cadastro.

## Tolerância: não trate 5% como regra brasileira

A SOLAS não dá margem de erro ao embarcador, segundo o mesmo [guia do setor](https://www.ttclub.com/media/files/tt-club/vgm/vgm-industry-faqs-us.pdf). Embarcador é quem contrata o transporte e consta como tal no conhecimento de embarque. A cópia da [Portaria nº 164/DPC, de 2016](https://www.ibflogistics.com.br/portaria-no-164-dpc-de-25-de-maio-de-2016/) também não traz percentual.

Os 5% que circulam têm outra origem. O [Reino Unido](https://www.gov.uk/government/publications/verification-of-the-gross-mass-of-packed-containers-by-sea), por exemplo, usa 5% ou 500 kg, o que for maior, só como orientação para quem fiscaliza. Isso não autoriza o embarcador a errar, e não encontrei norma brasileira que adote esse percentual.

Ainda assim, recomendo um **limite interno de alerta**, para decidir quando alguém investiga. A metalúrgica fictícia adotou 1% do VGM declarado, ou 281,1 kg. Veja como cada erro comum apareceria diante dos 28.320 kg do terminal:

| Erro | VGM informado (kg) | Terminal menos declarado (kg) | % do declarado | Alerta de 1% | Alerta de 5% |
|---|---:|---:|---:|---|---|
| Nenhum | 28.110 | 210 | 0,75% | Passa | Passa |
| Palete de cadastro, 18 kg | 27.980 | 340 | 1,22% | Barra | **Passa** |
| Peação esquecida | 27.928 | 392 | 1,40% | Barra | **Passa** |
| Tara genérica de 3.750 kg | 27.920 | 400 | 1,43% | Barra | **Passa** |
| Paletes e filme esquecidos | 27.602 | 718 | 2,60% | Barra | **Passa** |
| Líquido em vez de bruto | 27.030 | 1.290 | 4,77% | Barra | **Passa** |
| Quatro erros juntos* | 26.150 | 2.170 | 8,30% | Barra | Barra |
| Tara somada duas vezes | 32.050 | -3.730 | -11,64% | Barra | Barra |
| Tara esquecida | 24.170 | 4.150 | 17,17% | Barra | Barra |

\* Peso líquido, tara genérica, sem paletes e filme, sem peação.

![Exemplo fictício. Diferença entre a pesagem do terminal, 28.320 kg, e o VGM declarado, em oito erros. Ficam abaixo de 5%: palete de cadastro, 1,22%; peação esquecida, 1,40%; tara genérica, 1,43%; paletes e filme esquecidos, 2,60%; líquido em vez de bruto, 4,77%. Passam de 5%: quatro erros juntos, 8,30%; tara somada duas vezes, 11,64%; tara esquecida, 17,17%. Todos os oito passam de 1%.](./torno-vgm-mare-pedras.svg)

*Exemplo fictício: um limite de 5% esconde cinco dos oito erros; o de 1% mostra todos. Ilustração original Torno Studio, 2027.*

O 1% não é um número mágico. Ele separou bem porque o terminal do exemplo mediu 210 kg a mais. Com outra pesagem, um erro pequeno poderia passar. A defesa principal é exigir todas as parcelas; o limite vem depois.

## Quem declara e o que vai na declaração

O embarcador responde pelo VGM, mesmo que outra empresa pese. A [portaria](https://www.ibflogistics.com.br/portaria-no-164-dpc-de-25-de-maio-de-2016/) pede declaração assinada por pessoa autorizada, com CNPJ, CPF ou passaporte. A [SOLAS](https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/resolution%20MSC-380-94.pdf) admite assinatura eletrônica. O documento deve chegar ao armador e ao terminal.

No sistema, separe quem pesou, quem calculou e quem assinou. A lista de pessoas autorizadas precisa de início e fim de validade.

O peso do [MDF-e](https://tornostudio.com/blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/), o manifesto da viagem rodoviária, não substitui o VGM. A pesagem do terminal pode servir: pela cópia da portaria, ela vale se seguir as regras do método 1. Mas o número exibido no site pode não bastar. A [TCP, em Paranaguá](https://www.tcp.com.br/wp-content/uploads/2026/12/antaq_TABELA-DE-PRECOS-E-SERVICOS-TCP-2027.pdf), aceita o comprovante do serviço de pesagem contratado, mas não o peso mostrado no site.

## Prazo: consulte cada armador e viagem

A portaria fala em antecedência suficiente, sem fixar horas. Quem define o **cut-off**, a hora-limite, é o armador ou o terminal.

A [MSC no Brasil](https://www.msc.com/bra?lang=pt-br) pede o VGM até 2 horas antes do prazo final da carga. A página não tem data visível. Um [comunicado da Hapag-Lloyd](https://www.hapag-lloyd.com/content/dam/website/downloads/pdf/Customer%20Letter%20VGM%20deadline%20jun2016.pdf) de 2016 trazia a mesma antecedência e remetia ao prazo publicado no site e na confirmação da reserva. Use os dois como exemplo, não como regra para o seu embarque.

Guarde o prazo com fonte, fuso e hora da consulta. Sem VGM, o contêiner não embarca. A circular da IMO admite que o comandante ou o terminal o obtenha em nome do embarcador, com custo a combinar. Na MSC, uma unidade sem VGM segura o lote inteiro. Perder o navio ainda pode gerar [custo de permanência do contêiner](https://tornostudio.com/blog/demurrage-detention-conteiner-sistema-aceite/).

Ter o VGM também não garante o embarque. O comandante pode recusar a unidade por segurança.

## Quando o terminal encontra outro peso

Aqui, os dois documentos lidos divergem:

- **Circular da IMO:** usa-se a [massa verificada obtida pelo terminal](https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/MSC.1%20Circ.1475.pdf).
- **Portaria nº 164/DPC, de 2016:** a decisão sobre o valor do plano de carregamento [cabe só ao armador](https://www.ibflogistics.com.br/portaria-no-164-dpc-de-25-de-maio-de-2016/).

O sistema não deve escolher sozinho. Guarde os dois pesos, calcule a diferença, avise o responsável e registre a decisão do armador. Nunca troque o valor declarado sem deixar rastro.

Há também um gatilho comercial. Desde novembro de 2024, a [Maersk anuncia taxa de US$ 300](https://www.maersk.com/pt-br/news/articles/2024/09/16/update-wdf-weight-discrepancy-fee) por contêiner com origem no Brasil em três casos:

- VGM e instrução de embarque diferem mais de 3.000 kg;
- o VGM passa do máximo da placa;
- o VGM é menor que a tara.

Confirme o valor atual. Os 3.000 kg definem uma cobrança; não são tolerância legal.

Antes de comparar, confira a base. Uma instrução com 24.170 kg, só de carga, contra um VGM de 28.110 kg mostra 3.940 kg de diferença. É a tara, não um erro de pesagem.

## Retificação: nova versão, nunca sobrescrita

O VGM vale para uma composição: esta carga, este contêiner, este [lacre](https://tornostudio.com/blog/controle-lacres-carga-sistema-aceite/). Se algo muda, recomendo recalcular.

No exemplo, uma inspeção retira 20 caixas depois do envio. Cada caixa bruta pesa 29,35 kg, e o resto não muda:

```text
versão 1: 28.110 kg
retirada: 20 x 29,35 = 587 kg
versão 2: 28.110 - 587 = 27.523 kg
```

![Exemplo fictício. Retificação do VGM: a versão 1, original, código 9, declara 28.110 kg; a inspeção retira 20 caixas, menos 587 kg; a versão 2, substituição, código 5, declara 27.523 kg. A versão 1 continua guardada. Uma linha de cut-off antes da versão 2 lembra de conferir o prazo.](./torno-vgm-carta-sanfona.svg)

*Exemplo fictício: a correção cria a versão 2 e preserva a versão 1. Ilustração original Torno Studio, 2027.*

A versão 2 precisa de motivo, data, assinatura e novo envio. A MSC informa que pode receber retificação após inspeção física da alfândega. Com outro armador, ou depois do cut-off, pergunte antes se a correção é aceita e quanto custa.

Na troca eletrônica, o formato VERMAS tem [códigos próprios](https://smdg.org/wp-content/uploads/MIGs/VERMAS/SMDG_MIG_VERMAS_D24A_1.1.0.pdf): 9 para original, 5 para substituição e 1 para cancelamento. Há ainda um [padrão de API da DCSA](https://dcsa.org/newsroom/vgm-standard-release), associação de armadores, publicado em novembro de 2025. API é uma conexão direta entre sistemas. Pergunte ao armador qual formato ele aceita e como confirma o recebimento.

## O que o sistema deve recusar

O VGM pode estar certo e o contêiner, pesado demais. Uma unidade de 20 pés com 28.600 kg de carga e 2.280 kg de tara soma 30.880 kg. Se a placa permite 30.480 kg, há 400 kg de excesso. O limite do veículo na estrada é outra conta, com regra própria.

Recomendo bloquear:

- parcela sem peso, unidade ou origem;
- peso líquido, estimado ou "a confirmar" usado como definitivo;
- tara média do tipo;
- VGM menor que a tara ou maior que o máximo da placa;
- granel pelo método 2;
- peso único dividido entre dois contêineres;
- balança sem verificação válida;
- assinatura de pessoa fora da lista;
- troca de carga, contêiner ou lacre sem novo cálculo;
- exclusão de versão enviada.

A mensagem deve dizer o que falta e quem resolve. Carga perigosa exige declaração própria, fora do VGM.

## Registros a guardar

| Grupo | O que guardar |
|---|---|
| Embarque | Reserva, contêiner, lacre, embarcador, local da estufagem |
| Pesos | Parcelas, quantidade, balança, data, operador; ticket no método 1 |
| Evidência | Fotos da tara e da placa |
| Declaração | VGM, unidade, método, arredondamento, signatário e autorização |
| Prazo | Cut-off, fonte, fuso e hora da consulta |
| Envio | Mensagem, retorno do destino, versões e motivos |
| Divergência | Peso do terminal, diferença, base do percentual e decisão do armador |

A cópia da portaria não fixa prazo de guarda. O jurídico da empresa deve definir.

## 14 testes de aceite do VGM

Rode os casos em ambiente de teste, com os dados do exemplo. O artigo sobre [critérios de aceite](https://tornostudio.com/blog/criterios-aceite-mvp/) ajuda a escrever outros.

| Nº | Entrada | Resultado esperado |
|---|---|---|
| 1 | Exemplo completo, método 2 | 28.110 kg, com seis parcelas e a origem de cada uma |
| 2 | Cadastro só com peso líquido | Bloqueia; nunca envia 27.030 kg |
| 3 | Tara de 3.750 kg vinda do tipo | Bloqueia; pede a tara marcada e a foto |
| 4 | Paletes ou peação em branco | Bloqueia; zero só com confirmação e motivo |
| 5 | Palete com 18 kg no cadastro e 24,5 kg na pesagem | Usa 24,5 kg; mostra 130 kg de diferença nos 20 paletes |
| 6 | Terminal informa 28.320 kg | Mostra 210 kg e 0,75%; guarda os dois pesos |
| 7 | Declarado 27.030 kg; terminal 28.320 kg | Mostra 4,77%; abre divergência; registra a decisão do armador |
| 8 | 20 pés: carga 28.600, tara 2.280, máximo 30.480 kg | Recusa por excesso de 400 kg |
| 9 | Número do contêiner com dígito verificador errado; depois, troca por unidade de tara 3.880 kg | Recusa o número; após a troca, exige novo cálculo: 28.050 kg |
| 10 | Sucata a granel pelo método 2 | Recusa; exige método 1 |
| 11 | Um ticket de 30.100 kg para dois contêineres | Recusa 15.050 kg para cada; pede pesagens separadas |
| 12 | Inspeção retira 20 caixas após o envio | Cria versão 2 com 27.523 kg, motivo e assinatura; preserva a 1 |
| 13 | Cut-off às 18h em UTC; envio sem retorno; segundo clique | Mostra 15h de Brasília; mantém "enviado", não "aceito"; não duplica |
| 14 | Instrução de 24.170 kg, sem tara, contra VGM de 28.110 kg | Aponta base diferente e 3.940 kg; com tara nos dois lados, diferença zero |

**Recomendo reprovar o aceite** se falhar qualquer um dos testes 1, 2, 3, 4, 8, 9, 10, 11 ou 12. São falhas que produzem um VGM errado, aceitam um contêiner que não pode embarcar ou apagam a prova. Para o teste 13, veja como tratar [evento duplicado](https://tornostudio.com/blog/integracao-evento-duplicado-regra-negocio/).

## Quando a planilha basta

**Planilha** pode bastar com poucos embarques, carga padronizada e um ou dois armadores. Trave as fórmulas, torne todas as parcelas obrigatórias e salve um arquivo por versão. Uma segunda pessoa confere a tara pela foto.

**Sistema** passa a fazer sentido quando há vários turnos, armadores ou locais de estufagem, ou quando ninguém consegue dizer qual versão foi aceita. Pode ser um módulo pronto. Leve os 14 testes à demonstração.

**Sob medida** cabe em uma lacuna delimitada, como ligar balança, expedição e portal do armador. A soma é simples. O trabalho está na origem dos pesos, nas versões e no retorno do envio.

## O que não foi conferido

- A vigência da Portaria nº 164/DPC, de 2016, no Diário Oficial ou no site da Marinha.
- Se existe procedimento brasileiro próprio para certificar o método 2.
- Multa brasileira por VGM errado. A cópia da portaria não traz valor.
- Regra de divergência dos principais terminais do país.
- Campos exigidos por cada armador no VERMAS ou na API.

## Próximo passo

Separe três embarques recentes e refaça o VGM a partir das pesagens, sem olhar o valor enviado. Anote cada parcela sem origem. Leve essa lista à [conversa de diagnóstico](https://tornostudio.com/diagnostico/) para transformá-la em requisitos e testes de aceite.

*Fontes consultadas em 1º de janeiro de 2027 com ferramenta que extrai e resume, às vezes de cópia armazenada, sem leitura integral. Empresa, contêineres, pesos e limite de 1% do exemplo são fictícios. O texto não substitui orientação do armador, da autoridade marítima ou de especialista.*
