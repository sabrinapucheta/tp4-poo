const script_html = document.getElementById("script");

const cuenta = {
  titular: "Alex",
  saldo: 0,
  ingresar: function (cantidad) {
    this.saldo += cantidad;
  },
  retirar: function (cantidad) {
    if (cantidad <= this.saldo) {
      this.saldo -= cantidad;
    }
  },
  consultarSaldo: function () {
    return this.saldo;
  },
};
do {
  operacionRealizada = prompt(
    "Ingrese la operación que desea realizar: 1-ingresar, 2-retirar o 3-consultar saldo",
  );
  switch (operacionRealizada) {
    case "1" || "ingresar":
      let cantidadIngresar = parseFloat(
        prompt("Ingrese la cantidad a ingresar:"),
      );
      cuenta.ingresar(cantidadIngresar);
      alert(
        `Se han ingresado ${cantidadIngresar} a la cuenta. Saldo actual: ${cuenta.saldo}`,
      );
      break;
    case "2" || "retirar":
      let cantidadRetirar = parseFloat(
        prompt("Ingrese la cantidad a retirar:"),
      );
      cuenta.retirar(cantidadRetirar);
      if (cantidadRetirar > cuenta.saldo) {

        alert("No hay suficiente saldo en la cuenta. Su saldo actual es: " + cuenta.saldo);
      } else {
        cuenta.retirar(cantidadRetirar);
        alert(
          `Se han retirado ${cantidadRetirar} de la cuenta. Saldo actual: ${cuenta.saldo}`,
        );
      }
      break;
    case "3" || "consultar saldo":
      alert(`El saldo actual de la cuenta es: ${cuenta.saldo}`);
      break;
    default:
      alert("Operación no válida.");
  }
} while (confirm("¿Desea realizar otra operación?"));
