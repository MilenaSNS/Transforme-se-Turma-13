// valor do pacote de viagem
let valorPacote = 2000;
let percentualDesconto = 0;

// verifica qual desconto o cliente vai ganhar
if (valorPacote >= 3000) {
  percentualDesconto = 15;
} else if (valorPacote >= 1500) {
  percentualDesconto = 10;
} else {
  percentualDesconto = 0;
}

// calcula o valor do desconto e o total a pagar
let valorDesconto = (valorPacote * percentualDesconto) / 100;
let valorFinal = valorPacote - valorDesconto;

// mostra tudo no console
console.log("Valor da viagem: R$ " + valorPacote);
console.log("Desconto: " + percentualDesconto + "%");
console.log("Valor do desconto: R$ " + valorDesconto);
console.log("Total a pagar: R$ " + valorFinal);