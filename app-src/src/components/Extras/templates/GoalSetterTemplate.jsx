import React, { useState, useEffect } from 'react';
import { ChevronLeft, Target, Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = [
  { id: 'body', label: 'Body Goals', placeholder: 'e.g., Lose 20 lbs by March' },
  { id: 'nutrition', label: 'Nutrition Goals', placeholder: 'e.g., Eat 80% alkaline daily' },
  { id: 'fitness', label: 'Fitness Goals', placeholder: 'e.g., Walk 10,000 steps daily' },
  { id: 'wellness', label: 'Wellness Goals', placeholder: 'e.g., Meditate 10 min every morning' },
];

const GoalSetterTemplate = ({ update }) => {
  const navigate = useNavigate();
  const storageKey = 'alkalean_2028_goals';
  const [goals, setGoals] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { return {}; }
  });
  const [adding, setAdding] = useState(null);
  const [input, setInput] = useState('');

  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(goals)); }, [goals]);

  const addGoal = (catId) => {
    if (!input.trim()) return;
    setGoals(prev => ({ ...prev, [catId]: [...(prev[catId] || []), { text: input.trim(), done: false }] }));
    setInput('');
    setAdding(null);
  };

  const toggleGoal = (catId, idx) => {
    setGoals(prev => {
      const list = [...(prev[catId] || [])];
      list[idx] = { ...list[idx], done: !list[idx].done };
      return { ...prev, [catId]: list };
    });
  };

  const removeGoal = (catId, idx) => {
    setGoals(prev => {
      const list = (prev[catId] || []).filter((_, i) => i !== idx);
      return { ...prev, [catId]: list };
    });
  };

  const totalGoals = CATEGORIES.reduce((sum, c) => sum + (goals[c.id] || []).length, 0);
  const completedGoals = CATEGORIES.reduce((sum, c) => sum + (goals[c.id] || []).filter(g => g.done).length, 0);

  return (
    <div className="p-5 pb-24">
      <button onClick={() => navigate('/features')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
        <ChevronLeft size={18} /> Back
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{update.title}</h1>
      <p className="text-sm text-gray-600 leading-relaxed mb-5">{update.content.intro}</p>

      {totalGoals > 0 && (
        <div className="bg-gradient-to-r from-[#6B3FA0] to-[#D4874D] rounded-2xl p-4 mb-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs opacity-80">Progress</p>
              <p className="text-lg font-black">{completedGoals}/{totalGoals} goals</p>
            </div>
            <Target size={32} className="opacity-50" />
          </div>
          <div className="h-2 bg-white/20 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-white rounded-full transition-all" style={{ width: totalGoals ? `${(completedGoals / totalGoals) * 100}%` : '0%' }} />
          </div>
        </div>
      )}

      <div className="space-y-4">
        {CATEGORIES.map(cat => (
          <div key={cat.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <h3 className="font-bold text-gray-900 text-sm mb-3">{cat.label}</h3>
            <div className="space-y-2">
              {(goals[cat.id] || []).map((goal, i) => (
                <div key={i} className="flex items-center space-x-2.5">
                  <button onClick={() => toggleGoal(cat.id, i)}>
                    {goal.done ? <CheckCircle2 size={18} className="text-[#6B3FA0]" /> : <Circle size={18} className="text-gray-300" />}
                  </button>
                  <span className={`flex-1 text-sm ${goal.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>{goal.text}</span>
                  <button onClick={() => removeGoal(cat.id, i)} className="text-gray-300 hover:text-red-400">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
            {adding === cat.id ? (
              <div className="mt-3 flex space-x-2">
                <input autoFocus value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addGoal(cat.id)} placeholder={cat.placeholder} className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:border-[#6B3FA0] outline-none" />
                <button onClick={() => addGoal(cat.id)} className="px-3 py-2 bg-[#6B3FA0] text-white rounded-xl text-sm font-medium">Add</button>
              </div>
            ) : (
              <button onClick={() => { setAdding(cat.id); setInput(''); }} className="mt-3 flex items-center space-x-1.5 text-xs font-medium text-[#6B3FA0]">
                <Plus size={14} /> <span>Add Goal</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalSetterTemplate;
