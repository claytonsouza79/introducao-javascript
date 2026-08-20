const totalComprar = 180;
let desconto = 0;
if (totalComprar > 200) {
    desconto = 0.05;
}
const valorComDesconto = totalCompra * (1 - desconto);
const frete = totalCompra > 150 ? 0 : 10;
const totalFinal = valorComDesconto + frete;
document.getElementById("resultado").textContent =
    `Total a pagar:  R${totalFinal.tofixed(2)}`;