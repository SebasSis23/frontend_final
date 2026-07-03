import React from 'react';
import { useNavigate } from 'react-router-dom';
import SnowEffect from '../components/SnowEffect';
import './Welcome.css';
import imagenEscudo from '../assets/escudo.jpg';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-screen">
      <SnowEffect />
      <div className="welcome-content">
        <div className="school-logo-placeholder"><img src={imagenEscudo} alt="escudo" /></div>
        
        <h1 className="welcome-title">BIENVENIDOS!!!</h1>
        
        <button className="enter-btn" onClick={() => navigate('/app/docentes')}>
          ENTRAR
        </button>
      </div>
    </div>
  );
}