import React, { useState } from 'react';
import ProblemCard from './ProblemCard';

export default function TopicSection({ topic, completed, onToggle, getProgress }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const progress = getProgress(topic.problem);

  return (
    <div className="glass fade-in" style={{ marginBottom: '1.5rem', overflow: 'hidden' }}>
      <div 
        className="flex justify-between items-center" 
        style={{ padding: '1.5rem', cursor: 'pointer', background: isExpanded ? 'var(--surface-hover)' : 'transparent', transition: 'background 0.3s ease' }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center" style={{ gap: '1rem' }}>
          <h3 style={{ margin: 0 }}>{topic.name}</h3>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {topic.problem.length} problems
          </span>
        </div>
        <div className="flex items-center" style={{ gap: '1rem' }}>
          <div style={{ width: '100px', height: '6px', background: 'var(--surface-border)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: progress === 100 ? 'var(--success)' : 'var(--accent-primary)', transition: 'width 0.3s ease' }}></div>
          </div>
          <span style={{ color: progress === 100 ? 'var(--success)' : 'var(--accent-primary)', fontWeight: 600, width: '40px', textAlign: 'right' }}>
            {progress}%
          </span>
          <svg 
            width="20" height="20" viewBox="0 0 24 24" 
            style={{ 
              transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)', 
              transition: 'transform 0.3s ease',
              stroke: 'currentColor', fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round'
            }}
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
      
      {isExpanded && (
        <div style={{ padding: '0 1.5rem 1.5rem 1.5rem' }}>
          <div className="grid" style={{ marginTop: '1rem' }}>
            {topic.problem.map(prob => (
              <ProblemCard 
                key={prob.id} 
                problem={prob} 
                isCompleted={!!completed[prob.id]} 
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
