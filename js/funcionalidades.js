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




const getLocalStorage = () => JSON.parse(localStorage.getItem('db_client')) ?? []
const setLocalStorage = (dbClient) => localStorage.setItem("db_client",JSON.stringify(dbClient)) 


//Crud Delete
const deleteClient = (index) =>{
    const dbClient = readClient()
    dbClient.splice(index,1)
    setLocalStorage(dbClient)
}

//Crud Update 
const updateClient = (index, client) =>{
    const dbClient = readClient()
    dbClient[index] = client
    setLocalStorage(dbClient)
}

//Crud read
const readClient = ()=> getLocalStorage()

//Crud Create
const createClient = (client) =>{
    const dbClient = getLocalStorage()
    dbClient.push(client)
    setLocalStorage(dbClient)
      return client
}

const isValidFields = () => {
    return document.getElementById('cadastro-form').reportValidity()
}

const clearFields =()=>{
    document.getElementById('cadastro-form').reset();
}

// Interação com layout
const saveClient = (e) =>{
    e.preventDefault();
    if(isValidFields()){
     const client ={
        nome: document.getElementById('nome').value,
        telefone: document.getElementById('telefone').value
     }   
        createClient(client)
        updateTable()
        fecharModal(form)
        
        
    }
}

const clearTable = ()=>{
    const rows = document.querySelectorAll('#client-body tr')
    rows.forEach(row => row.parentNode.removeChild(row))
}

const updateTable =() =>{
    const dbClient = readClient();
    clearTable()
    const lista = document.querySelector('#client-body');

    lista.innerHTML= `
     <tr>
            <td class="table-type">Nome</td>
            <td class="table-type">Telefone</td>
            <td class="table-type">Valor que deve</td>
        </tr>
    `
    dbClient.forEach((client)=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `
        <td class="table-date">${client.nome}</td>
        <td class="table-client">${client.telefone}</td>
        <td class="table-value">R$ 0,00</td>
        `;
        lista.appendChild(tr);
    });

};


updateTable()


// eventos
botaoSalvar.addEventListener('click',saveClient)

//buscar cliente
const onSearch = ()=>{
    const input = document.querySelector('#busca');
    const filter = input.value.toUpperCase()
    const list = document.querySelectorAll("#client-body tr");

    list.forEach((el)=>{
        const text = el.textContent.toUpperCase()
        el.style.display=text.includes(filter)? "":
            "none";
    })
}

document.querySelector('.busca').
    addEventListener("input", onSearch)