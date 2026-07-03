import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import SnowEffect from '../components/SnowEffect';
import './MainLayout.css';

export default function MainLayout() {
  return (
    <div className="main-layout-container">
      <SnowEffect />

      <div className="system-wrapper">
        <Header />
        <div className="workspace">
          <Sidebar />
          <main className="center-content">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}