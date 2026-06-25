var presupuesto = parseFloat(prompt("Ingrese el presupuesto anual del hospital: $"));

var ginecologia = presupuesto * 0.50;
var traumatologia = presupuesto * 0.30;
var pediatria = presupuesto * 0.20;

alert(
    "DISTRIBUCIÓN DEL PRESUPUESTO\n" +
    "Ginecología (50%):    $" + ginecologia + "\n" +
    "Traumatología (30%):  $" + traumatologia + "\n" +
    "Pediatría (20%):      $" + pediatria
);