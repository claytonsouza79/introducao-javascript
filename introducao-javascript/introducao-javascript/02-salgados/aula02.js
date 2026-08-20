//Operadores Aritimeticos

const nomeSalgado = "Coxinha";
const precoUnitario = 3.5;
const quantidade = 4;
const total = precoUnitario * quantidade;

console.log(`total: R$ ${total}`);


document.getElementById("resultado").textContent = `${quantidade}X ${nomeSalgado} = R$ ${total,toFixed(2)}`;