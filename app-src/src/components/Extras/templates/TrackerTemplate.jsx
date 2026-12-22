import React, { useState, useEffect } from 'react';
import { ChevronLeft, Plus, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TrackerTemplate = ({ update }) => {
  const navigate = useNavigate();
  const { content } = update;
  const storageKey = content.key;
  const [entries, setEntries] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || []; } catch { return []; }
  });
  const [form, setForm] = useState({});
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(entries)); }, [entries, storageKey]);

  const addEntry = () => {
    const hasValue = content.fields.some(f => form[f.id]);
    if (!hasValue) return;
    setEntries(prev => [{ date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), ...form }, ...prev]);
    setForm({});
    setShowForm(false);
  };

  const lastEntry = entries[0];
  const prevEntry = entries[1];

  return (
    <div className="p-5 pb-24">
      <button onClick={() => navigate('/features')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
        <ChevronLeft size={18} /> Back
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{update.title}</h1>
      <p className="text-sm text-gray-600 leading-relaxed mb-5">{content.intro}</p>

      {!showForm ? (
        <button onClick={() => setShowForm(true)} className="w-full bg-[#6B3FA0] text-white font-semibold py-3.5 rounded-xl flex items-center justify-center space-x-2 mb-5">
          <Plus size={18} /> <span>Log Entry</span>
        </button>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-5">
          <h3 className="font-bold text-gray-900 text-sm mb-3">New Entry</h3>
          <div className="space-y-3">
            {content.fields.map(f => (
              <div key={f.id}>
                <label className="text-xs font-medium text-gray-500 mb-1 block">{f.label} {f.unit && <span className="text-gray-400">({f.unit})</span>}</label>
                {content.checkbox ? (
                  <button onClick={() => setForm(prev => ({ ...prev, [f.id]: !prev[f.id] }))} className={`px-4 py-2 rounded-lg text-sm font-medium ${form[f.id] ? 'bg-[#6B3FA0] text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {form[f.id] ? 'Done' : 'Not yet'}
                  </button>
                ) : (
                  <input type="number" value={form[f.id] || ''} onChange={e => setForm(prev => ({ ...prev, [f.id]: e.target.value }))} placeholder={content.scaleMax ? `1-${content.scaleMax}` : '0'} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:border-[#6B3FA0] focus:ring-1 focus:ring-[#6B3FA0] outline-none" />
                )}
              </div>
            ))}
          </div>
          <div className="flex space-x-2 mt-4">
            <button onClick={addEntry} className="flex-1 bg-[#6B3FA0] text-white font-semibold py-3 rounded-xl text-sm">Save</button>
            <button onClick={() => { setShowForm(false); setForm({}); }} className="px-4 py-3 rounded-xl text-sm font-medium text-gray-500 bg-gray-100">Cancel</button>
          </div>
        </div>
      )}

      {lastEntry && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-900 text-sm">Latest Entry</h3>
            <span className="text-xs text-gray-400">{lastEntry.date}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {content.fields.map(f => (
              <div key={f.id} className="bg-[#F9F7FC] rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-0.5">{f.label}</p>
                <div className="flex items-end space-x-1">
                  <span className="text-lg font-bold text-gray-900">{content.checkbox ? (lastEntry[f.id] ? 'Yes' : 'No') : (lastEntry[f.id] || '—')}</span>
                  <span className="text-xs text-gray-400 mb-0.5">{!content.checkbox && f.unit}</span>
                </div>
                {prevEntry && !content.checkbox && lastEntry[f.id] && prevEntry[f.id] && (
                  <div className="flex items-center space-x-1 mt-1">
                    <TrendingUp size={10} className={Number(lastEntry[f.id]) >= Number(prevEntry[f.id]) ? 'text-green-500' : 'text-red-500'} />
                    <span className="text-xs text-gray-400">vs {prevEntry[f.id]}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {entries.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="font-bold text-gray-900 text-sm mb-3">History ({entries.length} entries)</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {entries.map((entry, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-xs text-gray-400 w-24">{entry.date}</span>
                <div className="flex space-x-3">
                  {content.fields.map(f => (
                    <span key={f.id} className="text-xs text-gray-600">
                      {content.checkbox ? (entry[f.id] ? 'Y' : 'N') : entry[f.id] || '—'}{!content.checkbox && f.unit ? f.unit : ''}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackerTemplate;
