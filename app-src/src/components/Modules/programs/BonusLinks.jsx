import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { GUIDES } from '../../../data/programs';

const ITEMS = {
  cellulite: { path: '/cellulite', icon: '🍑', title: 'Goodbye Cellulite', tagline: 'A 21-day program with guided workouts' },
  ...Object.fromEntries(Object.entries(GUIDES).map(([id, g]) => [id, { path: `/guide/${id}`, ...g }])),
};

const BonusLinks = ({ ids, title }) => {
  const navigate = useNavigate();
  return (
    <section className="mb-5">
      <h3 className="font-bold text-gray-900 text-base mb-2.5">{title}</h3>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        {ids.map((id, i) => (
          <button key={id} onClick={() => navigate(ITEMS[id].path)} className={`w-full min-h-[68px] flex items-center text-left px-4 py-3 ${i ? 'border-t border-gray-100' : ''}`}>
            <span className="text-2xl w-9 flex-shrink-0">{ITEMS[id].icon}</span>
            <span className="flex-1 ml-1.5"><span className="block text-[15px] font-semibold text-gray-900 leading-snug">{ITEMS[id].title}</span><span className="block text-[13px] text-gray-500 leading-snug">{ITEMS[id].tagline}</span></span>
            <ChevronRight size={18} className="text-gray-400 flex-shrink-0" />
          </button>
        ))}
      </div>
    </section>
  );
};

export default BonusLinks;
