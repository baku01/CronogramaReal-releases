<div align="center">

<img src="docs/icon.png" alt="Ícone do CronogramaReal" width="128" height="128">

# CronogramaReal

**Cronogramas do Microsoft Project no Mac e no Windows, sem o Project instalado.**<br>
Abre, monta, nivela, acompanha e salva arquivos `.mpp` em Rust puro, com as mesmas datas que o Project calcula, um
banco central de cronogramas para a equipe e um Assistente de IA que edita o cronograma com você.

[![Downloads](https://img.shields.io/github/downloads/baku01/CronogramaReal-releases/total?color=c8102e&label=downloads)](https://github.com/baku01/CronogramaReal-releases/releases)
[![Última versão](https://img.shields.io/github/v/release/baku01/CronogramaReal-releases?color=c8102e&label=vers%C3%A3o)](https://github.com/baku01/CronogramaReal-releases/releases/latest)
![Plataformas](https://img.shields.io/badge/plataformas-macOS%20%7C%20Windows-555)
![Tauri](https://img.shields.io/badge/Tauri-2-24c8db?logo=tauri)
![Rust](https://img.shields.io/badge/Rust-b7410e?logo=rust)
![React](https://img.shields.io/badge/React-19-58c4dc?logo=react)

[Instalação](#instalação) · [Primeiros passos](#primeiros-passos) · [Recursos](#recursos) · [Como funciona](#como-funciona) · [Segurança](#segurança-e-privacidade) · [Atualização](#atualização-automática)

<br>

<img src="docs/screenshots/gantt.png" alt="Gráfico de Gantt com a faixa de opções, a tabela de tarefas e as barras do cronograma" width="920">

<sub>O <b>Gráfico de Gantt</b>, com a faixa de opções e as abas no mesmo lugar do Project.</sub>

</div>

> [!IMPORTANT]
> O arquivo salvo pelo CronogramaReal abre no Project normalmente, e o que o Project gravou abre aqui com as mesmas
> datas. O app grava por cima do original só as partes que mudaram, confere o arquivo depois de gravar e guarda um
> `.bak` na primeira gravação da sessão. O que ele ainda não grava está em
> [Limites conhecidos](#limites-conhecidos).

## Visão geral

O CronogramaReal é um app desktop para montar e acompanhar cronogramas de obra no formato do Microsoft Project. A
tela segue o Project (faixa de opções, Gantt, planilhas, uso por período), o cálculo das datas e o nivelamento
reproduzem o do Project, e os arquivos `.mpp` são lidos e gravados por um código próprio em Rust, sem o Project, sem
Java e sem servidor.

- **Formato do Project de verdade:** `.mpp` do Project 2010 ao 365 (leitura e gravação sem perdas), XML do Project e
  `.mpx` (só leitura).
- **As mesmas datas do Project:** caminho crítico com calendários de trabalho, restrições, tarefas manuais,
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

Baixe o instalador da sua plataforma na
[**última release**](https://github.com/baku01/CronogramaReal-releases/releases/latest).

| Plataforma | Arquivo | Como instalar |
|---|---|---|
| macOS (Apple Silicon) | `CronogramaReal_<versão>_aarch64.dmg` | Abra o `.dmg` e arraste o app para Aplicativos. Na primeira vez, abra **Ajustes do Sistema → Privacidade e Segurança → Abrir Mesmo Assim**. Se o macOS disser que o app está danificado, rode `xattr -dr com.apple.quarantine /Applications/CronogramaReal.app`. |
| Windows (64 bits) | `CronogramaReal_<versão>_x64-setup.exe` | Rode o instalador. O SmartScreen pode pedir **Mais informações → Executar assim mesmo**. A instalação é só para o seu usuário, sem senha de administrador. |

O app do macOS não é assinado pela Apple nem notarizado; por isso o **Abrir Mesmo Assim** da primeira vez. O macOS é
a plataforma principal; o Windows recebe a mesma versão a cada release.

### Requisitos

- **Nenhum para abrir e salvar `.mpp`:** o app trabalha offline, com os arquivos no seu computador.
- **Catálogo de Cronogramas:** acesso ao banco PostgreSQL da empresa, na rede.
- **Assistente de IA:** o [Claude Code](https://claude.com/claude-code) instalado e com login feito no computador.
  O app usa a CLI que você já tem; não há chave de API para configurar.

## Primeiros passos

<img src="docs/screenshots/inicio.png" alt="Tela Início com os cartões Projeto em Branco, Abrir um projeto e Catálogo de Cronogramas e a lista de recentes" width="920">

1. **Abra um cronograma:** dê um duplo clique num `.mpp`, arraste o arquivo para a janela, ou use **Arquivo → Abrir
   um projeto…** (Ctrl+O). Para começar do zero, **Projeto em Branco** (Ctrl+N).
2. **Monte a estrutura:** digite as tarefas, recue e avance para criar as de resumo, informe as durações e ligue as
   tarefas na coluna **Predecessoras** ou com o mouse no Gantt.
3. **Cadastre e atribua os recursos** na **Planilha de Recursos** e na coluna **Nomes dos Recursos**.
4. **Resolva as superalocações** em **Recurso → Nivelar** e confira o resultado no **Gantt de Redistribuição**.
5. **Salve** (Ctrl+S). O arquivo continua abrindo no Project, com o que você não mudou do jeito que o Project gravou.

O passo a passo completo, com cada tela, está no Manual do Usuário, que acompanha o app.

## Recursos

### Montar e calcular como o Project

<img src="docs/screenshots/info-tarefa.png" alt="Diálogo Informações da Tarefa com as abas Geral, Predecessoras, Recursos, Avançado e Anotações" width="920">

- Tarefas, resumos, marcos, tarefas manuais e inativas, interrupções, restrições e datas limite.
- Vínculos com os quatro tipos e latência em dias ou porcentagem; calendários do projeto, dos recursos e das tarefas.
- Cálculo automático ou manual, com o mesmo agendamento do Project (caminho crítico, folgas, datas mais cedo e mais
  tarde), conferido contra os cronogramas gravados pelo próprio Project.
- **Várias janelas:** o mesmo cronograma em dois modos de exibição lado a lado, ou dois cronogramas ao mesmo tempo.
- **Recuperação:** se o computador desligar antes de salvar, o app oferece as edições de volta ao reabrir o arquivo.

### Recursos e nivelamento

| Gráfico de Recursos | Gantt de Redistribuição |
|---|---|
| <img src="docs/screenshots/grafico-recursos.png" alt="Gráfico de Recursos com as barras de alocação por período e a linha de unidades máximas" width="450"> | <img src="docs/screenshots/gantt-nivelamento.png" alt="Gantt de Redistribuição com as barras antes e depois do nivelamento e o atraso de nivelamento" width="450"> |

- **Planilha de Recursos**, **Uso da Tarefa**, **Uso do Recurso**, **Gráfico de Recursos** e **Planejador de
  Equipe** para ver quem está com trabalho demais e quando.
- **Nivelar** com as opções do Project: só dentro da margem de atraso, dividir o trabalho restante, ajustar as
  atribuições, prioridade, ordem e limpar antes; por recurso ou pelas tarefas selecionadas.
- **Limpar nivelamento** devolve as tarefas às datas sem atraso de nivelamento.

### Acompanhamento e relatórios

<img src="docs/screenshots/status-report.png" alt="Status Report semanal com indicadores, curva de avanço e lista de inícios e términos" width="920">

- **Linha de base** e as linhas de base 1 a 10, andamento por % concluída e por datas reais, **Atualizar Projeto** e
  a comparação com o planejado.
- **Status Report** semanal da obra, com indicadores, curva de avanço, histograma de recursos e as próximas atividades.
- Painéis, relatórios de custo e de recursos, impressão e exportação para CSV e Excel.
- **Modos de exibição:** Gantt, Gantt de Controle, planilhas, uso por período, Gráfico de Recursos, Diagrama de Rede,
  Calendário e Linha do Tempo, com filtros, grupos e tabelas próprios.

### Catálogo de Cronogramas

| A lista do banco | Quem mais está no cronograma |
|---|---|
| <img src="docs/screenshots/catalogo.png" alt="Catálogo de Cronogramas com a lista de obras do banco central" width="450"> | <img src="docs/screenshots/presenca.png" alt="Dois planejadores no mesmo cronograma, cada um vendo o mouse e a seleção do outro" width="450"> |

- Os cronogramas da empresa ficam num **banco PostgreSQL central**: abrir e salvar não passa por arquivo, e o `.mpp`
  é gerado só quando alguém precisa levá-lo ao Project.
- **Salvamento automático** no banco alguns segundos depois de cada edição; o banco recusa a gravação que
  sobrescreveria a de outra pessoa, e o app avisa.
- **Trabalho em equipe:** cada planejador vê o mouse e a seleção dos outros que estão no mesmo cronograma.
- O quadro de recursos e os calendários vêm do banco, iguais para todos os cronogramas.

### Assistente de IA

- **Elaborar cronograma:** descreva a obra (e anexe imagens, como a planta ou um cronograma antigo) e o Assistente
  monta tarefas, durações, vínculos e recursos no cronograma aberto.
- **Remover ociosidade:** depois do nivelamento, ele mede a ociosidade das equipes, aplica as táticas permitidas sem
  quebrar as regras do cronograma (prazo fixo, horas, unidades máximas) e relata o que sobrou e por quê.
- **Pedidos livres** na conversa do cronograma, com 33 ferramentas que fazem as mesmas edições da interface:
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
        CORE <-->|"stdin/stdout"| CLI["Claude Code (CLI)"]
    end
    CORE <-->|"rede da empresa"| PG[("Catálogo · PostgreSQL")]
```

1. **A interface** (React + TypeScript) mostra o cronograma e fala com o núcleo por comandos e eventos.
2. **O núcleo** (Rust) guarda o cronograma aberto na memória, aplica cada edição como um comando
   com desfazer e recalcula as datas.
3. **O agendamento** calcula o caminho crítico e o nivelamento como o Project; **a leitura e a gravação**
   entendem o formato binário do `.mpp` e regravam só o que mudou.
4. **O Assistente** conversa com a CLI do Claude Code e edita o cronograma pelas mesmas ferramentas da interface; as
   conversas ficam num SQLite local.

## Segurança e privacidade

- **Local por padrão.** Os arquivos ficam no seu computador; o app não tem servidor próprio. A internet só é usada
  para buscar atualizações e pelo Assistente, quando você o usa.
- **O original é preservado.** A primeira gravação da sessão guarda um `.bak`; a gravação é atômica e o arquivo é
  relido e conferido tarefa por tarefa depois de salvo.
- **Assistente sob controle.** Ele só age pelas ferramentas do app (nunca no disco ou no terminal), cada edição entra
  no Desfazer e as que exigem confirmação esperam a sua aprovação.
- **Dados privados.** O histórico do Assistente fica na pasta do app (pasta `0700`, banco `0600`); a exportação de
  uma conversa mascara segredos.
- **Controle local opcional.** O transporte WebSocket do `cronoctl` só escuta em `127.0.0.1`, exige token e vem
  desligado.

## Atualização automática

O app procura uma versão nova alguns segundos depois de abrir e a cada 6 horas. Quando acha, baixa sozinho e mostra
**Nova versão X baixada**, com **Reiniciar e atualizar** (que pergunta antes se houver alterações não salvas) e
**Depois**. Só são instaladas versões assinadas com a chave do projeto.

## Limites conhecidos

- Arquivos protegidos por senha não abrem; `.mpx` abre só para leitura; arquivos do Project 2007 ou anterior viram um
  arquivo novo no formato atual ao salvar.
- No Project 2010, vínculos, recursos e calendários novos ou alterados não são gravados (o app avisa e não salva).
- Fórmulas e listas de valores dos campos personalizados e a linha de base por período não vão para o `.mpp`; parte
  da formatação (estilos de barra, tabelas próprias, filtros) fica guardada só no computador.
- O banco do catálogo guarda o essencial do planejamento, não tudo o que o `.mpp` guarda, e não junta edições
  simultâneas de duas pessoas (quem salva depois recebe o aviso de conflito).
- O macOS é a plataforma principal; o Windows recebe builds, mas é menos testado.
