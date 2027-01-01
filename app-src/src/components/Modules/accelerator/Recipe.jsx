import React from 'react';
import { convertRecipeUnits } from '../../../utils/storage';

const toGrams = (text) => text
  .replace(/(\d+(?:\.\d+)?)\s*lb\b/gi, (_, n) => `${Math.round(n * 45) * 10} g`)
  .replace(/(\d+(?:\.\d+)?)\s*oz\b/gi, (_, n) => `${Math.round(n * 2.8) * 10} g`);

const Recipe = ({ item, units, solid }) => {
  const convert = (text) => units !== 'metric' ? text : solid ? toGrams(text) : convertRecipeUnits(text, units);
  return (
    <div className="space-y-4">
      {item.tags && (
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map(t => <span key={t} className="text-xs font-semibold text-[#6B3FA0] bg-[#F0ECF9] px-2.5 py-1 rounded-full">{t}</span>)}
        </div>
      )}
      <div>
        <h4 className="text-sm font-bold text-gray-900 mb-2">Ingredients</h4>
        <ul className="space-y-1.5">
          {item.ingredients.map(i => (
            <li key={i} className="flex text-[15px] text-gray-700 leading-snug"><span className="text-[#D4874D] mr-2">•</span>{convert(i)}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-900 mb-2">How to make it</h4>
        <ol className="space-y-2.5">
          {item.steps.map((s, i) => (
            <li key={s} className="flex text-[15px] text-gray-700 leading-relaxed">
              <span className="w-6 h-6 rounded-full bg-[#F0ECF9] text-[#6B3FA0] text-xs font-bold flex items-center justify-center mr-2.5 mt-0.5 flex-shrink-0">{i + 1}</span>
              <span>{convert(s)}</span>
            </li>
          ))}
        </ol>
      </div>
      {(item.why || item.swap) && (
        <p className="text-sm text-gray-700 leading-relaxed bg-[#FEF0E4] rounded-xl p-3.5">
          <strong>{item.why ? 'Why it is here: ' : 'Swap: '}</strong>{item.why || convert(item.swap)}
        </p>
      )}
    </div>
  );
};

export default Recipe;
