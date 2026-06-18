import { useState, useEffect } from 'react';

export function useProgress() {
  const [completed, setCompleted] = useState(() => {
    try {
      const item = window.localStorage.getItem('roadmap-progress');
      return item ? JSON.parse(item) : {};
    } catch (error) {
      console.warn('Error reading localStorage', error);
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('roadmap-progress', JSON.stringify(completed));
    } catch (error) {
      console.warn('Error setting localStorage', error);
    }
  }, [completed]);

  const toggleProblem = (id) => {
    setCompleted((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getProgress = (problems) => {
    if (!problems || problems.length === 0) return 0;
    const count = problems.filter((p) => completed[p.id]).length;
    return Math.round((count / problems.length) * 100);
  };

  return { completed, toggleProblem, getProgress };
}
