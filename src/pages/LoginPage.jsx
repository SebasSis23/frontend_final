import React, { useState, useEffect } from 'react';
import './LoginPage.css';

export default function LoginPage() {
  const API_URL = "https://backend-final-y7zk.onrender.com/api/login"; 

  const [usuarios, setUsuarios] = useState([]);
  const [codlog, setCodlog] = useState(null); 
  const [usuar, setUsuar] = useState('');
  const [psw, setPsw] = useState('');
  const [rol, setRol] = useState('');
  const [apiEstado, setApiEstado] = useState(1);

  // 1. Listar registros (GET)
  const listarUsuarios = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setUsuarios(data);
    } catch (error) {
      console.error("Error al listar usuarios:", error);
    }
  };

  useEffect(() => {
    listarUsuarios();
  }, []);

  // 2. Guardar o Modificar (POST / PUT)
  const handleGuardar = async (e) => {
    e.preventDefault();

    const loginData = { 
      usuar, 
      psw, 
      rol, 
      apiEstado: parseInt(apiEstado) 
    };

    try {
      if (codlog === null) {
        // CREAR NUEVO REGISTRO
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(loginData)
        });
      } else {
        // MODIFICAR REGISTRO EXISTENTE
        await fetch(`${API_URL}/${codlog}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(loginData)
        });
      }
      limpiarFormulario();
      listarUsuarios();
    } catch (error) {
      console.error("Error al procesar la cuenta:", error);
    }
  };

  // 3. Eliminar (DELETE)
  const handleEliminar = async (idLogin) => {
    if (window.confirm("¿Está seguro de eliminar esta credencial de acceso?")) {
      try {
        await fetch(`${API_URL}/${idLogin}`, { method: 'DELETE' });
        listarUsuarios();
      } catch (error) {
        console.error("Error al eliminar la credencial:", error);
      }
    }
  };

  // 4. Pasar datos al formulario para editar
  const iniciarEdicion = (u) => {
    setCodlog(u.codlog); 
    setUsuar(u.usuar);
    setPsw(u.psw);
    setRol(u.rol);
    setApiEstado(u.apiEstado);
  };

  // 5. Resetear campos
  const limpiarFormulario = () => {
    setCodlog(null);
    setUsuar('');
    setPsw('');
    setRol('');
    setApiEstado(1);
  };

  return (
    <div className="login-crud-container">
      <h2 className="modulo-title">GESTIÓN DE CONTROL DE ACCESOS (LOGINS)</h2>
      
      <div className="login-crud-content">
        {/* COLUMNA DEL FORMULARIO */}
        <div className="form-section">
          <h3>{codlog ? "Modificar Cuenta" : "Registrar Nueva Cuenta"}</h3>
          <form onSubmit={handleGuardar}>
            <div className="form-group">
              <label>Usuario (usuar):</label>
              <input 
                type="text" 
                value={usuar} 
                onChange={(e) => setUsuar(e.target.value)} 
                required 
                placeholder="Ej. admin_medinaceli"
              />
            </div>
            
            <div className="form-group">
              <label>Contraseña (psw):</label>
              <input 
                type="text" 
                value={psw} 
                onChange={(e) => setPsw(e.target.value)} 
                required 
                placeholder="Ingrese la clave"
              />
            </div>

            <div className="form-group">
              <label>Rol asignado (rol):</label>
              <input 
                type="text" 
                value={rol} 
                onChange={(e) => setRol(e.target.value)} 
                placeholder="Ej. ADMINISTRADOR, AUXILIAR"
              />
            </div>

            <div className="form-group">
              <label>Estado de la Cuenta:</label>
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
              <button type="submit" className="btn-submit">
                {codlog ? "ACTUALIZAR" : "GUARDAR"}
              </button>
              {codlog && (
                <button type="button" className="btn-cancel" onClick={limpiarFormulario}>
                  CANCELAR
                </button>
              )}
            </div>
          </form>
        </div>

        {/* COLUMNA DE LA TABLA CLÁSICA */}
        <div className="table-section">
          <h3>Credenciales del Sistema</h3>
          <table className="medinaceli-table">
            <thead>
              <tr>
                <th>COD</th>
                <th>Usuario</th>
                <th>Contraseña</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">No hay cuentas registradas en la base de datos.</td>
                </tr>
              ) : (
                usuarios.map((u) => (
                  <tr key={u.codlog}>
                    <td>{u.codlog}</td>
                    <td><strong>{u.usuar}</strong></td>
                    <td>{u.psw}</td>
                    <td>{u.rol || 'Sin Rol'}</td>
                    <td>{u.apiEstado}</td>
                    <td>
                      <button className="btn-edit" onClick={() => iniciarEdicion(u)}>Editar</button>
                      <button className="btn-delete" onClick={() => handleEliminar(u.codlog)}>Borrar</button>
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