import React from 'react';
import '../../estilos/Navigation.css';

const Navigation = ({ currentScreen, onNavigate }) => {
  const menuItems = [
    { id: 'entry', label: '📥 Entrada', icon: '📥' },
    { id: 'exit', label: '📤 Salida', icon: '📤' },
    { id: 'reports', label: '📊 Reportes', icon: '📊' },
    { id: 'users', label: '👥 Usuarios', icon: '👥' },
    { id: 'cells', label: '🅿️ Celdas', icon: '🅿️' }
  ];

  return (
    <nav className="app-nav">
      {menuItems.map(item => (
        <button
          key={item.id}
          className={`nav-btn ${currentScreen === item.id ? 'active' : ''}`}
          onClick={() => onNavigate(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;