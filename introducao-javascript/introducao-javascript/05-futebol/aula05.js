const pontos = 40;
const saldo = 5;
const venceuUltimoJogo = true;
const classificado =
    pontos >= 35 && (saldoDeGols > 0 || venceuUltimoJogo);

console.log(classificado);
document.getElementById("resultado").textContent = 
   'Time classificado para a proxima fase?  $(classificado)';  