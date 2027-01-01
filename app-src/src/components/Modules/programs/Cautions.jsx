import React from 'react';
import { getCautions } from '../../../utils/cautions';

const Cautions = ({ text }) => {
  const items = getCautions(text);
  if (!items.length) return null;
  return (
    <div className="mt-3 bg-[#FEF0E4] rounded-xl p-3 space-y-1.5 text-left">
      {items.map(c => <p key={c} className="text-[13px] text-[#7A431C] leading-relaxed">⚠️ {c}</p>)}
    </div>
  );
};

export default Cautions;
