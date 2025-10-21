const nomeConta = document.querySelector("#nome-conta");
const precoConta = document.querySelector("#preco-conta");
const mostrarConta = document.querySelector("#mostrar-preco");

const limparConta = document.querySelector("#limpar-preco");
const  resposta1 = document.querySelector("#resp1");
const  resposta2 = document.querySelector("#resp2");

let resposta = "";
let numContas = 0;
let valorTotal = 0;

function exibironta(){
    if(nomeConta.value == "" || !Number(precoConta)){
        return alert('por favor, prencha este campo')
    }
    const descricao = nomeConta.value
    const valorConta = +precoConta.value;
    numContas++
    valorTotal += valorConta;
    resposta = resposta  + descricao + " -R$:" + valorConta.toFixed(2)+"\n"

    resposta1.innerText = `${resposta} --------------------------`
    resposta2.innerText = `${numContas} contas(s) -Total R$: ${valorTotal.toFixed(2)}`
    
    nomeConta.value = "";
    precoConta.value = "";

};

mostrarConta.addEventListener("click", (e)=>{
    e.preventDefault();
    exibironta();
})

   
limparConta.addEventListener("click",(e)=>{
      e.preventDefault()
      nomeConta.value = "";
      precoConta.value = "";
      resposta1.innerText= "";
      resposta2.innerText = "";
      resposta = "";
      numContas = 0;
      valorTotal = 0;
    })