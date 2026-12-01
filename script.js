document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll(".card"));
  const grade = document.querySelector(".grade");
  const secaoPosts = document.querySelector("#posts");
  const paginacao = document.querySelector(".paginacao");
  const linksCategorias = document.querySelectorAll(".lista-categorias a");
  const linksTags = document.querySelectorAll(".tags a");
  const botaoHero = document.querySelector(".hero .botao");
  const logos = document.querySelectorAll(".logo");

  if (!grade || !paginacao) return;

  const porPagina = 2;
  let paginaAtual = 1;
  let categoriaAtiva = "";
  let tagAtiva = "";

  const itens = cards.map((card) => ({
    elemento: card,
    categoria: card.querySelector(".categoria")?.textContent.trim().toLowerCase() || "",
    texto: card.textContent.toLowerCase()
  }));

  let filtrados = [...itens];

  function renderizar() {
    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / porPagina));
    if (paginaAtual > totalPaginas) paginaAtual = totalPaginas;

    itens.forEach((item) => {
      item.elemento.hidden = true;
    });

    const inicio = (paginaAtual - 1) * porPagina;
    filtrados.slice(inicio, inicio + porPagina).forEach((item) => {
      item.elemento.hidden = false;
    });

    renderizarPaginacao(totalPaginas);

    let msg = document.querySelector(".mensagem-sem-resultados");
    if (filtrados.length === 0) {
      if (!msg) {
        msg = document.createElement("p");
        msg.className = "mensagem-sem-resultados";
        msg.textContent = "Nenhum artigo encontrado para este filtro.";
        grade.appendChild(msg);
      }
    } else if (msg) {
      msg.remove();
    }
  }

  function renderizarPaginacao(totalPaginas) {
    paginacao.innerHTML = "";
    for (let i = 1; i <= totalPaginas; i++) {
      const link = document.createElement("a");
      link.href = "#posts";
      link.textContent = i;
      if (i === paginaAtual) {
        link.classList.add("ativa");
        link.setAttribute("aria-current", "page");
      }
      link.addEventListener("click", (evento) => {
        evento.preventDefault();
        paginaAtual = i;
        renderizar();
        secaoPosts.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      paginacao.appendChild(link);
    }

    if (totalPaginas > 1) {
      const prox = document.createElement("a");
      prox.href = "#posts";
      prox.textContent = "Próxima →";
      prox.addEventListener("click", (evento) => {
        evento.preventDefault();
        if (paginaAtual < totalPaginas) {
          paginaAtual++;
          renderizar();
          secaoPosts.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      paginacao.appendChild(prox);
    }
  }

  function aplicarFiltros() {
    filtrados = itens.filter((item) => {
      const bateCategoria = !categoriaAtiva || item.categoria === categoriaAtiva;
      const bateTag = !tagAtiva || item.texto.includes(tagAtiva);
      return bateCategoria && bateTag;
    });
    paginaAtual = 1;
    renderizar();
  }

  linksCategorias.forEach((link) => {
    link.addEventListener("click", (evento) => {
      evento.preventDefault();
      const cat = link.childNodes[0].textContent.trim().toLowerCase();
      categoriaAtiva = categoriaAtiva === cat ? "" : cat;
      tagAtiva = "";
      aplicarFiltros();
      secaoPosts.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  linksTags.forEach((link) => {
    link.addEventListener("click", (evento) => {
      evento.preventDefault();
      const tag = link.textContent.trim().toLowerCase();
      tagAtiva = tagAtiva === tag ? "" : tag;
      categoriaAtiva = "";
      aplicarFiltros();
      secaoPosts.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (botaoHero) {
    botaoHero.addEventListener("click", (evento) => {
      evento.preventDefault();
      secaoPosts.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  logos.forEach((logo) => {
    logo.addEventListener("click", (evento) => {
      evento.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.querySelectorAll(".card h3 a").forEach((link) => {
    link.addEventListener("click", (evento) => {
      if (link.getAttribute("href") === "#") evento.preventDefault();
    });
  });

  renderizar();
});
