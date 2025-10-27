import React, { useState } from 'react';
import './Dashboard.css';
import MoodStats from './MoodStats';
import EntryCard from './EntryCard';

function Dashboard({ entries, setCurrentView, deleteEntry }) {
  const [filter, setFilter] = useState('all');

  const filteredEntries = filter === 'all' 
    ? entries 
    : entries.filter(entry => entry.mood === filter);

  const getMoodEmoji = (mood) => {
    const moodMap = {
      excellent: '😄',
      good: '😊',
      okay: '😐',
      stressed: '😰',
      tired: '😴'
    };
    return moodMap[mood] || '😊';
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-title">Your Journal</h2>
          <p className="dashboard-subtitle">
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'} total
          </p>
        </div>
      </div>

      {entries.length > 0 && <MoodStats entries={entries} />}

      {entries.length > 0 && (
        <div className="filter-section">
          <label className="filter-label">Filter by mood:</label>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${filter === 'excellent' ? 'active' : ''}`}
              onClick={() => setFilter('excellent')}
            >
              😄 Excellent
            </button>
            <button 
              className={`filter-btn ${filter === 'good' ? 'active' : ''}`}
              onClick={() => setFilter('good')}
            >
              😊 Good
            </button>
            <button 
              className={`filter-btn ${filter === 'okay' ? 'active' : ''}`}
              onClick={() => setFilter('okay')}
            >
              😐 Okay
            </button>
            <button 
              className={`filter-btn ${filter === 'stressed' ? 'active' : ''}`}
              onClick={() => setFilter('stressed')}
            >
              😰 Stressed
            </button>
            <button 
              className={`filter-btn ${filter === 'tired' ? 'active' : ''}`}
              onClick={() => setFilter('tired')}
            >
              😴 Tired
            </button>
          </div>
        </div>
      )}

      <div className="entries-section">
        {filteredEntries.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✍️</div>
            <h3>No entries yet</h3>
            <p>Start your reflection journey by creating your first entry</p>
            <button 
              className="cta-button"
              onClick={() => setCurrentView('entry')}
            >
              Create First Entry
            </button>
          </div>
        ) : (
          <div className="entries-grid">
            {filteredEntries.map(entry => (
              <EntryCard 
                key={entry.id} 
                entry={entry}
                deleteEntry={deleteEntry}
                getMoodEmoji={getMoodEmoji}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
