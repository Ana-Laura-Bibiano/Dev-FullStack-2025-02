//1. Escreva um programa que recebe um número inteiro e verifica se ele é par ou ímpar utilizando uma estrutura de controle if.

const prompt = require ('prompt-sync')()

let numero = Number(prompt('Digite um número inteiro:'))

if (numero %2 === 0){
    console.log('Este número é par')
} else if (numero %2 === 1){
    console.log('Este número é ímpar')
}


//2. Crie um programa que classifica a idade de uma pessoa em categorias (criança, adolescente, adulto, idoso) com base no valor fornecido, utilizando uma estrutura de controle if-else.

const prompt = require('prompt-sync')()

let idade = Number(prompt('Qual a sua idade?'))

if (idade < 12) {
    console.log('Você é uma criança')
} else if (idade >= 12 && idade < 18) {
    console.log('Você é um adolescente')
} else if (idade >= 18 && idade < 65) {
    console.log('Você é adulto')
} else if (idade >= 65) {
    console.log('Você já é idoso')
} else {
    console.log('idade inválida')
}


//3. Implemente um programa que recebe uma nota de 0 a 10 e classifica como "Aprovado", "Recuperação", ou "Reprovado" utilizando if-else if.

const prompt = require ('prompt-sync')()

let nota = Number(prompt('Escreva qual foi a sua nota:'))

if (nota >=7){
    console.log('Você foi aprovado')
    } else if(nota >=4 && nota <7){
        console.log('Você está de recuperação')
    } else if(nota <4){
        console.log('Você foi reprovado')
    } else {
        console.log('Nota inválida')
    }
    
    
//4. Crie um menu interativo no console que oferece ao usuário a escolha de três opções. Utilize switch-case para implementar a lógica de cada opção selecionada.

const prompt = require ('prompt-sync')()

    let escolha = prompt('Escolha uma opção: 1. Comida, 2. Bebida, 3. Sair')


switch (escolha){
    case '1':
        let comida = (prompt('Escolha um lanche: batata, hamburguer ou pizza?'))
       switch (comida){
        case 'batata':
          console.log("Aqui está sua batata")
          break
        case 'hamburguer':
          console.log("Aqui está seu hamburguer")
          break
        case 'pizza':
          console.log("Aqui está sua pizza")
          break
        default: 
          console.log('Não temos esta comida')
    }
   case '2':
    let bebida = (prompt('Escolha entre: refrigerante, água ou suco:'))
    switch (bebida){
        case 'refrigerante':
            console.log("Aqui está seu refrigerante")
            break
        case 'água':
            console.log("Aqui está sua água")
            break
        case 'suco':
            console.log("Aqui está seu suco")
            break
        default:
            console.log("Sem outras bebidas no momento!");
    }
    case '3':
        console.log('Encerrando o menu. Até logo!')
        break
        default:
          console.log('Opção inválida')
}


//5. Escreva um programa que calcula o Índice de Massa Corporal (IMC) de uma pessoa e determina a categoria de peso (baixo peso, peso normal, sobrepeso, obesidade) utilizando if-else.

const prompt = require ('prompt-sync')()

let peso = Number(prompt('Escreva seu peso em kg:'))
let altura = Number(prompt('Escreva sua altura em metros:'))
let imc = peso / (altura * altura)

if (imc < 18.5 ){
    console.log('Seu IMC é', imc, 'então você está com baixo peso')
} else if (imc >=18.5 && imc <=24.9){
    console.log('Seu IMC é', imc, 'então você está no peso normal')
} else if (imc >=25 && imc <=29.9){
    console.log('Seu IMC é', imc, 'então você está com sobrepeso')
} else if (imc >=30){
    console.log('Seu IMC é', imc, 'então você está com obesidade')
}


//6. Ler três valores para os lados de um triângulo: A, B e C. Verificar se os lados fornecidos formam realmente um triângulo. Caso forme, deve ser indicado o tipo de triângulo: Isósceles, escaleno ou eqüilátero.
//Para verificar se os lados fornecidos formam triângulo: A < B + C e B < A + C e C < A + B
//Triângulo isósceles: possui dois lados iguais (A=B ou A=C ou B = C)
//Triângulo escaleno: possui todos os lados diferentes (A<>B e B <> C)
//Triângulo eqüilátero: possui todos os lados iguais (A=B e B=C)

const prompt = require('prompt-sync')()

let A = prompt('Escolha quantos cm tem o lado A')
let B = prompt('Escolha quantos cm tem o lado B')
let C = prompt('Escolha quantos cm tem o lado C')

let triangulo = A < B + C && B < A + C && C < A + B
let tipo
if(triangulo = true){
    console.log('Estas dimensões formam um triângulo')
}
else if(triangulo = false) {
    console.log('Não é um triângulo')
}


//7. As maçãs custam R$ 0,30 se forem compradas menos do que uma dúzia, e R$ 0,25 se forem compradas pelo menos doze. Escreva um algoritmo que leia o número de maçãs compradas, calcule e escreva o valor total da compras.

const prompt = require ('prompt-sync')()
let preco1 = 0.30
let preco2 = 0.25
let total = 0

let macas = prompt('Quantas maçãs você quer comprar?')

if (macas < 12){
    total = macas * preco1
}
else if(macas >= 12){
    total = macas * preco2
}
console.log('O valor total é: R$',(total),',00')


//8. Escreva um algoritmo para ler 2 valores (considere que não serão lidos valores iguais) e escreve-los em ordem crescente.

const prompt = require ('prompt-sync')()

valor1 = prompt('Escreva um numero: ')
valor2 = prompt('Escreva um segundo numero diferente do primeiro: ')

if(valor1 > valor2){
    console.log('A ordem crescente dos numeros é:', valor1, 'e', valor2)
}else{
    console.log('A ordem crescente dos numeros é:', valor2, 'e', valor1)
}


//9. Implemente um programa que exibe uma contagem regressiva de 10 até 1 no console utilizando um loop for.

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for(let i = 9; i >= 0; i--){
    console.log(num[i])
}


//10. Escreva um algoritmo para ler um número inteiro e escrevê-lo na tela 10 vezes.

num = 7

for( let i = 0; i < 10; i++){
    console.log(num)
}


//11. Escreva um programa que solicita ao usuário 5 números e calcula a soma total utilizando um loop for.

const prompt= require('prompt-sync')()

let soma = 0

for( let i= 0; i< 5; i++){
    let numero = parseFloat(prompt('Escreva um número: '))
    soma = soma + numero
}
console.log('A soma total é:',soma)


//12. Crie um programa que exibe a tabuada de um número fornecido pelo usuário (de 1 a 10) utilizando um loop for.

const prompt = require('prompt-sync')()

let num = prompt('Digite o número que deseja saber a tabuada:')
let valor
for (let i= 1; i <= 10; i++){
    valor = num * i
    console.log(valor)
}


//13. Fazer um algoritmo para receber números decimais até que o usuário digite 0 e fazer a média aritmética desses números.

const prompt = require('prompt-sync')()

let numero = parseInt(prompt("Digite um número para calcular o fatorial:"));

if (isNaN(numero) || numero < 0) {
  console.log("Por favor, digite um número inteiro não negativo.");
} else {
  let fatorial = 1;

  for (let i = 1; i <= numero; i++) {
    fatorial *= i;
  }

  console.log(`O fatorial de ${numero} é ${fatorial}`);
}


//14. Crie um programa que calcula o fatorial de um número fornecido pelo usuário utilizando um loop for ou while.

const prompt = require('prompt-sync')()

let n = prompt(`Escreva o número ao qual deseja saber o fatorial:`)
let fatorial = 1

for(let i= 1; i<= n; i++){
    fatorial = fatorial * i
 }

 console.log(`O fatorial de ${n} é: ${fatorial}`)


//15. Escreva um programa que gera e imprime os primeiros 10 números da sequência de Fibonacci utilizando um loop for.

let a = 0, b = 1, temp
console.log(a)

    for(let i = 1; i <= 9; i++){
        temp = a + b
        console.log(temp)
        a = b
        b = temp
    }