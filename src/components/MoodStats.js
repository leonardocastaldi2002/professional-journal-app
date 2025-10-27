import React from 'react';
import './MoodStats.css';

function MoodStats({ entries }) {
  const moodCounts = entries.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {});

  const moodData = [
    { mood: 'excellent', emoji: '😄', label: 'Excellent', count: moodCounts.excellent || 0, color: '#10b981' },
    { mood: 'good', emoji: '😊', label: 'Good', count: moodCounts.good || 0, color: '#3b82f6' },
    { mood: 'okay', emoji: '😐', label: 'Okay', count: moodCounts.okay || 0, color: '#f59e0b' },
    { mood: 'stressed', emoji: '😰', label: 'Stressed', count: moodCounts.stressed || 0, color: '#ef4444' },
    { mood: 'tired', emoji: '😴', label: 'Tired', count: moodCounts.tired || 0, color: '#8b5cf6' }
  ];

  const totalEntries = entries.length;
  const maxCount = Math.max(...moodData.map(m => m.count), 1);

  return (
    <div className="mood-stats">
      <h3 className="mood-stats-title">Mood Overview</h3>
      <div className="mood-stats-grid">
        {moodData.map(({ mood, emoji, label, count, color }) => {
          const percentage = totalEntries > 0 ? (count / totalEntries * 100).toFixed(0) : 0;
          const barHeight = totalEntries > 0 ? (count / maxCount * 100) : 0;
          
          return (
            <div key={mood} className="mood-stat-card">
              <div className="mood-stat-emoji">{emoji}</div>
              <div className="mood-stat-label">{label}</div>
              <div className="mood-stat-bar-container">
                <div 
                  className="mood-stat-bar" 
                  style={{ 
                    height: `${barHeight}%`,
                    background: color
                  }}
                />
              </div>
              <div className="mood-stat-count">{count}</div>
              <div className="mood-stat-percentage">{percentage}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MoodStats;
