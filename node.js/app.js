const Module = require('module');
let calculo = require('./calculo')

let dividir = calculo.dividir
let somar = calculo.somar

let resultado= somar();
let resultado1 = dividir();

module.exports = {resultado, resultado1}

console.log(dividir(20,5))
console.log(somar(20,5))
