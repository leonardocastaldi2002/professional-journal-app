import React, { useState } from 'react';
import './EntryCard.css';

function EntryCard({ entry, deleteEntry, getMoodEmoji }) {
  const [expanded, setExpanded] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDelete = () => {
    deleteEntry(entry.id);
    setShowDeleteConfirm(false);
  };

  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="entry-card">
      <div className="entry-card-header">
        <div className="entry-mood">
          <span className="mood-emoji">{getMoodEmoji(entry.mood)}</span>
          <span className="mood-label">{entry.mood}</span>
        </div>
        <button 
          className="delete-btn"
          onClick={() => setShowDeleteConfirm(true)}
          title="Delete entry"
        >
          🗑️
        </button>
      </div>

      <div className="entry-date">{formatDate(entry.timestamp)}</div>

      {entry.prompt && (
        <div className="entry-prompt">
          <span className="prompt-icon">💭</span>
          <span className="prompt-text">{entry.prompt}</span>
        </div>
      )}

      <div className="entry-content">
        {expanded ? entry.content : truncateText(entry.content, 200)}
      </div>

      {entry.content.length > 200 && (
        <button 
          className="expand-btn"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}

      {entry.gratitude && (
        <div className="entry-gratitude">
          <strong>Grateful for:</strong> {entry.gratitude}
        </div>
      )}

      {entry.goals && (
        <div className="entry-goals">
          <strong>Tomorrow's goals:</strong> {entry.goals}
        </div>
      )}

      {showDeleteConfirm && (
        <div className="delete-confirm-overlay">
          <div className="delete-confirm-modal">
            <h4>Delete this entry?</h4>
            <p>This action cannot be undone.</p>
            <div className="delete-confirm-buttons">
              <button 
                className="confirm-delete-btn"
                onClick={handleDelete}
              >
                Delete
              </button>
              <button 
                className="cancel-delete-btn"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EntryCard;
