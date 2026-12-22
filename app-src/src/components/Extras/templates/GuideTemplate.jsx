import React from 'react';
import { ChevronLeft, Lightbulb, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GuideTemplate = ({ update }) => {
  const navigate = useNavigate();
  const { content } = update;

  return (
    <div className="p-5 pb-24">
      <button onClick={() => navigate('/features')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
        <ChevronLeft size={18} /> Back
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{update.title}</h1>
      <p className="text-sm text-gray-600 leading-relaxed mb-6">{content.intro}</p>

      <div className="space-y-4">
        {content.sections.map((section, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <h3 className="font-bold text-gray-900 text-sm mb-3">{section.t}</h3>
            <div className="space-y-2">
              {section.items.map((item, j) => (
                <div key={j} className="flex items-start space-x-2.5">
                  <CheckCircle2 size={16} className="text-[#6B3FA0] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {content.tip && (
        <div className="mt-5 bg-gradient-to-r from-[#FEF0E4] to-[#F0ECF9] rounded-2xl p-4 border border-[#D4874D]/20">
          <div className="flex items-start space-x-2.5">
            <Lightbulb size={16} className="text-[#D4874D] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700 leading-relaxed font-medium">{content.tip}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuideTemplate;
