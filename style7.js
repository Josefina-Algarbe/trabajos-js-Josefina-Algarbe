const numero_secreto = 67;
let acerto = false; 
for (let intento = 1; intento <= 8; intento++) {
    
    let numero_usuario = parseInt(prompt("Intento " + intento + "/8. Ingresá un número entre 1 y 100:"));
    
    if (numero_usuario === numero_secreto) {
        alert("¡Felicitaciones! Adivinaste el número secreto.");
        acerto = true;
        break; 
    } 
    
    let diferencia = Math.abs(numero_usuario - numero_secreto);
    
    if (diferencia < 10) {
        alert("¡Caliente!");
    } else {
        alert("Frío");
    }
}

if (acerto === false) {
    alert("Te quedaste sin intentos. El número secreto era el " + numero_secreto);
}