import { useState } from "react";
import { createVisitante } from "../services/visitanteService";

function NuevaPersona({ onSave }) {
  const [nombre, setNombre] = useState("");
  const [cedula, setCedula] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [motivo_visita, setMotivo_visita] = useState("");
  const [fecha_visita, setFecha_visita] = useState("");

  async function handleSave() {
    await createVisitante({
      nombre,
      cedula,
      telefono,
      correo,
      motivo_visita,
      fecha_visita,
    });
    onSave();
    setNombre("");
    setCedula("");
    setTelefono("");
    setCorreo("");
    setMotivo_visita("");
    setFecha_visita("");
  }

  return (
    <div>
      <h2>Nueva Persona</h2>

      <label htmlFor="">Nombre </label>
      <input
        type="text"
        placeholder="Ingrese nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <br />

      <label htmlFor="">Cedula </label>
      <input
        type="number"
        placeholder="ej. 001-0003939-02"
        value={cedula}
        onChange={(e) => setCedula(e.target.value)}
      />
      <br />

      <label htmlFor="">Telefono </label>
      <input
        type="number"
        placeholder="ej. 809-281-0990"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />
      <br />

      <label htmlFor="">Correo </label>
      <input
        type="text"
        placeholder="Ingrese correo"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
      />
      <br />

      <label htmlFor="">Motivo visita </label>
      <input
        type="text"
        placeholder="Ingrese el motivo"
        value={motivo_visita}
        onChange={(e) => setMotivo_visita(e.target.value)}
      />
      <p>Visita a la playa o Visita a la montaña</p>
      <br />

      <label htmlFor="">Fecha visita </label>
      <input
        type="date"
        placeholder="ej. 12/3/2026"
        value={fecha_visita}
        onChange={(e) => setFecha_visita(e.target.value)}
      />
      <br />
      <br />
      
      <button onClick={handleSave}>Registrar</button>
      <br />
      <hr />
    </div>
  );
}

export default NuevaPersona;
