import React, { useState } from 'react';
import { ChevronLeft, ArrowRight, RotateCcw, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuizTemplate = ({ update }) => {
  const navigate = useNavigate();
  const { content } = update;
  const [current, setCurrent] = useState(-1);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  const startQuiz = () => setCurrent(0);

  const selectAnswer = (points) => {
    const next = [...answers, points];
    setAnswers(next);
    if (current + 1 < content.questions.length) {
      setCurrent(current + 1);
    } else {
      const total = next.reduce((s, v) => s + v, 0);
      const r = content.results.find(r => total <= r.max) || content.results[content.results.length - 1];
      setResult({ ...r, score: total });
    }
  };

  const reset = () => { setCurrent(-1); setAnswers([]); setResult(null); };

  if (result) {
    return (
      <div className="p-5 pb-24">
        <button onClick={() => navigate('/features')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
          <ChevronLeft size={18} /> Back
        </button>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
          <div className="w-16 h-16 bg-[#F0ECF9] rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-black text-[#6B3FA0]">{result.score}</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">{result.t}</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-5">{result.d}</p>
          <div className="text-left space-y-2">
            {result.tips.map((tip, i) => (
              <div key={i} className="flex items-start space-x-2.5">
                <CheckCircle2 size={16} className="text-[#6B3FA0] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
          <button onClick={reset} className="mt-6 flex items-center justify-center space-x-2 mx-auto text-sm font-semibold text-[#6B3FA0]">
            <RotateCcw size={14} /> <span>Take Again</span>
          </button>
        </div>
      </div>
    );
  }

  if (current === -1) {
    return (
      <div className="p-5 pb-24">
        <button onClick={() => navigate('/features')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
          <ChevronLeft size={18} /> Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{update.title}</h1>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">{content.intro}</p>
        <button onClick={startQuiz} className="w-full bg-[#6B3FA0] text-white font-semibold py-4 rounded-xl flex items-center justify-center space-x-2">
          <span>Start Quiz</span> <ArrowRight size={16} />
        </button>
        <p className="text-xs text-gray-400 text-center mt-3">{content.questions.length} questions · 2 minutes</p>
      </div>
    );
  }

  const q = content.questions[current];
  return (
    <div className="p-5 pb-24">
      <button onClick={() => navigate('/features')} className="flex items-center text-sm text-gray-500 mb-4 hover:text-gray-700">
        <ChevronLeft size={18} /> Back
      </button>
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold text-[#6B3FA0]">Question {current + 1}/{content.questions.length}</span>
        <div className="flex-1 ml-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-[#6B3FA0] rounded-full transition-all" style={{ width: `${((current + 1) / content.questions.length) * 100}%` }} />
        </div>
      </div>
      <h2 className="text-lg font-bold text-gray-900 mb-5">{q.q}</h2>
      <div className="space-y-2.5">
        {q.a.map((opt, i) => (
          <button key={i} onClick={() => selectAnswer(q.p[i])} className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-[#6B3FA0] hover:bg-[#F0ECF9] transition-all">
            <p className="text-sm font-medium text-gray-800">{opt}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizTemplate;
