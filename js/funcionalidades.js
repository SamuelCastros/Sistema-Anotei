const botaoCliente = document.getElementById("button-new-client"); //página do cliente
const botaoSalvar = document.getElementById("btn-save") // client
const botaoProduto = document.getElementById("button-new-product"); //página do produto
const botaoDivida = document.getElementById("button-divida"); //página da divida


const form = document.getElementById("cadastro"); 
const formDivida = document.getElementById("registroDivida");
const overlay = document.getElementById("overlay");


// funçao que faz o modal aparecer e faz o fundo ficar escuro
function abrirModal(modal) {
    modal.style.display = "block";
    overlay.style.display = "block";
}

const fecharModal = (fechar) => {
    clearFields(fechar)
    fechar.style.display= "none";
    overlay.style.display="none";
}

//evento que faz o modal de cadastrar cliente e de cadastrar produto
//abrirem assim que houver o clique no botao, chamando a função
[botaoCliente, botaoProduto].forEach((botao) => {
    botao?.addEventListener("click", (e) => {
        e.preventDefault();
        abrirModal(form);
    });
});

//evento que faz o modal de registrar ua dívida abrir assim que houver um click no botao.   
botaoDivida?.addEventListener("click", (e) => {
    e.preventDefault();
    abrirModal(formDivida);
});




