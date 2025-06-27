/**
 * Ejercicio 5: Filtro por rango
Crea una función crearFiltro(min, max) que retorne una función que determine si un número está dentro del rango */

function ejercicio5() {
  function bankAccount(initialBalance) {
    let balance = initialBalance;
    return {
      deposit: function (amount) {
        balance += amount;
        return `Depositado: $${amount}`;
      },
      withdraw: function (amount) {
        if (amount <= balance) {
          balance -= amount;
          return `Retirado: $${amount}`;
        } else {
          return "Fondos insuficientes";
        }
      },
      getBalance: function () {
        return `Saldo actual: $${balance}`;
      }
    };
  }

  const cuenta = bankAccount(100);
  let output = "Ejercicio 5 - Cuenta Bancaria con Closure:\n";
  output += cuenta.deposit(50) + "\n";
  output += cuenta.withdraw(30) + "\n";
  output += cuenta.getBalance() + "\n";

  document.getElementById("output5").textContent = output;
}
