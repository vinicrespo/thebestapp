import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Check, Play } from 'lucide-react';
import { localDate } from '../../../utils/storage';
import { CELLULITE_DAYS, getCelluliteDay } from '../../../data/programs';
import Confetti from '../../Confetti';
import WorkoutPlayer from '../accelerator/WorkoutPlayer';

const storageKey = () => `alkalean_cellulite_${localStorage.getItem('alkalean_email') || 'guest'}`;
const load = () => { try { return JSON.parse(localStorage.getItem(storageKey())) || {}; } catch { return {}; } };
const isDone = (d) => d?.move && d?.skin && d?.food;

const currentDay = (days) => {
  for (let d = 1; d <= CELLULITE_DAYS; d++) {
    if (!isDone(days[d]) || days[d].date === localDate()) return d;
  }
  return CELLULITE_DAYS;
};

const Cellulite = () => {
  const navigate = useNavigate();
  const [days, setDays] = useState(load);
  const [day, setDay] = useState(() => currentDay(days));
  const [playing, setPlaying] = useState(false);
  const [confetti, setConfetti] = useState(false);
  useEffect(() => { localStorage.setItem(storageKey(), JSON.stringify(days)); }, [days]);

  const plan = getCelluliteDay(day);
  const entry = days[day] || {};
  const total = Object.values(days).filter(isDone).length;

  const toggle = (id, value = !entry[id]) => {
    setDays(prev => ({ ...prev, [day]: { ...prev[day], [id]: value, date: localDate() } }));
    if (!isDone(entry) && isDone({ ...entry, [id]: value })) setConfetti(true);
  };

  const card = (id, label, title, children) => (
    <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 mb-4">
      <div className="flex items-start justify-between">
        <div><p className="text-[13px] text-gray-500">{label}</p><h2 className="text-lg font-bold text-gray-900 leading-snug">{title}</h2></div>
        <button onClick={() => toggle(id)} aria-pressed={!!entry[id]} aria-label={`Mark ${label} as done`} className="w-11 h-11 -mr-1.5 -mt-1 flex items-center justify-center flex-shrink-0">
          <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${entry[id] ? 'bg-[#6B3FA0] border-[#6B3FA0]' : 'border-gray-300'}`}>{entry[id] && <Check size={17} strokeWidth={3} className="text-white" />}</span>
        </button>
      </div>
      {children}
    </section>
  );

  return (
    <div className="p-5 pb-28">
      <Confetti show={confetti} onComplete={() => setConfetti(false)} />
      <button onClick={() => navigate(-1)} className="flex items-center min-h-[44px] text-sm text-gray-500"><ChevronLeft size={18} /> Back</button>
      <h1 className="text-2xl font-bold text-gray-900">Goodbye Cellulite</h1>
      <p className="text-sm text-gray-500 mb-4">21 days, {total} complete</p>

      <div className="grid grid-cols-7 gap-1.5 mb-5">
        {Array.from({ length: CELLULITE_DAYS }, (_, i) => i + 1).map(d => (
          <button key={d} onClick={() => setDay(d)} aria-label={`Day ${d}${isDone(days[d]) ? ', complete' : ''}`} className={`aspect-square rounded-xl text-sm font-bold flex items-center justify-center ${d === day ? 'ring-2 ring-[#D4874D] ' : ''}${isDone(days[d]) ? 'bg-[#6B3FA0] text-white' : 'bg-white text-gray-600'}`}>
            {isDone(days[d]) ? <Check size={16} strokeWidth={3} /> : d}
          </button>
        ))}
      </div>

      <p className="text-sm font-semibold text-[#6B3FA0] mb-3">Day {day}, week {plan.week}: {plan.weekName}</p>

      {card('move', 'Move', plan.workout.title, (
        <>
          <p className="text-sm text-gray-600 mt-1">{plan.workout.moves.join(', ')}</p>
          <button onClick={() => setPlaying(true)} className="w-full min-h-[52px] mt-4 rounded-2xl bg-[#6B3FA0] text-white font-bold flex items-center justify-center space-x-2"><Play size={18} /><span>Start, {plan.workout.mins} min</span></button>
        </>
      ))}
      {card('skin', 'Skin', plan.skin.title, <ol className="space-y-2 mt-2 list-decimal pl-5">{plan.skin.steps.map(s => <li key={s} className="text-[15px] text-gray-700 leading-relaxed">{s}</li>)}</ol>)}
      {card('food', 'Food', 'Today\'s habit', <p className="text-[15px] text-gray-700 leading-relaxed mt-2">{plan.food}</p>)}

      <p className="text-sm text-gray-700 leading-relaxed bg-[#FEF0E4] rounded-2xl p-4"><strong>What to expect: </strong>cellulite is normal and most women have some. Stronger muscles and well-hydrated skin can make it look smoother, but no program removes it completely. Take a photo on day 1 and day 21 in the same light.</p>

      {playing && <WorkoutPlayer workout={plan.workout} onClose={() => setPlaying(false)} onFinish={() => { toggle('move', true); setPlaying(false); }} />}
    </div>
  );
};

export default Cellulite;
