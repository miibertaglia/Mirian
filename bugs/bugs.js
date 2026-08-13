var n1=0;
var n2=0
var n1 = Number (prompt ("Digite a nota 1"))
var n2 = Number (prompt ("Digite a nota 2"))

var media = (n1 + n2) / 2;

if (media >= 7) {
    console.log ("Sua média foi" + media + " e você foi aprovado!");
} else if (media >= 5 && media < 7) {
    console.log ("Sua média foi" + media + " e você está de recuperação!");
} else {
    console.log ("Sua média foi" + media + " e você foi reprovado!");
}