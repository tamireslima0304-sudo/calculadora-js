let resultado = document.getElementById("resultado");

function adicionar(valor){
    resultado.value += valor;
}

function limpar(){
    resultado.value = "";
}

function calcular(){

    try{
        resultado.value = eval(resultado.value);
    }

    catch{
        resultado.value = "Erro";
    }

}