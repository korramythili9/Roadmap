import React from 'react';

export default function ProblemCard({ problem, isCompleted, onToggle }) {
  const getDifficultyClass = (diff) => {
    switch(diff.toLowerCase()) {
      case 'basic': return 'badge-basic';
      case 'medium': return 'badge-medium';
      case 'hard': return 'badge-hard';
      default: return 'badge-basic';
    }
  };

  return (
    <div className={`glass hover-scale fade-in ${isCompleted ? 'completed-card' : ''}`} style={{ padding: '1.5rem', opacity: isCompleted ? 0.7 : 1 }}>
      <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
        <div className="flex items-center" style={{ gap: '1rem' }}>
          <div 
            className={`checkbox-wrapper ${isCompleted ? 'checked' : ''}`}
            onClick={() => onToggle(problem.id)}
          >
            <svg viewBox="0 0 24 24">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{problem.id}. {problem.title}</h4>
        </div>
        <span className={`badge ${getDifficultyClass(problem.difficulty)}`}>
          {problem.difficulty}
        </span>
      </div>
      
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.95rem' }}>
        {problem.description}
      </p>
      
      <div className="flex" style={{ gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem' }}>
        <div style={{ background: 'var(--surface-hover)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)' }}>
          <span style={{ color: 'var(--text-muted)' }}>Time:</span> <strong style={{ color: 'var(--text-primary)' }}>{problem.time_complexity}</strong>
        </div>
        <div style={{ background: 'var(--surface-hover)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)' }}>
          <span style={{ color: 'var(--text-muted)' }}>Space:</span> <strong style={{ color: 'var(--text-primary)' }}>{problem.space_complexity}</strong>
        </div>
        <div style={{ background: 'var(--surface-hover)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)' }}>
          <span style={{ color: 'var(--text-muted)' }}>Concepts:</span> <span style={{ color: 'var(--accent-primary)' }}>{problem.concepts}</span>
        </div>
      </div>
    </div>
  );
}
