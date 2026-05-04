import { Activity, Flame, Utensils } from 'lucide-react';

export default function Dashboard({ activities }) {
  const totalCaloriesBurned = activities.reduce((acc, curr) => acc + curr.calories, 0);
  const totalMinutes = activities.reduce((acc, curr) => acc + parseInt(curr.duration), 0);

  return (
    <div className="animate-fade-in">
      <div className="card glass-panel" style={{ 
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))',
        border: '1px solid rgba(139, 92, 246, 0.3)'
      }}>
        <h2 className="card-title">
          <Flame size={20} color="var(--accent-primary)" />
          Today's Summary
        </h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-primary)' }}>
              {totalCaloriesBurned}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Calories Burned</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-primary)' }}>
              {totalMinutes}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Active Minutes</div>
          </div>
        </div>
      </div>

      <h3 style={{ margin: '24px 0 16px', fontSize: '1.2rem' }}>Recent Activities</h3>
      
      {activities.length === 0 ? (
        <div className="card glass-panel" style={{ textAlign: 'center', padding: '30px 20px' }}>
          <Activity size={40} color="var(--text-secondary)" style={{ margin: '0 auto 12px' }} />
          <p style={{ color: 'var(--text-secondary)' }}>No activities logged today.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {activities.map((activity, index) => (
            <div key={index} className="card glass-panel" style={{ marginBottom: 0, padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ padding: '10px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', color: 'var(--accent-primary)' }}>
                  <Activity size={20} />
                </div>
                <div>
                  <div style={{ fontWeight: '600' }}>{activity.type}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{activity.duration} mins</div>
                </div>
              </div>
              <div style={{ fontWeight: '600', color: 'var(--accent-tertiary)' }}>
                +{activity.calories} kcal
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
