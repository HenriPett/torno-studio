# Primeiro e-mail da Torno: têxteis de SC (rascunho)

> Rascunho de 29/11/2026. Nada foi enviado e nenhuma conta foi criada.
> Público: indústrias têxteis de SC com 200+ funcionários, foco em Jaraguá do Sul e região.
> Método: o do Mateus, registrado no Segundo Cérebro em 07/11 e 12/11/2026.
> Oferta: opção B da sessão "Oferta do e-mail" (diagnóstico pago, sem preço no e-mail, garantia em uma frase).
> LGPD: rodapé e limites de `docs/lgpd-outbound.md` (branch `claude/tender-fermi-xm6hfy`).
> Este arquivo tem só modelos. Nomes de pessoas, destinatários e endereços ficam fora do repositório.

## 1. O gancho e o que dá para afirmar

Conferido no texto da emenda no Planalto e nas notícias oficiais do MTE e do STF:

- A EC 141/2026 foi publicada em 16/10/2026. Dois meses depois, em **16/12/2026**, a jornada normal passa a no máximo **42 horas semanais**, com **2 dias de repouso** semanal remunerado, um deles preferencialmente no domingo (art. 6º, I; art. 7º, XV). O MTE e o STF usam a data de 16/12.
- Em **16/12/2027**, o limite passa a **40 horas** (art. 6º, II).
- O salário não pode ser reduzido, inclusive os pisos (art. 2º).
- Na mesma data de 16/12/2026, "ficarão sem efeito as cláusulas de convenções e acordos coletivos de trabalho sobre duração do trabalho e do repouso semanal remunerado incompatíveis" com a emenda (art. 3º).
- A emenda não mexe nos turnos ininterruptos de revezamento (6 horas, art. 7º, XIV).

Não afirmar nos e-mails:

- Regras de turno de revezamento e 12x36. O Decreto 13.173/2026 e a Portaria MTE 2.041/2026 tratam delas, mas a CNI contesta as duas no STF (ADI 8051, 26/11/2026). A liminar nas ADIs 8041 e 8042 ainda depende do Plenário.
- Qualquer número de "empresas despreparadas". A pesquisa da Fecomércio SC (54%) é do comércio, não da indústria.
- Qualquer conselho jurídico. O e-mail oferece a conta de escala e custo; o acordo com o sindicato fica com o RH e o jurídico da empresa.

Fontes:

- [EC 141/2026 no Planalto](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm)
- [MTE, portaria com regras complementares (23/11/2026)](https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/novembro/governo-federal-publica-portaria-com-regras-complementares-para-aplicacao-da-escala-5x2)
- [STF mantém a regra de transição (12/11/2026)](https://noticias.stf.jus.br/postsnoticias/stf-mantem-regra-de-transicao-para-implementacao-da-jornada-5x2/)
- [STF, CNI questiona as normas do Executivo (26/11/2026)](https://noticias.stf.jus.br/postsnoticias/cni-questiona-no-stf-normas-do-executivo-que-regulamentam-escala-5x2/)
- [Decreto 13.173/2026 no Planalto](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13173.htm)

O segundo gancho, para o follow-up 1, é o equivalente da frase do Mateus ("seus concorrentes já estão lá"), com o número oficial: cerca de 4 em cada 10 indústrias têxteis com 100 ou mais pessoas usam IA, e cerca de 1 em cada 10 usa na produção ([IBGE, PINTEC Semestral 2024, tab. 1.3.3](https://ftp.ibge.gov.br/Industrias_Extrativas_e_de_Transformacao/Pesquisa_de_Inovacao_Semestral/2024/Indicadores_tematicos/PINTEC_Semestral_2024_Indicadores_Tematicos_CNAE.xlsx)). São os mesmos números da landing `/para/textil/`.

## 2. Campos de cada envio

| Campo | O que entra |
|---|---|
| `{{Nome}}` | Primeiro nome do destinatário (vem da planilha de contatos, fora do repositório) |
| `{{Empresa}}` | Nome comercial (Malwee, Lunelli…) |
| `{{GANCHO}}` | Uma frase com fato público e recente da empresa, da seção 5 |
| `{{PONTE}}` | Uma frase que liga o fato às 42 horas, da seção 5 |
| `{{FU1_EMPRESA}}` | Opcional, da seção 5 |
| `{{RODAPÉ}}` | O rodapé de LGPD da seção 4, em todos os e-mails |

Quando a empresa não tem fato bom, usar o gancho genérico da seção 5.

## 3. A sequência

O `docs/lgpd-outbound.md` limita a 3 e-mails por pessoa em cerca de 3 semanas e manda parar quando a pessoa responde. A sequência tem 3 e-mails em cerca de 10 dias, com 16/12 como data fixa:

| E-mail | Quando | Conversa |
|---|---|---|
| E-mail 1 | ter 01/12 a qui 03/12, de manhã | Abre a conversa |
| Follow-up 1 | 3 dias úteis depois | Responde ao e-mail 1 |
| Follow-up 2 | qui 10/12 ou sex 11/12 | Responde na mesma conversa |

Na mesma conversa o assunto fica "Re:". Os assuntos dos follow-ups só valem se forem mandados como conversa nova.

Quem já recebeu os 3 e-mails não recebe mais nada desta sequência. Para empresas abordadas pela primeira vez depois de 16/12 (a Teka, se o plano for aprovado, a AMC Têxtil depois da retomada, ou quem do lote ficar para depois), há um e-mail 1 de janeiro no fim desta seção.

### E-mail 1

**Assunto A:** `Escala da {{Empresa}} a partir de 16/12`
**Assunto B:** `{{Empresa}} e as 42 horas de dezembro`

> {{Nome}}, {{GANCHO}}
>
> A partir de 16 de dezembro, a jornada cai para 42 horas por semana, com duas folgas (EC 141/2026). No mesmo dia, perdem efeito as cláusulas de convenção sobre jornada que não se encaixam na regra nova. {{PONTE}}
>
> Em fábrica que roda em turnos, essa conta é feita setor por setor: quantas pessoas, quanta hora extra e qual máquina fica sem operador em cada escala possível. A partir da planilha de turnos que vocês já usam, eu monto dois ou três cenários para um setor, com o custo de cada um. O acordo com o sindicato continua com o RH e o jurídico de vocês.
>
> Para começar, faço um diagnóstico pago, com proposta fechada. Se até 5 dias úteis depois da entrega vocês acharem que não valeu, devolvo o valor e o relatório fica com vocês.
>
> Faz sentido eu mostrar como ficaria num setor da {{Empresa}}?
>
> Henrique Pett
> Torno, Jaraguá do Sul
> tornostudio.com/para/textil
>
> {{RODAPÉ}}

### Follow-up 1 (3 dias úteis depois)

**Assunto A (se for conversa nova):** `IA na produção da {{Empresa}}`
**Assunto B (se for conversa nova):** `4 em 10 têxteis já usam IA`

> {{Nome}}, um dado do IBGE ligado a essa mesma conta. Cerca de 4 em cada 10 indústrias têxteis do porte da {{Empresa}} já usam IA, e só 1 em 10 usa na produção (PINTEC 2024). O uso está quase todo fora da fábrica.
>
> Com o mesmo salário e menos horas a partir de 16/12, a hora de quem conhece a fábrica fica mais cara. A Torno junta ERP, fichas técnicas e o que os mais antigos sabem numa base de consulta, com a fonte em cada resposta, para o PCP e os representantes perguntarem ali em vez de interromper essas pessoas. Tem um exemplo em tornostudio.com/para/textil.
>
> {{FU1_EMPRESA}}
>
> Se a escala já estiver resolvida, essa pode ser a conversa. Vale 30 minutos?
>
> Henrique
>
> {{RODAPÉ}}

Sem `{{FU1_EMPRESA}}`, apagar a linha.

### Follow-up 2 (qui 10/12 ou sex 11/12)

**Assunto A (se for conversa nova):** `Faltam 5 dias para as 42 horas`
**Assunto B (se for conversa nova):** `A escala da {{Empresa}} na semana que vem`

> {{Nome}}, na quarta, dia 16, as 42 horas passam a valer.
>
> Se algum setor da {{Empresa}} ainda estiver fechando a escala na base de hora extra, o diagnóstico pode começar por ele, a partir da planilha de turnos desse setor. A garantia é a mesma: se não valer, devolvo o valor e o relatório fica com vocês.
>
> Se já estiver resolvido, me avise e eu paro por aqui. Este é o último e-mail sobre o assunto.
>
> Henrique
>
> {{RODAPÉ}}

### E-mail 1 de janeiro (só para empresas ainda não abordadas; semana de 11/01/2027)

Começa uma sequência nova, com o mesmo limite de 3 e-mails. Antes de usar, conferir no STF se a liminar foi referendada e se a ADI 8051 mudou alguma coisa.

**Assunto A:** `A {{Empresa}} e as 40 horas de 2027`
**Assunto B:** `Depois de 16/12 na {{Empresa}}`

> {{Nome}}, {{GANCHO}}
>
> Desde 16 de dezembro, a jornada é de no máximo 42 horas por semana, com duas folgas (EC 141/2026). A segunda etapa vem em 16 de dezembro de 2027, quando o limite cai para 40 horas. Se a primeira foi resolvida com hora extra, a segunda tende a custar mais, porque são mais duas horas por pessoa.
>
> Dá para fazer essa conta com antecedência, setor por setor, a partir da planilha de turnos que vocês já usam. Para começar, faço um diagnóstico pago, com proposta fechada. Se até 5 dias úteis depois da entrega vocês acharem que não valeu, devolvo o valor e o relatório fica com vocês.
>
> Faz sentido eu mostrar como ficaria num setor da {{Empresa}}? Estou em Jaraguá e posso ir até vocês.
>
> Henrique Pett
> Torno, Jaraguá do Sul
> tornostudio.com/para/textil
>
> {{RODAPÉ}}

## 4. Oferta e rodapé

### Oferta (opção B da sessão "Oferta do e-mail")

Já aplicada nos e-mails acima. Diagnóstico pago, sem preço no e-mail, garantia em uma frase:

> Para começar, faço um diagnóstico pago, com proposta fechada. Se até 5 dias úteis depois da entrega vocês acharem que não valeu, devolvo o valor e o relatório fica com vocês.

O prazo de 5 dias úteis e o relatório que fica com o cliente vêm do degrau 1 da garantia em três degraus (17/11/2026). O texto final da garantia ainda precisa passar por advogado e contador (pendência registrada no Segundo Cérebro).

### Rodapé de LGPD (de `docs/lgpd-outbound.md`)

Vai em todos os e-mails, inclusive nos follow-ups. Os colchetes são preenchidos antes do primeiro envio. O trecho "montado pelo padrão de e-mails" só entra quando o endereço foi deduzido (método do Mateus).

```
—
[Nome empresarial] (Torno), CNPJ [00.000.000/0001-00], [Cidade]/SC.
Por que você recebeu: vi seu nome e cargo em [site da {{Empresa}} / LinkedIn] e escrevi para o
seu e-mail corporativo [, montado pelo padrão de e-mails da {{Empresa}}]. Uso esses dados só para
apresentar a Torno a gestores da indústria, com base no legítimo interesse (LGPD, art. 7º, IX).
Não quer mais receber? Responda "sair": apago seus dados e não escrevo de novo.
Pedidos sobre seus dados: [privacidade@dominio] · [dominio]/privacidade
```

## 5. Personalização por empresa

Cada gancho cita um fato público com link. Os ganchos não citam pessoas pelo nome; quem recebe é definido na planilha de contatos, fora do repositório. Antes de mandar, conferir se o fato ainda é o mais recente.

### Gancho genérico (empresa sem fato bom)

- `{{GANCHO}}`: "a {{Empresa}} é uma das indústrias têxteis da região que rodam em mais de um turno, e é por isso que escrevo agora." Usar só se o turno estiver confirmado (vaga, manual, notícia). Se não estiver: "escrevo para as indústrias têxteis da região com 200 ou mais pessoas, e a {{Empresa}} está entre elas."
- `{{PONTE}}`: "A Fiesc estima que o custo do trabalho na indústria catarinense sobe 11,4% com a mudança." Fonte: [ND+, 15/10/2026](https://ndmais.com.br/politica/fiesc-chama-fim-da-escala-6x1-de-equivoco-e-alerta-para-41-mil-empregos-ameacados-em-sc/); é estimativa da Fiesc e o e-mail deve dizer isso. Conferir o número na matéria antes do primeiro envio.

### Malwee (Jaraguá do Sul): melhor gancho da lista

- Área sugerida: direção industrial e RH.
- `{{GANCHO}}`: "no manual do colaborador que a Malwee publica no site (maio de 2026), a fábrica roda em três turnos de 44 horas, de segunda a sexta, com as horas do sábado compensadas durante a semana."
- `{{PONTE}}`: "Com 42 horas, essa compensação do sábado precisa ser refeita nos três turnos, inclusive no terceiro, que começa domingo à noite."
- Assunto A: `Os três turnos da Malwee a partir de 16/12`. Assunto B: `Malwee e a compensação do sábado`.
- `{{FU1_EMPRESA}}`: "Li na Exame, em fevereiro, que o investimento de 2026 da Malwee põe a malharia no centro. É exatamente onde a IA ainda quase não chegou no setor."
- Fontes: [manual do colaborador, mai/2026](https://grupomalwee.com.br/wp-content/uploads/2026/05/Manual-do-Colaborador.pdf) (seção 6.1, conferida no PDF); [Exame, 23/02/2026](https://exame.com/negocios/por-dentro-da-fabrica-do-grupo-malwee-conheca-a-estrategia-que-leva-a-marca-do-fio-ao-consumidor/).
- Evitar: o fechamento da unidade de Blumenau/Gaspar em 2016.

### Lunelli (Guaramirim)

- Área sugerida: direção industrial.
- `{{GANCHO}}`: "nos 45 anos da Lunelli, em outubro, a presidência falou em seguir competindo com qualidade, eficiência e inovação."
- `{{PONTE}}`: "Com 14 unidades industriais, a escala nova vai ter de ser fechada unidade por unidade nas fábricas do Brasil (a do Paraguai fica fora)."
- Assunto A: `Escala das unidades da Lunelli a partir de 16/12`. Assunto B: `Lunelli e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: opcional. Um agregador não verificado diz que a Lunelli usa o Systextil desde 2021. Só citar se confirmado.
- Fontes: [Economia SC, 25/09/2026](https://economiasc.com/2026/09/25/lunelli-completa-45-anos-e-aposta-em-eficiencia-e-inovacao-para-novo-ciclo-da-industria-textil/); [ND+, 01/10/2026](https://ndmais.com.br/economia/negocios/comercio-sc-virou-gigante-lunelli/).
- Evitar: o caso do vigilante na unidade do Nereu Ramos e a política da família. Cuidado: a notícia de 29/11 sobre "200 teares no Paraguai" é da Lupo, não da Lunelli.

### Kyly (Pomerode)

- Área sugerida: presidência (que veio de Operações, Finanças e Pessoas) e operações.
- `{{GANCHO}}`: "vi no relatório de 2025 da Kyly que a fiação ganhou 7,4% de produtividade com Lean na linha de penteado."
- `{{PONTE}}`: "A partir de 16/12, essa mesma fiação tem de caber em 42 horas por pessoa."
- Assunto A: `A fiação da Kyly a partir de 16/12`. Assunto B: `Kyly e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: "No mesmo relatório, a presidência disse que a Kyly está estruturando aplicações de IA em diferentes frentes do negócio. Se a produção ainda não for uma delas, é por ela que eu começaria."
- Fonte: [Economia SC, 05/10/2026](https://economiasc.com/2026/10/05/industria-de-pomerode-aumenta-produtividade-em-74-e-recupera-99-dos-residuos/) (números segundo a empresa).
- Turnos: uma vaga de "Líder Estamparia Localizada, 3º turno" sugere três turnos, sem data. Não afirmar no e-mail.

### Marisol (Jaraguá do Sul)

- Área sugerida: presidência (diretorias industrial, de TI e de RH não encontradas).
- `{{GANCHO}}`: "li na entrevista da Marisol à Mercado&Consumo, em abril, que o SisTex vai crescer 40% em área para usar a capacidade da baixa temporada."
- `{{PONTE}}`: "Com 42 horas a partir de 16/12, a capacidade de cada turno muda, e a conta de ocupação do SisTex muda junto."
- Assunto A: `O SisTex e as 42 horas de dezembro`. Assunto B: `Escala da Marisol a partir de 16/12`.
- Fonte: [Mercado&Consumo, 29/04/2026](https://mercadoeconsumo.com.br/29/04/2026/noticias-varejo/exclusivo-marisol-vai-licenciar-formulas-alimentares-para-publico-infantil-diz-ceo/).
- Evitar: a dívida de debêntures quitada em janeiro e o "ano desafiador" de 2025. Usar só o lado do SisTex.

### Karsten (Blumenau)

- Área sugerida: direção industrial ou de operações, e a diretoria de Pessoas em paralelo.
- `{{GANCHO}}`: "o CEO da Karsten disse à CNN, em março, que a empresa chegou a ter quase 10% das vagas abertas."
- `{{PONTE}}`: "Com 42 horas por pessoa, cada vaga aberta pesa mais na escala, e isso cai no mesmo mês em que os 12 teares novos entram na tecelagem."
- Assunto A: `Escala da tecelagem da Karsten a partir de 16/12`. Assunto B: `Karsten e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: "Vi que a modernização deste ano passou de R$ 16 milhões, entre a costura automatizada e os teares Toyota. Se a IA ainda não entrou na produção, a tecelagem que está recebendo os teares é por onde eu começaria."
- Fontes: [CNN Brasil, 13/03/2026](https://www.cnnbrasil.com.br/blogs/fernando-nakagawa/economia/cnn-money/imposto-e-mao-de-obra-atraem-brasileiros-karsten-e-a-proxima-no-paraguai/); [Economia SC, 02/10/2026](https://economiasc.com/2026/10/02/aos-144-anos-karsten-moderniza-fabrica-em-blumenau-e-avanca-com-producao-no-paraguai/).
- Evitar: o fechamento de Ibirama (27/11/2026, cerca de 75 pessoas), a queda do lucro e a produção no Paraguai.

### Döhler (Joinville)

- Área sugerida: o conselho têxtil da Fiesc é presidido por alguém da família Döhler, que falou da escala na imprensa; ver a planilha de contatos. Direção industrial em paralelo.
- `{{GANCHO}}`: "vi no Jornal Razão do dia 26 que a escala de trabalho apareceu entre as preocupações do setor têxtil para os próximos meses, numa fala do conselho têxtil da Fiesc."
- `{{PONTE}}`: "Na Döhler, com fiação, tecelagem, beneficiamento e confecção na mesma fábrica, a escala nova tem de ser fechada em cada uma dessas áreas."
- Assunto A: `A escala de trabalho na Döhler a partir de 16/12`. Assunto B: `Döhler e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: "Vi que a Döhler investiu R$ 20 milhões em modernização e digitalização com a Finep em 2025. Se a IA ainda não entrou na produção, é por lá que eu começaria."
- Fontes: [Jornal Razão, 26/11/2026](https://jornalrazao.com/economia/producao-textil-cai-46-blumenau-polo-liga-alerta); [ND+, 11/07/2025](https://ndmais.com.br/economia/dohler-investe-20-milhoes-e-energia-renovavel/); [Click Petróleo e Gás, 18/12/2025](https://en.clickpetroleoegas.com.br/gigante-textil-dohler-comeca-2026-abrindo-300-vagas-oferece-saude-creche-gratuita-transporte-restaurante-interno-mhbb01/) (300 vagas na produção, em várias áreas).
- Turnos: um trecho do NSC Total fala de contratação "nos três turnos", sem data confirmada. Não afirmar.
- Evitar: os resultados trimestrais (prejuízos em 2024 e no 1º semestre de 2026) e a saída da família da gestão.

### Teka (Blumenau): não abordar antes de 07/12/2026

A Teka está em recuperação judicial desde 2012. Segundo uma coluna do NSC Total (não lida na íntegra), a assembleia de credores sobre o plano aditado é em 07/12/2026, e a recuperação pode virar falência se o plano for rejeitado. Orçamento de software ali depende do comitê de reestruturação e dos credores.

Rever depois da assembleia, em janeiro de 2027, com o e-mail 1 de janeiro da seção 3. Se o plano for aprovado, o gancho é a modernização: R$ 37,5 milhões nas fábricas de Blumenau e Artur Nogueira ([Times Brasil, 10/06/2026](https://timesbrasil.com.br/empresas-e-negocios/justica-mantem-recuperacao-judicial-da-teka-e-afasta-risco-de-falencia/)) e a capacidade de 700 para 1.200 toneladas por mês, segundo a empresa ([Gazeta do Povo, 19/01/2026](https://www.gazetadopovo.com.br/santa-catarina/teka-industria-textil-projecao-faturamento-2026/)). Nunca citar recuperação, falência, dívidas nem o acordo trabalhista.

### As outras 13 da lista (aprovada em 30/11/2026)

Prioridade sugerida, pela força do gancho e pelo cuidado que cada uma pede:

| Prioridade | Empresas |
|---|---|
| Alta (gancho forte, nada sensível) | Buddemeyer, Círculo, Cativa, Haco, Zanotti |
| Média | Grupo Elian, Altenburg, Tex Cotton, Brandili, Rovitex |
| Baixa ou com cautela | RenauxView (finanças), Lepper (sem fato operacional; confirmar porte) |
| Fora do primeiro lote | AMC Têxtil, até sair notícia pública de retomada (decisão de 30/11/2026) |

Nenhuma das 13 tem e-mail corporativo público de decisor. O caminho é o do item 2 da seção 6, com os domínios da planilha de contatos.

#### Buddemeyer (São Bento do Sul)

- Área sugerida: diretoria de operações.
- `{{GANCHO}}`: "vi na Gazeta de São Bento que, na homenagem da Câmara pelos 75 anos, a diretoria de operações disse que nenhuma tecnologia tem pleno valor sem as pessoas."
- `{{PONTE}}`: "A partir de 16/12, essas mesmas pessoas passam a trabalhar no máximo 42 horas por semana, e numa operação em três turnos a escala de cada setor precisa ser refeita."
- Assunto A: `Os 75 anos da Buddemeyer e as 42 horas`. Assunto B: `Escala da Buddemeyer a partir de 16/12`.
- `{{FU1_EMPRESA}}`: "Vi também a palestra do time de logística de vocês no Logística do Futuro, sobre RFID, robôs e IA no centro de distribuição. Se a IA já chegou ao CD, a produção é o passo seguinte."
- Fontes: [Gazeta SBS, 19/11/2026](https://gazetasbs.com.br/buddemeyer-recebe-homenagem-da-camara-pelos-75-anos-em-sao-bento-do-sul); [eusoubud, 28/09/2026](https://www.eusoubud.com.br/buddemeyer-compartilha-sua-jornada-de-transformacao-logistica-no-logistica-do-futuro/) (palestra num evento público). Três turnos: programação da SIPAT 2026 com 1º, 2º e 3º turno ([eusoubud, 31/07/2026](https://www.eusoubud.com.br/sipat-2026-escolhas-hoje-impactam-sempre/)).
- Evitar: citar a SIPAT, o ambulatório ou qualquer coisa do eusoubud que não seja o evento público. O site é o canal interno dos funcionários e soaria invasivo.

#### Círculo (Gaspar)

- Área sugerida: presidência e direção industrial.
- `{{GANCHO}}`: "li na entrevista dos 88 anos da Círculo à FIESC, em janeiro, que há demanda para crescer mais e que o maior desafio hoje é a escassez de mão de obra."
- `{{PONTE}}`: "Nas vagas que vocês publicam, o turno da tinturaria inclui o sábado de manhã. Com duas folgas por semana a partir de 16/12, esse sábado precisa sair da escala justo quando falta gente para crescer."
- Assunto A: `O sábado da Círculo a partir de 16/12`. Assunto B: `Círculo e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: "Se o freio do crescimento é a falta de gente, a hora de quem já está na fábrica é o que mais vale. É por ela que eu começaria."
- Fontes: [FIESC, 23/01/2026](https://fiesc.com.br/pt-br/imprensa/circulo-de-gaspar-chega-aos-88-anos-produzindo-para-artesaos-de-60-paises); [vaga oficial de tinturaria, 1º turno, com sábado das 5h às 9h](https://circulo.enlizt.me/vagas/operador_de_tinturaria_1%C2%B0_turno-160725) (vaga já encerrada; conferir se o horário segue antes de enviar).
- Não afirmar: o 3º turno e o turno de 4 horas (vistos só em resumos de busca).
- Evitar: nada sensível encontrado.

#### Cativa (Pomerode)

- Área sugerida: direção industrial.
- `{{GANCHO}}`: "vi no blog do Grupo Cativa que a unidade de Campo Grande começou 2026 com máquinas novas e uma plataforma própria que mostra a produtividade das células de costura quase em tempo real."
- `{{PONTE}}`: "Na página de vagas, o 1º turno de Pomerode vai das 5h às 14h18, de segunda a sexta. Com o limite de 42 horas a partir de 16/12, essa grade precisa ser revista."
- Assunto A: `O 1º turno da Cativa a partir de 16/12`. Assunto B: `Cativa e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: "A plataforma de Campo Grande já coleta o dado de produtividade de cada célula. É o tipo de base em que a IA na produção começa."
- Fontes: [Grupo Cativa, 05/02/2026](https://grupocativa.com.br/blog/grupo-cativa-em-campo-grande-investimento-e-inovacao/); [trabalhe conosco, consultado em 30/11/2026](https://grupocativa.com.br/trabalhe-conosco/faca-parte-da-nossa-equipe/).
- Não afirmar: que a grade soma 44 horas (é conta nossa, depende do intervalo).
- Evitar: a recuperação judicial encerrada em 2024. Cuidado: a matéria do NSC sobre "loja cinco vezes maior e contrato com a Netflix" é da Fakini, não da Cativa.

#### Haco (Blumenau e Massaranduba)

- Área sugerida: presidência e direção industrial.
- `{{GANCHO}}`: "vi que a Haco abriu 50 vagas em Blumenau e Massaranduba em setembro, boa parte delas na produção."
- `{{PONTE}}`: "Com o limite de 42 horas por pessoa a partir de 16/12, cada turno rende menos horas, e a conta de quantas pessoas cada máquina precisa muda junto."
- Assunto A: `As vagas da Haco e as 42 horas de dezembro`. Assunto B: `Escala da Haco a partir de 16/12`.
- `{{FU1_EMPRESA}}`: "Nos 98 anos, em maio, a Haco falou em intensificar a modernização industrial. Se a IA ainda não chegou à produção, é por lá que eu começaria."
- Fontes: [ND+, 03/09/2026](https://ndmais.com.br/empregos-e-concursos/gigante-das-etiquetas-abre-50-vagas-em-blumenau/); [NSC Total, 04/09/2026](https://www.nsctotal.com.br/economia/empresa-quase-centenaria-de-sc-que-produz-ate-para-a-nike-procura-por-50-novos-funcionarios); [TexBrasil, 04/05/2026](https://texbrasil.com.br/en/haco-turns-98-and-looks-to-the-future-with-technology-sustainability-and-customer-connection/).
- Turnos: anúncios de 2025 em agregadores falam em 1º e 2º turno. Não afirmar no e-mail.
- Evitar: as demissões de 2020 e o processo do MPT, anúncios antigos que separavam turno por sexo e os números do relatório de transparência salarial.

#### Zanotti (Jaraguá do Sul)

- Área sugerida: presidência.
- `{{GANCHO}}`: "vi no livro dos 45 anos da Zanotti a fase de expansão, com máquinas novas e um sistema de qualidade que acompanha a produção em tempo real."
- `{{PONTE}}`: "A partir de 16/12, com 42 horas e duas folgas por semana, a escala das áreas que rodam fora do horário comercial, como a caldeira que vocês anunciaram em 6x2, precisa ser revista."
- Assunto A: `A escala 6x2 da Zanotti a partir de 16/12`. Assunto B: `Zanotti e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: "Com o sistema de qualidade já registrando a produção em tempo real, a Zanotti tem os dados que a IA na produção precisa. É por ali que eu começaria."
- Fontes: [livro "45 anos", set/2026](https://zanotti.com.br/wp-content/uploads/2026/09/book-zanotti_digital_v0_6.pdf); [vaga de operador de caldeira (6x2), 21/07/2026](https://zanotti.com.br/vaga/operador-de-caldeira-6x2/).
- Não afirmar: que a escala 6x2 fica proibida. A emenda permite compensar o repouso por norma coletiva (art. 7º, § 2º); o e-mail diz só que precisa ser revista.
- Evitar: a queda do quadro em Jaraguá entre 2025 e 2026 (relatórios do MTE). Não falar em "time crescendo".

#### Grupo Elian (Jaraguá do Sul)

- Área sugerida: presidência e diretoria de expansão.
- `{{GANCHO}}`: "vi que a unidade de costura do Grupo Elian em Canoinhas começou a operar em março."
- `{{PONTE}}`: "Com quatro unidades e a de Canoinhas ainda crescendo, a escala de 42 horas a partir de 16/12 tem de ser fechada fábrica por fábrica."
- Assunto A: `Canoinhas e as 42 horas de dezembro`. Assunto B: `Escala do Grupo Elian a partir de 16/12`.
- `{{FU1_EMPRESA}}`: opcional. Sem fato bom de tecnologia; apagar a linha.
- Fontes: [Terra Brasil Notícias, 01/04/2026](https://terrabrasilnoticias.com/?p=443947); [ND+, 28/11/2025](https://ndmais.com.br/economia/negocios/fabrica-abre-nova-unidade-com-200-empregos-em-sc/).
- Evitar: tratar as 200 vagas de Canoinhas como certas (o incentivo municipal depende delas) e a pequena queda do quadro em 2026.

#### Altenburg (Blumenau)

- Área sugerida: presidência e a gerência de gente e gestão.
- `{{GANCHO}}`: "vi que a Altenburg abriu um curso gratuito de costura industrial, com até 132 vagas por ano."
- `{{PONTE}}`: "Formar costureira leva tempo, e a partir de 16/12 cada uma passa a trabalhar no máximo 42 horas por semana. A conta de quantas pessoas cada linha precisa muda junto."
- Assunto A: `As costureiras da Altenburg e as 42 horas`. Assunto B: `Escala da Altenburg a partir de 16/12`.
- `{{FU1_EMPRESA}}`: opcional. Os números de faturamento e de lojas de novembro foram vistos só em resumo de busca; não usar sem abrir a matéria.
- Fontes: [ND+, 19/10/2026](https://ndmais.com.br/empregos-e-concursos/altenburg-oferece-curso-gratuito-com-ate-132-vagas-por-ano-e-abre-caminho-para-quem-busca-uma-oportunidade-no-mercado-de-trabalho-em-sc/); [A Fina Menina, 02/09/2026](https://afinamenina.com.br/2026/09/02/altenburg-recicla-8058-dos-residuos-em-2025/) (2.252 pessoas no fim de 2025, segundo o relatório de sustentabilidade).
- Não afirmar: turnos além do integral (o 3º turno não foi confirmado).
- Evitar: nada sensível encontrado.

#### Tex Cotton (Blumenau)

- Área sugerida: presidência.
- `{{GANCHO}}`: "vi nas matérias dos 40 anos da Tex Cotton que vocês já têm o Vida Ativa, com jornada reduzida para quem tem 50 anos ou mais."
- `{{PONTE}}`: "A partir de 16/12 a redução chega a todo mundo, com 42 horas por semana. Com cerca de 4 milhões de peças por ano, a conta de cobertura de cada setor muda."
- Assunto A: `Do Vida Ativa às 42 horas na Tex Cotton`. Assunto B: `Tex Cotton e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: opcional; apagar a linha.
- Fontes: [Economia SC, 06/08/2026](https://economiasc.com/2026/08/06/tex-cotton-celebra-40-anos-e-fortalece-presenca-entre-as-maiores-empresas-de-moda-infantil-do-brasil/); [O Blumenauense, 07/08/2026](https://oblumenauense.com.br/tex-cotton-chega-a-quatro-decadas-com-producao-de-4-milhoes-de-pecas-por-ano/).
- Evitar: o acidente de trânsito de janeiro de 2026 com duas funcionárias, e qualquer referência a ele.

#### Brandili (Apiúna)

- Área sugerida: presidência.
- `{{GANCHO}}`: "vi que a Brandili criou o Sextou!, com a sexta à tarde livre no centro administrativo de Blumenau, e que o modelo pode ir para outras unidades."
- `{{PONTE}}`: "Na fábrica, a redução vem por lei a partir de 16/12, com 42 horas por semana, e a costura e a tinturaria têm mais de um turno."
- Assunto A: `Do Sextou! à fábrica da Brandili`. Assunto B: `Brandili e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: opcional; apagar a linha.
- Fontes: [ND+, abr/2026](https://ndmais.com.br/economia/negocios/gigante-da-moda-reduz-jornada-e-libera-funcionarios-mais-cedo-em-blumenau/). Turnos: vagas de 2024 em Apiúna para costura no 1º e 2º turno e tinturaria no 2º e 3º ([Timbó Net, 29/11/2024](https://www.timbonet.com.br/apiuna-grupo-brandili-esta-com-oportunidades-de-emprego/)).
- Evitar: o fechamento da unidade de Otacílio Costa (anunciado em dezembro de 2025, efetivo em janeiro de 2026) e o ataque hacker de 22/04/2026. Como a Torno vende software, nada de segurança de TI no e-mail. Não citar número de funcionários (as fontes divergem).

#### Rovitex (Luiz Alves)

- Área sugerida: presidência ou conselho (diretoria não confirmada).
- `{{GANCHO}}`: "vi que o Grupo Rovitex foi certificado no Prêmio Ser Humano 2026, da ABRH, com o case de comunicação interna do app Happy."
- `{{PONTE}}`: "A partir de 16/12 a jornada cai para 42 horas, e a escala nova de cada setor tem de estar fechada antes de chegar a esse canal."
- Assunto A: `Do Prêmio Ser Humano às 42 horas`. Assunto B: `Escala da Rovitex a partir de 16/12`.
- `{{FU1_EMPRESA}}`: opcional; apagar a linha.
- Fonte: [Grupo Rovitex, 23/10/2026](https://grupo.rovitex.com.br/grupo-rovitex-e-certificado-no-premio-ser-humano-2026-com-case-sobre-comunicacao-organizacional/).
- Não afirmar: turnos (evidência fraca).
- Evitar: as unidades fechadas na pandemia (Ascurra e Blumenau).

#### RenauxView (Brusque): com cautela

- Área sugerida: diretoria-presidência.
- `{{GANCHO}}`: "vi na página de vagas da RenauxView 11 vagas de tecelagem no 1º, 2º e 3º turnos."
- `{{PONTE}}`: "Com o limite de 42 horas por pessoa a partir de 16/12, a cobertura dos teares nos três turnos precisa ser refeita."
- Assunto A: `Os três turnos da tecelagem da RenauxView`. Assunto B: `RenauxView e as 42 horas de dezembro`.
- `{{FU1_EMPRESA}}`: "Vi o lançamento do Jacquard Denim, tecido direto na estrutura da sarja. Desenvolvimento de tecido é uma das áreas em que o saber de poucas pessoas mais pesa."
- Fontes: [trabalhe conosco, consultado em 30/11/2026](https://www.renauxview.com.br/trabalhe-conosco); [FIESC, 11/04/2025](https://fiesc.com.br/pt-br/imprensa/renauxview-de-brusque-comemora-chegada-ao-centenario).
- Cautela: as demonstrações de 2025 mostram prejuízo, passivo a descoberto e ênfase do auditor na continuidade operacional. Nunca citar finanças. Prioridade média a baixa: o diagnóstico pago pode esbarrar no orçamento.

#### Lepper (Joinville): prioridade baixa

- Confirmar que tem 200 ou mais funcionários antes de incluir (só agregadores dão 501 a 1.000).
- Sem fato operacional recente e seguro. Se entrar, usar o gancho genérico desta seção.
- Evitar: a troca de diretoria de maio de 2026 e a incorporação pela controladora anunciada em outubro. Não confundir com a Lepper Empreendimentos Imobiliários, que é outro negócio.

#### AMC Têxtil (Itajaí): fora do primeiro lote

- Teve um incêndio na unidade de Itaipava em 15/07/2026, sem vítimas. Não há notícia pública de retomada ou reconstrução até 30/11/2026. Um e-mail sobre reorganizar turnos pode chegar com a operação ainda remanejada.
- Decisão de 30/11/2026: fica fora do primeiro lote até sair notícia pública de retomada. O gancho neutro abaixo fica guardado para essa hora, com o e-mail 1 de janeiro da seção 3 se já tiver passado de 16/12. Nunca citar o incêndio.
- `{{GANCHO}}` neutro: "vi na Times Brasil, no começo de novembro, que a Colcci produz cerca de 850 mil peças de jeans por ano e está apostando na marca para disputar esse mercado."
- `{{PONTE}}`: "Com o limite de 42 horas por pessoa a partir de 16/12, a escala de cada setor da AMC precisa ser revista."
- Assunto A: `A AMC e as 42 horas de dezembro`. Assunto B: `Escala da AMC Têxtil a partir de 16/12`.
- Fonte: [Times Brasil, 05/11/2026](https://timesbrasil.com.br/empresas-e-negocios/colcci-aposta-na-forca-da-marca-para-disputar-mercado-de-jeans-de-r-329-bilhoes/).

## 6. Como enviar pelo método do Mateus

1. **Achar o decisor.** Direção industrial ou de operações e RH. Ler o site da empresa, a imprensa e o LinkedIn à mão. O `docs/lgpd-outbound.md` proíbe scraper e extensão no LinkedIn (o Mateus usa o Scrape Creators; aqui, não). Anotar fonte e data de cada contato.
2. **Achar o e-mail por tentativa.** O Claude testa os formatos mais prováveis no domínio (`nome.sobrenome@`, `nome@`, `nsobrenome@`, `nome.s@`) e o MillionVerifier valida. Só enviar para "valid". Domínio "catch-all" aceita qualquer endereço, então o verificador não confirma: mandar só se o formato tiver outra evidência. Endereço deduzido leva o trecho correspondente no rodapé. O verificador é operador de dados e precisa de contrato ou termo aceito.
3. **Personalizar a primeira frase** com o fato da seção 5. A frase tem que ser verificável pelo leitor em 30 segundos.
4. **Pista da comunidade (07/11):** se o destinatário responde a alguém acima dele, citar o cargo dessa pessoa no contexto, sem inventar nada ("vi a entrevista da presidência à Exame…").
5. **Formato:** texto puro, sem imagem, sem rastreio de abertura e no máximo um link no corpo. Mandar do domínio secundário já aquecido, nunca do `tornostudio.com`.
6. **Volume:** começar pelas de prioridade alta (seção 5), de 5 a 10 por dia; Teka e AMC Têxtil ficam de fora por enquanto. O plano de outbound fala em ~50 por dia só depois do aquecimento, e ainda não há registro de que os domínios estejam aquecidos.
7. **LGPD:** seguir o checklist de `docs/lgpd-outbound.md`. LIA assinado antes do primeiro envio, rodapé em todos os e-mails, no máximo 3 e-mails por pessoa, "sair" atendido no mesmo dia, contatos sem resposta apagados 90 dias depois do último envio.
8. **Medir:** respostas, visitas em `/para/textil/` (`npm run visitas`) e reuniões marcadas.

## 7. O que falta antes de enviar

- Preencher o rodapé: nome empresarial, CNPJ, cidade, e-mail e página de privacidade (`PUBLIC_LEGAL_NAME`/`PUBLIC_LEGAL_ID` em produção e a seção "Prospecção comercial" em `/privacidade`).
- LIA assinado e registro das operações (`docs/lgpd-outbound.md`).
- Revisão da garantia por advogado e contador.
- Domínio secundário, plataforma de envio e aquecimento: no Things desde 18/11, sem registro de conclusão no Segundo Cérebro.
- Lepper: confirmar o porte. AMC Têxtil: esperar notícia de retomada.
