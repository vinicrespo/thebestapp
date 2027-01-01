import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const Sheet = ({ title, subtitle, onClose, children }) => {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, []);

  return createPortal(
    <div className="fixed inset-0 z-[110] bg-black/50 flex items-end justify-center animate-fade-in" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={e => e.stopPropagation()} className="bg-white w-full max-w-md rounded-t-3xl max-h-[88dvh] flex flex-col animate-slide-up">
        <div className="flex items-start justify-between px-5 pt-5 pb-3 border-b border-gray-100">
          <div className="min-w-0 pr-3">
            <h2 className="text-lg font-bold text-gray-900 leading-snug">{title}</h2>
            {subtitle && <p className="text-[13px] text-gray-500 mt-0.5">{subtitle}</p>}
          </div>
          <button onClick={onClose} aria-label="Close" className="w-11 h-11 -mt-2 -mr-2 rounded-full flex items-center justify-center text-gray-400 flex-shrink-0">
            <X size={22} />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-5 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">{children}</div>
      </div>
    </div>,
    document.body
  );
};

export default Sheet;
