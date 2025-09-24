// Remover local
function removerLocal(btn){
  const localDiv = btn.closest(".local");
  if(confirm("Deseja realmente remover este local?")){
    localDiv.remove();
  }
}

// Carregar locais salvos no localStorage
function carregarLocais() {
  const locaisSalvos = JSON.parse(localStorage.getItem("locais")) || [];
  const container = document.getElementById("locais");
  container.innerHTML = ""; // limpa antes de recriar

  locaisSalvos.forEach((local, index) => {
    const div = document.createElement("div");
    div.classList.add("local");
    div.innerHTML = `
      <div>
        <strong>${local.nome}</strong><br>
        <small>${local.endereco}</small>
      </div>
      <div>
        <span class="status ${local.energia ? "on" : "off"}">
          ⚡ ${local.energia ? "Com energia" : "Sem energia"}
        </span>
        <div class="local-actions">
          <button class="edit" onclick="editarLocal(${index})">✏️ Editar</button>
          <button class="toggle" onclick="toggleEnergia(${index})">⚡ Alternar</button>
          <button class="remove" onclick="removerLocal(${index})">🗑️ Remover</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

// Adicionar local
document.getElementById("btn-add").addEventListener("click", () => {
  const nome = prompt("Digite o nome do local:");
  const endereco = prompt("Digite o endereço:");
  if (nome && endereco) {
    const locais = JSON.parse(localStorage.getItem("locais")) || [];
    locais.push({ nome, endereco, energia: true });
    localStorage.setItem("locais", JSON.stringify(locais));
    carregarLocais();
  }
});

// Editar local
function editarLocal(index) {
  const locais = JSON.parse(localStorage.getItem("locais")) || [];
  const novoNome = prompt("Novo nome:", locais[index].nome);
  const novoEndereco = prompt("Novo endereço:", locais[index].endereco);
  if (novoNome && novoEndereco) {
    locais[index].nome = novoNome;
    locais[index].endereco = novoEndereco;
    localStorage.setItem("locais", JSON.stringify(locais));
    carregarLocais();
  }
}

// Alternar energia
function toggleEnergia(index) {
  const locais = JSON.parse(localStorage.getItem("locais")) || [];
  locais[index].energia = !locais[index].energia;
  localStorage.setItem("locais", JSON.stringify(locais));
  carregarLocais();
}

// Remover local
function removerLocal(index) {
  const locais = JSON.parse(localStorage.getItem("locais")) || [];
  if (confirm("Deseja remover este local?")) {
    locais.splice(index, 1);
    localStorage.setItem("locais", JSON.stringify(locais));
    carregarLocais();
  }
}

/* ===============================
   MINHAS LOCALIZAÇÕES
================================= */
function carregarLocais() {
  const locaisSalvos = JSON.parse(localStorage.getItem("locais")) || [];
  const container = document.getElementById("locais");
  container.innerHTML = "";

  locaisSalvos.forEach((local, index) => {
    const div = document.createElement("div");
    div.classList.add("local");
    div.innerHTML = `
      <div>
        <strong>${local.nome}</strong><br>
        <small>${local.endereco}</small>
      </div>
      <div>
        <span class="status ${local.energia ? "on" : "off"}">
          ⚡ ${local.energia ? "Com energia" : "Sem energia"}
        </span>
        <div class="local-actions">
          <button class="edit" onclick="editarLocal(${index})">✏️ Editar</button>
          <button class="toggle" onclick="toggleEnergia(${index})">⚡ Alternar</button>
          <button class="remove" onclick="removerLocal(${index})">🗑️ Remover</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

document.getElementById("btn-add").addEventListener("click", () => {
  const nome = prompt("Digite o nome do local:");
  const endereco = prompt("Digite o endereço:");
  if (nome && endereco) {
    const locais = JSON.parse(localStorage.getItem("locais")) || [];
    locais.push({ nome, endereco, energia: true });
    localStorage.setItem("locais", JSON.stringify(locais));
    carregarLocais();
  }
});

function editarLocal(index) {
  const locais = JSON.parse(localStorage.getItem("locais")) || [];
  const novoNome = prompt("Novo nome:", locais[index].nome);
  const novoEndereco = prompt("Novo endereço:", locais[index].endereco);
  if (novoNome && novoEndereco) {
    locais[index].nome = novoNome;
    locais[index].endereco = novoEndereco;
    localStorage.setItem("locais", JSON.stringify(locais));
    carregarLocais();
  }
}

function toggleEnergia(index) {
  const locais = JSON.parse(localStorage.getItem("locais")) || [];
  locais[index].energia = !locais[index].energia;
  localStorage.setItem("locais", JSON.stringify(locais));
  carregarLocais();
}

function removerLocal(index) {
  const locais = JSON.parse(localStorage.getItem("locais")) || [];
  if (confirm("Deseja remover este local?")) {
    locais.splice(index, 1);
    localStorage.setItem("locais", JSON.stringify(locais));
    carregarLocais();
  }
}

/* ===============================
   MINHAS ESTATÍSTICAS
================================= */
function carregarEstatisticas() {
  const stats = JSON.parse(localStorage.getItem("estatisticas")) || {
    tempoSemEnergia: "14h30min",
    quedas: 5,
    tempoMedio: "2h54min",
    localMaisAfetado: "Boa Viagem",
  };

  document.getElementById("tempoSemEnergia").innerText = stats.tempoSemEnergia;
  document.getElementById("quedas").innerText = stats.quedas;
  document.getElementById("tempoMedio").innerText = stats.tempoMedio;
  document.getElementById("localMaisAfetado").innerText = stats.localMaisAfetado;
}

function editarEstatisticas() {
  const stats = JSON.parse(localStorage.getItem("estatisticas")) || {};
  stats.tempoSemEnergia = prompt("Tempo sem energia:", stats.tempoSemEnergia);
  stats.quedas = prompt("Quedas registradas:", stats.quedas);
  stats.tempoMedio = prompt("Tempo médio:", stats.tempoMedio);
  stats.localMaisAfetado = prompt("Local mais afetado:", stats.localMaisAfetado);
  localStorage.setItem("estatisticas", JSON.stringify(stats));
  carregarEstatisticas();
}

/* ===============================
   HISTÓRICO RECENTE
================================= */
function carregarHistorico() {
  const historico = JSON.parse(localStorage.getItem("historico")) || [];
  const tbody = document.getElementById("historico-body");
  tbody.innerHTML = "";

  historico.forEach((item, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.local}</td>
      <td>${item.data}</td>
      <td>${item.duracao}</td>
      <td><span class="status-badge ok">${item.status}</span></td>
      <td><button onclick="removerHistorico(${index})">🗑️</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function adicionarHistorico() {
  const local = prompt("Local:");
  const data = prompt("Data (dd/mm/aaaa hh:mm):");
  const duracao = prompt("Duração:");
  const status = prompt("Status:", "Resolvido");

  if (local && data && duracao) {
    const historico = JSON.parse(localStorage.getItem("historico")) || [];
    historico.push({ local, data, duracao, status });
    localStorage.setItem("historico", JSON.stringify(historico));
    carregarHistorico();
  }
}

function removerHistorico(index) {
  const historico = JSON.parse(localStorage.getItem("historico")) || [];
  historico.splice(index, 1);
  localStorage.setItem("historico", JSON.stringify(historico));
  carregarHistorico();
}

// Carregar quando abrir a página
window.onload = carregarLocais;
