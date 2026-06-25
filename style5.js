var n = parseInt(prompt("Ingresá un número entero positivo:"));
var factorial = 1;

for (var i = 1; i <= n; i++) {
    factorial = factorial * i;
}

alert(n + "! = " + factorial);