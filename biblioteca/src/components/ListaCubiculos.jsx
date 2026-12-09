import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

function ListaCubiculos({ onReservar, seleccionado }) {
  const [cubiculos, setCubiculos] = useState([]);

  useEffect(() => {
    const cargarCubiculos = async () => {
      const snapshot = await getDocs(collection(db, "cubiculos"));
      const lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCubiculos(lista);
    };
    cargarCubiculos();
  }, []);

  return (
    <section>
      <h2 className="h4 mb-3">Cubículos disponibles</h2>
      <div className="row g-4">
        {cubiculos.map((c) => (
          <div key={c.id} className="col-12 col-md-6 col-lg-4">
            <div
              className={`card cubiculo-card h-100 shadow-sm ${
                seleccionado?.id === c.id ? "seleccionado" : ""
              }`}
            >
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="cubiculo-numero">Cubículo {c.numero}</span>
                  <span className="badge rounded-pill text-bg-primary">
                    {c.piso}
                  </span>
                </div>
                <p className="text-muted mb-0">
                  Capacidad: <strong>{c.capacidad}</strong> personas
                </p>
              </div>
              <div className="card-footer bg-transparent border-0 pb-3">
                <button
                  className="btn btn-primary w-100 rounded-pill"
                  onClick={() => onReservar(c)}
                >
                  Reservar espacio
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ListaCubiculos;