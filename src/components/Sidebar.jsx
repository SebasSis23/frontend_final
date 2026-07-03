import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css'; 

export default function Sidebar() {
  return (
    <aside className="site-sidebar">
      <nav className="sidebar-nav">
        
        {/* BOTÓN DOCENTES */}
        <NavLink 
          to="/app/docentes" 
          className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
        >
          • DOCENTES
        </NavLink>
        
        {/* BOTÓN CONTACTOS */}
        <NavLink 
          to="/app/contactos" 
          className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
        >
          • CONTACTO
        </NavLink>

        {/* BOTÓN LOGIN */}
        <NavLink 
          to="/app/login" 
          className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
        >
          • LOGIN
        </NavLink>

        {/* BOTÓN CERRAR SESIÓN */}
        <NavLink 
          to="/" 
          className="nav-item btn-logout"
        >
          CERRAR SESIÓN
        </NavLink>

      </nav>
    </aside>
  );
}