//I want to visit Hollywood.js, but I need to calculate my salary first.
const prompt = require ("prompt-sync")();

var horasNormais = parseInt(prompt("Digite a quantidade de horas normais trabalhadas: "));
var horasExtras = parseInt(prompt("Digite a quantidade de horas extras trabalhadas: "));
var salarioBruto = (horasNormais * 10) + (horasExtras * 15);
var salarioLiquido = salarioBruto - (salarioBruto * 0.10);  
console.log(`O salário bruto é: R$ ${salarioBruto}`);
console.log(`O salário líquido é: R$ ${salarioLiquido}`);