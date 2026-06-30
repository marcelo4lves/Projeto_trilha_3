carregarTarefas();
carregarTema();

let lista = document.getElementById("listaTarefas");
let form = document.getElementById("formTarefa");
let busca = document.getElementById("buscar");

let filtro = "todas";

mostrarTarefas();

form.addEventListener("submit", function(e){

    e.preventDefault();

    let titulo = document.getElementById("titulo").value;
    let descricao = document.getElementById("descricao").value;
    let categoria = document.getElementById("categoria").value;

    let tarefa = {

        id: Date.now(),

        titulo: titulo,

        descricao: descricao,

        categoria: categoria,

        concluida: false

    };

    tarefas.push(tarefa);

    salvarTarefas();

    mostrarTarefas();

    form.reset();

});

function mostrarTarefas(){

    lista.innerHTML = "";

    let texto = busca.value.toLowerCase();

    for(let i = 0; i < tarefas.length; i++){

        let tarefa = tarefas[i];

        if(texto != ""){

            if(!tarefa.titulo.toLowerCase().includes(texto) &&
               !tarefa.descricao.toLowerCase().includes(texto)){

                continue;

            }

        }

        if(filtro == "ativas" && tarefa.concluida){

            continue;

        }

        if(filtro == "concluidas" && !tarefa.concluida){

            continue;

        }

        let card = document.createElement("div");

        card.className = "tarefa";

        if(tarefa.concluida){

            card.classList.add("concluida");

        }

        card.innerHTML =

        "<h3>" + tarefa.titulo + "</h3>" +

        "<p>" + tarefa.descricao + "</p>" +

        "<small>Categoria: " + tarefa.categoria + "</small>" +

        "<div class='botoes'>" +

        "<button class='concluir' onclick='concluir(" + tarefa.id + ")'>Concluir</button>" +

        "<button class='editar' onclick='editar(" + tarefa.id + ")'>Editar</button>" +

        "<button class='excluir' onclick='excluir(" + tarefa.id + ")'>Excluir</button>" +

        "</div>";

        lista.appendChild(card);

    }

    atualizarEstatisticas();

}

function concluir(id){

    for(let i = 0; i < tarefas.length; i++){

        if(tarefas[i].id == id){

            tarefas[i].concluida = !tarefas[i].concluida;

            break;

        }

    }

    salvarTarefas();

    mostrarTarefas();

}

function excluir(id){

    if(confirm("Excluir esta tarefa?")){

        for(let i = 0; i < tarefas.length; i++){

            if(tarefas[i].id == id){

                tarefas.splice(i,1);

                break;

            }

        }

        salvarTarefas();

        mostrarTarefas();

    }

}

function editar(id){

    for(let i = 0; i < tarefas.length; i++){

        if(tarefas[i].id == id){

            let novoTitulo = prompt("Novo título", tarefas[i].titulo);

            if(novoTitulo != null && novoTitulo != ""){

                tarefas[i].titulo = novoTitulo;

            }

            let novaDescricao = prompt("Nova descrição", tarefas[i].descricao);

            if(novaDescricao != null){

                tarefas[i].descricao = novaDescricao;

            }

            salvarTarefas();

            mostrarTarefas();

            break;

        }

    }

}

busca.addEventListener("keyup", function(){

    mostrarTarefas();

});

document.getElementById("btnTodas").onclick = function(){

    filtro = "todas";

    mostrarTarefas();

}

document.getElementById("btnAtivas").onclick = function(){

    filtro = "ativas";

    mostrarTarefas();

}

document.getElementById("btnConcluidas").onclick = function(){

    filtro = "concluidas";

    mostrarTarefas();

}

function atualizarEstatisticas(){

    let total = tarefas.length;

    let concluidas = 0;

    for(let i = 0; i < tarefas.length; i++){

        if(tarefas[i].concluida){

            concluidas++;

        }

    }

    let pendentes = total - concluidas;

    document.getElementById("total").innerHTML = total;

    document.getElementById("concluidas").innerHTML = concluidas;

    document.getElementById("pendentes").innerHTML = pendentes;

}

document.getElementById("btnTema").onclick = function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        salvarTema("dark");

    }else{

        salvarTema("light");

    }

}