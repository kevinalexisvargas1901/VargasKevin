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
    return (
      <div className="alert alert-light border text-center mt-4">
        👆 Elige un cubículo para hacer tu reserva.
      </div>
    );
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
    <form onSubmit={reservar} className="card form-card shadow-sm mt-4">
      <div className="card-body p-4">
        <h2 className="h4 mb-1">Reservar cubículo {cubiculo.numero}</h2>
        <p className="text-muted mb-4">
          Piso {cubiculo.piso} · Capacidad: {cubiculo.capacidad} personas
        </p>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            Nombre del estudiante
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Ej: Laura Gómez"
            value={nombreEstudiante}
            onChange={(e) => setNombreEstudiante(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">Franja horaria</label>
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

        <button type="submit" className="btn btn-success w-100 rounded-pill">
          Confirmar reserva
        </button>
      </div>
    </form>
  );
}

export default FormularioReserva;