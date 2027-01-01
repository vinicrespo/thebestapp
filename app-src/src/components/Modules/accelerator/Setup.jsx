import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { GOALS, LEVELS } from '../../../data/accelerator';

const BREAKFAST = [[7, '7 AM or earlier'], [8, 'Around 8 AM'], [9, 'Around 9 AM'], [10, '10 AM or later']];

const Option = ({ selected, onClick, children }) => (
  <button type="button" onClick={onClick} aria-pressed={selected} className={`w-full min-h-[56px] text-left px-4 py-3 rounded-2xl border-2 flex items-center transition-colors ${selected ? 'border-[#6B3FA0] bg-[#F0ECF9]' : 'border-gray-100 bg-white'}`}>
    <span className="flex-1">{children}</span>
    {selected && <Check size={18} className="text-[#6B3FA0] ml-2 flex-shrink-0" />}
  </button>
);

const Setup = ({ initial, onSave, onCancel }) => {
  const [form, setForm] = useState(initial || { goal: null, level: null, breakfast: null, careful: false });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const ready = form.goal && form.level && form.breakfast;

  return (
    <div className="space-y-6 pb-4">
      <section>
        <h2 className="text-base font-bold text-gray-900 mb-2.5">What do you want most?</h2>
        <div className="grid grid-cols-2 gap-2.5">
          {GOALS.map(g => (
            <button key={g.id} type="button" aria-pressed={form.goal === g.id} onClick={() => set('goal', g.id)} className={`min-h-[92px] p-3 rounded-2xl border-2 text-left transition-colors ${form.goal === g.id ? 'border-[#6B3FA0] bg-[#F0ECF9]' : 'border-gray-100 bg-white'}`}>
              <span className="text-2xl block mb-1">{g.icon}</span>
              <span className="text-sm font-semibold text-gray-800">{g.label}</span>
            </button>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-base font-bold text-gray-900 mb-2.5">How do you like to move?</h2>
        <div className="space-y-2">
          {LEVELS.map(l => (
            <Option key={l.id} selected={form.level === l.id} onClick={() => set('level', l.id)}>
              <span className="block text-[15px] font-semibold text-gray-800">{l.label}</span>
              <span className="block text-[13px] text-gray-500">{l.desc}</span>
            </Option>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-base font-bold text-gray-900 mb-2.5">When do you eat breakfast?</h2>
        <div className="grid grid-cols-2 gap-2">
          {BREAKFAST.map(([h, label]) => (
            <button key={h} type="button" aria-pressed={form.breakfast === h} onClick={() => set('breakfast', h)} className={`min-h-[52px] px-3 rounded-2xl border-2 text-sm font-semibold ${form.breakfast === h ? 'border-[#6B3FA0] bg-[#F0ECF9] text-[#6B3FA0]' : 'border-gray-100 bg-white text-gray-700'}`}>{label}</button>
          ))}
        </div>
      </section>
      <section>
        <Option selected={form.careful} onClick={() => set('careful', !form.careful)}>
          <span className="block text-[15px] font-semibold text-gray-800">Keep it extra gentle</span>
          <span className="block text-[13px] text-gray-500 leading-snug">Choose this if you have reflux, diabetes, high blood pressure, kidney or thyroid problems, or take daily medication.</span>
        </Option>
        <p className="text-[13px] text-gray-500 leading-relaxed mt-3">This is a wellness plan, not medical care. Check with your doctor first if you have a health condition or take medication. Do not use it while pregnant or breastfeeding.</p>
      </section>
      <div className="flex space-x-2">
        {onCancel && <button onClick={onCancel} className="min-h-[52px] px-5 rounded-2xl bg-gray-100 text-gray-600 font-semibold">Cancel</button>}
        <button disabled={!ready} onClick={() => onSave(form)} className={`flex-1 min-h-[52px] rounded-2xl font-bold flex items-center justify-center space-x-2 ${ready ? 'bg-[#6B3FA0] text-white' : 'bg-gray-200 text-gray-500'}`}>
          <span>{initial ? 'Save changes' : 'Build my plan'}</span><ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Setup;
