let tarefas = [];

// Salva no LocalStorage
function salvarTarefas() {

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

}

// Carrega do LocalStorage
function carregarTarefas() {

    let dados = localStorage.getItem("tarefas");

    if (dados != null) {

        tarefas = JSON.parse(dados);

    } else {

        tarefas = [];

    }

}

// Salva tema
function salvarTema(tema) {

    localStorage.setItem("tema", tema);

}

// Carrega tema
function carregarTema() {

    let tema = localStorage.getItem("tema");

    if (tema == "dark") {

        document.body.classList.add("dark");

    }

}