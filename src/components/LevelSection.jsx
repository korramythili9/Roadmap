import React from 'react';
import TopicSection from './TopicSection';

export default function LevelSection({ level, completed, onToggle, getProgress }) {
  // Calculate total problems in this level
  const allProblems = level.topic.flatMap(t => t.problem);
  const progress = getProgress(allProblems);

  return (
    <div style={{ marginBottom: '4rem' }} className="fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '2rem', background: 'var(--text-primary)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            {level.description.split(' - ')[0]}
          </h2>
          <div className="flex items-center" style={{ gap: '1rem', background: 'var(--surface-color)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--surface-border)' }}>
            <span style={{ color: 'var(--text-secondary)' }}>{level.weeks} Weeks</span>
            <div style={{ width: '1px', height: '1.5rem', background: 'var(--surface-border)' }}></div>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{progress}% Complete</span>
          </div>
        </div>
        
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px' }}>
          {level.description}
        </p>
        
        {level.prerequisite && (
          <div style={{ marginTop: '1rem', padding: '0.75rem 1rem', background: 'rgba(245, 158, 11, 0.1)', borderLeft: '4px solid var(--warning)', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0', color: 'var(--warning)' }}>
            <strong>Prerequisite:</strong> {level.prerequisite}
          </div>
        )}
      </div>

      <div className="topics-container">
        {level.topic.map(t => (
          <TopicSection 
            key={t.name} 
            topic={t} 
            completed={completed} 
            onToggle={onToggle}
            getProgress={getProgress}
          />
        ))}
      </div>
      
      {level.learning_resources && level.learning_resources.resource && (
        <div className="glass" style={{ marginTop: '2rem', padding: '1.5rem' }}>
          <h4 style={{ marginBottom: '1rem', color: 'var(--accent-primary)' }}>Learning Resources & Goals</h4>
          <ul style={{ listStylePosition: 'inside', color: 'var(--text-secondary)' }}>
            {(Array.isArray(level.learning_resources.resource) ? level.learning_resources.resource : [level.learning_resources.resource]).map((res, i) => (
              <li key={i} style={{ marginBottom: '0.5rem' }}>{res}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
