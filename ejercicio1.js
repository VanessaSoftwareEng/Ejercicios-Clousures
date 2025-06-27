/**
 * Ejercicio 1: Contador personalizado
Crea una función crearContador que retorne una función que aumenta un contadorinterno cada vez que se llama */

function ejercicio1() {
  function createCounter() {
    let count = 0;
    return function () {
      count++;
      return count;
    };
  }

  const counter = createCounter();
  let output = "Ejercicio 1 - Contador con Closure:\n";
  output += counter() + "\n";
  output += counter() + "\n";
  output += counter() + "\n";

  document.getElementById("output1").textContent = output;
}