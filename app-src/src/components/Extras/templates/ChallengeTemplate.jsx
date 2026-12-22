import React, { useState, useEffect } from 'react';
import { ChevronLeft, CheckCircle2, Circle, Trophy, Lightbulb } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ChallengeTemplate = ({ update }) => {
  const navigate = useNavigate();
  const { content } = update;
  const storageKey = `alkalean_challenge_${update.id}`;
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || []; } catch { return []; }
  });

  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(completed)); }, [completed, storageKey]);

  const toggle = (i) => {
    setCompleted(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  };

  const pct = Math.round((completed.length / content.days.length) * 100);

  return (
    <div className="p-5 pb-24">
      <button onClick={() => navigate('/features')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
        <ChevronLeft size={18} /> Back
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{update.title}</h1>
      <p className="text-sm text-gray-600 leading-relaxed mb-5">{content.intro}</p>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-gray-500">PROGRESS</span>
          <span className="text-xs font-bold text-[#6B3FA0]">{completed.length}/{content.days.length} days</span>
        </div>
        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#6B3FA0] to-[#D4874D] rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
        {pct === 100 && (
          <div className="flex items-center space-x-2 mt-3 text-[#D4874D]">
            <Trophy size={16} /> <span className="text-xs font-bold">Challenge Complete!</span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {content.days.map((day, i) => (
          <div key={i} onClick={() => toggle(i)} className={`bg-white rounded-2xl border shadow-sm p-4 cursor-pointer transition-all ${completed.includes(i) ? 'border-[#6B3FA0]/30 bg-[#F0ECF9]' : 'border-gray-100'}`}>
            <div className="flex items-start space-x-3">
              {completed.includes(i) ? <CheckCircle2 size={20} className="text-[#6B3FA0] flex-shrink-0 mt-0.5" /> : <Circle size={20} className="text-gray-300 flex-shrink-0 mt-0.5" />}
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-xs font-bold text-[#6B3FA0]">Day {i + 1}</span>
                  <span className="text-sm font-bold text-gray-900">{day.t}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{day.d}</p>
                {day.tip && (
                  <div className="flex items-start space-x-1.5 mt-2">
                    <Lightbulb size={12} className="text-[#D4874D] flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-[#D4874D]">{day.tip}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChallengeTemplate;
