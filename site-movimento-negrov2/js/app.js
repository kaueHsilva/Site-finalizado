/* =====================================================================
   MEMÓRIA & RESISTÊNCIA — Comportamentos e interações (Vanilla JS)
   ---------------------------------------------------------------------
   Sumário:
     0. Utilitários e preferências do usuário
     1. Retratos: fotografia (assets/fotos) ou reserva geométrica SVG
     2. Cabeçalho: barra de progresso e sombra ao rolar
     3. Acessibilidade: tema e modo leitura
     4. Scroll reveal (animações de entrada ao rolar)
     5. Faixa deslizante (marquee)
     6. Linha do tempo interativa
     7. Galeria: cards, filtros e modal de personalidades
     8. Quiz cultural
     9. Mural de vozes (carrossel de citações) + copiar
    10. Toast e área de transferência
   Todos os textos vêm do js/data.js (MARCOS, PESSOAS, CITACOES, QUIZ).
   ===================================================================== */
(function () {
  "use strict";

  /* ===================================================================
     0 · UTILITÁRIOS
     =================================================================== */
  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* Respeita quem pede menos movimento ao sistema (acessibilidade) */
  const prefereMenosMovimento =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Preferências persistidas — com guarda para contextos sem
     localStorage (ex.: alguns navegadores em file://) */
  const ARMAZEM = (function () {
    try {
      const teste = "__mn__";
      window.localStorage.setItem(teste, teste);
      window.localStorage.removeItem(teste);
      return window.localStorage;
    } catch (erro) {
      return { getItem: () => null, setItem: () => {} }; // memória falsa
    }
  })();

  /* ===================================================================
     1 · RETRATOS — fotografia da pessoa (ou reserva geométrica em SVG)
     -------------------------------------------------------------------
     Se a pessoa tem "foto" cadastrada no data.js, o card e o modal
     recebem a <img> de assets/fotos/. Sem fotografia, entra o retrato
     simbólico: degradê terroso, triângulos inspirados em têxteis
     africanos, anéis dourados e as iniciais do nome em serifa.
     =================================================================== */
  const PALETAS = [
    /* 0 */ ["#191006", "#8C5A24", "#E3A81C"], // carvão, terra, ouro
    /* 1 */ ["#20120C", "#933F27", "#D8A25E"], // terracota e areia
    /* 2 */ ["#151810", "#5A5A34", "#C89B3C"], // oliva e âmbar
    /* 3 */ ["#1A0F12", "#7A2E3A", "#E3A81C"], // vinho e ouro
    /* 4 */ ["#141210", "#6E4A2F", "#E8C06A"]  // carvão e palha
  ];

  /* Extrai as iniciais do nome (ignorando partículas como "dos") */
  function obterIniciais(nome) {
    const partes = nome
      .split(/\s+/)
      .filter((p) => p.length > 2); // elimina "dos", "de", "do"...
    const primeiro = partes[0] || nome;
    const ultimo = partes.length > 1 ? partes[partes.length - 1] : null;
    return ultimo
      ? (primeiro[0] + ultimo[0]).toUpperCase()
      : primeiro.slice(0, 2).toUpperCase();
  }

  /* Monta o retrato: fotografia quando existe, SVG simbólico como
     reserva. "uid" garante ids únicos de gradiente quando o mesmo
     retrato é desenhado no card E no modal. */
  function criarRetrato(pessoa, uid) {
    // Com fotografia cadastrada (assets/fotos), ela é a imagem usada
    if (pessoa.foto) {
      return (
        '<img class="retrato retrato--foto" src="' + pessoa.foto + '" ' +
        'alt="Fotografia de ' + pessoa.nome + '" ' +
        'width="240" height="260" loading="lazy" decoding="async">'
      );
    }

    const [fundo, meio, ouro] = PALETAS[pessoa.paleta % PALETAS.length];
    const iniciais = obterIniciais(pessoa.nome);
    const idGrad = "retrato-grad-" + uid;

    return (
      '<svg class="retrato" viewBox="0 0 240 260" role="img" ' +
      'aria-label="Retrato simbólico de ' + pessoa.nome + '">' +
        "<defs>" +
          '<linearGradient id="' + idGrad + '" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="' + fundo + '"/>' +
            '<stop offset="1" stop-color="' + meio + '"/>' +
          "</linearGradient>" +
        "</defs>" +
        '<rect width="240" height="260" fill="url(#' + idGrad + ')"/>' +
        // Fileira superior de triângulos (motivo têxtil africano)
        '<g fill="' + ouro + '" opacity=".16">' +
          '<path d="M36 6 60 46 12 46Z"/>' +
          '<path d="M92 6 116 46 68 46Z"/>' +
          '<path d="M148 6 172 46 124 46Z"/>' +
          '<path d="M204 6 228 46 180 46Z"/>' +
        "</g>" +
        // Anéis de referência (afrofuturismo sutil)
        '<circle cx="120" cy="126" r="72" fill="none" stroke="' + ouro + '" stroke-opacity=".35"/>' +
        '<circle cx="120" cy="126" r="96" fill="none" stroke="' + ouro + '" stroke-opacity=".18" stroke-dasharray="4 7"/>' +
        // Silhueta em busto (cabeça + ombros)
        '<circle cx="120" cy="110" r="46" fill="' + fundo + '"/>' +
        '<path d="M120 164c-48 0-76 24-80 60h160c-4-36-32-60-80-60Z" fill="' + fundo + '"/>' +
        // Faixa inferior com monograma
        '<rect x="0" y="224" width="240" height="36" fill="' + fundo + '"/>' +
        '<rect x="0" y="224" width="240" height="2" fill="' + ouro + '" opacity=".55"/>' +
        '<text x="120" y="249" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" ' +
        'font-size="17" letter-spacing="3" fill="' + ouro + '">' + iniciais + "</text>" +
      "</svg>"
    );
  }

  /* ===================================================================
     2 · CABEÇALHO — progresso de leitura e compactação ao rolar
     =================================================================== */
  function iniciarCabecalho() {
    const cabecalho = $("#cabecalho");
    const barra = $("#barra-progresso");

    // Um único listener com rAF: progresso da página + sombra do header
    let animar = false;
    window.addEventListener(
      "scroll",
      () => {
        if (animar) return;
        animar = true;
        window.requestAnimationFrame(() => {
          const maximo = document.documentElement.scrollHeight - window.innerHeight;
          const pct = maximo > 0 ? (window.scrollY / maximo) * 100 : 0;
          if (barra) barra.style.width = pct.toFixed(2) + "%";
          cabecalho.classList.toggle("compacto", window.scrollY > 40);
          animar = false;
        });
      },
      { passive: true }
    );
  }

  /* ===================================================================
     3 · ACESSIBILIDADE — tema e modo leitura
     -------------------------------------------------------------------
     Dois interruptores do cabeçalho, com estado persistido no
     localStorage e refletido em aria-pressed. O CSS lê os atributos
     [data-tema] (no <body>) e [data-leitura] (no <html>).
     =================================================================== */
  function iniciarAcessibilidade() {
    const corpo = document.body;

    const btnTema = $("#btn-tema");
    const metaCor = $('meta[name="theme-color"]');

    /* --- Tema claro/escuro ----------------------------------------- */
    function aplicarTema(claro) {
      corpo.dataset.tema = claro ? "claro" : "escuro";
      btnTema.setAttribute("aria-pressed", String(claro));
      if (metaCor) {
        metaCor.setAttribute("content", claro ? "#F4EDDF" : "#12100D");
      }
    }
    aplicarTema(ARMAZEM.getItem("mn-tema") === "claro");
    btnTema.addEventListener("click", () => {
      const claro = corpo.dataset.tema !== "claro";
      aplicarTema(claro);
      ARMAZEM.setItem("mn-tema", claro ? "claro" : "escuro");
    });
  }

  /* ===================================================================
     4 · SCROLL REVEAL — entrada suave dos elementos ao rolar
     -------------------------------------------------------------------
     Elementos marcados com [data-reveal] começem invisíveis (CSS) e
     recebem .is-visivel ao entrar na tela. O atraso individual vem da
     variável CSS --d declarada no HTML (--d:.1s etc.).
     =================================================================== */
  function iniciarReveal() {
    const alvos = $$("[data-reveal]");
    if (!("IntersectionObserver" in window) || prefereMenosMovimento) {
      alvos.forEach((el) => el.classList.add("is-visivel"));
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visivel");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    alvos.forEach((el) => observador.observe(el));
  }

  /* ===================================================================
     5 · MARQUEE — duplica o conteúdo para o loop infinito
     =================================================================== */
  function iniciarMarquee() {
    const pista = $(".marquee-pista");
    if (!pista) return;
    pista.innerHTML += pista.innerHTML; // 2x o conteúdo → translação de -50% é loop
  }

  /* ===================================================================
     6 · LINHA DO TEMPO INTERATIVA
     -------------------------------------------------------------------
     · Os nós (marcos) são renderizados no trilho horizontal rolável;
     · Clicar num nó troca o conteúdo do painel com animação;
     · Setas ◀ ▶ (desktop) deslocam o trilho;
     · Teclado: ← → navegam entre os nós (padrão de "tabs").
     =================================================================== */
  function iniciarLinhaDoTempo() {
    const rolete = $("#lt-rolete");
    const painel = $("#lt-painel");
    if (!rolete || !painel) return;

    let atual = 0;
    const setaEsq = $("#lt-seta-esq");
    const setaDir = $("#lt-seta-dir");

    /* --- Renderiza os nós do trilho -------------------------------- */
    MARCOS.forEach((marco, i) => {
      const no = document.createElement("button");
      no.type = "button";
      no.className = "lt-no";
      no.setAttribute("role", "tab");
      no.setAttribute("aria-controls", "lt-painel");
      no.setAttribute("aria-selected", "false");
      no.setAttribute("tabindex", i === 0 ? "0" : "-1");
      no.dataset.indice = String(i);
      no.innerHTML =
        '<span class="lt-no-ponto" aria-hidden="true"></span>' +
        '<span class="lt-no-ano">' + marco.ano + "</span>" +
        '<span class="lt-no-rotulo">' + marco.rotulo + "</span>";
      no.addEventListener("click", () => selecionarMarco(i));
      rolete.appendChild(no);
    });

    const nos = $$(".lt-no", rolete);

    /* --- Desenha o painel com o marco selecionado ------------------ */
    function desenharPainel(i) {
      const marco = MARCOS[i];
      painel.innerHTML =
        '<div class="lt-ano" aria-hidden="true">' + marco.ano + "</div>" +
        '<div class="lt-corpo">' +
          '<p class="lt-rotulo">' + marco.rotulo + "</p>" +
          "<h3>" + marco.titulo + "</h3>" +
          "<p>" + marco.texto + "</p>" +
          '<p class="lt-destaque"><strong>Vale lembrar</strong> ' + marco.destaque + "</p>" +
          '<div class="lt-nav">' +
            '<button type="button" class="botao botao--fantasma" data-dir="-1"' +
              (i === 0 ? " disabled" : "") + ">&#10094; anterior</button>" +
            '<span class="lt-contador">' + (i + 1) + " / " + MARCOS.length + "</span>" +
            '<button type="button" class="botao botao--fantasma" data-dir="1"' +
              (i === MARCOS.length - 1 ? " disabled" : "") + ">próximo &#10095;</button>" +
          "</div>" +
        "</div>";

      // Reinicia a animação de entrada do painel
      painel.classList.remove("lt-anim");
      void painel.offsetWidth; // força reflow
      painel.classList.add("lt-anim");

      // Botões anterior/próximo dentro do painel
      $$("button[data-dir]", painel).forEach((botao) => {
        botao.addEventListener("click", () => {
          const passo = Number(botao.dataset.dir);
          selecionarMarco(atual + passo);
        });
      });
    }

    /* --- Centraliza o nó ativo no trilho --------------------------- */
    function centrarNo(i) {
      const no = nos[i];
      const destino = no.offsetLeft - rolete.clientWidth / 2 + no.offsetWidth / 2;
      rolete.scrollTo({
        left: Math.max(0, destino),
        behavior: prefereMenosMovimento ? "auto" : "smooth"
      });
    }

    /* --- Esmaece só o lado em que ainda há datas escondidas -------- */
    function marcarBordas() {
      const maximo = rolete.scrollWidth - rolete.clientWidth;
      rolete.classList.toggle("tem-esq", rolete.scrollLeft > 4);
      rolete.classList.toggle("tem-dir", rolete.scrollLeft < maximo - 4);
    }

    function selecionarMarco(i) {
      atual = Math.max(0, Math.min(MARCOS.length - 1, i));
      nos.forEach((no, j) => {
        const ativo = j === atual;
        no.setAttribute("aria-selected", String(ativo));
        no.setAttribute("tabindex", ativo ? "0" : "-1");
        no.classList.toggle("ativo", ativo);
        no.classList.toggle("percorrido", j < atual);
      });
      desenharPainel(atual);
      centrarNo(atual);
      if (setaEsq) setaEsq.disabled = atual === 0;
      if (setaDir) setaDir.disabled = atual === MARCOS.length - 1;
    }

    /* --- Teclado: setas navegam entre os nós ----------------------- */
    rolete.addEventListener("keydown", (evento) => {
      if (evento.key !== "ArrowRight" && evento.key !== "ArrowLeft") return;
      evento.preventDefault();
      selecionarMarco(atual + (evento.key === "ArrowRight" ? 1 : -1));
      nos[atual].focus();
    });

    /* --- Setas externas: vão para a data anterior / seguinte ------- */
    if (setaEsq) setaEsq.addEventListener("click", () => selecionarMarco(atual - 1));
    if (setaDir) setaDir.addEventListener("click", () => selecionarMarco(atual + 1));

    /* --- Arrastar o trilho com o mouse (no toque já é nativo) ------ */
    let inicioX = null;
    let inicioRolagem = 0;
    let arrastou = false;
    rolete.addEventListener("pointerdown", (evento) => {
      arrastou = false;
      if (evento.pointerType !== "mouse" || evento.button !== 0) return;
      inicioX = evento.clientX;
      inicioRolagem = rolete.scrollLeft;
    });
    window.addEventListener("pointermove", (evento) => {
      if (inicioX === null) return;
      const distancia = evento.clientX - inicioX;
      if (Math.abs(distancia) > 5) {
        arrastou = true;
        rolete.classList.add("arrastando");
      }
      if (arrastou) rolete.scrollLeft = inicioRolagem - distancia;
    });
    ["pointerup", "pointercancel"].forEach((tipo) =>
      window.addEventListener(tipo, () => {
        inicioX = null;
        rolete.classList.remove("arrastando");
      })
    );
    // Soltar depois de arrastar não deve selecionar uma data
    rolete.addEventListener("click", (evento) => {
      if (!arrastou) return;
      evento.stopPropagation();
      arrastou = false;
    }, true);

    /* --- Deslizar o dedo no painel troca de data ------------------- */
    let toque = null;
    painel.addEventListener("touchstart", (e) => {
      toque = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }, { passive: true });
    painel.addEventListener("touchend", (e) => {
      if (!toque) return;
      const dx = e.changedTouches[0].clientX - toque.x;
      const dy = e.changedTouches[0].clientY - toque.y;
      toque = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        selecionarMarco(atual + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });

    rolete.addEventListener("scroll", marcarBordas, { passive: true });
    window.addEventListener("resize", () => { centrarNo(atual); marcarBordas(); });
    selecionarMarco(0); // estado inicial
    marcarBordas();
  }

  /* ===================================================================
     7 · GALERIA — cards, filtros e modal de personalidades
     =================================================================== */
  function iniciarGaleria() {
    const grade = $("#grade-pessoas");
    const contagem = $("#galeria-contagem");
    if (!grade) return;

    /* --- Renderiza os cards ------------------------------------------ */
    PESSOAS.forEach((pessoa, i) => {
      const card = document.createElement("article");
      card.className = "card";
      card.dataset.areas = pessoa.areas.join(" ");
      card.tabIndex = 0; // acessível por teclado
      card.setAttribute("role", "button");
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute("aria-label", "Abrir biografia de " + pessoa.nome);

      card.innerHTML =
        '<div class="card-retrato">' + criarRetrato(pessoa, "card-" + i) + "</div>" +
        '<div class="card-corpo">' +
          "<h3>" + pessoa.nome + "</h3>" +
          '<p class="card-datas">' + pessoa.datas + "</p>" +
          '<p class="card-papel">' + pessoa.papel + "</p>" +
          '<ul class="card-chips">' +
            pessoa.areas
              .map((area) => "<li>" + rotuloArea(area) + "</li>")
              .join("") +
          "</ul>" +
        "</div>";

      card.addEventListener("click", () => abrirModal(pessoa, i));
      card.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          abrirModal(pessoa, i);
        }
      });
      grade.appendChild(card);
    });

    const cards = $$(".card", grade);

    /* --- Filtros por área ------------------------------------------- */
    const botoesFiltro = $$(".filtro");
    function filtrar(area) {
      let visiveis = 0;
      cards.forEach((card) => {
        const areas = card.dataset.areas.split(" ");
        const mostrar = area === "todos" || areas.includes(area);
        card.classList.toggle("oculto", !mostrar);
        if (mostrar) visiveis++;
      });
      contagem.textContent =
        area === "todos"
          ? visiveis + " pessoas nesta galeria"
          : visiveis + (visiveis === 1 ? " pessoa em " : " pessoas em ") + rotuloArea(area);
    }
    botoesFiltro.forEach((botao) =>
      botao.addEventListener("click", () => {
        botoesFiltro.forEach((b) => {
          b.classList.toggle("filtro--ativo", b === botao);
          b.setAttribute("aria-pressed", String(b === botao));
        });
        filtrar(botao.dataset.area);
      })
    );
    filtrar("todos"); // estado inicial

    /* --- Modal de biografia ------------------------------------------ */
    const modal = $("#modal-pessoa");
    let ultimoFoco = null; // para devolver o foco ao fechar

    function abrirModal(pessoa, i) {
      ultimoFoco = document.activeElement;

      $("#modal-avatar").innerHTML = criarRetrato(pessoa, "modal-" + i);
      $("#modal-papel").textContent = pessoa.papel;
      $("#modal-titulo").textContent = pessoa.nome;
      $("#modal-datas").textContent = pessoa.datas;
      $("#modal-chips").innerHTML = pessoa.areas
        .map((area) => "<li>" + rotuloArea(area) + "</li>")
        .join("");
      $("#modal-bio").textContent = pessoa.bio;

      // Citação (algumas figuras não têm citação documentada)
      const bloco = $("#modal-citacao");
      if (pessoa.citacao) {
        bloco.hidden = false;
        $("#modal-citacao-texto").textContent = "\u201C" + pessoa.citacao.texto + "\u201D";
        $("#modal-citacao-nota").textContent = "\u2014 " + pessoa.citacao.nota;
      } else {
        bloco.hidden = true;
      }

      $("#modal-legado-texto").textContent = pessoa.legado;

      modal.hidden = false;
      document.body.classList.add("travado"); // trava o fundo
      requestAnimationFrame(() => modal.classList.add("aberto"));
      $(".modal-fechar", modal).focus();
    }

    function fecharModal() {
      modal.classList.remove("aberto");
      document.body.classList.remove("travado");
      // Espera a transição terminar antes de esconder de fato
      const fim = () => {
        modal.hidden = true;
        if (ultimoFoco) ultimoFoco.focus();
      };
      setTimeout(fim, 260);
    }

    // Fechar por clique fora, botão × ou tecla ESC
    $$("[data-modal-fechar]", modal).forEach((el) =>
      el.addEventListener("click", fecharModal)
    );
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && !modal.hidden) fecharModal();
    });

    // Ciclo de foco simples (TAB não escapa do modal)
    modal.addEventListener("keydown", (evento) => {
      if (evento.key !== "Tab") return;
      const focaveis = $$("button, [href], [tabindex]:not([tabindex='-1'])", modal)
        .filter((el) => !el.disabled && el.offsetParent !== null);
      if (focaveis.length === 0) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro.focus();
      }
    });
  }

  /* Rótulo bonito para as chaves de área usadas nos filtros */
  function rotuloArea(area) {
    const mapa = {
      politica: "Política",
      literatura: "Literatura",
      arte: "Arte",
      ciencia: "Ciência"
    };
    return mapa[area] || area;
  }

  /* ===================================================================
     8 · QUIZ CULTURAL — 5 perguntas, feedback imediato e placar final
     =================================================================== */
  function iniciarQuiz() {
    const intro = $("#quiz-intro");
    const jogo = $("#quiz-jogo");
    const fim = $("#quiz-fim");
    const botaoComecar = $("#quiz-comecar");
    if (!intro || !jogo || !fim) return;

    let indice = 0;    // pergunta atual
    let acertos = 0;   // placar
    let respondeu = false; // trava para não responder 2x a mesma pergunta

    /* --- Renderiza uma pergunta -------------------------------------- */
    function desenharPergunta() {
      const pergunta = QUIZ[indice];
      respondeu = false;

      $("#quiz-etiqueta").textContent =
        "Pergunta " + (indice + 1) + " de " + QUIZ.length;
      $("#quiz-pergunta").textContent = pergunta.pergunta;

      const lista = $("#quiz-opcoes");
      lista.innerHTML = "";
      pergunta.alternativas.forEach((texto, i) => {
        const item = document.createElement("li");
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "quiz-opcao";
        botao.dataset.indice = String(i);
        botao.innerHTML =
          '<span class="opcao-letra" aria-hidden="true">' +
          String.fromCharCode(65 + i) + // A, B, C, D
          "</span>" +
          '<span class="opcao-texto">' + texto + "</span>";
        botao.addEventListener("click", () => responder(botao));
        item.appendChild(botao);
        lista.appendChild(item);
      });

      // Feedback e botão "próxima" começam ocultos
      $("#quiz-feedback").hidden = true;
      $("#quiz-proximo").hidden = true;

      // Barra de progresso (largura em % + valor ARIA)
      const barra = $("#quiz-barra");
      barra.setAttribute("aria-valuenow", String(indice));
      barra.querySelector("span").style.width = (indice / QUIZ.length) * 100 + "%";
    }

    /* --- Avalia a resposta escolhida ---------------------------------- */
    function responder(escolhida) {
      if (respondeu) return;
      respondeu = true;

      const pergunta = QUIZ[indice];
      const acertou = Number(escolhida.dataset.indice) === pergunta.correta;

      // Marca certo/errado em cada alternativa e desabilita todas
      $$(".quiz-opcao").forEach((botao) => {
        botao.disabled = true;
        const i = Number(botao.dataset.indice);
        if (i === pergunta.correta) botao.classList.add("quiz-opcao--correta");
        else if (botao === escolhida) botao.classList.add("quiz-opcao--errada");
        else botao.classList.add("quiz-opcao--murcha");
      });

      if (acertou) acertos++;

      // Caixa de feedback com explicação educativa
      const feedback = $("#quiz-feedback");
      feedback.classList.toggle("quiz-feedback--erro", !acertou);
      feedback.innerHTML =
        "<strong>" + (acertou ? "Isso! Resposta certa." : "Não foi dessa vez.") + "</strong> " +
        pergunta.curiosidade;
      feedback.hidden = false;

      // Botão de avanço (na última pergunta, vira "ver resultado")
      const proximo = $("#quiz-proximo");
      proximo.textContent =
        indice === QUIZ.length - 1 ? "Ver meu resultado" : "Próxima pergunta";
      proximo.hidden = false;
      proximo.focus();
    }

    /* --- Tela final: placar + mensagem personalizada ----------------- */
    function desenharResultado() {
      const faixa = acertos >= 5 ? 5 : acertos === 4 ? 4 : acertos === 3 ? 3 : 0;
      const resultado = QUIZ_RESULTADOS[faixa];

      $("#quiz-placar-numero").textContent = String(acertos);
      $("#quiz-placar-titulo").textContent = resultado.titulo;
      $("#quiz-placar-mensagem").textContent = resultado.mensagem;

      // Anel de placar: conic-gradient controlado pela variável --placar
      const anel = $(".quiz-placar");
      if (anel) anel.style.setProperty("--placar", (acertos / QUIZ.length) * 100);

      const barra = $("#quiz-barra");
      barra.setAttribute("aria-valuenow", String(QUIZ.length));
      barra.querySelector("span").style.width = "100%";

      mostrarPainel(fim);
    }

    /* --- Alternância de telas (intro / jogo / fim) -------------------- */
    function mostrarPainel(qual) {
      intro.hidden = qual !== intro;
      jogo.hidden = qual !== jogo;
      fim.hidden = qual !== fim;
    }

    botaoComecar.addEventListener("click", () => {
      indice = 0;
      acertos = 0;
      mostrarPainel(jogo);
      desenharPergunta();
    });

    $("#quiz-proximo").addEventListener("click", () => {
      indice++;
      if (indice < QUIZ.length) desenharPergunta();
      else desenharResultado();
    });

    $("#quiz-refazer").addEventListener("click", () => {
      indice = 0;
      acertos = 0;
      mostrarPainel(jogo);
      desenharPergunta();
    });

    /* Copiar o resultado para compartilhar (com fallback) */
    $("#quiz-copiar").addEventListener("click", () => {
      const faixa = acertos >= 5 ? 5 : acertos === 4 ? 4 : acertos === 3 ? 3 : 0;
      const texto =
        "Fiz " + acertos + "/5 no quiz do site Memória & Resistência \u2014 " +
        "o meu título foi \u201C" + QUIZ_RESULTADOS[faixa].titulo + "\u201D.";
      copiarTexto(texto, "Resultado copiado! Agora é só colar e compartilhar.");
    });
  }

  /* ===================================================================
     9 · MURAL DE VOZES — carrossel de citações
     -------------------------------------------------------------------
     Anterior/próxima, sortear, copiar citação, pontos de navegação,
     contador e avanço automático (pausado para quem prefere menos
     movimento, ao focar/hover e quando a aba está oculta).
     =================================================================== */
  function iniciarCitacoes() {
    const texto = $("#citacao-texto");
    const autor = $("#citacao-autor");
    const contexto = $("#citacao-contexto");
    const pontos = $("#citacao-pontos");
    const contador = $("#citacao-contador");
    const palco = $("#citacao-palco");
    if (!texto) return;

    let atual = 0;
    let tempoAuto = null; // timer do avanço automático

    /* --- Dots de navegação ------------------------------------------- */
    CITACOES.forEach((_, i) => {
      const ponto = document.createElement("button");
      ponto.type = "button";
      ponto.className = "citacao-ponto";
      ponto.setAttribute("role", "tab");
      ponto.setAttribute("aria-label", "Ouvir a citação " + (i + 1) + " de " + CITACOES.length);
      ponto.addEventListener("click", () => trocar(i));
      pontos.appendChild(ponto);
    });

    /* --- Troca de citação com micro-animação ------------------------- */
    function trocar(i) {
      atual = (i + CITACOES.length) % CITACOES.length;
      const citacao = CITACOES[atual];

      // reinicia animação de fade/slide do texto
      palco.classList.remove("citacao-trocando");
      void palco.offsetWidth;
      palco.classList.add("citacao-trocando");

      texto.textContent = "\u201C" + citacao.texto + "\u201D";
      autor.textContent = citacao.autor;
      contexto.textContent = citacao.contexto;
      contador.textContent =
        String(atual + 1).padStart(2, "0") + " / " + String(CITACOES.length).padStart(2, "0");

      $$(".citacao-ponto", pontos).forEach((ponto, j) => {
        const ativo = j === atual;
        ponto.classList.toggle("ativo", ativo);
        ponto.setAttribute("aria-selected", String(ativo));
      });

      reiniciarAuto();
    }

    /* --- Avanço automático ------------------------------------------- */
    function avancar() {
      trocar(atual + 1);
    }
    function reiniciarAuto() {
      window.clearInterval(tempoAuto);
      if (!prefereMenosMovimento && !document.hidden && !pausado) {
        tempoAuto = window.setInterval(avancar, 9000);
      }
    }
    let pausado = false;
    ["mouseenter", "focusin"].forEach((evento) =>
      palco.addEventListener(evento, () => {
        pausado = true;
        window.clearInterval(tempoAuto);
      })
    );
    ["mouseleave", "focusout"].forEach((evento) =>
      palco.addEventListener(evento, () => {
        pausado = false;
        reiniciarAuto();
      })
    );
    document.addEventListener("visibilitychange", reiniciarAuto);

    /* --- Controles ---------------------------------------------------- */
    $("#citacao-anterior").addEventListener("click", () => trocar(atual - 1));
    $("#citacao-proxima").addEventListener("click", () => trocar(atual + 1));
    $("#citacao-sortear").addEventListener("click", () => {
      let outro = atual;
      while (outro === atual) outro = Math.floor(Math.random() * CITACOES.length);
      trocar(outro);
    });
    $("#citacao-copiar").addEventListener("click", () => {
      const citacao = CITACOES[atual];
      copiarTexto(
        "\u201C" + citacao.texto + "\u201D \u2014 " + citacao.autor,
        "Citação copiada! Leve essa voz adiante."
      );
    });

    trocar(0); // estado inicial
  }

  /* ===================================================================
     10 · TOAST + ÁREA DE TRANSFERÊNCIA (com fallback para http)
     =================================================================== */
  let tempoToast = null;
  function mostrarToast(mensagem) {
    const toast = $("#toast");
    toast.textContent = mensagem;
    toast.classList.add("visivel");
    window.clearTimeout(tempoToast);
    tempoToast = window.setTimeout(() => {
      toast.classList.remove("visivel");
    }, 2600);
  }

  /* navigator.clipboard exige https; o fallback com textarea cobre http */
  function copiarTexto(texto, mensagemSucesso) {
    function sucesso() {
      mostrarToast(mensagemSucesso);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(sucesso, () => fallback());
    } else {
      fallback();
    }
    function fallback() {
      const area = document.createElement("textarea");
      area.value = texto;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        sucesso();
      } catch (erro) {
        mostrarToast("Não foi possível copiar automaticamente.");
      }
      document.body.removeChild(area);
    }
  }

  /* ===================================================================
     INICIALIZAÇÃO
     -------------------------------------------------------------------
     Ordem: primeiro monta todo o conteúdo dinâmico (galeria, timeline,
     citações...), depois liga observadores de reveal — assim os cards
     criados via JS também ganham a animação de entrada.
     =================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    iniciarCabecalho();
    iniciarAcessibilidade();
    iniciarMarquee();
    iniciarLinhaDoTempo();
    iniciarGaleria();
    iniciarQuiz();
    iniciarCitacoes();
    iniciarReveal();

    // Ano automático do rodapé
    const ano = $("#ano-atual");
    if (ano) ano.textContent = String(new Date().getFullYear());
  });
})();
