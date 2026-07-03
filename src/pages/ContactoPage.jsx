import React, { useState, useEffect } from 'react';
import './ContactoPage.css';

export default function ContactoPage() {
  const API_URL = "https://backend-final-y7zk.onrender.com/api/contacto"; 

  const [contactos, setContactos] = useState([]);
  const [codcon, setCodcon] = useState(null); 
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [asunto, setAsunto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [apiEstado, setApiEstado] = useState(1); 

  // 1. Listar registros (GET)
  const listarContactos = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setContactos(data);
    } catch (error) {
      console.error("Error al obtener contactos:", error);
    }
  };

  useEffect(() => {
    listarContactos();
  }, []);

  // 2. Guardar o Modificar (POST / PUT)
  const handleGuardar = async (e) => {
    e.preventDefault();
    
    const contactoData = { 
      nombre, 
      telefono, 
      email, 
      asunto, 
      mensaje, 
      apiEstado: parseInt(apiEstado) 
    };

    try {
      if (codcon === null) {
        // CREAR NUEVO
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(contactoData)
        });
      } else {
        // MODIFICAR EXISTENTE 
        await fetch(`${API_URL}/${codcon}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(contactoData)
        });
      }
      limpiarFormulario();
      listarContactos();
    } catch (error) {
      console.error("Error al guardar contacto:", error);
    }
  };

  // 3. Eliminar (DELETE)
  const handleEliminar = async (idContacto) => {
    if (window.confirm("¿Seguro que deseas eliminar este contacto?")) {
      try {
        await fetch(`${API_URL}/${idContacto}`, { method: 'DELETE' });
        listarContactos();
      } catch (error) {
        console.error("Error al eliminar contacto:", error);
      }
    }
  };

  // 4. Cargar datos en el formulario para editar
  const iniciarEdicion = (contacto) => {
    setCodcon(contacto.codcon); 
    setNombre(contacto.nombre);
    setTelefono(contacto.telefono);
    setEmail(contacto.email);
    setAsunto(contacto.asunto);
    setMensaje(contacto.mensaje);
    setApiEstado(contacto.apiEstado);
  };

  // 5. Limpiar el formulario
  const limpiarFormulario = () => {
    setCodcon(null);
    setNombre('');
    setTelefono('');
    setEmail('');
    setAsunto('');
    setMensaje('');
    setApiEstado(1);
  };

  return (
    <div className="contacto-container">
      <h2 className="modulo-title">GESTIÓN DE CONTACTOS / MENSAJES</h2>
      
      <div className="contacto-content">
        {/* COLUMNA DEL FORMULARIO */}
        <div className="form-section">
          <h3>{codcon ? "Modificar Registro" : "Registrar Nuevo Mensaje"}</h3>
          <form onSubmit={handleGuardar}>
            <div className="form-group">
              <label>Nombre Remitente:</label>
              <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            </div>
            
            <div className="form-group">
              <label>Teléfono:</label>
              <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Correo Electrónico:</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Asunto:</label>
              <input type="text" value={asunto} onChange={(e) => setAsunto(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Mensaje:</label>
              <textarea 
                rows="3" 
                value={mensaje} 
                onChange={(e) => setMensaje(e.target.value)}
                style={{ width: '100%', padding: '8px', borderRadius: '3px', border: '1px solid #94a3b8', fontFamily: 'Arial' }}
              />
            </div>

            <div className="form-group">
                <label>Estado del Mensaje:</label>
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
              <button type="submit" className="btn-submit">{codcon ? "ACTUALIZAR" : "GUARDAR"}</button>
              {codcon && <button type="button" className="btn-cancel" onClick={limpiarFormulario}>CANCELAR</button>}
            </div>
          </form>
        </div>

        {/* COLUMNA DE LA TABLA */}
        <div className="table-section">
          <h3>Bandeja de Entrada</h3>
          <table className="medinaceli-table">
            <thead>
              <tr>
                <th>COD</th>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>Asunto</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {contactos.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">No hay mensajes o contactos registrados.</td>
                </tr>
              ) : (
                contactos.map((contacto) => (
                  <tr key={contacto.codcon}>
                    <td>{contacto.codcon}</td>
                    <td>{contacto.nombre}</td>
                    <td>{contacto.telefono || 'N/A'}</td>
                    <td>{contacto.asunto || 'Sin Asunto'}</td>
                    <td>{contacto.apiEstado}</td>
                    <td>
                      <button className="btn-edit" onClick={() => iniciarEdicion(contacto)}>Editar</button>
                      <button className="btn-delete" onClick={() => handleEliminar(contacto.codcon)}>Borrar</button>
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