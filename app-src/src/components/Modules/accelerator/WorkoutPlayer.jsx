import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, Pause, Play, SkipForward, SkipBack, Check } from 'lucide-react';

const format = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

const WorkoutPlayer = ({ workout, onFinish, onClose }) => {
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState(workout.steps[0].secs);
  const [running, setRunning] = useState(true);
  const endsAt = useRef(0);
  const audio = useRef(null);
  const finished = index >= workout.steps.length;
  const step = workout.steps[index];
  const next = workout.steps[index + 1];

  const beep = useCallback(() => {
    navigator.vibrate?.(200);
    try {
      audio.current ||= new (window.AudioContext || window.webkitAudioContext)();
      const osc = audio.current.createOscillator();
      const gain = audio.current.createGain();
      gain.gain.value = 0.12;
      osc.frequency.value = 740;
      osc.connect(gain).connect(audio.current.destination);
      osc.start();
      osc.stop(audio.current.currentTime + 0.18);
    } catch { /* sound is optional */ }
  }, []);

  const goTo = useCallback((i) => {
    setIndex(i);
    const secs = workout.steps[i]?.secs || 0;
    setLeft(secs);
    endsAt.current = Date.now() + secs * 1000;
  }, [workout]);

  useEffect(() => {
    if (!running || finished) return;
    endsAt.current = Date.now() + left * 1000;
    const timer = setInterval(() => {
      const remaining = Math.ceil((endsAt.current - Date.now()) / 1000);
      if (remaining <= 0) { beep(); goTo(index + 1); } else setLeft(remaining);
    }, 200);
    return () => clearInterval(timer);
    // `left` is only read when the timer (re)starts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, index, finished, beep, goTo]);

  useEffect(() => {
    let lock;
    navigator.wakeLock?.request('screen').then(l => { lock = l; }).catch(() => {});
    document.body.style.overflow = 'hidden';
    return () => {
      lock?.release().catch(() => {});
      audio.current?.close().catch(() => {});
      document.body.style.overflow = '';
    };
  }, []);

  const rest = step?.type === 'rest';

  return createPortal(
    <div className={`fixed inset-0 z-[120] max-w-md mx-auto flex flex-col text-white transition-colors duration-500 ${finished ? 'bg-[#6B3FA0]' : rest ? 'bg-[#35215A]' : 'bg-[#4A2580]'}`}>
      <div className="flex items-center justify-between px-5 pt-[calc(1rem+env(safe-area-inset-top))]">
        <p className="text-sm font-semibold text-white/80">{workout.title}</p>
        <button onClick={onClose} aria-label="Close workout" className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center"><X size={22} /></button>
      </div>
      <div className="flex space-x-1 px-5 mt-3">
        {workout.steps.map((s, i) => <div key={i} className={`h-1 flex-1 rounded-full ${i < index ? 'bg-[#F5B27A]' : i === index ? 'bg-white' : 'bg-white/20'}`} />)}
      </div>

      {finished ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
          <div className="w-20 h-20 rounded-full bg-white/15 flex items-center justify-center mb-5"><Check size={40} strokeWidth={3} /></div>
          <h2 className="text-2xl font-bold mb-2">You did it!</h2>
          <p className="text-base text-white/80 mb-8">{workout.mins} minutes of {workout.title}. Have some water and protein in the next hour.</p>
          <button onClick={onFinish} className="w-full min-h-[56px] rounded-2xl bg-white text-[#6B3FA0] font-bold text-base">Save workout</button>
        </div>
      ) : (
        <>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <p className="text-sm font-semibold text-[#F5B27A] h-5">{step.round || (rest ? 'Recover' : '')}</p>
            <h2 className="text-[28px] leading-tight font-bold mt-1">{step.name}</h2>
            <p className="text-[88px] leading-none font-black tabular-nums my-6" role="timer">{format(left)}</p>
            <p className="text-base text-white/85 leading-relaxed max-w-xs">{step.cue}</p>
            <p className="text-sm text-white/60 mt-5 h-5">{next ? `Next: ${next.name}` : 'Last one'}</p>
          </div>
          <div className="flex items-center justify-center space-x-6 pb-[calc(2.5rem+env(safe-area-inset-bottom))]">
            <button onClick={() => goTo(Math.max(index - 1, 0))} aria-label="Previous" className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center"><SkipBack size={22} /></button>
            <button onClick={() => setRunning(r => !r)} aria-label={running ? 'Pause' : 'Resume'} className="w-20 h-20 rounded-full bg-white text-[#4A2580] flex items-center justify-center">{running ? <Pause size={32} /> : <Play size={32} className="ml-1" />}</button>
            <button onClick={() => goTo(index + 1)} aria-label="Skip" className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center"><SkipForward size={22} /></button>
          </div>
        </>
      )}
    </div>,
    document.body
  );
};

export default WorkoutPlayer;
