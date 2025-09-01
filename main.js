console.log("hola")
console.log("Bienvenidos al tercer bimstre")
let nombre = "Ariana"
console.log("hola" + nombre)
let num1 = parseInt(prompt("Ingresa un número"))
let num2 = parseInt(prompt("Ingresa otro número"))
let suma = num1+num2
let resta = num1-num2
let multiplicación = num1*num2
console.log("el primer número es:" +num1)
console.log("el primer número es:" +num2)
console.log("la suma es:"+suma)
console.log("la resta es :" +resta)
console.log("la multiplicación es:" +multiplicación)
let división = num1 / num2
console.log("la división es:"+división)

let edad = prompt("Ingresa tu edad:")
if(edad >=18){console.log("Eres mayor de edad!! Puedes pasar")}
else{console.log("Eres menor de edad. No puedes pasar")}

let contraseña = prompt("Ingresa la contraseña:")
console.log("La contraseña ingresada fue:" + contraseña)
if(contraseña=="pazybien"){console.log("Acceso permitido")}
else{ console.log("Acceso denegado")}

let nota1 = parseInt(prompt ( " Ingresa nota 1"))
let nota2 = parseInt(prompt ( " Ingresa nota 2"))
let nota3 = parseInt(prompt ( " Ingresa nota 3"))
let promedio= (nota1 + nota2 + nota3)/3
console.log( "El promedio es " +promedio)
if( promedio > 13){ console.log("Aprobaste!")}
else{ console.log("Desaprobaste")}