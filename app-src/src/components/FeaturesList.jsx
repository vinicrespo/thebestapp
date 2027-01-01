import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ArrowRight, Target, ClipboardCheck, Trophy, Camera, UtensilsCrossed, Droplets, Sparkles, Ruler, Apple, Wind, Scale, Clock, AlertCircle, Heart, Zap, Flower2, Utensils, Brain, Footprints, Stethoscope, Sun, Leaf, Calculator, Ban, Smile, Cookie, Flame, Shield, Moon, Layers, TrendingUp, ShoppingBag, Droplet, Hand, Wheat, Gift, Clipboard, Star, BarChart, Wine, Pill } from 'lucide-react';
import { getUpdatesByMonth, getReleasedUpdates, EXISTING_FEATURES } from '../data/updateSchedule';

const ICONS = { Droplets, Sparkles, Ruler, Apple, Wind, Scale, Clock, AlertCircle, Heart, Zap, Flower2, Utensils, Brain, Footprints, Stethoscope, Sun, Leaf, Calculator, Ban, Smile, Cookie, Flame, Shield, Moon, Layers, TrendingUp, ShoppingBag, Droplet, Hand, Wheat, Gift, Clipboard, Star, BarChart, Wine, Pill, Target, ClipboardCheck, Trophy, Camera, UtensilsCrossed };
const EXISTING_ICONS = { UtensilsCrossed, Camera, Trophy, Target, ClipboardCheck };

const FeaturesList = () => {
  const navigate = useNavigate();
  const monthGroups = getUpdatesByMonth();
  const released = getReleasedUpdates();

  const latestId = released.length > 0 ? released[released.length - 1].id : null;

  return (
    <div className="p-5 pb-24">
      <button onClick={() => navigate('/')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
        <ChevronLeft size={18} /> Back
      </button>

      <div className="mb-5">
        <h1 className="text-2xl font-bold text-gray-900">Tools & Extras</h1>
        <p className="text-gray-500 text-sm mt-1">{released.length + EXISTING_FEATURES.length} features available</p>
      </div>

      {/* Core Features */}
      <div className="mb-5">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5 px-1">Core Features</h2>
        <div className="space-y-2">
          {EXISTING_FEATURES.map(item => {
            const Icon = EXISTING_ICONS[item.icon] || Target;
            return (
              <button key={item.id} onClick={() => navigate(item.path)} className={`w-full flex items-center p-3.5 rounded-2xl border transition-all hover:shadow-sm ${item.bg} ${item.border}`}>
                <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className={item.iconColor} />
                </div>
                <div className="flex-1 text-left ml-3 min-w-0">
                  <p className="text-sm font-bold text-gray-900 leading-snug">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-snug">{item.desc}</p>
                </div>
                <ArrowRight size={16} className="text-gray-300 flex-shrink-0 ml-2" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Monthly Updates */}
      {monthGroups.map((group, gi) => (
        <div key={gi} className="mb-5">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2.5 px-1">{group.label}</h2>
          <div className="space-y-2">
            {group.items.map(item => {
              const Icon = ICONS[item.icon] || Star;
              const isNew = item.id === latestId;
              return (
                <button key={item.id} onClick={() => navigate(`/update/${item.id}`)} className={`w-full flex items-center p-3.5 rounded-2xl border transition-all hover:shadow-sm ${item.bg} ${item.border}`}>
                  <div className="w-10 h-10 rounded-xl bg-white/70 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className={item.iconColor} />
                  </div>
                  <div className="flex-1 text-left ml-3 min-w-0">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-bold text-gray-900 leading-snug">{item.title}</p>
                      {isNew && <span className="text-[10px] font-bold uppercase tracking-widest bg-[#6B3FA0] text-white px-1.5 py-0.5 rounded-full flex-shrink-0">NEW</span>}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                  <ArrowRight size={16} className="text-gray-300 flex-shrink-0 ml-2" />
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeaturesList;
