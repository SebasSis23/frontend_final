import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import MainLayout from './layouts/MainLayout';
import DocentePage from './pages/DocentePage';
import ContactoPage from './pages/ContactoPage';
import LoginPage from './pages/LoginPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pantalla inicial del proyecto */}
        <Route path="/" element={<Welcome />} />

        {/* Módulos dentro del sistema con el Sidebar activo */}
        <Route path="/app" element={<MainLayout />}>
          <Route path="docentes" element={<DocentePage />} />
          <Route path="contactos" element={<ContactoPage />} />
          <Route path="login" element={<LoginPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}