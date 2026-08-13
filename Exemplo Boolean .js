const usuariologado =  true;
const idadeusuario = 18
const idadedigitadonoformulario = "18";

const validocomtiposolto = (idadedigitadanoformulario == idadeusuario) && (usuariologado == true);
const validocomtipoescrito = (idadedigitadonoformulario === idadeusuario) && (usuariologado === true);

console.log ("Validação de Idade:");
console.log ("USansdo == :", validocomtiposolto); //true 
console.log ("Usando === :", validocomtipoescrito); //false

if (usuariologado && validocomtipoescrito) {
    console.log("Cadastro realizado com sucesso.");
} else {
    console.log("erro: os dados digitados não são validos ou o tipo esta incorreto");
}