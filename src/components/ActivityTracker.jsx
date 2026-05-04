import { useState } from 'react';
import { PlusCircle, Activity } from 'lucide-react';

export default function ActivityTracker({ addActivity }) {
  const [type, setType] = useState('Walking');
  const [duration, setDuration] = useState('');

  const calculateCalories = (type, durationMins) => {
    const rates = {
      'Walking': 4,
      'Running': 11.4,
      'Cycling': 8,
      'Weightlifting': 3,
      'Yoga': 2.5,
      'Swimming': 7,
    };
    return Math.round((rates[type] || 5) * durationMins);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!duration || isNaN(duration)) return;
    
    const calories = calculateCalories(type, parseInt(duration));
    addActivity({ type, duration: parseInt(duration), calories, id: Date.now() });
    setDuration('');
  };

  return (
    <div className="animate-fade-in">
      <div className="card glass-panel">
        <h2 className="card-title">
          <Activity size={20} color="var(--accent-primary)" />
          Log Activity
        </h2>
        
        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
          <div className="input-group">
            <label className="input-label">Activity Type</label>
            <select 
              className="input-field" 
              value={type} 
              onChange={(e) => setType(e.target.value)}
            >
              <option value="Walking">Walking</option>
              <option value="Running">Running</option>
              <option value="Cycling">Cycling</option>
              <option value="Weightlifting">Weightlifting</option>
              <option value="Yoga">Yoga</option>
              <option value="Swimming">Swimming</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Duration (minutes)</label>
            <input 
              type="number" 
              className="input-field" 
              placeholder="e.g. 30"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="1"
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
            <PlusCircle size={18} />
            Add Activity
          </button>
        </form>
      </div>
      
      <div className="card glass-panel" style={{ marginTop: '20px' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>Tips</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Consistency is key! Try to get at least 30 minutes of moderate activity every day for optimal health.
        </p>
      </div>
    </div>
  );
}
