import { useState } from 'react';
import { Utensils, Target, Coffee, Sun, Moon } from 'lucide-react';

export default function DietPlan() {
  const [goal, setGoal] = useState('maintenance');

  const plans = {
    weight_loss: {
      title: "Caloric Deficit Plan",
      description: "A balanced plan focused on lean proteins and high fiber to keep you full while losing weight.",
      breakfast: "Oatmeal with berries and a scoop of protein powder. (350 kcal)",
      lunch: "Grilled chicken salad with olive oil dressing. (400 kcal)",
      dinner: "Baked salmon with steamed asparagus and quinoa. (450 kcal)",
      snacks: "Apple slices with 1 tbsp peanut butter. (150 kcal)"
    },
    muscle_gain: {
      title: "Hypertrophy Plan",
      description: "High protein, moderate carb plan to fuel workouts and build muscle.",
      breakfast: "4 scrambled eggs, 2 slices whole wheat toast, avocado. (550 kcal)",
      lunch: "Turkey wrap with cheese, spinach, and a side of greek yogurt. (600 kcal)",
      dinner: "Lean steak, sweet potato, and roasted broccoli. (700 kcal)",
      snacks: "Protein shake with banana and milk. (350 kcal)"
    },
    maintenance: {
      title: "Balanced Maintenance",
      description: "Nutrient-dense plan to maintain current weight and support daily energy.",
      breakfast: "Greek yogurt with honey and mixed nuts. (400 kcal)",
      lunch: "Quinoa bowl with black beans, corn, and grilled chicken. (500 kcal)",
      dinner: "Stir-fried tofu or chicken with mixed vegetables and brown rice. (550 kcal)",
      snacks: "Handful of almonds and a piece of fruit. (200 kcal)"
    }
  };

  const currentPlan = plans[goal];

  return (
    <div className="animate-fade-in">
      <div className="card glass-panel">
        <h2 className="card-title">
          <Target size={20} color="var(--accent-primary)" />
          Your Goal
        </h2>
        
        <div style={{ display: 'flex', gap: '10px', marginTop: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
          {[
            { id: 'weight_loss', label: 'Weight Loss' },
            { id: 'maintenance', label: 'Maintain' },
            { id: 'muscle_gain', label: 'Build Muscle' }
          ].map(g => (
            <button
              key={g.id}
              onClick={() => setGoal(g.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                whiteSpace: 'nowrap',
                background: goal === g.id ? 'var(--accent-primary)' : 'rgba(255,255,255,0.1)',
                color: goal === g.id ? 'white' : 'var(--text-secondary)',
                border: '1px solid',
                borderColor: goal === g.id ? 'var(--accent-primary)' : 'var(--border-color)',
                transition: 'all 0.2s',
                fontWeight: goal === g.id ? '600' : '400'
              }}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card glass-panel" style={{ marginTop: '20px' }}>
        <h3 style={{ fontSize: '1.2rem', color: 'var(--accent-secondary)', marginBottom: '8px' }}>{currentPlan.title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>{currentPlan.description}</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ color: '#fbbf24', marginTop: '2px' }}><Coffee size={20} /></div>
            <div>
              <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>Breakfast</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{currentPlan.breakfast}</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ color: '#f87171', marginTop: '2px' }}><Sun size={20} /></div>
            <div>
              <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>Lunch</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{currentPlan.lunch}</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ color: '#818cf8', marginTop: '2px' }}><Moon size={20} /></div>
            <div>
              <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>Dinner</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{currentPlan.dinner}</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ color: '#34d399', marginTop: '2px' }}><Utensils size={20} /></div>
            <div>
              <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>Snacks</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{currentPlan.snacks}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
