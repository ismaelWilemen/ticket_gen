let searchTimeout = null;

// ==============================================================
//                     Abrir e fechar dropdown
// ==============================================================

function toggleDropdown() {
  document
    .querySelectorAll(".filter-dropdown-container")
    .forEach((el) => el.classList.toggle("visible"));
  document
    .querySelectorAll(".query-filter-svg")
    .forEach((el) => el.classList.toggle("up"));
}

// ==============================================================
//                        Conversão de data
// ==============================================================
const meses = {
  janeiro: "01",
  fevereiro: "02",
  março: "03",
  abril: "04",
  maio: "05",
  junho: "06",
  julho: "07",
  agosto: "08",
  setembro: "09",
  outubro: "10",
  novembro: "11",
  dezembro: "12",
};

function converterDataTicket(dataTexto) {
  const partes = dataTexto.toLowerCase().split("-");
  if (partes.length !== 3) return null;
  const [dia, mes, ano] = partes;
  const mesNum = meses[mes.trim()];
  if (!mesNum) return null;
  return `${ano.trim()}-${mesNum}-${dia.trim().padStart(2, "0")}`;
}

// ==============================================================
//                 Reconstrução de chips do filtro
// ==============================================================
function rebuildChips() {
  const containers = document.querySelectorAll(
    ".ticket-container-wrapper:not(.isHidden)",
  );

  const dropdown = document.querySelector(".filter-dropdown-container");
  if (!dropdown) return;

  const oldChips = dropdown.querySelectorAll(".query-filter-chip");

  // Salvar selecionados
  const previouslySelected = {};
  oldChips.forEach((chip) => {
    if (chip.classList.contains("selected")) {
      const type = chip.dataset.type;
      if (!previouslySelected[type]) previouslySelected[type] = new Set();
      previouslySelected[type].add(chip.innerText);
    }
  });

  // Animar saída
  oldChips.forEach((chip) => chip.classList.add("fade-out"));

  setTimeout(() => {
    dropdown.innerHTML = "";

    const profissaoSet = new Set();
    const setorSet = new Set();
    const solicitanteSet = new Set();

    containers.forEach((container) => {
      const solicitante = container.querySelector(".ticket-solicitante");
      const profissao = container.querySelector(".ticket-profissao");
      const setor = container.querySelector(".ticket-setor");

      if (solicitante) solicitanteSet.add(solicitante.innerText.trim());
      if (profissao) profissaoSet.add(profissao.innerText.trim());
      if (setor) setorSet.add(setor.innerText.trim());
    });

    function createChip(text, type, delay) {
      const chip = document.createElement("span");
      chip.className = "query-filter-chip fade-in";
      chip.dataset.type = type;
      chip.innerText = text;

      if (previouslySelected[type] && previouslySelected[type].has(text)) {
        chip.classList.add("selected");
      }

      chip.addEventListener("click", function () {
        this.classList.toggle("selected");
        applyFilters();
      });

      dropdown.appendChild(chip);

      // trigger animação de entrada
      setTimeout(() => {
        chip.style.opacity = "1";
        chip.style.transform = "translateY(0)";
      }, delay);
    }

    let delay = 0;

    profissaoSet.forEach((valor) => {
      createChip(valor, "profissao", delay);
      delay += 40;
    });

    setorSet.forEach((valor) => {
      createChip(valor, "setor", delay);
      delay += 40;
    });

    solicitanteSet.forEach((valor) => {
      createChip(valor, "solicitante", delay);
      delay += 40;
    });
  }, 200); // tempo igual ao transition
}

// ==============================================================
//                   Copiar ticket pra clipboard
// ==============================================================
function copiarTexto(texto) {
  const el = document.createElement("textarea");
  el.value = texto;
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  document.body.removeChild(el);
}

// ==============================================================
//                         Evento de cópia
// ==============================================================
document.querySelectorAll(".ticket-copy").forEach((btn) => {
  btn.addEventListener("click", () => {
    const ticket = btn.closest(".ticket-container-wrapper");
    const titulo = ticket.querySelector(".ticket-title").textContent.trim();
    const solicitante = ticket
      .querySelector(".ticket-solicitante")
      .textContent.trim();
    const profissao = ticket
      .querySelector(".ticket-profissao")
      .textContent.trim();
    const setor = ticket.querySelector(".ticket-setor").textContent.trim();
    const descricao = ticket
      .querySelector(".ticket-descricao")
      .textContent.trim();
    const solucao = ticket.querySelector(".ticket-solucao").textContent.trim();

    const texto = `${titulo}
Solicitante: ${solicitante}
Profissão: ${profissao}
Setor: ${setor}
Descrição: ${descricao}
Solução: ${solucao}`;

    copiarTexto(texto);

    btn.classList.add("copiado");
    setTimeout(() => {
      btn.classList.remove("copiado");
    }, 2000);
  });
});

// ==============================================================
//                        Modal de clonagem
// ==============================================================
const showCloneModal = (show, modalId) => {
  const modal = document.getElementById(modalId);
  const container = modal.querySelector(".ticket-form-container");

  if (show) {
    modal.showModal();

    modal.addEventListener("click", (e) => {
      if (!container.contains(e.target)) {
        modal.close();
      }
    });
  } else {
    modal.close();
  }
};

// ==============================================================
//                   Função principal do filtro
// ==============================================================
function applyFilters() {
  const containers = document.querySelectorAll(".ticket-container-wrapper");
  const input = document.getElementById("ticket_name_query");
  const searchText = input ? input.value.toLowerCase() : "";

  const dateInput = document.getElementById("ticket_date_query");
  const selectedDate = dateInput ? dateInput.value : "";

  const selectedChips = document.querySelectorAll(
    ".query-filter-chip.selected",
  );

  const selectedByType = {};
  selectedChips.forEach((chip) => {
    const type = chip.dataset.type;
    if (!selectedByType[type]) selectedByType[type] = [];
    selectedByType[type].push(chip.innerText.toLowerCase());
  });

  containers.forEach((container) => {
    const titulo = container.querySelector(".ticket-title");
    const descricao = container.querySelector(".ticket-descricao");

    const textoTitulo = titulo ? titulo.innerText.toLowerCase() : "";
    const textoDescricao = descricao ? descricao.innerText.toLowerCase() : "";

    const matchesSearch =
      searchText === "" ||
      textoTitulo.includes(searchText) ||
      textoDescricao.includes(searchText);

    let matchesDate = true;
    if (selectedDate !== "") {
      const dataEl = container.querySelector(".ticket-data");
      const dataTicket = dataEl
        ? converterDataTicket(dataEl.innerText.trim())
        : null;
      matchesDate = dataTicket === selectedDate;
    }

    let matchesChips = true;
    for (let type in selectedByType) {
      let campo;
      if (type === "solicitante")
        campo = container.querySelector(".ticket-solicitante");
      else if (type === "profissao")
        campo = container.querySelector(".ticket-profissao");
      else if (type === "setor")
        campo = container.querySelector(".ticket-setor");

      const textoCampo = campo ? campo.innerText.toLowerCase() : "";

      const matchThisType = selectedByType[type].some((valor) =>
        textoCampo.includes(valor),
      );

      if (!matchThisType) {
        matchesChips = false;
        break;
      }
    }

    if (matchesSearch && matchesDate && matchesChips) {
      container.classList.remove("isHidden");
    } else {
      container.classList.add("isHidden");
    }
  });

  rebuildChips();
}

// ==============================================================
//                             Eventos
// ==============================================================
document.addEventListener("DOMContentLoaded", function () {
  const filterButton = document.querySelector(".query-filter");
  if (filterButton) filterButton.addEventListener("click", toggleDropdown);

  const input = document.getElementById("ticket_name_query");
  if (input) {
    input.addEventListener("input", function () {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => applyFilters(), 500);
    });
  }

  const dateInput = document.getElementById("ticket_date_query");
  if (dateInput) dateInput.addEventListener("change", applyFilters);

  applyFilters();
});
