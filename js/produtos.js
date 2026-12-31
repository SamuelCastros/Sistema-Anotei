const getLocalStorage = () => JSON.parse(localStorage.getItem('db_product')) ?? []
const setLocalStorage = (dbProduct) => localStorage.setItem("db_product",JSON.stringify(dbProduct)) 


//Crud Delete
const deleteProduct = (index) =>{
    const dbProduct = readProduct()
    dbProduct.splice(index,1)
    setLocalStorage(dbProduct)
}

//Crud Update 
const updateProduct = (index, product) =>{
    const dbProduct = readProduct()
    dbProduct[index] = product
    setLocalStorage(dbProduct)
}

//Crud read
const readProduct = ()=> getLocalStorage()

//Crud Create
const createProduct = (product) =>{
    const dbProduct = getLocalStorage()
    dbProduct.push(product)
    setLocalStorage(dbProduct)
      return product
}

const isValidFields = () => {
    return document.getElementById('cadastro-form').reportValidity()
}

const clearFields =()=>{
    document.getElementById('cadastro-form').reset();
}

// Interação com layout
const saveProduct = (e) =>{
    e.preventDefault();
    if(isValidFields()){
     const product ={
        Produto: document.getElementById('nomeProduto').value,
        preco: document.getElementById('preco').value
     }   
        createProduct(product)
        updateTable()
        fecharModal(form)
        
        
    }
}

const clearTable = ()=>{
    const rows = document.querySelectorAll('.product-body tr')
    rows.forEach(row => row.parentNode.removeChild(row))
}

const updateTable =() =>{
    const dbProduct = readProduct();
    clearTable()
    const lista = document.querySelector('.product-body');

    lista.innerHTML= `
     <tr>
            <td class="table-type">Produto</td>
            <td class="table-type">Preço</td>
        </tr>
    `;

    dbProduct.forEach((product)=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `
        <td class="table-date">${product.Produto}</td>
        <td class="table-client">${product.preco}</td>
        `;
        lista.appendChild(tr);
    });

};


updateTable()


// eventos
botaoSalvar.addEventListener('click',saveProduct)

//buscar produto
const onSearch = ()=>{
    const input = document.querySelector('#busca');
    const filter = input.value.toUpperCase()
    const list = document.querySelectorAll("#product-body tr");

    list.forEach((el)=>{
        const text = el.textContent.toUpperCase()
        el.style.display=text.includes(filter)? "":
            "none";
    })
}

document.querySelector('.busca').
    addEventListener("input", onSearch)