const oportunidades = [
  {
    id: 1,
    titulo: "Bootcamp de Desenvolvimento Web",
    descricao: "Aprenda HTML, CSS e JavaScript do zero com instrutores experientes. Certificado ao final.",
    data: "2026-04-05",
    local: "Online (ao vivo)",
    categoria: "curso",
  },
  {
    id: 2,
    titulo: "Semana de Tecnologia e Inovação",
    descricao: "Palestras com líderes do setor sobre IA, blockchain e o futuro do mercado de trabalho.",
    data: "2026-04-12",
    local: "Centro de Convenções — São Paulo, SP",
    categoria: "evento",
  },
  {
    id: 3,
    titulo: "Estágio em UX/UI Design",
    descricao: "Startup de fintechs busca estagiário para criar protótipos e conduzir testes com usuários.",
    data: "2026-04-01",
    local: "Remoto (candidaturas abertas)",
    categoria: "vaga",
  },
  {
    id: 4,
    titulo: "Workshop de Figma para Iniciantes",
    descricao: "Mão na massa com Figma: componentes, auto-layout e design system em 4 horas.",
    data: "2026-04-19",
    local: "Online (gravado + ao vivo)",
    categoria: "workshop",
  },
  {
    id: 5,
    titulo: "Curso de Python para Dados",
    descricao: "Introdução a pandas, matplotlib e análise exploratória com projetos reais.",
    data: "2026-04-22",
    local: "Online (assíncrono)",
    categoria: "curso",
  },
  {
    id: 6,
    titulo: "Hackathon Universitário de IA",
    descricao: "48 horas para criar soluções com inteligência artificial. Premiação de R$ 10.000.",
    data: "2026-05-03",
    local: "USP — São Paulo, SP",
    categoria: "evento",
  },
  {
    id: 7,
    titulo: "Vaga: Desenvolvedor(a) Frontend Júnior",
    descricao: "Empresa de e-commerce procura dev júnior com React. Horário flexível e benefícios.",
    data: "2026-04-08",
    local: "Híbrido — Belo Horizonte, MG",
    categoria: "vaga",
  },
  {
    id: 8,
    titulo: "Workshop de Git e GitHub",
    descricao: "Domine controle de versão, pull requests e boas práticas de colaboração em equipe.",
    data: "2026-04-26",
    local: "Online (ao vivo)",
    categoria: "workshop",
  },
  {
    id: 9,
    titulo: "Formação em Ciência de Dados",
    descricao: "Trilha completa: estatística, machine learning e visualização de dados. 120 horas.",
    data: "2026-05-10",
    local: "Online (assíncrono)",
    categoria: "curso",
  },
  {
    id: 10,
    titulo: "Fórum Estudantil de Carreiras Tech",
    descricao: "Networking com recrutadores e mentores de grandes empresas. Vagas exclusivas para participantes.",
    data: "2026-05-17",
    local: "PUCRS — Porto Alegre, RS",
    categoria: "evento",
  },
  {
    id: 11,
    titulo: "Vaga: Analista de QA Trainee",
    descricao: "Programa de trainee para quem quer iniciar na área de qualidade de software.",
    data: "2026-04-15",
    local: "Remoto",
    categoria: "vaga",
  },
  {
    id: 12,
    titulo: "Workshop de SQL na Prática",
    descricao: "Consultas avançadas, joins e otimização de banco de dados com exercícios reais.",
    data: "2026-05-02",
    local: "Online (ao vivo)",
    categoria: "workshop",
  },
];

const categoriaConfig = {
  curso:    { label: "Curso",    cor: "#6366f1", icone: "📚" },
  evento:   { label: "Evento",   cor: "#10b981", icone: "🗓️" },
  vaga:     { label: "Vaga",     cor: "#f59e0b", icone: "💼" },
  workshop: { label: "Workshop", cor: "#ec4899", icone: "🛠️" },
};

let filtroAtivo = "todos";
let termoBusca  = "";

function formatarData(iso) {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function obterItensVisiveis() {
  return oportunidades.filter((item) => {
    const categoriaOk =
      filtroAtivo === "todos" || item.categoria === filtroAtivo;

    const termo = termoBusca.toLowerCase();
    const buscaOk =
      termo === "" ||
      item.titulo.toLowerCase().includes(termo) ||
      item.descricao.toLowerCase().includes(termo) ||
      item.local.toLowerCase().includes(termo);

    return categoriaOk && buscaOk;
  });
}

function renderizarCards() {
  const grid       = document.getElementById("cardsGrid");
  const emptyState = document.getElementById("emptyState");
  const contador   = document.getElementById("resultsCount");

  const itens = obterItensVisiveis();

  contador.textContent =
    itens.length === 1
      ? "1 oportunidade encontrada"
      : `${itens.length} oportunidades encontradas`;

  if (itens.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  grid.innerHTML = itens
    .map((item) => {
      const config = categoriaConfig[item.categoria] || {
        label: item.categoria,
        cor: "#4f46e5",
        icone: "📌",
      };

      return `
        <article class="card" style="--cat-color: ${config.cor};">
          <span class="card__badge">
            ${config.icone} ${config.label}
          </span>
          <h2 class="card__title">${item.titulo}</h2>
          <p class="card__description">${item.descricao}</p>
          <div class="card__meta">
            <span class="card__meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" stroke-width="2"
                   stroke-linecap="round" stroke-linejoin="round"
                   aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8"  y1="2" x2="8"  y2="6"/>
                <line x1="3"  y1="10" x2="21" y2="10"/>
              </svg>
              ${formatarData(item.data)}
            </span>
            <span class="card__meta-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" stroke-width="2"
                   stroke-linecap="round" stroke-linejoin="round"
                   aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              ${item.local}
            </span>
          </div>
        </article>
      `;
    })
    .join("");
}

function inicializarFiltros() {
  const botoes = document.querySelectorAll(".filter-btn");

  botoes.forEach((btn) => {
    btn.addEventListener("click", () => {
      botoes.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filtroAtivo = btn.dataset.filter;
      renderizarCards();
    });
  });
}

function inicializarBusca() {
  const toggleBtn = document.getElementById("toggleSearch");
  const searchBar = document.getElementById("searchBar");
  const input     = document.getElementById("searchInput");

  toggleBtn.addEventListener("click", () => {
    const aberta = searchBar.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", aberta);
    searchBar.setAttribute("aria-hidden", !aberta);
    if (aberta) input.focus();
  });

  input.addEventListener("input", () => {
    termoBusca = input.value.trim();
    renderizarCards();
  });
}

function inicializarBottomNav() {
  const itens = document.querySelectorAll(".bottom-nav__item");

  itens.forEach((item) => {
    item.addEventListener("click", () => {
      const pagina = item.dataset.page;

      if (pagina === "perfil") {
        window.location.href = "perfil.html";
        return;
      }

      itens.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      if (pagina === "buscar") {
        const searchBar = document.getElementById("searchBar");
        const toggleBtn = document.getElementById("toggleSearch");
        const input     = document.getElementById("searchInput");
        searchBar.classList.add("open");
        toggleBtn.setAttribute("aria-expanded", "true");
        searchBar.setAttribute("aria-hidden", "false");
        input.focus();
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  inicializarFiltros();
  inicializarBusca();
  inicializarBottomNav();
  renderizarCards();
});
