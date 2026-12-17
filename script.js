// ===== Dados (R4): array de objetos, começa com 3 atividades de exemplo =====
let atividades = [
  { id: 1, disciplina: "Desenvolvimento Front-End II", atividade: "Entregar a Agenda de Estudos", data: "2026-12-17", prioridade: "Alta", concluida: false },
  { id: 2, disciplina: "Estatística", atividade: "Revisar os cálculos do relatório", data: "2026-12-19", prioridade: "Média", concluida: false },
  { id: 3, disciplina: "Arquitetura de Software", atividade: "Ler sobre monolito e microsserviços", data: "2026-12-22", prioridade: "Baixa", concluida: false }
];

// R3: o id nunca é reutilizado, por isso guardamos o próximo número
let proximoId = 4;
let idParaExcluir = null;

// ===== Elementos pegos pelo id =====
const formAtividade = document.querySelector("#formAtividade");
const campoDisciplina = document.querySelector("#campoDisciplina");
const campoAtividade = document.querySelector("#campoAtividade");
const campoData = document.querySelector("#campoData");
const campoPrioridade = document.querySelector("#campoPrioridade");

const erroDisciplina = document.querySelector("#erroDisciplina");
const erroAtividade = document.querySelector("#erroAtividade");
const erroData = document.querySelector("#erroData");
const erroPrioridade = document.querySelector("#erroPrioridade");

const campoBusca = document.querySelector("#campoBusca");
const filtroPrioridade = document.querySelector("#filtroPrioridade");
const listaAtividades = document.querySelector("#listaAtividades");
const mensagemVazia = document.querySelector("#mensagemVazia");
const areaAlerta = document.querySelector("#areaAlerta");

const contadorTotal = document.querySelector("#contadorTotal");
const contadorPendentes = document.querySelector("#contadorPendentes");
const contadorConcluidas = document.querySelector("#contadorConcluidas");

const textoModal = document.querySelector("#textoModal");
const botaoConfirmarExclusao = document.querySelector("#botaoConfirmarExclusao");
const elementoModal = document.querySelector("#modalExcluir");
let modalExcluir = null;

// O modal só é criado na hora de usar, assim o resto da página funciona mesmo se o Bootstrap demorar a carregar
function obterModal() {
  if (modalExcluir === null) {
    modalExcluir = new bootstrap.Modal(elementoModal);
  }
  return modalExcluir;
}

// ===== Funções auxiliares =====
function formatarData(dataTexto) {
  // "2026-12-17" vira "17/12/2026"
  const partes = dataTexto.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function classePrioridade(prioridade) {
  if (prioridade === "Alta") {
    return "alta";
  }
  if (prioridade === "Média") {
    return "media";
  }
  return "baixa";
}

// ===== R2: validação ao enviar =====
function mostrarErro(campo, small, mensagem) {
  small.textContent = mensagem;
  campo.classList.add("invalido");
}

function limparErro(campo, small) {
  small.textContent = "";
  campo.classList.remove("invalido");
}

function limparTodosOsErros() {
  limparErro(campoDisciplina, erroDisciplina);
  limparErro(campoAtividade, erroAtividade);
  limparErro(campoData, erroData);
  limparErro(campoPrioridade, erroPrioridade);
}

function validarFormulario() {
  limparTodosOsErros();
  let valido = true;

  const disciplina = campoDisciplina.value.trim();
  const atividade = campoAtividade.value.trim();

  if (disciplina === "") {
    mostrarErro(campoDisciplina, erroDisciplina, "Preencha a disciplina.");
    valido = false;
  } else if (disciplina.length < 3) {
    mostrarErro(campoDisciplina, erroDisciplina, "A disciplina precisa ter pelo menos 3 caracteres.");
    valido = false;
  }

  if (atividade === "") {
    mostrarErro(campoAtividade, erroAtividade, "Preencha a atividade.");
    valido = false;
  } else if (atividade.length < 3) {
    mostrarErro(campoAtividade, erroAtividade, "A atividade precisa ter pelo menos 3 caracteres.");
    valido = false;
  }

  if (campoData.value === "") {
    mostrarErro(campoData, erroData, "Escolha a data de entrega.");
    valido = false;
  }

  if (campoPrioridade.value === "") {
    mostrarErro(campoPrioridade, erroPrioridade, "Escolha a prioridade.");
    valido = false;
  }

  return valido;
}

// ===== R3: cadastro =====
function mostrarAlertaSucesso() {
  areaAlerta.innerHTML = "";

  const alerta = document.createElement("div");
  alerta.className = "alert alert-success alert-dismissible fade show mb-0";
  alerta.setAttribute("role", "alert");
  alerta.textContent = "Atividade cadastrada com sucesso!";

  const botaoFechar = document.createElement("button");
  botaoFechar.type = "button";
  botaoFechar.className = "btn-close";
  botaoFechar.setAttribute("data-bs-dismiss", "alert");
  botaoFechar.setAttribute("aria-label", "Fechar");

  alerta.appendChild(botaoFechar);
  areaAlerta.appendChild(alerta);
}

function cadastrarAtividade() {
  const novaAtividade = {
    id: proximoId,
    disciplina: campoDisciplina.value.trim(),
    atividade: campoAtividade.value.trim(),
    data: campoData.value,
    prioridade: campoPrioridade.value,
    concluida: false
  };

  proximoId = proximoId + 1;
  atividades.push(novaAtividade);

  formAtividade.reset();
  mostrarAlertaSucesso();
  atualizarTela();
}

formAtividade.addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (validarFormulario()) {
    cadastrarAtividade();
  }
});

// ===== R4: criação dos cards com createElement =====
function criarCard(item) {
  const coluna = document.createElement("div");
  coluna.className = "col-12 col-md-6";

  const card = document.createElement("div");
  card.className = "card cartao-atividade prioridade-" + classePrioridade(item.prioridade);
  card.setAttribute("data-id", item.id);
  if (item.concluida) {
    card.classList.add("concluida");
  }

  // Faixa colorida do topo: disciplina e prioridade (sempre visíveis)
  const topo = document.createElement("div");
  topo.className = "cartao-topo";

  const disciplina = document.createElement("span");
  disciplina.className = "disciplina";
  disciplina.textContent = item.disciplina;

  const prioridade = document.createElement("span");
  prioridade.className = "etiqueta";
  prioridade.textContent = "Prioridade " + item.prioridade;

  topo.appendChild(disciplina);
  topo.appendChild(prioridade);

  const corpo = document.createElement("div");
  corpo.className = "card-body d-flex flex-column";

  const atividade = document.createElement("h3");
  atividade.className = "atividade h6";
  atividade.textContent = item.atividade;

  const data = document.createElement("span");
  data.className = "data-entrega align-self-start mb-3";
  data.textContent = "Entrega: " + formatarData(item.data);

  const botoes = document.createElement("div");
  botoes.className = "d-flex flex-wrap align-items-center gap-2 mt-auto";

  const botaoConcluir = document.createElement("button");
  botaoConcluir.type = "button";
  botaoConcluir.className = "btn btn-sm btn-concluir";
  botaoConcluir.textContent = "Concluir";
  if (item.concluida) {
    botaoConcluir.disabled = true;
  }
  botaoConcluir.addEventListener("click", function () {
    concluirAtividade(item.id);
  });

  const botaoExcluir = document.createElement("button");
  botaoExcluir.type = "button";
  botaoExcluir.className = "btn btn-sm btn-excluir";
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.addEventListener("click", function () {
    abrirModalExcluir(item.id);
  });

  botoes.appendChild(botaoConcluir);
  botoes.appendChild(botaoExcluir);

  if (item.concluida) {
    const selo = document.createElement("span");
    selo.className = "selo-concluida";
    selo.textContent = "Concluída";
    botoes.appendChild(selo);
  }

  corpo.appendChild(atividade);
  corpo.appendChild(data);
  corpo.appendChild(botoes);

  card.appendChild(topo);
  card.appendChild(corpo);
  coluna.appendChild(card);

  return coluna;
}

// ===== R5: concluir e excluir =====
function buscarAtividade(id) {
  return atividades.find(function (a) {
    return a.id === id;
  });
}

function concluirAtividade(id) {
  const item = buscarAtividade(id);
  item.concluida = true;
  atualizarTela();
}

function abrirModalExcluir(id) {
  const item = buscarAtividade(id);
  idParaExcluir = id;
  textoModal.textContent = 'Tem certeza que deseja excluir "' + item.atividade + '"?';
  obterModal().show();
}

botaoConfirmarExclusao.addEventListener("click", function () {
  atividades = atividades.filter(function (a) {
    return a.id !== idParaExcluir;
  });
  idParaExcluir = null;
  obterModal().hide();
  atualizarTela();
});

// ===== R6: busca por texto (input) combinada com filtro por prioridade (change) =====
function obterAtividadesFiltradas() {
  const texto = campoBusca.value.trim().toLowerCase();
  const prioridade = filtroPrioridade.value;

  return atividades.filter(function (a) {
    const bateTexto =
      a.disciplina.toLowerCase().includes(texto) ||
      a.atividade.toLowerCase().includes(texto);
    const batePrioridade = prioridade === "Todas" || a.prioridade === prioridade;
    return bateTexto && batePrioridade;
  });
}

campoBusca.addEventListener("input", mostrarLista);
filtroPrioridade.addEventListener("change", mostrarLista);

function mostrarLista() {
  const filtradas = obterAtividadesFiltradas();
  listaAtividades.innerHTML = "";

  filtradas.forEach(function (item) {
    listaAtividades.appendChild(criarCard(item));
  });

  if (filtradas.length === 0) {
    mensagemVazia.classList.remove("d-none");
  } else {
    mensagemVazia.classList.add("d-none");
  }
}

// ===== R7: contadores sempre atualizados =====
function atualizarContadores() {
  const concluidas = atividades.filter(function (a) {
    return a.concluida;
  }).length;

  contadorTotal.textContent = atividades.length;
  contadorConcluidas.textContent = concluidas;
  contadorPendentes.textContent = atividades.length - concluidas;
}

function atualizarTela() {
  mostrarLista();
  atualizarContadores();
}

// Início da página
atualizarTela();
