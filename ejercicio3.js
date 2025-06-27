/**
 * Ejercicio 3: Almacenamiento privado
Crea una función crearListaPrivada() que retorne funciones para agregar elementos a una lista privada y ver esa lista */

function ejercicio3() {
  function makePassword(password) {
    return function (guess) {
      return guess === password;
    };
  }

  const checkPassword = makePassword("clave123");

  let output = "Ejercicio 3 - Verificador de Contraseña con Closure:\n";
  output += `Intento "clave123": ${checkPassword("clave123")}\n`;
  output += `Intento "otraClave": ${checkPassword("otraClave")}\n`;

  document.getElementById("output3").textContent = output;
}