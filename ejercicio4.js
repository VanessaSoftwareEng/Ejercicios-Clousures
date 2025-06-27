/**
 * Ejercicio 4: Ejecutar solo una vez
Crea una función que solo permita ejecutar un bloque de código una sola vez */

function ejercicio4() {
  function greeting(name) {
    return function () {
      return `Hola, ${name}!`;
    };
  }

  const saludoVanessa = greeting("Vanessa");
  const saludoSantiago = greeting("Santiago");

  let output = "Ejercicio 4 - Saludos personalizados con Closure:\n";
  output += saludoVanessa() + "\n";
  output += saludoSantiago() + "\n";

  document.getElementById("output4").textContent = output;
}