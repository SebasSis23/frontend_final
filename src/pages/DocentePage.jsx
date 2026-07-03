import React, { useState, useEffect } from 'react';
import './DocentePage.css';

export default function DocentePage() {
  const API_URL = "https://backend-final-y7zk.onrender.com/api/docente"; 

  const [docentes, setDocentes] = useState([]);
  const [coddoc, setCoddoc] = useState(null); 
  const [nomdoc, setNomdoc] = useState('');
  const [itemdoc, setItemdoc] = useState('');
  const [honesty, setHonesty] = useState(''); 
  const [apiEstado, setApiEstado] = useState(1); 

  // 1. Listar Docentes (GET)
  const listarDocentes = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Error al obtener datos");
      const data = await response.json();
      setDocentes(data);
    } catch (error) {
      console.error("Error al obtener docentes:", error);
    }
  };

  useEffect(() => {
    listarDocentes();
  }, []);

  // 2. Guardar o Modificar (POST / PUT)
  const handleGuardar = async (e) => {
    e.preventDefault();
    
    const docenteData = { 
      nomdoc, 
      itemdoc, 
      honesty, 
      apiEstado: parseInt(apiEstado) 
    };

    try {
      let response;
      if (coddoc === null) {
        // CREAR NUEVO (POST)
        response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(docenteData)
        });
      } else {
        // MODIFICAR EXISTENTE (PUT)
        response = await fetch(`${API_URL}/${coddoc}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(docenteData)
        });
      }

      if (response.ok) {
        alert("¡Registro procesado con éxito!");
        limpiarFormulario();
        listarDocentes(); 
      } else {
        alert(`Error en el servidor: Código ${response.status}`);
      }
    } catch (error) {
      console.error("Error al guardar docente:", error);
      alert("Error de red. No se pudo conectar con Render.");
    }
  };

  // 3. Eliminar Docente (DELETE)
  const handleEliminar = async (idDocente) => {
    if (window.confirm("¿Seguro que deseas eliminar este docente?")) {
      try {
        const response = await fetch(`${API_URL}/${idDocente}`, { method: 'DELETE' });
        if (response.ok) {
          listarDocentes();
        } else {
          alert("No se pudo eliminar el registro.");
        }
      } catch (error) {
        console.error("Error al eliminar docente:", error);
      }
    }
  };

  // 4. Iniciar edición cargando variables exactas
  const iniciarEdicion = (docente) => {
    setCoddoc(docente.coddoc); // Tu PK de Java
    setNomdoc(docente.nomdoc);
    setItemdoc(docente.itemdoc);
    setHonesty(docente.honesty);
    setApiEstado(docente.apiEstado);
  };

  // 5. Limpiar
  const limpiarFormulario = () => {
    setCoddoc(null);
    setNomdoc('');
    setItemdoc('');
    setHonesty('');
    setApiEstado(1);
  };

  return (
    <div className="docente-container">
      <h2 className="modulo-title">GESTIÓN DE PLANTEL DOCENTE</h2>
      <div className="docente-content">
        
        {/* SECCIÓN DEL FORMULARIO */}
        <div className="form-section">
          <h3>{coddoc ? "Modificar Docente" : "Registrar Nuevo Docente"}</h3>
          <form onSubmit={handleGuardar}>
            <div className="form-group">
              <label>Nombre Completo:</label>
              <input type="text" value={nomdoc} onChange={(e) => setNomdoc(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Ítem Docente:</label>
              <input type="text" value={itemdoc} onChange={(e) => setItemdoc(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Especialidad / Área (honesty):</label>
              <input type="text" value={honesty} onChange={(e) => setHonesty(e.target.value)} required />
            </div>
            <div className="form-group">
                <label>Estado del Registro:</label>
                <select 
                    value={apiEstado} 
                    onChange={(e) => setApiEstado(parseInt(e.target.value))}
                    required
                >
                    <option value={1}>1 - ACTIVO</option>
                    <option value={0}>0 - INACTIVO</option>
                </select>
            </div>
            <div className="form-buttons">
              <button type="submit" className="btn-submit">{coddoc ? "ACTUALIZAR" : "GUARDAR"}</button>
              {coddoc && <button type="button" className="btn-cancel" onClick={limpiarFormulario}>CANCELAR</button>}
            </div>
          </form>
        </div>

        {/* SECCIÓN DE LA TABLA CREMA */}
        <div className="table-section">
          <h3>Lista de Registros</h3>
          <table className="medinaceli-table">
            <thead>
              <tr>
                <th>COD</th>
                <th>Nombre</th>
                <th>Ítem</th>
                <th>Especialidad</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {docentes.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">No hay docentes registrados.</td>
                </tr>
              ) : (
                docentes.map((docente) => (
                  <tr key={docente.coddoc}>
                    <td>{docente.coddoc}</td>
                    <td>{docente.nomdoc}</td>
                    <td>{docente.itemdoc}</td>
                    <td>{docente.honesty}</td>
                    <td>{docente.apiEstado}</td>
                    <td>
                      <button className="btn-edit" onClick={() => iniciarEdicion(docente)}>Editar</button>
                      <button className="btn-delete" onClick={() => handleEliminar(docente.coddoc)}>Borrar</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}