import React from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { getUnits } from '../../../utils/storage';
import { GUIDES } from '../../../data/programs';
import Recipe from '../accelerator/Recipe';

const Guide = () => {
  const navigate = useNavigate();
  const guide = GUIDES[useParams().id];
  if (!guide) return <Navigate to="/" replace />;

  return (
    <div className="p-5 pb-28">
      <button onClick={() => navigate(-1)} className="flex items-center min-h-[44px] text-sm text-gray-500"><ChevronLeft size={18} /> Back</button>
      <div className="text-4xl mt-1">{guide.icon}</div>
      <h1 className="text-2xl font-bold text-gray-900 mt-2">{guide.title}</h1>
      <p className="text-[15px] text-gray-600 mt-1 mb-5">{guide.tagline}</p>

      {guide.recipe && <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 mb-4"><Recipe item={guide.recipe} units={getUnits()} /></section>}

      {guide.sections.map(s => (
        <section key={s.title} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 mb-4">
          <h2 className="text-base font-bold text-gray-900">{s.title}</h2>
          {s.intro && <p className="text-sm text-gray-600 mt-1">{s.intro}</p>}
          <ul className="space-y-2.5 mt-3">
            {s.steps.map(step => <li key={step} className="flex text-[15px] text-gray-700 leading-relaxed"><span className="text-[#D4874D] mr-2">•</span>{step}</li>)}
          </ul>
        </section>
      ))}

      <p className="text-sm text-gray-700 leading-relaxed bg-[#FEF0E4] rounded-2xl p-4"><strong>Good to know: </strong>{guide.note}</p>
    </div>
  );
};

export default Guide;
