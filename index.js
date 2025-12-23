const input = require('readline-sync');

let vitorias=input.question("Numero de vitorias: ");
let derrotas=input.question("Numero de derrotas: ");
let saldo=vitorias-derrotas;
let rank;

if(saldo<=10){
    rank="Ferro";
}else if(saldo>10 && saldo<=20){
    rank="Bronze";
}else if(saldo>20 && saldo<=50){
    rank="Prata";
}else if(saldo>50 && saldo<=80){
    rank="Ouro";
}else if(saldo>80 && saldo<=90){
    rank="Diamante";
}else if(saldo>90 && saldo<=100){
    rank="Lendario";
}else if(saldo>100){
    rank="Imortal";
}

console.log("O Heroi tem saldo de "+saldo+" esta no nivel "+rank+"");