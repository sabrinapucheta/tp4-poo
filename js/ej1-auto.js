const script_html = document.getElementById('script');

const auto = {
  color: "violeta",
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,
  precio: 20000,
  estado: "encendido",

  encenderApagar: function () {
    if (this.estado === "apagado") {
      let confirmar = prompt(
        "El auto está apagado.Para encenderlo apriente escriba si y clique aceptar",
      );
      if (confirmar === "si") {
        this.estado = "encendido";
        console.log(`El auto ahora está ${this.estado}.`);
        console.log(auto)
      } else {
        console.log("No se encendió el auto.");
      }
    } else {
      let confirmar = prompt(
        "El auto está encendido.Para apagarlo escriba si y clique aceptar",
      );
      if (confirmar === "si") {
        this.estado = "apagado";
        console.log(`El auto ahora está ${this.estado}.`);
        console.log(auto)
      } else {
        console.log("el auto continua prendido.");
      }
    }
  },
};
auto.encenderApagar();
const estadoActual = `<p>El auto ahora está ${auto.estado}.</p>`;
script_html.innerHTML = estadoActual;

