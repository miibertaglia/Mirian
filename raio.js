const prompt = require ("prompt-sync")();

var valorDiametro = Number(prompt("Digite o valor do diâmetro:"));
var valorRaio = valorDiametro / 2;
console.log("O valor do raio é: " + valorRaio);

console.log("--------------Ex1--------------");
const raio = parseInt(prompt("Digite o Raio do círculo: "));
console.log(`O Círculo tem ${(Math.PI * (raio * raio)).toFixed(2)} de Area`);
console.log("-------------------------------");

//) Escreva um programa que calcule quantos dias de vida aproximados a pessoa tem, apenas
//perguntando sua idade. Considere sempre anos completos, e que um ano possui 365 dias. Ex:
//uma pessoa com 19 anos possui 6935 dias de vida; veja um exemplo de saída: VOCÊ JÁ VIVEU
//6935 DIAS

const idade = parseInt(prompt("Digite sua idade: "));   
console.log(`Você já viveu ${idade * 365} dias`);

// Escreva um programa que pergunte quantas notas de:
//- 2 reais
//- 5 reais
//- 10 reais
//- 20 reais
//- 50 reais
//- 100 reais
//- 200 reais
//E depois calcule qual o valor total do montante.

const notas2 = parseInt(prompt("Digite a quantidade de notas de 2 reais: "));
const notas5 = parseInt(prompt("Digite a quantidade de notas de 5 reais: "));
const notas10 = parseInt(prompt("Digite a quantidade de notas de 10 reais: ")); 
const notas20 = parseInt(prompt("Digite a quantidade de notas de 20 reais: "));
const notas50 = parseInt(prompt("Digite a quantidade de notas de 50 reais: "));
const notas100 = parseInt(prompt("Digite a quantidade de notas de 100 reais: "));
const notas200 = parseInt(prompt("Digite a quantidade de notas de 200 reais: "));

const total = (notas2 * 2) + (notas5 * 5) + (notas10 * 10) + (notas20 * 20) + (notas50 * 50) + (notas100 * 100) + (notas200 * 200);
console.log(`O valor total do montante é: R$ ${total}`);

// A empresa paga R$10,00 por hora normal trabalhada, e R$15,00 por hora extra. Faça um
//algoritmo para calcular e imprimir o salário bruto e o salário líquido de um determinado
//funcionário. Considere que o salário líquido é igual ao salário bruto descontando-se 10% de
//impostos

var horasNormais = parseInt(prompt("Digite a quantidade de horas normais trabalhadas: "));
var horasExtras = parseInt(prompt("Digite a quantidade de horas extras trabalhadas: "));
var salarioBruto = (horasNormais * 10) + (horasExtras * 15);
var salarioLiquido = salarioBruto - (salarioBruto * 0.10);  
console.log(`O salário bruto é: R$ ${salarioBruto}`);
console.log(`O salário líquido é: R$ ${salarioLiquido}`);