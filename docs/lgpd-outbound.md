# LGPD no outbound B2B da Torno

Escopo: e-mails frios para gestores de indústrias têxteis de SC com 200+ funcionários, cerca de 50 por dia, enviados para o e-mail corporativo.
Pesquisa feita em 29/11/2026. **[ADV]** marca o que precisa da confirmação de um advogado.

## Respostas curtas

**1. Base legal e LIA.** Use o **legítimo interesse** (LGPD, art. 7º, IX, e art. 10, I: "apoio e promoção de atividades do controlador"). Consentimento não funciona, porque ninguém consentiu antes do primeiro e-mail.
A lei não diz em nenhum artigo "faça um LIA". Mas o art. 37 exige registrar as operações "especialmente quando baseado no legítimo interesse", e o guia da ANPD diz que o tratamento com essa base "deve ser precedido de um teste de balanceamento" (Anexo II, p. 46). Ele chama o teste de "boa prática e medida recomendável" (p. 30-31) e diz que, em caso de baixo impacto, ele "pode ser breve ou simplificado" (p. 30).
→ **Faça o LIA por escrito, com data, antes do primeiro envio.** Uma página basta (modelo abaixo).

**2. Coleta.** Só dados profissionais ligados à oferta: nome, cargo, empresa, e-mail corporativo, fonte e data da coleta (art. 10, §1º: "estritamente necessários").
- *Site da empresa:* pode. É dado de acesso público usado em contexto profissional (art. 7º, §§3º e 7º).
- *LinkedIn:* pode ler e anotar à mão. **Não** use scraper nem extensão: o User Agreement do LinkedIn (seção 8.2) proíbe. Isso é risco de contrato e de conta, não de LGPD, mas é real.
- *Ferramentas de enriquecimento:* só com contrato. Peça ao fornecedor a origem dos dados e a base legal dele. Não compre lista pronta. Se a ferramenta for estrangeira (Apollo, Hunter etc.), há transferência internacional, e desde 23/08/2025 é preciso usar as cláusulas-padrão da Res. CD/ANPD nº 19/2024. **[ADV]**
- *Adivinhar nome.sobrenome@empresa (método do Mateus):* não é ilegal por si só. Mas o endereço não foi "tornado manifestamente público" pelo titular (art. 7º, §4º), e isso enfraquece a "legítima expectativa". Compense dizendo no rodapé como você chegou ao endereço. Verificadores de e-mail também são operadores (contrato). **[ADV]**
- *Nunca:* e-mail pessoal (Gmail, Hotmail), telefone pessoal, foto, idade, dado sensível (o legítimo interesse não vale para dado sensível).

**3. O que cada e-mail precisa ter.** A identificação do controlador (nome empresarial + CNPJ), de onde veio o dado, a finalidade, a base legal, um jeito simples de sair e um canal para exercer direitos (arts. 9º e 10, §2º). O guia da ANPD usa justamente o "mecanismo de descadastramento ao final dos e-mails" como salvaguarda (exemplo 5, p. 17-18). Também: remetente real, assunto que não engana, sequência curta.

**4. Retenção e saída.** A lei não fixa prazo. O dado tem de ser apagado quando a finalidade termina ou quando o titular pede (arts. 15 e 16). Sugestão:
- **Sem resposta:** apagar 90 dias depois do último envio (máx. 3 e-mails).
- **Respondeu com interesse:** vira negociação, registre no CRM.
- **Pediu para sair:** parar **no mesmo dia**, apagar os dados e manter só o e-mail e a data numa **lista de bloqueio** para não escrever de novo. Um hash continua sendo dado pessoal, então a lista também precisa de base legal (legítimo interesse em respeitar a oposição). **[ADV]**
- **Pediu acesso ou origem:** resposta simplificada imediata; a declaração completa (com a **origem do dado**) sai em até 15 dias (art. 19), prazo que dobra para agente de pequeno porte. Por isso, guarde fonte e data de cada contato.

**5. Obrigações mais leves.** Sim, em parte. O empresário individual (art. 966 do CC), inclusive o MEI, está entre os **agentes de tratamento de pequeno porte** (Res. CD/ANPD nº 2/2022, art. 2º, II), desde que a receita fique dentro do limite da LC 123 e que não haja grupo econômico nem tratamento de **alto risco** (art. 3º). Os benefícios:
- não precisa indicar encarregado (DPO), mas **precisa de um canal** de contato (art. 11);
- registro das operações simplificado, com modelo da ANPD de jun/2023 (art. 9º);
- política de segurança simplificada (art. 13);
- **prazos em dobro** para atender titulares, responder à ANPD e comunicar incidentes (art. 14).

**Não muda:** a base legal, a transparência, os direitos do titular, o LIA, a segurança e as sanções.
Atenção: o alto risco exige um critério geral **e** um específico (art. 4º). Personalizar ou pontuar leads com IA pode contar como "tecnologia emergente" ou "decisão automatizada"; somado a um volume grande, isso tira o benefício. Com 50 por dia e pessoas escrevendo os e-mails, você fica longe disso. **[ADV]**

## Checklist

Antes do 1º envio
- [ ] LIA assinado e datado (modelo abaixo); revisar a cada 6 meses ou quando o método mudar
- [ ] Registro das operações no modelo simplificado da ANPD
- [ ] Página /privacidade com uma seção "Prospecção comercial" (hoje ela fala só do site) e `PUBLIC_LEGAL_NAME`/`PUBLIC_LEGAL_ID` preenchidos em produção, para o controlador aparecer
- [ ] E-mail de privacidade funcionando e lido todo dia
- [ ] Contratos ou termos aceitos com as ferramentas de envio, enriquecimento e verificação; cláusulas-padrão se o servidor ficar fora do Brasil **[ADV]**

Coleta
- [ ] Só cargos ligados à oferta (diretoria, operações, produção, TI)
- [ ] Planilha com: nome, cargo, empresa, e-mail, **fonte, data da coleta**, status
- [ ] Nada de e-mail pessoal, dado sensível ou scraping do LinkedIn

Envio
- [ ] Rodapé abaixo em todos os e-mails
- [ ] No máx. 3 e-mails por pessoa em cerca de 3 semanas; parar quando a pessoa responder
- [ ] Sem perfilamento automatizado e sem dado pessoal além do profissional

Depois
- [ ] "Sair" atendido no mesmo dia, com o e-mail na lista de bloqueio
- [ ] Contatos sem resposta apagados 90 dias depois do último envio
- [ ] Pedidos de acesso respondidos com fonte e data (art. 19)
- [ ] Incidente (vazamento da planilha, conta invadida): comunicar à ANPD e aos titulares no prazo em dobro **[ADV]**

## Rodapé pronto

```
—
[Nome empresarial] (Torno), CNPJ [00.000.000/0001-00], [Cidade]/SC.
Por que você recebeu: vi seu nome e cargo em [site da {Empresa} / LinkedIn] e escrevi para o
seu e-mail corporativo [, montado pelo padrão de e-mails da {Empresa}]. Uso esses dados só para
apresentar a Torno a gestores da indústria, com base no legítimo interesse (LGPD, art. 7º, IX).
Não quer mais receber? Responda "sair": apago seus dados e não escrevo de novo.
Pedidos sobre seus dados: [privacidade@dominio] · [dominio]/privacidade
```

Use o trecho entre colchetes só quando o endereço tiver sido deduzido. **[ADV]**: revisar o texto final.

## Modelo de LIA (1 página, estrutura do Anexo II do guia da ANPD)

```
TESTE DE LEGÍTIMO INTERESSE: Prospecção B2B por e-mail
Controlador: [Nome empresarial], CNPJ [ ] · Preenchido por: [ ] · Data: [ ] · Revisão: [+6 meses]

Dados tratados: nome, cargo, empresa, e-mail corporativo, fonte e data da coleta.
Titulares: gestores de indústrias têxteis de SC com 200+ funcionários. Sem dados sensíveis,
sem dados de crianças ou adolescentes.
Base legal: legítimo interesse (art. 7º, IX; art. 10, I).

1. FINALIDADE
- Interesse: apresentar os serviços da Torno a empresas que podem precisar deles
  (promoção da atividade do controlador, art. 10, I).
- Compatível com a lei? Sim: comunicação comercial lícita, B2B, sem dado sensível.
- Situação concreta: lista fechada de [N] empresas do setor têxtil de SC; oferta [diagnóstico X]
  ligada à função do destinatário.

2. NECESSIDADE
- Necessário? Sim: sem contato direto não há como apresentar a oferta a quem decide.
- Meio menos intrusivo? E-mail corporativo é menos invasivo que ligação ou WhatsApp pessoal;
  e-mail genérico (contato@) é usado quando existir e for adequado.
- Minimização: só os 6 campos acima; nada pessoal; até 3 envios; ~50/dia.

3. BALANCEAMENTO E SALVAGUARDAS
- Legítima expectativa: sem relação prévia (ponto fraco), mas dado profissional, de fonte
  pública (site/LinkedIn) [ou endereço deduzido do padrão do domínio], usado no contexto do
  cargo. É razoável um gestor industrial receber oferta B2B no e-mail de trabalho.
- Impacto: baixo (incômodo de receber um e-mail). Sem decisão automatizada, sem perfilamento,
  sem compartilhamento ou venda.
- Riscos: e-mail indesejado; vazamento da planilha.
- Salvaguardas: rodapé com identificação, origem, base legal e descadastro; saída atendida no
  mesmo dia; lista de bloqueio; exclusão 90 dias depois do último envio; planilha com acesso
  restrito e 2FA; contratos com as ferramentas.
- Canal de direitos: [privacidade@dominio]; resposta com a origem do dado (art. 19).

CONCLUSÃO: É possível usar o legítimo interesse? [Sim/Não]
Comentários: reavaliar se o volume, a fonte ou o uso de IA mudarem.
Data / Local / Assinatura: [ ]
```

## Fontes

- LGPD, Lei 13.709/2018 (texto compilado): https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm (arts. 5º, 6º, 7º, 9º, 10, 15, 16, 18, 19, 37, 41)
- ANPD, Guia Orientativo "Legítimo Interesse" (fev/2024), lido no PDF: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_legitimo_interesse.pdf (p. 17-18 exemplo 5; p. 22-23 legítima expectativa; p. 25-26 registro; p. 30-31 teste; Anexos I e II, p. 39-52)
- Res. CD/ANPD nº 2/2022 (pequeno porte), DOU: https://www.in.gov.br/en/web/dou/-/resolucao-cd/anpd-n-2-de-27-de-janeiro-de-2022-376562019 (o DOU estava fora do ar; o texto foi lido em https://www.normasbrasil.com.br/norma/resolucao-2-2022_426801.html, arts. 2º, 3º, 4º, 9º, 11, 13, 14). Não conferi se houve alteração posterior.
- Modelo de registro simplificado da ANPD (jun/2023): https://www.gov.br/participamaisbrasil/tomada-de-subsidios-sobre-modelo-de-registro-de-atividades-de-tratamento-de-dados-pessoais-
- Res. CD/ANPD nº 19/2024 (transferência internacional; prazo das cláusulas-padrão terminou em 23/08/2025), resumo de escritório: https://lefosse.com/noticias/alerta/transferencia-internacional-de-dados-prazo-para-adocao-das-clausulas-padrao-da-anpd-se-encerra-em-23-de-agosto/
- LinkedIn, Prohibited software and extensions: https://www.linkedin.com/help/linkedin/answer/a1341387
