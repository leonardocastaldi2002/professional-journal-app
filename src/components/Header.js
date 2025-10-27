import React from 'react';
import './Header.css';

function Header({ currentView, setCurrentView }) {
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="app-title">📝 Professional Journal</h1>
          <p className="current-date">{today}</p>
        </div>
        <nav className="header-nav">
          <button 
            className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`nav-btn new-entry-btn ${currentView === 'entry' ? 'active' : ''}`}
            onClick={() => setCurrentView('entry')}
          >
            + New Entry
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
