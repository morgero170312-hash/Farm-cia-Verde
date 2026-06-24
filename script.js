const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".section");

const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const plantasContainer = document.getElementById("plantasContainer");
const catalogoStatus = document.getElementById("catalogoStatus");

const receitasContainer = document.getElementById("receitasContainer");
const curiosidadesContainer = document.getElementById("curiosidadesContainer");

let filtroAtual = "amazonia";

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const sectionId = button.dataset.section;

    navButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    sections.forEach((section) => section.classList.remove("active-section"));
    document.getElementById(sectionId).classList.add("active-section");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filtroAtual = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    renderizarCatalogo();
  });
});

searchInput.addEventListener("input", renderizarCatalogo);

function renderizarCatalogo() {
  const busca = searchInput.value.toLowerCase().trim();

  if (filtroAtual === "brasil") {
    catalogoStatus.textContent = "O catálogo geral do Brasil estará disponível em breve.";
    plantasContainer.innerHTML = `
      <div class="empty-state">
        <h3>Catálogo Brasil em breve</h3>
        <p>
          Primeiro estamos focando nas plantas originárias/nativas da Amazônia.
          Depois, o catálogo será expandido para plantas usadas no Brasil em geral.
        </p>
      </div>
    `;
    return;
  }

  const plantasFiltradas = plantas.filter((planta) => {
    const correspondeRegiao = planta.regiao === filtroAtual;
    const correspondeBusca =
      planta.nome.toLowerCase().includes(busca) ||
      planta.nomeCientifico.toLowerCase().includes(busca);

    return correspondeRegiao && correspondeBusca;
  });

  catalogoStatus.textContent = `${plantasFiltradas.length} planta(s) encontrada(s) no catálogo da Amazônia.`;

  if (plantasFiltradas.length === 0) {
    plantasContainer.innerHTML = `
      <div class="empty-state">
        <h3>Nenhuma planta encontrada</h3>
        <p>Tente pesquisar por outro nome ou limpe a busca.</p>
      </div>
    `;
    return;
  }

  plantasContainer.innerHTML = plantasFiltradas.map((planta) => criarCardPlanta(planta)).join("");
}

function criarCardPlanta(planta) {
  const imagemHTML = planta.imagem
    ? `<img src="${planta.imagem}" alt="${planta.nome}">`
    : `<span>${planta.emoji || "🌿"}</span>`;

  return `
    <article class="card">
      <div class="plant-image">
        ${imagemHTML}
      </div>

      <h3>${planta.nome}</h3>
      <p class="scientific-name">${planta.nomeCientifico}</p>

      <div class="card-info">
        <p><strong>Parte usada:</strong> ${planta.parteUsada}</p>
        <p><strong>No que ajuda:</strong> ${planta.ajuda}</p>
        <p><strong>Como preparar:</strong> ${planta.preparo}</p>
        <p><strong>Cuidados:</strong> ${planta.cuidados}</p>
        <p><strong>Fonte:</strong> ${planta.fonte}</p>
        <span class="status">${planta.status}</span>
      </div>
    </article>
  `;
}

function renderizarReceitas() {
  receitasContainer.innerHTML = receitas.map((receita) => {
    return `
      <article class="card">
        <div class="plant-image">
          <span>🍵</span>
        </div>

        <h3>${receita.titulo}</h3>

        <div class="card-info">
          <p>${receita.descricao}</p>
          <p><strong>Aviso:</strong> ${receita.aviso}</p>
        </div>
      </article>
    `;
  }).join("");
}

function renderizarCuriosidades() {
  curiosidadesContainer.innerHTML = curiosidades.map((curiosidade) => {
    return `
      <article class="card">
        <div class="plant-image">
          <span>✨</span>
        </div>

        <h3>${curiosidade.titulo}</h3>

        <div class="card-info">
          <p>${curiosidade.texto}</p>
        </div>
      </article>
    `;
  }).join("");
}

renderizarCatalogo();
renderizarReceitas();
renderizarCuriosidades();