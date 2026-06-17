import { useState,useEffect } from "react";
import {deleteVisitante, getVisitante } from "../services/visitanteService";
import NuevaPersona from "./NuevaPersona";

function Personas() {
  const [visitante, setVisitante] = useState([])
  
  async function  loadVisitantes() {
    const data = await getVisitante()
    setVisitante(data)
  }

  useEffect(() => {
    loadVisitantes()
  }, [])

  async function  handleDelete(id) {
    const data = await deleteVisitante(id)
    setVisitante(data)
    loadVisitantes()
  }

  return (
    <div> 
      <h1>Visitantes registrados</h1>

      {visitante.map((visitante) => (
        <div key={visitante.id}>
          <h2>{visitante.nombre}</h2>
          <p>Cedula = {visitante.cedula}</p>
          <p>Telefono = {visitante.telefono}</p>
          <p>Correo = {visitante.correo}</p>
          <p>Motivo visita = {visitante.motivo_visita}</p>
          <p>Fecha visita = {(new Date(visitante.fecha_visita)).toLocaleDateString()}</p>
          <br />
          <button onClick={() => handleDelete(visitante.id)}>eliminar visitante</button>
        </div>
      ))}
    </div>
  )

  }
  
  export default Personas;