import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check, Settings2, Play, BookOpen, Lock } from 'lucide-react';
import { getProfile, getUnits, localDate } from '../../../utils/storage';
import { loadAccelerator, saveAccelerator, getCurrentDay, leverCount, getStats } from '../../../utils/acceleratorStore';
import { TOTAL_DAYS, PHASES, LEVERS, LESSONS, PLANTS, PLANT_GOAL, QUICK_FIXES, SHOTS, MEALS, getDayPlan, getPhase, getLessonIndex, getWaterTarget } from '../../../data/accelerator';
import Confetti from '../../Confetti';
import Sheet from './Sheet';
import Recipe from './Recipe';
import Setup from './Setup';
import WorkoutPlayer from './WorkoutPlayer';
import ProgressTab from './ProgressTab';
import BonusLinks from '../programs/BonusLinks';

const TABS = [['today', 'Today'], ['plan', 'Plan'], ['library', 'Library'], ['progress', 'Progress']];
const DEFAULT_SETUP = { goal: 'bloat', level: 'gentle', breakfast: 8, careful: false };

const weekStart = () => {
  const d = new Date();
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return localDate(d);
};

const Steps = ({ items }) => (
  <ol className="space-y-2.5">
    {items.map((s, i) => (
      <li key={s} className="flex text-[15px] text-gray-700 leading-relaxed">
        <span className="w-6 h-6 rounded-full bg-[#F0ECF9] text-[#6B3FA0] text-xs font-bold flex items-center justify-center mr-2.5 mt-0.5 flex-shrink-0">{i + 1}</span>{s}
      </li>
    ))}
  </ol>
);

const Accelerator = () => {
  const navigate = useNavigate();
  const [state, setState] = useState(loadAccelerator);
  const [tab, setTab] = useState('today');
  const [day, setDay] = useState(() => getCurrentDay(state));
  const [sheet, setSheet] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [library, setLibrary] = useState('meals');
  const [profile] = useState(getProfile);
  const units = getUnits();

  useEffect(() => { saveAccelerator(state); }, [state]);

  // Accepts a patch or a function of the latest state, so quick taps never overwrite each other.
  const update = (patch) => setState(prev => ({ ...prev, ...(typeof patch === 'function' ? patch(prev) : patch) }));

  const setup = state.setup || DEFAULT_SETUP;
  const currentDay = getCurrentDay(state);
  const entry = state.days[day] || { levers: {} };
  const score = leverCount(entry);
  const plan = getDayPlan(day, setup);
  const water = getWaterTarget(profile, units, setup.careful);
  const lessonIndex = getLessonIndex(day);
  const daysDone = getStats(state).daysDone;

  const week = weekStart();
  const plants = state.plants?.[week] || [];
  const togglePlant = (p) => update(prev => {
    const list = prev.plants?.[week] || [];
    return { plants: { ...prev.plants, [week]: list.includes(p) ? list.filter(x => x !== p) : [...list, p] } };
  });

  const saveDay = (patch) => update(prev => {
    const current = prev.days[day] || { levers: {} };
    return { days: { ...prev.days, [day]: { ...current, ...(typeof patch === 'function' ? patch(current) : patch) } } };
  });
  const setLever = (id, value) => saveDay(current => ({ levers: { ...current.levers, [id]: value } }));
  const closeWith = (id) => { setLever(id, true); setSheet(null); };

  const toggleDay = () => {
    if (entry.done) { saveDay({ done: false, date: null }); return; }
    saveDay({ done: true, date: localDate() });
    setConfetti(true);
  };

  const openLesson = (i) => {
    setSheet({ type: 'lesson', index: i });
  };

  const DETAILS = {
    shot: plan.shot.title,
    meal: plan.meal.title,
    fiber: plan.gutFood.title,
    water: `${water.label} (${water.glasses} glasses)`,
    move: `${plan.workout.title}, ${plan.workout.mins} min`,
    window: `Close the kitchen at ${plan.window.close}`,
    sleep: plan.evening.title,
  };

  if (!state.setup) {
    return (
      <div className="p-5 pb-28">
        <button onClick={() => navigate('/')} className="flex items-center min-h-[44px] text-sm text-gray-500 mb-1"><ChevronLeft size={18} /> Back</button>
        <h1 className="text-2xl font-bold text-gray-900">7X Accelerator</h1>
        <p className="text-[15px] text-gray-600 leading-relaxed mt-1.5 mb-6">Seven small actions a day for 60 days. Answer four quick questions and we will build your plan.</p>
        <Setup onSave={(s) => { update({ setup: s }); window.scrollTo(0, 0); }} />
      </div>
    );
  }

  const doneLabel = entry.done ? `Day ${day} complete` : `Complete Day ${day}`;

  const renderSheet = () => {
    if (!sheet) return null;
    const close = () => setSheet(null);
    const doneButton = (id, label = 'Mark as done') => (
      <button onClick={() => closeWith(id)} className="w-full min-h-[52px] mt-5 rounded-2xl bg-[#6B3FA0] text-white font-bold">{entry.levers[id] ? 'Done ✓' : label}</button>
    );
    switch (sheet.type) {
      case 'shot': return <Sheet title={plan.shot.title} subtitle={`Accelerator Shot, ${plan.shot.time}`} onClose={close}><Recipe item={plan.shot} units={units} /><p className="text-[13px] text-gray-500 mt-4 leading-relaxed">Also on the 30-Day Protocol? Have that shot in the morning and this one mid-morning or with lunch.</p>{doneButton('shot')}</Sheet>;
      case 'meal': return <Sheet title={plan.meal.title} subtitle={`${plan.meal.slot}, ${plan.meal.time}`} onClose={close}><Recipe item={plan.meal} units={units} solid /><p className="text-[13px] text-gray-500 mt-4 leading-relaxed">Not in the mood for this one? Any meal that starts with a palm of protein counts.</p>{doneButton('meal')}</Sheet>;
      case 'fiber': return <Sheet title={plan.gutFood.title} subtitle="Gut Food of the Day" onClose={close}><p className="text-[15px] text-gray-700 leading-relaxed">{plan.gutFood.how}</p>{doneButton('fiber')}</Sheet>;
      case 'water': return <Sheet title={`${water.label} today`} subtitle="Hydration Target" onClose={close}><p className="text-[15px] text-gray-700 leading-relaxed">That is about {water.glasses} glasses, based on your weight. Have one when you wake up, one before each meal, and sip the rest. Tea and sparkling water count.</p><p className="text-sm text-gray-600 leading-relaxed mt-3">If your doctor asked you to limit fluids, follow that instead.</p>{doneButton('water')}</Sheet>;
      case 'move': return (
        <Sheet title={plan.workout.title} subtitle={`${plan.workout.mins} min, ${plan.workout.area}`} onClose={close}>
          <ul className="space-y-2">{plan.workout.moves.map(m => <li key={m} className="flex text-[15px] text-gray-700"><span className="text-[#D4874D] mr-2">•</span>{m}</li>)}</ul>
          <p className="text-[13px] text-gray-500 mt-4 leading-relaxed">You need a chair and some floor space. Stop if you feel pain, dizziness or chest discomfort.</p>
          <button onClick={() => { setSheet(null); setPlaying(true); }} className="w-full min-h-[56px] mt-5 rounded-2xl bg-[#6B3FA0] text-white font-bold flex items-center justify-center space-x-2"><Play size={20} /><span>Start guided workout</span></button>
          <button onClick={() => closeWith('move')} className="w-full min-h-[48px] mt-1 text-sm font-semibold text-gray-500">I moved another way today</button>
        </Sheet>
      );
      case 'window': return <Sheet title={`${plan.window.hours}-hour break`} subtitle="Overnight Kitchen Break" onClose={close}><p className="text-[15px] text-gray-700 leading-relaxed">Finish eating by <strong>{plan.window.close}</strong> and have breakfast around <strong>{plan.window.open}</strong>. Water and plain herbal tea are fine in between.</p><p className="text-sm text-gray-600 leading-relaxed mt-3">Skip this one if you have diabetes, take blood sugar medication, or have had an eating disorder. Eat if you feel shaky or unwell.</p>{doneButton('window')}</Sheet>;
      case 'sleep': return <Sheet title={plan.evening.title} subtitle="Evening Wind-Down" onClose={close}><Steps items={plan.evening.steps} />{doneButton('sleep')}</Sheet>;
      case 'fix': return <Sheet title={sheet.fix.label} subtitle={`About ${sheet.fix.mins} min`} onClose={close}><Steps items={sheet.fix.steps} /><p className="text-sm text-gray-700 leading-relaxed bg-[#FEF0E4] rounded-xl p-3.5 mt-4">{sheet.fix.note}</p></Sheet>;
      case 'recipe': return <Sheet title={sheet.item.title} subtitle={[sheet.item.slot, sheet.item.time].filter(Boolean).join(', ')} onClose={close}><Recipe item={sheet.item} units={units} solid={!!sheet.item.slot} /></Sheet>;
      case 'lesson': {
        const lesson = LESSONS[sheet.index];
        return (
          <Sheet title={lesson.title} subtitle={`Lesson ${sheet.index + 1}, ${lesson.mins} min read`} onClose={close}>
            <div className="space-y-3">{lesson.body.map(p => <p key={p} className="text-[15px] text-gray-700 leading-relaxed">{p}</p>)}</div>
            <p className="text-sm text-gray-800 leading-relaxed bg-[#F0ECF9] rounded-xl p-3.5 mt-4"><strong>This week: </strong>{lesson.action}</p>
            <button onClick={() => { if (!state.lessons.includes(sheet.index)) update({ lessons: [...state.lessons, sheet.index] }); close(); }} className="w-full min-h-[52px] mt-5 rounded-2xl bg-[#6B3FA0] text-white font-bold">Got it</button>
          </Sheet>
        );
      }
      case 'plants': return (
        <Sheet title={`${plants.length} of ${PLANT_GOAL} plants`} subtitle="This week" onClose={close}>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">Tap everything you have eaten since Monday. Each plant counts once a week.</p>
          {PLANTS.map(g => (
            <div key={g.group} className="mb-5">
              <h4 className="text-sm font-bold text-gray-900 mb-2">{g.group}</h4>
              <div className="flex flex-wrap gap-2">
                {g.items.map(p => <button key={p} aria-pressed={plants.includes(p)} onClick={() => togglePlant(p)} className={`min-h-[44px] px-4 rounded-full text-sm font-semibold border ${plants.includes(p) ? 'bg-[#6B3FA0] border-[#6B3FA0] text-white' : 'bg-white border-gray-200 text-gray-700'}`}>{p}</button>)}
              </div>
            </div>
          ))}
        </Sheet>
      );
      case 'setup': return <Sheet title="Your plan settings" onClose={close}><Setup initial={state.setup} onCancel={close} onSave={(s) => { update({ setup: s }); close(); }} /></Sheet>;
      default: return null;
    }
  };

  return (
    <div className="pb-28">
      <Confetti show={confetti} onComplete={() => setConfetti(false)} />

      <div className="px-5 pt-3">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center min-h-[44px] text-sm text-gray-500"><ChevronLeft size={18} /> Back</button>
          <button onClick={() => setSheet({ type: 'setup' })} aria-label="Plan settings" className="w-11 h-11 -mr-2 flex items-center justify-center text-gray-500"><Settings2 size={20} /></button>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">7X Accelerator</h1>
        <p className="text-sm text-gray-500 mb-3">7 daily actions, 60 days</p>
      </div>

      <div className="sticky top-[env(safe-area-inset-top)] z-30 bg-[#F9F7FC]/95 backdrop-blur-sm px-5 py-2">
        <div role="tablist" className="flex bg-[#ECE6F6] rounded-2xl p-1">
          {TABS.map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => { setTab(id); window.scrollTo(0, 0); }} className={`flex-1 min-h-[44px] rounded-xl text-[13px] font-bold transition-colors ${tab === id ? 'bg-white text-[#6B3FA0] shadow-sm' : 'text-gray-600'}`}>{label}</button>
          ))}
        </div>
      </div>

      {tab === 'today' && (
        <div className="px-5 pt-2">
          <div className="bg-[#4A2580] rounded-3xl p-5 mb-4 text-white">
            <div className="flex items-center">
              <div className="relative w-[84px] h-[84px] flex-shrink-0">
                <svg viewBox="0 0 84 84" className="w-full h-full -rotate-90" aria-hidden="true">
                  <circle cx="42" cy="42" r="36" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
                  <circle cx="42" cy="42" r="36" fill="none" stroke="#F5B27A" strokeWidth="8" strokeLinecap="round" strokeDasharray={226.2} strokeDashoffset={226.2 * (1 - score / 7)} opacity={score ? 1 : 0} className="transition-all duration-500" />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xl font-black">{score}/7</span>
              </div>
              <div className="ml-4 flex-1 min-w-0">
                <p className="text-[13px] text-white/75">{plan.phase.icon} {plan.phase.name}, days {plan.phase.start}-{plan.phase.end}</p>
                <div className="flex items-center justify-between -ml-2">
                  <button onClick={() => setDay(d => d - 1)} disabled={day <= 1} aria-label="Previous day" className="w-11 h-11 flex items-center justify-center disabled:opacity-25"><ChevronLeft size={22} /></button>
                  <span className="text-2xl font-black">Day {day}</span>
                  <button onClick={() => setDay(d => d + 1)} disabled={day >= TOTAL_DAYS} aria-label="Next day" className="w-11 h-11 flex items-center justify-center disabled:opacity-25"><ChevronRight size={22} /></button>
                </div>
              </div>
            </div>
            {day !== currentDay && <button onClick={() => setDay(currentDay)} className="w-full min-h-[44px] mt-2 rounded-xl bg-white/10 text-sm font-semibold">Back to today, Day {currentDay}</button>}
            <p className="text-sm text-white/90 leading-relaxed mt-3 pt-3 border-t border-white/15">{plan.focus}</p>
          </div>

          {!state.lessons.includes(lessonIndex) && (
            <button onClick={() => openLesson(lessonIndex)} className="w-full min-h-[60px] bg-[#FEF0E4] rounded-2xl px-4 py-3 mb-4 flex items-center text-left">
              <BookOpen size={20} className="text-[#B5682F] flex-shrink-0" />
              <span className="flex-1 ml-3"><span className="block text-[13px] text-[#8A4E22]">This week's lesson</span><span className="block text-[15px] font-bold text-gray-900">{LESSONS[lessonIndex].title}</span></span>
              <ChevronRight size={18} className="text-[#B5682F]" />
            </button>
          )}

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm mb-4 overflow-hidden">
            {LEVERS.map((l, i) => {
              const checked = !!entry.levers[l.id];
              return (
                <div key={l.id} className={`flex items-center ${i ? 'border-t border-gray-100' : ''}`}>
                  <button onClick={() => setSheet({ type: l.id })} className="flex-1 min-w-0 min-h-[68px] flex items-center text-left pl-4 py-2.5">
                    <span className="text-2xl w-9 flex-shrink-0">{l.icon}</span>
                    <span className="min-w-0 ml-1.5">
                      <span className="block text-[13px] text-gray-500">{l.label}</span>
                      <span className={`block text-[15px] font-semibold leading-snug ${checked ? 'text-gray-500' : 'text-gray-900'}`}>{DETAILS[l.id]}</span>
                    </span>
                  </button>
                  <button onClick={() => setLever(l.id, !checked)} aria-pressed={checked} aria-label={`Mark ${l.label} as done`} className="w-16 min-h-[68px] flex items-center justify-center flex-shrink-0">
                    <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${checked ? 'bg-[#6B3FA0] border-[#6B3FA0]' : 'border-gray-300'}`}>{checked && <Check size={17} strokeWidth={3} className="text-white" />}</span>
                  </button>
                </div>
              );
            })}
          </div>

          <button onClick={toggleDay} className={`w-full min-h-[56px] rounded-2xl font-bold text-base mb-2 flex items-center justify-center space-x-2 ${entry.done ? 'bg-[#F0ECF9] text-[#6B3FA0]' : 'bg-[#6B3FA0] text-white'}`}>
            {entry.done && <Check size={20} strokeWidth={3} />}<span>{doneLabel}</span>
          </button>
          <p className="text-[13px] text-gray-500 text-center mb-6">{entry.done ? (day < TOTAL_DAYS ? `Day ${day + 1} starts tomorrow. Tap again to undo.` : 'You finished all 60 days.') : 'You do not need 7 out of 7 to complete the day.'}</p>

          <button onClick={() => setSheet({ type: 'plants' })} className="w-full bg-white rounded-3xl border border-gray-100 shadow-sm p-4 mb-6 text-left">
            <span className="flex items-center justify-between"><span className="text-[15px] font-bold text-gray-900">🌱 Plant Counter</span><span className="text-sm font-bold text-[#6B3FA0]">{plants.length}/{PLANT_GOAL}</span></span>
            <span className="block h-2.5 rounded-full bg-[#F0ECF9] mt-3 overflow-hidden"><span className="block h-full rounded-full bg-[#6B3FA0] transition-all" style={{ width: `${Math.min(100, plants.length / PLANT_GOAL * 100)}%` }} /></span>
            <span className="block text-[13px] text-gray-500 mt-2">{plants.length >= PLANT_GOAL ? 'You hit 30 this week. Your gut bacteria love variety.' : 'Good bacteria feed on variety. Aim for 30 different plants a week.'}</span>
          </button>

          <h2 className="text-base font-bold text-gray-900 mb-2.5">Need help right now?</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {QUICK_FIXES.map(f => (
              <button key={f.id} onClick={() => setSheet({ type: 'fix', fix: f })} className="min-h-[60px] bg-white border border-gray-100 shadow-sm rounded-2xl px-3 py-2.5 flex items-center text-left">
                <span className="text-xl mr-2">{f.icon}</span><span className="text-[13px] font-semibold text-gray-800 leading-snug">{f.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-6"><BonusLinks title="Your bonus" ids={['cellulite']} /></div>
        </div>
      )}

      {tab === 'plan' && (
        <div className="px-5 pt-2 space-y-4">
          <p className="text-sm text-gray-600">{daysDone} of {TOTAL_DAYS} days complete. Tap any day to open it.</p>
          {PHASES.map(p => {
            const active = getPhase(currentDay).id === p.id;
            return (
              <section key={p.id} className={`rounded-3xl p-4 bg-white border ${active ? 'border-[#6B3FA0]/40' : 'border-gray-100'} shadow-sm`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-gray-900">{p.icon} {p.name}</h2>
                  <span className="text-[13px] text-gray-500">Days {p.start}-{p.end}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mt-1">{p.desc}</p>
                <p className="text-sm text-[#6B3FA0] font-medium leading-relaxed mt-1 mb-3">{p.win}</p>
                <div className="grid grid-cols-7 gap-1.5">
                  {Array.from({ length: p.end - p.start + 1 }, (_, i) => p.start + i).map(d => {
                    const done = state.days[d]?.done;
                    return (
                      <button key={d} onClick={() => { setDay(d); setTab('today'); window.scrollTo(0, 0); }} aria-label={`Day ${d}${done ? ', complete' : ''}`} className={`aspect-square rounded-xl text-sm font-bold flex items-center justify-center ${done ? 'bg-[#6B3FA0] text-white' : d === currentDay ? 'bg-[#FEF0E4] text-[#B5682F] ring-2 ring-[#D4874D]' : 'bg-gray-50 text-gray-600'}`}>
                        {done ? <Check size={16} strokeWidth={3} /> : d}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {tab === 'library' && (
        <div className="px-5 pt-2">
          <div className="flex space-x-2 mb-4">
            {[['meals', `Meals (${MEALS.length})`], ['shots', `Shots (${SHOTS.length})`], ['lessons', `Lessons (${LESSONS.length})`]].map(([id, label]) => (
              <button key={id} aria-pressed={library === id} onClick={() => setLibrary(id)} className={`flex-1 min-h-[44px] rounded-full text-[13px] font-semibold border ${library === id ? 'bg-[#6B3FA0] border-[#6B3FA0] text-white' : 'bg-white border-gray-200 text-gray-700'}`}>{label}</button>
            ))}
          </div>
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            {library === 'lessons' ? LESSONS.map((l, i) => {
              const locked = i > getLessonIndex(currentDay);
              return (
                <button key={l.title} disabled={locked} onClick={() => openLesson(i)} className={`w-full min-h-[64px] flex items-center text-left px-4 py-3 ${i ? 'border-t border-gray-100' : ''}`}>
                  <span className="flex-1"><span className="block text-[13px] text-gray-500">{locked ? `Opens on day ${i * 7 + 1}` : `Week ${i + 1}`}</span><span className={`block text-[15px] font-semibold leading-snug ${locked ? 'text-gray-500' : 'text-gray-900'}`}>{l.title}</span></span>
                  {locked ? <Lock size={16} className="text-gray-400" /> : state.lessons.includes(i) ? <Check size={18} className="text-[#6B3FA0]" /> : <ChevronRight size={18} className="text-gray-400" />}
                </button>
              );
            }) : (library === 'meals' ? MEALS : SHOTS.filter(s => !setup.careful || s.gentle)).map((item, i) => (
              <button key={item.title} onClick={() => setSheet({ type: 'recipe', item })} className={`w-full min-h-[64px] flex items-center text-left px-4 py-3 ${i ? 'border-t border-gray-100' : ''}`}>
                <span className="flex-1"><span className="block text-[15px] font-semibold text-gray-900 leading-snug">{item.title}</span><span className="block text-[13px] text-gray-500">{[item.slot, item.time, item.tags?.[0]].filter(Boolean).join(' · ')}</span></span>
                <ChevronRight size={18} className="text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'progress' && <ProgressTab state={state} update={update} units={units} />}

      {renderSheet()}
      {playing && <WorkoutPlayer workout={plan.workout} onClose={() => setPlaying(false)} onFinish={() => { setLever('move', true); setPlaying(false); }} />}
    </div>
  );
};

export default Accelerator;
