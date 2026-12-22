import React, { useMemo } from 'react';
import { ChevronLeft, Trophy, Calendar, Flame, Star, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getReleasedUpdates } from '../../../data/updateSchedule';

const YearReviewTemplate = ({ update }) => {
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const released = getReleasedUpdates();
    const progress = JSON.parse(localStorage.getItem('alkalean_progress') || '{}');
    const photos = JSON.parse(localStorage.getItem('alkalean_photos') || '[]');
    const energy = JSON.parse(localStorage.getItem('alkalean_energy_tracker') || '[]');
    const mood = JSON.parse(localStorage.getItem('alkalean_mood_tracker') || '[]');
    const measurements = JSON.parse(localStorage.getItem('alkalean_body_measurements') || '[]');
    const habits = JSON.parse(localStorage.getItem('alkalean_habits') || '{}');

    let challengeDays = 0;
    released.filter(u => u.type === 'challenge').forEach(u => {
      try { const c = JSON.parse(localStorage.getItem(`alkalean_challenge_${u.id}`) || '[]'); challengeDays += c.length; } catch {}
    });

    const daysTracked = Object.keys(progress).filter(k => k.startsWith('day_')).length;

    return {
      featuresUnlocked: released.length,
      daysTracked,
      photos: photos.length,
      energyLogs: energy.length,
      moodLogs: mood.length,
      measurements: measurements.length,
      challengeDays,
    };
  }, []);

  const cards = [
    { icon: Star, color: 'text-amber-500', bg: 'bg-amber-50', label: 'Features Unlocked', value: stats.featuresUnlocked },
    { icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-50', label: 'Days Tracked', value: stats.daysTracked },
    { icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50', label: 'Challenge Days', value: stats.challengeDays },
    { icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50', label: 'Photos Taken', value: stats.photos },
    { icon: Trophy, color: 'text-violet-500', bg: 'bg-violet-50', label: 'Energy Logs', value: stats.energyLogs },
    { icon: Star, color: 'text-pink-500', bg: 'bg-pink-50', label: 'Mood Logs', value: stats.moodLogs },
  ];

  return (
    <div className="p-5 pb-24">
      <button onClick={() => navigate('/features')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
        <ChevronLeft size={18} /> Back
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{update.title}</h1>
      <p className="text-sm text-gray-600 leading-relaxed mb-5">{update.content.intro}</p>

      <div className="bg-gradient-to-br from-[#6B3FA0] to-[#D4874D] rounded-2xl p-5 mb-5 text-center text-white">
        <Trophy size={40} className="mx-auto mb-3 opacity-80" />
        <h2 className="text-xl font-black mb-1">Your 2027 Journey</h2>
        <p className="text-sm opacity-80">Here's everything you've accomplished this year</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        {cards.map((c, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
            <div className={`w-10 h-10 ${c.bg} rounded-full flex items-center justify-center mx-auto mb-2`}>
              <c.icon size={18} className={c.color} />
            </div>
            <p className="text-2xl font-black text-gray-900">{c.value}</p>
            <p className="text-xs text-gray-500">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-[#FEF0E4] to-[#F0ECF9] rounded-2xl p-5 text-center">
        <p className="text-sm font-medium text-gray-700">You showed up for yourself this year. No matter the numbers, consistency is the real win. Keep going — 2028 is yours.</p>
      </div>
    </div>
  );
};

export default YearReviewTemplate;
