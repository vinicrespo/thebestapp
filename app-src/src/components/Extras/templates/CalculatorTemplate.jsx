import React, { useState } from 'react';
import { ChevronLeft, Calculator, Lightbulb } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const formulas = {
  water: (vals) => {
    const w = Number(vals.weight) || 0;
    const mult = { 'Sedentary': 0.5, 'Light exercise': 0.6, 'Moderate exercise': 0.7, 'Very active': 0.8 };
    const oz = w * (mult[vals.activity] || 0.5);
    return { value: `${Math.round(oz)} oz (${(oz / 33.8).toFixed(1)}L)`, detail: `Based on ${w} lbs, ${vals.activity || 'sedentary'} lifestyle` };
  },
  bmi: (vals) => {
    const w = Number(vals.weight) || 0;
    const h = (Number(vals.height_ft) || 0) * 12 + (Number(vals.height_in) || 0);
    if (!w || !h) return { value: '—', detail: 'Enter weight and height' };
    const bmi = ((w / (h * h)) * 703).toFixed(1);
    let cat = 'Normal';
    if (bmi < 18.5) cat = 'Underweight';
    else if (bmi >= 25 && bmi < 30) cat = 'Overweight';
    else if (bmi >= 30) cat = 'Obese';
    return { value: bmi, detail: `Category: ${cat}` };
  },
  macros: (vals) => {
    const w = Number(vals.weight) || 150;
    const actMult = { 'Sedentary': 12, 'Light exercise': 13, 'Moderate': 14, 'Very active': 16 };
    const goalAdj = { 'Lose weight': -300, 'Maintain weight': 0, 'Build muscle': 300 };
    const cal = w * (actMult[vals.activity] || 13) + (goalAdj[vals.goal] || 0);
    const goalRatios = {
      'Lose weight': { p: 0.35, c: 0.35, f: 0.30 },
      'Maintain weight': { p: 0.30, c: 0.40, f: 0.30 },
      'Build muscle': { p: 0.35, c: 0.40, f: 0.25 },
    };
    const r = goalRatios[vals.goal] || goalRatios['Lose weight'];
    return {
      value: `${Math.round(cal)} cal/day`,
      detail: `Protein: ${Math.round((cal * r.p) / 4)}g · Carbs: ${Math.round((cal * r.c) / 4)}g · Fat: ${Math.round((cal * r.f) / 9)}g`,
    };
  },
  tdee: (vals) => {
    const w = Number(vals.weight) || 0;
    const h = (Number(vals.height_ft) || 0) * 12 + (Number(vals.height_in) || 0);
    const age = Number(vals.age) || 30;
    if (!w || !h) return { value: '—', detail: 'Enter all fields' };
    const bmr = 10 * (w / 2.205) + 6.25 * (h * 2.54) - 5 * age - 161;
    const mult = { 'Sedentary': 1.2, 'Light exercise': 1.375, 'Moderate': 1.55, 'Very active': 1.725, 'Extremely active': 1.9 };
    const tdee = Math.round(bmr * (mult[vals.activity] || 1.2));
    return { value: `${tdee} cal/day`, detail: `BMR: ${Math.round(bmr)} · For weight loss: ${tdee - 400} cal/day` };
  },
  bodyfat: (vals) => {
    const waist = Number(vals.waist) || 0;
    const hips = Number(vals.hips) || 0;
    const neck = Number(vals.neck) || 0;
    const height = Number(vals.height_in) || 0;
    if (!waist || !hips || !neck || !height) return { value: '—', detail: 'Enter all measurements' };
    const bf = 495 / (1.29579 - 0.35004 * Math.log10(waist + hips - neck) + 0.22100 * Math.log10(height)) - 450;
    return { value: `${Math.max(5, Math.min(60, bf)).toFixed(1)}%`, detail: 'US Navy method (female formula)' };
  },
  whr: (vals) => {
    const waist = Number(vals.waist) || 0;
    const hips = Number(vals.hips) || 0;
    if (!waist || !hips) return { value: '—', detail: 'Enter waist and hip measurements' };
    const ratio = (waist / hips).toFixed(3);
    let risk = 'Low risk';
    if (ratio > 0.85) risk = 'High risk';
    else if (ratio > 0.80) risk = 'Moderate risk';
    return { value: ratio, detail: `Health risk: ${risk}` };
  },
};

const CalculatorTemplate = ({ update }) => {
  const navigate = useNavigate();
  const { content } = update;
  const [vals, setVals] = useState({});
  const [result, setResult] = useState(null);

  const calculate = () => {
    const fn = formulas[content.formula];
    if (fn) setResult(fn(vals));
  };

  return (
    <div className="p-5 pb-24">
      <button onClick={() => navigate('/features')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
        <ChevronLeft size={18} /> Back
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">{update.title}</h1>
      <p className="text-sm text-gray-600 leading-relaxed mb-5">{content.intro}</p>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-5">
        <div className="space-y-3">
          {content.inputs.map(inp => (
            <div key={inp.id}>
              <label className="text-xs font-medium text-gray-500 mb-1 block">{inp.label} {inp.unit && <span className="text-gray-400">({inp.unit})</span>}</label>
              {inp.select ? (
                <select value={vals[inp.id] || ''} onChange={e => setVals(prev => ({ ...prev, [inp.id]: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:border-[#6B3FA0] outline-none bg-white">
                  <option value="">Select...</option>
                  {inp.select.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              ) : (
                <input type="number" placeholder={inp.ph} value={vals[inp.id] || ''} onChange={e => setVals(prev => ({ ...prev, [inp.id]: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:border-[#6B3FA0] focus:ring-1 focus:ring-[#6B3FA0] outline-none" />
              )}
            </div>
          ))}
        </div>
        <button onClick={calculate} className="w-full mt-4 bg-[#6B3FA0] text-white font-semibold py-3.5 rounded-xl flex items-center justify-center space-x-2">
          <Calculator size={16} /> <span>Calculate</span>
        </button>
      </div>

      {result && (
        <div className="bg-gradient-to-r from-[#F0ECF9] to-[#FEF0E4] rounded-2xl p-5 mb-5 text-center">
          <p className="text-xs font-bold text-[#6B3FA0] mb-1 uppercase">{content.resultLabel}</p>
          <p className="text-3xl font-black text-gray-900 mb-1">{result.value}</p>
          <p className="text-xs text-gray-500">{result.detail}</p>
        </div>
      )}

      {content.tips && content.tips.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <h3 className="font-bold text-gray-900 text-sm mb-3">Understanding Your Result</h3>
          <div className="space-y-2">
            {content.tips.map((tip, i) => (
              <div key={i} className="flex items-start space-x-2.5">
                <Lightbulb size={14} className="text-[#D4874D] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-600">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalculatorTemplate;
