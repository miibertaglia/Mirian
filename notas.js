const prompt = require ("prompt-sync")();

const notas2 = parseInt(prompt("Digite a quantidade de notas de 2 reais: "));
const notas5 = parseInt(prompt("Digite a quantidade de notas de 5 reais: "));
const notas10 = parseInt(prompt("Digite a quantidade de notas de 10 reais: ")); 
const notas20 = parseInt(prompt("Digite a quantidade de notas de 20 reais: "));
const notas50 = parseInt(prompt("Digite a quantidade de notas de 50 reais: "));
const notas100 = parseInt(prompt("Digite a quantidade de notas de 100 reais: "));
const notas200 = parseInt(prompt("Digite a quantidade de notas de 200 reais: "));

const total = (notas2 * 2) + (notas5 * 5) + (notas10 * 10) + (notas20 * 20) + (notas50 * 50) + (notas100 * 100) + (notas200 * 200);
console.log(`O valor total do montante é: R$ ${total}`);