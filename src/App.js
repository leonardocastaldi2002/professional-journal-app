import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import JournalEntry from './components/JournalEntry';
import Header from './components/Header';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [entries, setEntries] = useState([]);

  // Load entries from localStorage on mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('journalEntries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('journalEntries', JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry) => {
    const newEntry = {
      ...entry,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };
    setEntries([newEntry, ...entries]);
    setCurrentView('dashboard');
  };

  const deleteEntry = (id) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  return (
    <div className="App">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="main-content">
        {currentView === 'dashboard' ? (
          <Dashboard 
            entries={entries} 
            setCurrentView={setCurrentView}
            deleteEntry={deleteEntry}
          />
        ) : (
          <JournalEntry 
            onSave={addEntry}
            onCancel={() => setCurrentView('dashboard')}
          />
        )}
      </main>
    </div>
  );
}

export default App;
