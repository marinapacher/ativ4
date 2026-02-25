if(recup1 >= av1) {
    nota = recup1
} else {
    nota = av1
}
if(recup2 >= av2) {
    console.log("Recuperação 2 é maior")
    nota2 = recup2
} else {
    console.log("Av2 é maior")
    nota2 = av2
} 
media = (nota1 + nota2) / 2
console.log("A média do aluno é" + media)
if (media >= 6){
    console.log("Aprovado")
} else {
    console.log("Reprovado")
}