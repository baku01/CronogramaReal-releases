<div align="center">

<img src="docs/icon.png" alt="Ícone do CronogramaReal" width="128" height="128">

# CronogramaReal

**Cronogramas do Microsoft Project no Mac e no Windows, sem o Project instalado.**<br>
Abre, monta, nivela, acompanha e salva arquivos `.mpp` em Rust puro, com as datas calculadas pelas regras do Project,
um banco central de cronogramas para a equipe e um Assistente de IA que edita o cronograma com você.

[![Downloads](https://img.shields.io/github/downloads/baku01/CronogramaReal-releases/total?color=c8102e&label=downloads)](https://github.com/baku01/CronogramaReal-releases/releases)
[![Última versão](https://img.shields.io/github/v/release/baku01/CronogramaReal-releases?color=c8102e&label=vers%C3%A3o)](https://github.com/baku01/CronogramaReal-releases/releases/latest)
![Plataformas](https://img.shields.io/badge/plataformas-macOS%20%7C%20Windows-555)
![Tauri](https://img.shields.io/badge/Tauri-2-24c8db?logo=tauri)
![Rust](https://img.shields.io/badge/Rust-b7410e?logo=rust)
![React](https://img.shields.io/badge/React-19-58c4dc?logo=react)

[**Página de download**](https://baku01.github.io/CronogramaReal-releases/) · [Instalação](#instalação) · [Manual (PDF)](https://github.com/baku01/CronogramaReal-releases/releases/latest/download/Manual_do_Usuario_CronogramaReal.pdf) · [Primeiros passos](#primeiros-passos) · [Recursos](#recursos) · [Como funciona](#como-funciona) · [Segurança](#segurança-e-privacidade) · [Limites](#limites-conhecidos)

<br>

<img src="docs/screenshots/gantt.png" alt="Gráfico de Gantt com a faixa de opções, a tabela de tarefas e as barras do cronograma" width="920">

<sub>O <b>Gráfico de Gantt</b>, com a faixa de opções e as abas no mesmo lugar do Project.</sub>

</div>

> [!IMPORTANT]
> O arquivo salvo pelo CronogramaReal abre no Project normalmente, e o que o Project gravou abre aqui com as mesmas
> datas. O app grava por cima do original só as partes que mudaram, confere o arquivo montado antes de gravar e guarda
> um `.bak` na primeira gravação da sessão. O que ele ainda não grava está em
> [Limites conhecidos](#limites-conhecidos) e no capítulo 14 do manual.

## Visão geral

O CronogramaReal é um app desktop para montar e acompanhar cronogramas de obra no formato do Microsoft Project. A
tela segue o Project (faixa de opções, Gantt, planilhas, uso por período), o cálculo das datas segue as regras do
Project, o nivelamento usa as mesmas opções e chega perto, sem ser idêntico, e os arquivos `.mpp` são lidos e gravados
por um código próprio em Rust, sem o Project, sem Java e sem servidor.

- **Formato do Project de verdade:** `.mpp` do Project 2010 ao 365 (leitura e gravação; o que ainda não é gravado está em
  [Limites conhecidos](#limites-conhecidos)), XML do Project e `.mpx` (só leitura).
- **Datas pelas regras do Project:** caminho crítico com calendários de trabalho, restrições, tarefas manuais,
  interrupções e andamento; quando uma data calculada difere da gravada, o app avisa.
- **Nivelamento de recursos** com as opções do Project (dentro da margem de atraso, dividir tarefas, ajustar
  atribuições, prioridade) e o resultado visível no Gantt de Redistribuição.
- **Catálogo de Cronogramas:** um banco PostgreSQL central em que os cronogramas da empresa são abertos e salvos sem
  arquivo, com o `.mpp` gerado quando for preciso e a presença de quem mais está no mesmo cronograma.
- **Assistente de IA:** monta um cronograma a partir da descrição da obra, remove ociosidade depois do nivelamento e
  atende pedidos livres ("adicione a pintura depois do reboco, com 5 dias"), sempre pelas mesmas edições que você
  faria, com desfazer.
- **Acompanhamento e relatórios:** linhas de base, andamento, Status Report semanal, painéis, impressão e exportação
  para o Excel.

## Instalação

A [**página de download**](https://baku01.github.io/CronogramaReal-releases/) escolhe o instalador do seu sistema e
mostra a instalação passo a passo. Os links abaixo baixam sempre a última versão; as anteriores estão em
[Releases](https://github.com/baku01/CronogramaReal-releases/releases).

| Plataforma | Arquivo | Como instalar |
|---|---|---|
| macOS (Apple Silicon) | [`CronogramaReal-macOS.dmg`](https://github.com/baku01/CronogramaReal-releases/releases/latest/download/CronogramaReal-macOS.dmg) | Abra o `.dmg` e arraste o app para Aplicativos. Na primeira vez, abra **Ajustes do Sistema → Privacidade e Segurança → Abrir Mesmo Assim**. Se o macOS disser que o app está danificado, rode `xattr -dr com.apple.quarantine /Applications/CronogramaReal.app`. |
| Windows (64 bits) | [`CronogramaReal-Windows.exe`](https://github.com/baku01/CronogramaReal-releases/releases/latest/download/CronogramaReal-Windows.exe) | Rode o instalador. O SmartScreen pode pedir **Mais informações → Executar assim mesmo**. A instalação é só para o seu usuário, sem senha de administrador. |

O app do macOS não é assinado pela Apple nem notarizado, e o instalador do Windows não tem assinatura digital; por
isso os avisos da primeira vez. Macs com processador Intel não são atendidos. O macOS é a
plataforma principal; o Windows recebe a mesma versão a cada release.

### Requisitos

- **Nenhum para abrir e salvar `.mpp`:** o app trabalha offline, com os arquivos no seu computador.
- **Catálogo de Cronogramas:** acesso ao banco PostgreSQL da empresa, na rede.
- **Assistente de IA** (opcional), por um destes acessos:
  - [Claude Code](https://claude.com/claude-code) ou [Codex CLI](https://developers.openai.com/codex/cli/) instalado,
    com o login da própria CLI;
  - uma chave da API da Anthropic ou da OpenAI, cobrada por uso na conta da chave.

## Primeiros passos

<img src="docs/screenshots/inicio.png" alt="Tela Início com os cartões Projeto em Branco, Abrir um projeto e Catálogo de Cronogramas" width="920">

1. **Abra um cronograma:** dê um duplo clique num `.mpp`, arraste o arquivo para a janela, ou use **Arquivo → Abrir
   um projeto…** (Ctrl+O). Para começar do zero, **Projeto em Branco** (Ctrl+N).
2. **Monte a estrutura:** digite as tarefas (ou traga uma planilha em **Relatório → Importar**), recue e avance para criar as de resumo, informe as durações e ligue as
   tarefas na coluna **Predecessoras** ou com o mouse no Gantt.
3. **Cadastre e atribua os recursos** na **Planilha de Recursos** e na coluna **Nomes dos Recursos**.
4. **Resolva as superalocações** em **Recurso → Nivelar** e confira o resultado no **Gantt de Redistribuição**.
5. **Salve** (Ctrl+S). O arquivo continua abrindo no Project, com o que você não mudou do jeito que o Project gravou.

Antes de mexer num cronograma importante, use **Arquivo → Salvar como** e trabalhe na cópia. O passo a passo completo
está no [**Manual do Usuário** (PDF)](https://github.com/baku01/CronogramaReal-releases/releases/latest/download/Manual_do_Usuario_CronogramaReal.pdf).

## Recursos

### Montar e calcular como o Project

<img src="docs/screenshots/info-tarefa.png" alt="Diálogo Informações da Tarefa com as abas Geral, Predecessoras, Recursos, Avançado, Anotações e Campos Personalizados" width="920">

- Tarefas, resumos, marcos, tarefas manuais e inativas, interrupções, restrições e datas limite.
- **Importar do Excel ou CSV:** tarefas ou recursos, por arquivo ou pela área de transferência, escolhendo o campo de
  cada coluna.
- Vínculos com os quatro tipos e latência em dias ou porcentagem; calendários do projeto, dos recursos e das tarefas.
- Cálculo automático ou manual, com o mesmo agendamento do Project (caminho crítico, folgas, datas mais cedo e mais
  tarde), conferido contra os cronogramas gravados pelo próprio Project.
- Mover uma tarefa não muda o trabalho dos recursos; cada recurso pode ter o seu atraso dentro da tarefa.
- **Várias janelas:** o mesmo cronograma em dois modos de exibição lado a lado, ou dois cronogramas ao mesmo tempo. Se
  duas janelas mudam a mesma célula, o app avisa em vez de gravar por cima, e não deixa salvar sobre um arquivo aberto
  em outra janela.
- **Desfazer** com 20 níveis por padrão, até 99 nas Opções.
- **Recuperação:** se o computador desligar antes de salvar, o app oferece as edições de volta ao reabrir o arquivo.
  Dá para **Recuperar** ou deixar para **Depois**; até recuperar ou **Descartar**, o cronograma fica bloqueado para
  edição e gravação.

### Recursos e nivelamento

| Gráfico de Recursos | Gantt de Redistribuição |
|---|---|
| <img src="docs/screenshots/grafico-recursos.png" alt="Gráfico de Recursos com as barras de alocação por período e a linha de unidades máximas" width="450"> | <img src="docs/screenshots/gantt-nivelamento.png" alt="Gantt de Redistribuição com as barras antes e depois do nivelamento e o atraso de nivelamento" width="450"> |

- **Planilha de Recursos**, **Uso da Tarefa**, **Uso do Recurso**, **Gráfico de Recursos** e **Planejador de
  Equipe** para ver quem está com trabalho demais e quando.
- **Alocação de Recursos:** o uso por recurso em cima e o Gantt de Redistribuição embaixo, na mesma tela.
- **Trabalho por período:** digite as horas de cada dia ou semana numa tarefa que ainda não começou; o custo acompanha.
- **Disponibilidade por período**, inclusive 0% enquanto o recurso não está na obra.
- **Nivelar** com as opções do Project: só dentro da margem de atraso, dividir o trabalho restante, ajustar as
  atribuições, prioridade, ordem e limpar antes; por recurso ou pelas tarefas selecionadas.
- **Limpar nivelamento** devolve as tarefas às datas sem atraso de nivelamento.

### Acompanhamento e relatórios

<img src="docs/screenshots/status-report.png" alt="A capa do Status Report: avanço atual e término previsto, dois planejados com seus términos e a curva-S com as linhas de base, o plano de ação e a tendência" width="920">

- **Linha de base** e as linhas de base 1 a 10, andamento por % concluída e por datas reais, **Atualizar Projeto** e
  a comparação com o planejado.
- **Status Report** semanal da obra: capa com o avanço atual, os planejados e os términos; curva-S com as linhas de
  base, da obra e de cada frente; atividades da semana que passou e da que vem, com farol; histograma de mão de obra e
  equipamentos por grupo; inícios, atrasos por causa e responsável, e fotos. A IA pode montar o relatório com você,
  perguntando no chat o que falta, ou você preenche à mão.
- Painéis, relatórios de custo e de recursos, impressão de A4 a A0, exportação para CSV e Excel e **Copiar Imagem** do
  Gantt.
- **Modos de exibição:** Gantt, Gantt de Controle, planilhas, uso por período, Gráfico de Recursos, Diagrama de Rede,
  Calendário e Linha do Tempo, com filtros, grupos e tabelas próprios.

### Catálogo de Cronogramas

| A lista do banco | Quem mais está no cronograma |
|---|---|
| <img src="docs/screenshots/catalogo.png" alt="Catálogo de Cronogramas com a lista de obras do banco central" width="450"> | <img src="docs/screenshots/presenca.png" alt="Dois planejadores no mesmo cronograma, cada um vendo o mouse e a seleção do outro" width="450"> |

- Os cronogramas da empresa ficam num **banco PostgreSQL central**: abrir e salvar não passa por arquivo, e o `.mpp`
  é gerado só quando alguém precisa levá-lo ao Project.
- **Salvamento automático** no banco alguns segundos depois de cada edição; o banco recusa a gravação que
  sobrescreveria a de outra pessoa, e o app avisa. Se a rede cair na hora de confirmar, o app confere com o banco antes
  de gravar de novo.
- Cada cronograma grava **só no banco de onde veio**, mesmo que a conexão do catálogo mude.
- **Trabalho em equipe:** cada planejador vê o mouse e a seleção dos outros que estão no mesmo cronograma.
- O quadro de recursos e os calendários vêm do banco, iguais para todos os cronogramas. Só entram recursos cadastrados;
  um recurso inativo continua onde já estava, mas não entra em tarefas novas.
- O aplicativo nunca muda a estrutura do banco. Quando o cronograma usa um campo que o banco ainda não guarda, o app
  avisa; o administrador precisa atualizar o banco (capítulo 12 do manual).
- O banco também guarda o calendário do projeto, os comentários, o responsável (autor e gerente são o mesmo campo) e o
  assunto, que é o nome do cronograma.

### Assistente de IA

Em **Arquivo › Opções › Controle e IA › Assistente de IA**, escolha a **Forma de acesso** e clique em **Testar**.

| Forma de acesso | Autenticação | Cobrança |
|---|---|---|
| Claude Code, Codex CLI | login da CLI | plano da conta logada |
| API da Anthropic, API da OpenAI | chave informada no app, guardada no cofre do sistema | por uso, na conta da chave |

#### Pela API

- O teste só lista os modelos da conta: não gera tokens e não confere o crédito.
- Os padrões são `claude-opus-5-6` e `gpt-6.2-sol`. Um modelo que o app não conhece aparece em **Outros**, sem
  suporte confirmado a ferramentas e imagens.
- Antes do primeiro envio, o app mostra o que sai do computador e quem cobra, e exige o aceite.
- O modelo e o esforço se escolhem nas Opções; alguns modelos aceitam **Sem raciocínio**.
- Cada resposta e cada conversa mostram o custo **estimado**, com a data da tabela de preços. Sem preço conhecido,
  aparece "custo não disponível"; quando falta o uso de uma tentativa, "custo incompleto".
- Cada pedido faz no máximo 200 ações; **Continuar** envia um novo pedido para terminar.
- O `cronoctl` só usa a API com **Permitir ao cronoctl** ligado, porque os pedidos dele também gastam créditos.

#### Pelas CLIs

Para o Codex, faça login no terminal com `codex login`. O teste do Codex abre uma conversa temporária sem enviar mensagem ao modelo.
A integração usa `codex app-server` e exige a confirmação de ferramentas dinâmicas isoladas. Esse protocolo é experimental.
O início da conversa foi conferido com o Codex CLI 0.180.0.

#### Troca de acesso e anexos

O app guarda o modelo e o esforço de cada forma de acesso. Ao continuar uma conversa com outra, o Assistente
reenvia o histórico em texto. Use **Nova conversa** antes do próximo pedido para começar sem ele. Imagens e PDF dependem do modelo (o Codex CLI
não recebe PDF), e o app lê `.mpp` pelas ferramentas do cronograma.

#### Controle pelo Codex no terminal

O controle externo é opcional. No pacote `cronoctl-*.zip` da sua plataforma, coloque o executável `cronoctl`
no PATH e copie a pasta `cronograma` para `~/.agents/skills/`. Ative **Permitir o cronoctl** em **Controle e IA** e confira a conexão com
`cronoctl --json info`. No Codex CLI, experimente `$cronograma liste os cronogramas abertos`.
A integração pelo painel do Assistente funciona com esse controle desligado.

#### Pedidos no painel

- **Elaborar cronograma:** descreva a obra e anexe imagens ou PDF (planta, memorial) e um `.mpp` de exemplo;
  o Assistente lê o exemplo como modelo e monta tarefas, durações, vínculos e recursos no cronograma aberto.
- **Remover ociosidade:** depois do nivelamento, ele mede a ociosidade das equipes, aplica as táticas permitidas sem
  quebrar as regras do cronograma (prazo fixo, horas, unidades máximas) e relata o que sobrou e por quê.
- **Pedidos livres** na conversa do cronograma, com 34 ferramentas que fazem as mesmas edições da interface:
  listar e editar tarefas, campos, recursos, calendários e vínculos, atribuir, nivelar, analisar o uso.
- Cada edição aparece na tela enquanto acontece, com o cursor **IA** passando pelas células alteradas; tudo entra no
  **Desfazer**, e edições que exigem confirmação pedem a sua aprovação.
- **Histórico de conversas** por cronograma: buscar, renomear, fixar, arquivar, exportar em Markdown ou JSON e
  reabrir para continuar.

## Como funciona

```mermaid
flowchart TB
    subgraph PC["Seu computador"]
        UI["Interface · React"] <-->|"comandos e eventos (IPC)"| CORE["Núcleo · Rust (Tauri)"]
        CORE --> MODEL["Modelo do cronograma<br>edições, desfazer"]
        MODEL --> SCHED["Agendamento e nivelamento"]
        CORE --> IO["Leitura e gravação<br>.mpp, XML, .mpx"]
        IO --> FILES[("Arquivos .mpp")]
        CORE --> HIST[("SQLite<br>histórico do Assistente")]
        CORE <-->|"stdin/stdout"| CLI["Claude Code ou Codex CLI"]
    end
    CORE <-->|"HTTPS, com a sua chave"| API["API da Anthropic ou da OpenAI"]
    CORE <-->|"rede da empresa"| PG[("Catálogo · PostgreSQL")]
```

1. **A interface** (React + TypeScript) mostra o cronograma e fala com o núcleo por comandos e eventos.
2. **O núcleo** (Rust) guarda o cronograma aberto na memória, aplica cada edição como um comando
   com desfazer e recalcula as datas.
3. **O agendamento** calcula o caminho crítico com as regras do Project e nivela com as mesmas
   opções; **a leitura e a gravação** entendem o formato binário do `.mpp` e regravam só o que mudou.
4. **O Assistente** conversa com a CLI ou com a API selecionada e edita o cronograma pelas mesmas ferramentas da
   interface; as conversas ficam num banco SQLite local.

## Segurança e privacidade

- **Local por padrão.** Os arquivos ficam no seu computador; o app não tem servidor próprio. A internet só é usada
  para buscar atualizações e pelo Assistente, quando você o usa.
- **O original é preservado.** A primeira gravação da sessão guarda um `.bak` (que substitui o da sessão anterior); o
  `.mpp` montado é lido e conferido tarefa por tarefa antes de ir para o disco, e a gravação é atômica.
- **Assistente sob controle.** Ele só age pelas ferramentas do app (nunca no disco ou no terminal), cada edição entra
  no Desfazer e as que exigem confirmação esperam a sua aprovação.
- **O que o Assistente envia.** O pedido, a conversa, os anexos e os dados do cronograma e do Status Report que ele
  consultar vão para a Anthropic ou para a OpenAI, pela CLI ou pela API. Na API da OpenAI, o app pede que as respostas
  não sejam armazenadas, mas ela pode manter registros por até 30 dias para detectar abuso. Na API da Anthropic, Claude Opus 5.6 e
  os modelos Claude Fable exigem retenção de 30 dias; conteúdo sinalizado por violar as regras pode ficar até 2 anos.
- **Chaves de API.** Ficam só no cofre do sistema (Chaves do macOS ou Gerenciador de Credenciais do Windows), nunca em
  arquivo. Se o cofre recusar, a chave não é guardada.
- **Banco do catálogo.** A conexão com o PostgreSQL não é criptografada: use só na rede da empresa. A senha só é
  guardada se você marcar **Lembrar as credenciais neste computador**: vai para o cofre do sistema ou, se ele recusar,
  para o arquivo de preferências do app.
- **Links do Assistente.** Abrem no navegador do sistema, nunca na janela do app.
- **Dados privados.** O histórico do Assistente fica na pasta do app (pasta `0700`, banco `0600`); a exportação de
  uma conversa mascara segredos.
- **Controle local opcional.** O transporte WebSocket do `cronoctl` só escuta em `127.0.0.1`, exige token e vem
  desligado.

## Atualização automática

O app procura uma versão nova alguns segundos depois de abrir e a cada 6 horas. Quando acha, baixa sozinho e mostra
**Nova versão X baixada**, com **Reiniciar e atualizar** (que pergunta antes se houver alterações não salvas) e
**Depois**. Só são instaladas versões assinadas com a chave do projeto.

## Limites conhecidos

- Arquivos protegidos por senha não abrem; `.mpx` abre só para leitura; arquivos do Project 2007 ou anterior são
  regravados no formato atual, por cima do original, com uma cópia `.bak`.
- No Project 2010, vínculos, recursos e calendários novos ou alterados não são gravados (o app avisa e não salva).
- Fórmulas e listas de valores dos campos personalizados e a linha de base por período não vão para o `.mpp`.
- **Arquivo ao lado do `.mpp`:** estilos de barra, tabelas e filtros próprios, relatórios próprios e os dados do Status
  Report ficam na pasta do app e em `Obra.mpp.cronograma.json`, gravado ao salvar. Leve os dois para outro computador,
  mas **não mande o `.json` ao cliente**: ele guarda o que você preenche no Status Report (ocorrências, riscos, plano
  de ação, efetivo, custos, valores das curvas, anotações e legendas das fotos). Num cronograma do
  catálogo, a cópia feita com Salvar como também leva esses dados no `.json` ao lado dela, e o cronograma aberto
  continua sendo o do banco. Se ela substituir um arquivo, fica também um `.cronograma.json.bak`, com os dados da obra
  substituída. Ao cliente, envie só o `.mpp` ou o PDF.
- **XML de versões antigas:** arquivos XML salvos pelo app antes da 0.1.24 podem ter errados a latência em porcentagem,
  os custos das atribuições, as interrupções e o trabalho por dia. Salve o XML de novo a partir do `.mpp` ou confira
  esses campos.
- A latência em porcentagem é gravada em número inteiro (12,5% vira 13%), no `.mpp` e no XML.
- O trabalho digitado por período só vai para o XML em tarefas não iniciadas, e informar o andamento descarta essa
  distribuição (a linha de base e a exportação só guardam os totais).
- Com o cálculo manual, salvar grava as datas como estão, e o app não lembra ao reabrir que faltava calcular: aperte
  F9 antes de salvar, porque depois de reabrir ele não recalcula.
- O banco do catálogo guarda o essencial do planejamento, não tudo o que o `.mpp` guarda: só a linha de base principal,
  sem campos personalizados; a latência em porcentagem vira tempo. A delimitação, o trabalho por período, o título, a
  opção de ignorar o calendário do recurso e outros campos só vão para um banco criado ou atualizado para a 0.1.26. Ele não junta edições simultâneas de duas pessoas (quem salva depois recebe o aviso de
  conflito), e o app não envia um cronograma novo para lá.
- Projetos agendados a partir do término são calculados, mas não nivelados.
- O macOS é a plataforma principal; o Windows recebe builds, mas é menos testado.

Microsoft Project é marca da Microsoft. O CronogramaReal é um programa independente, sem ligação com a Microsoft.
