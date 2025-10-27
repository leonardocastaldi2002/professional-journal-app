import React, { useState } from 'react';
import './JournalEntry.css';

function JournalEntry({ onSave, onCancel }) {
  const [mood, setMood] = useState('');
  const [content, setContent] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [goals, setGoals] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState('');

  const prompts = [
    "What was the highlight of your workday today?",
    "What challenge did you overcome today, and how did you handle it?",
    "What are you most proud of accomplishing this week?",
    "How did you practice self-care today?",
    "What lesson did you learn from a difficult situation at work?",
    "What made you smile today?",
    "How did you contribute to your team's success today?",
    "What would you like to improve about tomorrow?",
    "What are you looking forward to this week?",
    "How did you maintain work-life balance today?",
    "What feedback did you receive today, and how will you use it?",
    "What professional goal are you working towards?",
    "How did you step out of your comfort zone today?",
    "What collaboration or connection strengthened today?",
    "What would you tell your past self about today?"
  ];

  const moods = [
    { value: 'excellent', emoji: '😄', label: 'Excellent' },
    { value: 'good', emoji: '😊', label: 'Good' },
    { value: 'okay', emoji: '😐', label: 'Okay' },
    { value: 'stressed', emoji: '😰', label: 'Stressed' },
    { value: 'tired', emoji: '😴', label: 'Tired' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!mood || !content.trim()) {
      alert('Please select a mood and write your reflection');
      return;
    }

    onSave({
      mood,
      content: content.trim(),
      gratitude: gratitude.trim(),
      goals: goals.trim(),
      prompt: selectedPrompt
    });

    // Reset form
    setMood('');
    setContent('');
    setGratitude('');
    setGoals('');
    setSelectedPrompt('');
  };

  const handlePromptSelect = (prompt) => {
    setSelectedPrompt(prompt);
    // Add the prompt to the content if content is empty
    if (!content.trim()) {
      setContent(`Prompt: ${prompt}\n\n`);
    }
  };

  const getRandomPrompt = () => {
    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];
    handlePromptSelect(randomPrompt);
  };

  return (
    <div className="journal-entry">
      <div className="entry-container">
        <h2 className="entry-title">New Journal Entry</h2>
        
        <form onSubmit={handleSubmit} className="entry-form">
          {/* Mood Selection */}
          <div className="form-section">
            <label className="form-label">How are you feeling today? *</label>
            <div className="mood-selector">
              {moods.map(({ value, emoji, label }) => (
                <button
                  key={value}
                  type="button"
                  className={`mood-btn ${mood === value ? 'selected' : ''}`}
                  onClick={() => setMood(value)}
                >
                  <span className="mood-btn-emoji">{emoji}</span>
                  <span className="mood-btn-label">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Writing Prompts */}
          <div className="form-section">
            <div className="prompts-header">
              <label className="form-label">Need inspiration?</label>
              <button 
                type="button" 
                className="random-prompt-btn"
                onClick={getRandomPrompt}
              >
                🎲 Random Prompt
              </button>
            </div>
            <div className="prompts-container">
              {prompts.slice(0, 5).map((prompt, index) => (
                <button
                  key={index}
                  type="button"
                  className={`prompt-chip ${selectedPrompt === prompt ? 'selected' : ''}`}
                  onClick={() => handlePromptSelect(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="form-section">
            <label className="form-label" htmlFor="content">
              Your Reflection *
            </label>
            <textarea
              id="content"
              className="form-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write about your day, thoughts, feelings, or experiences..."
              rows="10"
              required
            />
            <div className="character-count">
              {content.length} characters
            </div>
          </div>

          {/* Gratitude */}
          <div className="form-section">
            <label className="form-label" htmlFor="gratitude">
              What are you grateful for today?
            </label>
            <input
              id="gratitude"
              type="text"
              className="form-input"
              value={gratitude}
              onChange={(e) => setGratitude(e.target.value)}
              placeholder="Something you appreciate or are thankful for..."
            />
          </div>

          {/* Goals */}
          <div className="form-section">
            <label className="form-label" htmlFor="goals">
              Goals for tomorrow
            </label>
            <input
              id="goals"
              type="text"
              className="form-input"
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder="What do you want to accomplish tomorrow?"
            />
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="save-btn">
              Save Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default JournalEntry;
