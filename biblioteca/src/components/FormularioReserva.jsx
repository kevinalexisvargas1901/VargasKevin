import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const FRANJAS = [
  "08:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
];

function FormularioReserva({ cubiculo, onReservaGuardada }) {
  const [nombreEstudiante, setNombreEstudiante] = useState("");
  const [franjaHoraria, setFranjaHoraria] = useState("");

  if (!cubiculo) {
    return <p>Elige un cubículo para hacer tu reserva.</p>;
  }

  const reservar = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "reservas_biblioteca"), {
      cubiculoNumero: cubiculo.numero,
      nombreEstudiante: nombreEstudiante,
      franjaHoraria: franjaHoraria,
    });
    alert("¡Reserva registrada!");
    setNombreEstudiante("");
    setFranjaHoraria("");
    onReservaGuardada();
  };

  return (
    <form onSubmit={reservar}>
      <h2>Reservar cubículo {cubiculo.numero}</h2>
      <p>
        Piso {cubiculo.piso} | Capacidad: {cubiculo.capacidad} personas
      </p>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Nombre del estudiante"
          value={nombreEstudiante}
          onChange={(e) => setNombreEstudiante(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <select
          className="form-select"
          value={franjaHoraria}
          onChange={(e) => setFranjaHoraria(e.target.value)}
          required
        >
          <option value="" disabled>
            -- Selecciona una franja horaria --
          </option>
          {FRANJAS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn btn-success">
        Confirmar reserva
      </button>
    </form>
  );
}

export default FormularioReserva;