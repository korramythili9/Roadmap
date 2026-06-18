import React from 'react';
import roadmapData from './data/roadmap.json';
import { useProgress } from './hooks/useProgress';
import LevelSection from './components/LevelSection';

function App() {
  const { completed, toggleProblem, getProgress } = useProgress();

  // Helper to calculate total progress across all levels
  const calculateTotalProgress = () => {
    let allProblems = [];
    const levels = [roadmapData.BasicLevel, roadmapData.MediumLevel, roadmapData.HardLevel];
    levels.forEach(level => {
      if (level && level.topic) {
        level.topic.forEach(t => {
          if (t.problem) {
            allProblems = allProblems.concat(t.problem);
          }
        });
      }
    });
    return getProgress(allProblems);
  };

  const totalProgress = calculateTotalProgress();

  return (
    <div className="container fade-in">
      <header style={{ textAlign: 'center', marginBottom: '4rem', padding: '2rem 0' }}>
        <div style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', borderRadius: 'var(--radius-full)', fontWeight: 600, letterSpacing: '1px', marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.8rem' }}>
          {roadmapData.metadata.target_audience}
        </div>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
          {roadmapData.metadata.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          A comprehensive {roadmapData.metadata.duration} journey covering {roadmapData.metadata.total_problems} problems to master data structures and algorithms.
        </p>
        
        <div className="glass" style={{ marginTop: '2rem', padding: '2rem', maxWidth: '800px', margin: '2rem auto 0 auto' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Overall Progress</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-primary)' }}>{totalProgress}%</span>
          </div>
          <div style={{ width: '100%', height: '12px', background: 'var(--surface-border)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${totalProgress}%`, background: 'var(--accent-gradient)', transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }}></div>
          </div>
        </div>
      </header>

      <main>
        {roadmapData.BasicLevel && (
          <LevelSection 
            level={roadmapData.BasicLevel} 
            completed={completed} 
            onToggle={toggleProblem} 
            getProgress={getProgress} 
          />
        )}
        
        {roadmapData.MediumLevel && (
          <LevelSection 
            level={roadmapData.MediumLevel} 
            completed={completed} 
            onToggle={toggleProblem} 
            getProgress={getProgress} 
          />
        )}
        
        {roadmapData.HardLevel && (
          <LevelSection 
            level={roadmapData.HardLevel} 
            completed={completed} 
            onToggle={toggleProblem} 
            getProgress={getProgress} 
          />
        )}
      </main>

      {roadmapData.Tips && roadmapData.Tips.tip && (
        <section style={{ marginTop: '4rem', padding: '3rem', background: 'var(--surface-color)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--surface-border)' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem' }}>Tips for Success</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {roadmapData.Tips.tip.map((tip, idx) => (
              <div key={idx} className="glass hover-scale" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ background: 'var(--accent-gradient)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>
                  {tip.priority}
                </div>
                <p style={{ margin: 0, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {tip.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer style={{ textAlign: 'center', marginTop: '4rem', padding: '2rem', color: 'var(--text-muted)', borderTop: '1px solid var(--surface-border)' }}>
        <p>Built for Placement Preparation</p>
      </footer>
    </div>
  );
}

export default App;
