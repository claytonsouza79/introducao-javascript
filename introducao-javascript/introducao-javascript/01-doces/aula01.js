//Primera aula de JavaScript
/*Vamos aprender a crias as variaveis e conhecer os tipos */



const nomeDoce = "Beijinho"
const preco = 6.7;
const disponivel = true;

console.log(nomeDoce,preco,disponivel);

document.getElementById("resultado").textContent=
`${nomeDoce} custa R$ ${preco.toFixed(2)}
- disponivel: ${disponivel}`;

