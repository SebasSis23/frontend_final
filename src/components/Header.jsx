import React from 'react';
import './Header.css';
import imagenTigre from '../assets/tigre.png'; 

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-overlay">
        <div className="title-container">
          <h1 className="main-logo-text">MEDINACELI</h1>
          <div className="subtitle-row">
            <span className="gold-text">BODAS DE ORO</span>
            <span className="location-text">POTOSI BOLIVIA</span>
          </div>
        </div>
        
        <div className="tiger-container">
          <img src={imagenTigre} alt="Tigre" className="tiger-img" />
        </div>
      </div>
    </header>
  );
}