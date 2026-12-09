import { useState } from "react";
import ListaCubiculos from "./components/ListaCubiculos";
import FormularioReserva from "./components/FormularioReserva";

function App() {
  const [cubiculoElegido, setCubiculoElegido] = useState(null);

  return (
    <>
      <header className="hero">
        <h1>Reserva de Cubículos</h1>
        <p>Biblioteca universitaria</p>
      </header>

      <main className="container pb-5">
        <ListaCubiculos
          onReservar={setCubiculoElegido}
          seleccionado={cubiculoElegido}
        />
        <FormularioReserva
          cubiculo={cubiculoElegido}
          onReservaGuardada={() => setCubiculoElegido(null)}
        />
      </main>
    </>
  );
}

export default App;