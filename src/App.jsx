import { useState, useEffect } from 'react';
import { LayoutDashboard, Activity as ActivityIcon, Utensils } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ActivityTracker from './components/ActivityTracker';
import DietPlan from './components/DietPlan';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Load activities from local storage or use empty array
  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('diat-activities');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Only keep today's activities for simplicity in this demo
        const today = new Date().toDateString();
        return parsed.filter(a => new Date(a.id).toDateString() === today);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('diat-activities', JSON.stringify(activities));
  }, [activities]);

  const addActivity = (activity) => {
    setActivities([activity, ...activities]);
    setActiveTab('dashboard'); // Go back to dashboard after adding
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-title">Diet Tracker</div>
        <div className="avatar" style={{
          width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
        }}>
          TR
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'dashboard' && <Dashboard activities={activities} />}
        {activeTab === 'activity' && <ActivityTracker addActivity={addActivity} />}
        {activeTab === 'diet' && <DietPlan />}
      </main>

      <nav className="bottom-nav">
        <button 
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <LayoutDashboard size={24} className="nav-icon" />
          <span>Home</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => setActiveTab('activity')}
        >
          <ActivityIcon size={24} className="nav-icon" />
          <span>Activity</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'diet' ? 'active' : ''}`}
          onClick={() => setActiveTab('diet')}
        >
          <Utensils size={24} className="nav-icon" />
          <span>Diet</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
