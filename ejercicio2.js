/** 
 * Ejercicio 2: Multiplicador configurable
Crea una función crearMultiplicador(base) que retorne una función que multiplique cualquier número por base */

function ejercicio2() {
  function multiplier(factor) {
    return function (number) {
      return number * factor;
    };
  }

  const double = multiplier(2);
  const triple = multiplier(3);

  let output = "Ejercicio 2 - Multiplicador con Closure:\n";
  output += `Doble de 5: ${double(5)}\n`;
  output += `Triple de 5: ${triple(5)}\n`;

  document.getElementById("output2").textContent = output;
}