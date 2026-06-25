let subtotal = 0;
let precio_producto = 0;

while (precio_producto >= 0) {
    precio_producto = parseFloat(prompt("Ingrese el precio del producto (o un número negativo para finalizar):"));
    
    // Solo lo sumamos si es un número positivo
    if (precio_producto >= 0) {
        subtotal = subtotal + precio_producto;
    }
}

let descuento_subtotal = 0;
let descuento_jubilado = 0;
let total_final = subtotal;

if (subtotal > 20000) {
    descuento_subtotal = subtotal * 0.10;
    total_final = total_final - descuento_subtotal;
}

let es_jubilado = prompt("¿El cliente es Jubilado? (si / no):");

if (es_jubilado.toLowerCase() === "si") {
    descuento_jubilado = total_final * 0.15;
    total_final = total_final - descuento_jubilado;
}

let descuento_total_otorgado = descuento_subtotal + descuento_jubilado;

alert(
    "TICKET DE COMPRA\n" +
    "Subtotal: $" + subtotal + "\n" +
    "Descuentos aplicados: $" + descuento_total_otorgado + "\n" +
    "Total Final: $" + total_final
);