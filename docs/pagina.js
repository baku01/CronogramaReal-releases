// Melhora a página: escolhe o botão do sistema da pessoa e lê versão, tamanhos e novidades no GitHub.
// Sem este arquivo, ou com a API fora do ar, os links e o texto da página continuam valendo.
(() => {
  "use strict";

  const REPO = "baku01/CronogramaReal-releases";
  const DOWNLOADS = `https://github.com/${REPO}/releases/download/`;
  const $ = (id) => document.getElementById(id);

  // ---- O sistema da pessoa ----

  function sistema() {
    const ua = navigator.userAgent;
    const plataforma = navigator.userAgentData?.platform || navigator.platform || "";
    // O iPad se apresenta como Mac, mas tem tela de toque.
    const mac = /mac/i.test(plataforma) || /Macintosh/.test(ua);
    if (/Android|iPhone|iPad|iPod/i.test(ua) || (mac && navigator.maxTouchPoints > 1)) return "celular";
    if (mac) return "mac";
    if (/win/i.test(plataforma) || /Windows/.test(ua)) return "windows";
    return /Linux|X11|CrOS/i.test(plataforma + ua) ? "outro" : "";
  }

  function semVersao(texto) {
    $("aviso").textContent = texto;
    $("aviso").hidden = false;
    $("rotulo").hidden = false;
    $("botoes").className = "botoes sem-versao";
  }

  function escolher(qual) {
    $("botoes").classList.add("escolhido");
    const botao = $(`baixar-${qual}`);
    botao.classList.add("principal");
    $("botoes").prepend(botao);
    $("instalar-sistemas").prepend($(`instalar-${qual}`));
  }

  const aqui = sistema();
  if (aqui === "celular") semVersao("O CronogramaReal é para computador. Abra esta página num Mac com chip Apple ou num Windows.");
  else if (aqui === "outro") semVersao("O CronogramaReal funciona no Mac e no Windows. Não há versão para este sistema.");
  else if (aqui) escolher(aqui);

  // Só alguns navegadores contam qual é o processador; por isso o botão sempre diz "só chip Apple".
  if (aqui === "mac")
    navigator.userAgentData?.getHighEntropyValues?.(["architecture"]).then(
      ({ architecture }) => {
        if (architecture === "x86") semVersao("Este Mac parece ter processador Intel. O CronogramaReal só funciona em Mac com chip Apple (M1 ou mais novo). Se ele tem chip Apple, pode baixar normalmente.");
      },
      () => {},
    );

  // ---- Copiar o comando do Terminal ----

  if (navigator.clipboard) {
    const copiar = document.createElement("button");
    copiar.type = "button";
    copiar.className = "copiar";
    copiar.textContent = "Copiar o comando";
    copiar.setAttribute("aria-live", "polite");
    copiar.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("comando").textContent.trim());
        copiar.textContent = "Copiado";
      } catch {
        copiar.textContent = "Não deu para copiar: selecione o texto";
      }
      setTimeout(() => (copiar.textContent = "Copiar o comando"), 3000);
    });
    $("comando").after(copiar);
  }

  // ---- Markdown mínimo: ###, listas, parágrafos, **negrito**, `código` e links https ----

  function no(nome, texto) {
    const n = document.createElement(nome);
    if (texto !== undefined) n.textContent = texto;
    return n;
  }

  function elo(texto, href) {
    const a = no("a", texto);
    a.href = href;
    return a;
  }

  function emLinha(texto, dentro) {
    let fim = 0;
    for (const m of texto.matchAll(/`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g)) {
      dentro.append(texto.slice(fim, m.index));
      if (m[1]) dentro.append(no("code", m[1]));
      else if (m[2]) dentro.append(emLinha(m[2], no("b")));
      else dentro.append(elo(m[3], m[4]));
      fim = m.index + m[0].length;
    }
    dentro.append(texto.slice(fim));
    return dentro;
  }

  /** `titulo` é o nível dos "###": um abaixo do título em que o texto entra. */
  function markdown(texto, titulo) {
    const blocos = [];
    let aberto = null; // { nome, itens }: um parágrafo ou uma lista que ainda recebe linhas
    for (const linha of texto.split(/\r?\n/)) {
      const cabeca = /^###+\s+(.+)/.exec(linha);
      const item = /^\s*(?:([-*])|\d+\.)\s+(.+)/.exec(linha);
      if (!linha.trim()) {
        // Entre dois itens da mesma lista pode haver linha em branco; um parágrafo termina nela.
        if (aberto?.nome === "p") aberto = null;
        else if (aberto) aberto.pausa = true;
      } else if (cabeca) {
        blocos.push({ nome: titulo, itens: [cabeca[1]] });
        aberto = null;
      } else if (item) {
        const nome = item[1] ? "ul" : "ol";
        if (aberto?.nome !== nome) blocos.push((aberto = { nome, itens: [] }));
        aberto.itens.push(item[2]);
        aberto.pausa = false;
      } else if (aberto && !aberto.pausa) aberto.itens[aberto.itens.length - 1] += ` ${linha.trim()}`;
      else blocos.push((aberto = { nome: "p", itens: [linha.trim()] }));
    }
    const saida = document.createDocumentFragment();
    for (const { nome, itens } of blocos) {
      const bloco = no(nome);
      if (nome === "ul" || nome === "ol") for (const i of itens) bloco.append(emLinha(i, no("li")));
      else emLinha(itens[0], bloco);
      saida.append(bloco);
    }
    return saida;
  }

  /** O texto entre "## Novidades" e o próximo "## ", ou "" nas versões que não o têm. */
  function novidades(corpo) {
    const linhas = String(corpo ?? "").slice(0, 20000).split(/\r?\n/);
    const de = linhas.findIndex((l) => /^## Novidades\s*$/.test(l));
    if (de < 0) return "";
    const ate = linhas.findIndex((l, i) => i > de && /^## /.test(l));
    return linhas.slice(de + 1, ate < 0 ? undefined : ate).join("\n").trim();
  }

  // ---- A última versão e as anteriores ----

  const megas = (bytes) => `${(bytes / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB`;
  /** A data por extenso ou curta, ou "" se a API mandar algo que não é data. */
  function data(iso, estilo) {
    const dia = new Date(iso ?? NaN);
    return Number.isNaN(dia.getTime()) ? "" : dia.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", ...estilo });
  }
  const comData = (numero, quando) => (quando ? `${numero} (${quando})` : numero);
  const paginaDa = (tag) => `https://github.com/${REPO}/releases/tag/${encodeURIComponent(tag)}`;

  /** O arquivo da versão com um destes nomes. Os links da página usam o nome fixo, que existe desde a 0.1.26. */
  function arquivo(versao, link, nomes) {
    const arquivos = versao.assets ?? [];
    const fixo = arquivos.find((a) => a.name === nomes.fixo);
    const antigo = !fixo && nomes.antigo && arquivos.find((a) => nomes.antigo.test(a.name));
    if (antigo && String(antigo.browser_download_url).startsWith(DOWNLOADS)) link.href = antigo.browser_download_url;
    return fixo || antigo || null;
  }

  function mostrarUltima(versao) {
    const numero = versao.tag_name.slice(1);
    const quando = data(versao.published_at, { day: "numeric", month: "long", year: "numeric" });
    $("versao").textContent = quando ? `Versão ${numero}, de ${quando}.` : `Versão ${numero}.`;
    const instaladores = [
      ["baixar-mac", { fixo: "CronogramaReal-macOS.dmg", antigo: /_aarch64\.dmg$/ }],
      ["baixar-windows", { fixo: "CronogramaReal-Windows.exe", antigo: /_x64-setup\.exe$/ }],
    ];
    for (const [id, nomes] of instaladores) {
      const achado = arquivo(versao, $(id), nomes);
      if (!Number.isFinite(achado?.size)) continue;
      const tamanho = $(id).querySelector(".tamanho");
      tamanho.textContent = megas(achado.size);
      tamanho.hidden = false;
    }
    const manual = arquivo(versao, $("baixar-manual"), { fixo: "Manual_do_Usuario_CronogramaReal.pdf" });
    if (manual) $("versao-manual").textContent = Number.isFinite(manual.size) ? `Versão ${numero}, ${megas(manual.size)}` : `Versão ${numero}`;
  }

  function mostrarNovidades(versoes) {
    const escritas = new Map([...$("anteriores").querySelectorAll("[data-versao]")].map((d) => [d.dataset.versao, d]));
    versoes.forEach((versao, i) => {
      const numero = versao.tag_name.slice(1);
      const quando = data(versao.published_at);
      const naPagina = escritas.get(numero);
      const texto = novidades(versao.body);
      if (i === 0) {
        const atual = [no("h3", `Versão ${comData(numero, quando)}`)];
        if (texto) atual.push(markdown(texto, "h4"));
        else if (naPagina) atual.push(naPagina.lastElementChild);
        const mais = no("p");
        mais.append(elo("Ver esta versão no GitHub", paginaDa(versao.tag_name)));
        $("novidades-atual").replaceChildren(...atual, mais);
        naPagina?.remove();
        return;
      }
      let linha = naPagina;
      if (texto) {
        linha = no("details");
        const conteudo = no("div");
        conteudo.append(markdown(texto, "h3"));
        linha.append(no("summary", comData(numero, quando)), conteudo);
        naPagina?.remove();
      } else if (!linha) {
        linha = no("p");
        linha.className = "antiga";
        linha.append(`${comData(numero, quando)}: `, elo("ver no GitHub", paginaDa(versao.tag_name)));
      }
      $("anteriores").append(linha);
      escritas.delete(numero);
    });
    // As que a consulta não trouxe são mais antigas do que todas.
    escritas.delete(versoes[0].tag_name.slice(1));
    $("anteriores").append(...escritas.values());
  }

  async function consultar() {
    const limite = new AbortController();
    const relogio = setTimeout(() => limite.abort(), 10000);
    try {
      const resposta = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=20`, { signal: limite.signal });
      if (!resposta.ok) return;
      const partes = (v) => v.tag_name.slice(1).split(".").map(Number);
      const versoes = (await resposta.json())
        .filter((v) => !v.draft && !v.prerelease && /^v\d+\.\d+\.\d+$/.test(v.tag_name))
        .sort((a, b) => partes(b).reduce((d, n, i) => d || n - partes(a)[i], 0));
      if (!versoes.length) return;
      mostrarUltima(versoes[0]);
      mostrarNovidades(versoes);
    } catch {
      // Sem rede ou no limite da API: a página fica como está, com os links fixos.
    } finally {
      clearTimeout(relogio);
    }
  }
  consultar();
})();
