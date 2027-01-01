import React, { useState } from 'react';
import { localDate } from '../../../utils/storage';
import { getStats } from '../../../utils/acceleratorStore';
import { CHECKIN_FIELDS, MILESTONES } from '../../../data/accelerator';

const parseDay = (s) => new Date(s + 'T00:00:00');
const shortDate = (s) => parseDay(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

const Trend = ({ field, points }) => {
  const first = points[0].value;
  const last = points[points.length - 1].value;
  const better = field.goodLow ? last < first : last > first;
  const x = (i) => 8 + (i * 284) / (points.length - 1);
  const y = (v) => 52 - v * 14.5;
  return (
    <div className="py-3 border-t border-gray-100 first:border-0">
      <div className="flex justify-between text-sm mb-1">
        <span className="font-semibold text-gray-900">{field.label}</span>
        <span className={better ? 'text-[#2E7D4F] font-semibold' : 'text-gray-500'}>{field.options[first]} → {field.options[last]}</span>
      </div>
      <svg viewBox="0 0 300 60" className="w-full" role="img" aria-label={`${field.label} went from ${field.options[first]} to ${field.options[last]}`}>
        <line x1="8" x2="292" y1="52" y2="52" stroke="#E5E7EB" />
        <polyline points={points.map((p, i) => `${x(i)},${y(p.value)}`).join(' ')} fill="none" stroke="#6B3FA0" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={x(points.length - 1)} cy={y(last)} r="4.5" fill="#D4874D" />
      </svg>
      <div className="flex justify-between text-xs text-gray-500"><span>{shortDate(points[0].date)}</span><span>{shortDate(points[points.length - 1].date)}</span></div>
    </div>
  );
};

const ProgressTab = ({ state, update, units }) => {
  const today = localDate();
  const todayCheckin = state.checkins[today] || {};
  const [waist, setWaist] = useState('');
  const stats = getStats(state);
  const unit = units === 'metric' ? 'cm' : 'in';
  const toUnit = (cm) => (units === 'metric' ? cm : cm / 2.54).toFixed(1);

  const dates = Object.keys(state.checkins).sort().slice(-30);
  const trends = CHECKIN_FIELDS
    .map(f => ({ field: f, points: dates.filter(d => state.checkins[d][f.id] !== undefined).map(d => ({ date: d, value: state.checkins[d][f.id] })) }))
    .filter(t => t.points.length >= 2);

  const saveWaist = (e) => {
    e.preventDefault();
    const value = parseFloat(waist.replace(',', '.'));
    const cm = units === 'metric' ? value : value * 2.54;
    if (!(cm >= 40 && cm <= 250)) return;
    update({ waist: [...state.waist.filter(w => w.date !== today), { date: today, cm }] });
    setWaist('');
  };

  const firstWaist = state.waist[0];
  const lastWaist = state.waist[state.waist.length - 1];
  const change = firstWaist && lastWaist ? Number(toUnit(lastWaist.cm)) - Number(toUnit(firstWaist.cm)) : 0;

  return (
    <div className="px-5 pt-2 space-y-4">
      <div className="grid grid-cols-3 gap-2.5">
        {[[stats.daysDone, 'Days done'], [stats.workouts, 'Workouts'], [`${stats.average}/7`, 'Average score']].map(([v, l]) => (
          <div key={l} className="bg-white rounded-2xl border border-gray-100 shadow-sm py-3.5 text-center">
            <p className="text-xl font-black text-[#6B3FA0]">{v}</p><p className="text-xs text-gray-500 mt-0.5">{l}</p>
          </div>
        ))}
      </div>

      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4">
        <h2 className="text-base font-bold text-gray-900">How do you feel today?</h2>
        {CHECKIN_FIELDS.map(f => (
          <div key={f.id} className="mt-3.5">
            <p className="text-sm font-semibold text-gray-700 mb-1.5">{f.label}</p>
            <div className="grid grid-cols-4 gap-1.5">
              {f.options.map((o, i) => (
                <button key={o} aria-pressed={todayCheckin[f.id] === i} onClick={() => update(prev => ({ checkins: { ...prev.checkins, [today]: { ...prev.checkins[today], [f.id]: i } } }))} className={`min-h-[44px] rounded-xl text-[13px] font-semibold px-1 ${todayCheckin[f.id] === i ? 'bg-[#6B3FA0] text-white' : 'bg-gray-50 text-gray-700'}`}>{o}</button>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4">
        <h2 className="text-base font-bold text-gray-900 mb-1">Your trend</h2>
        {trends.length ? trends.map(t => <Trend key={t.field.id} {...t} />) : <p className="text-sm text-gray-600 leading-relaxed">Check in on two different days and your chart appears here.</p>}
      </section>

      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4">
        <h2 className="text-base font-bold text-gray-900">Waist</h2>
        <p className="text-sm text-gray-600 leading-relaxed mt-0.5">Measure at belly button height, in the morning, once a week.</p>
        {lastWaist && (
          <p className="mt-3 text-gray-900"><span className="text-2xl font-black">{toUnit(lastWaist.cm)} {unit}</span>{state.waist.length > 1 && <span className={`ml-2 text-sm font-semibold ${change < 0 ? 'text-[#2E7D4F]' : 'text-gray-500'}`}>{change > 0 ? '+' : ''}{change.toFixed(1)} {unit} since {shortDate(firstWaist.date)}</span>}</p>
        )}
        <form onSubmit={saveWaist} className="flex space-x-2 mt-3">
          <input inputMode="decimal" value={waist} onChange={e => setWaist(e.target.value)} placeholder={units === 'metric' ? 'e.g. 92' : 'e.g. 36'} aria-label={`Waist in ${unit}`} className="flex-1 min-w-0 min-h-[48px] border border-gray-200 rounded-xl px-4 text-base outline-none focus:border-[#6B3FA0]" />
          <button type="submit" className="min-h-[48px] px-6 rounded-xl bg-[#6B3FA0] text-white font-bold">Save</button>
        </form>
      </section>

      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4">
        <h2 className="text-base font-bold text-gray-900 mb-3">Milestones</h2>
        <div className="grid grid-cols-4 gap-x-2 gap-y-4">
          {MILESTONES.map(m => {
            const earned = m.test(stats);
            return (
              <div key={m.id} className="text-center">
                <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center text-2xl ${earned ? 'bg-[#FEF0E4]' : 'bg-gray-100 grayscale opacity-50'}`}>{m.icon}</div>
                <p className={`text-xs mt-1.5 leading-tight ${earned ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>{m.label}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default ProgressTab;
