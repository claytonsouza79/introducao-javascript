const nomeAluno = "João";
const mediaFinal = 7.2;
let situacao;
if (mediaFinal >= 7) {
    situacao = "aprovado"
} else{
    situacao = "Reprovado";
}
document.getElementById("resultado").textContent =
`${nomeAluno} - media $ (mediaFiral.toFixed(1): $(situacao)`;