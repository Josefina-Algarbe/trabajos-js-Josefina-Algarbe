var longitud = 0;
var sumaAptas = 0;
var cantAptas = 0;
var cantNoAptas = 0;

do {
    longitud = parseFloat(prompt("Ingrese la longitud (0 para terminar):"));

    if (longitud != 0) {
        if (longitud >= 25 && longitud <= 30) {
            sumaAptas = sumaAptas + longitud;
            cantAptas = cantAptas + 1;
        } else {
            cantNoAptas = cantNoAptas + 1;
        }
    }

} while (longitud != 0);

var promedioAptas = 0;
if (cantAptas > 0) {
    promedioAptas = sumaAptas / cantAptas;
}

alert("RESULTADOS\n" +
    "Promedio piezas aptas: " + promedioAptas.toFixed(2) + " cm\n" +
    "Cantidad no aptas:     " + cantNoAptas);