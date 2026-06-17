import { useState,useEffect} from "react";
import { getVisitante } from "../services/visitanteService";

function Dashboard() {
  const [visitantes, setVisitantes] = useState([])
  
  async function loadVisitantes() {
    const data = await getVisitante();
    setVisitantes(data);
  }

  useEffect(() => {
    loadVisitantes();
  }, []);



  return (
    <>
      <h2>Dashboard</h2>

      <div className="alert alert-success">Bienvenido al sistema.</div>
      <br />
      <h3>Total visitantes registrados: {visitantes.length}</h3>
     <h5> Lugar mas visitado: {visitantes[0]?.motivo_visita || "Esperando visitantes"}</h5>
    </>
  );
}

export default Dashboard;
