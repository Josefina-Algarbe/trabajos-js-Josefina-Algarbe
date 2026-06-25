const CAPACIDAD_MAXIMA = 1500;
let peso_total = 0;

alert("Iniciando carga del camión. Capacidad máxima: 1500 kg.");

while (peso_total < CAPACIDAD_MAXIMA) {
    let peso_caja = parseFloat(prompt("Peso total actual: " + peso_total + " kg.\nIngrese el peso de la siguiente caja:"));
    
    if (peso_caja > 0) {
        peso_total = peso_total + peso_caja;
    } else {
        alert("Por favor, ingrese un peso válido.");
    }
}

if (peso_total > CAPACIDAD_MAXIMA) {
    let sobrepeso = peso_total - CAPACIDAD_MAXIMA;
    alert("¡ALERTA! El camión superó el límite por " + sobrepeso + " kg. Peso total: " + peso_total + " kg.");
} else {
    alert("¡Carga completa! El camión llegó justo a los 1500 kg. Puede salir.");
}
