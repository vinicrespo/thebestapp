import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UPDATES, releaseDate } from '../../data/updateSchedule';
import GuideTemplate from './templates/GuideTemplate';
import QuizTemplate from './templates/QuizTemplate';
import ChallengeTemplate from './templates/ChallengeTemplate';
import TrackerTemplate from './templates/TrackerTemplate';
import CalculatorTemplate from './templates/CalculatorTemplate';
import YearReviewTemplate from './templates/YearReviewTemplate';
import GoalSetterTemplate from './templates/GoalSetterTemplate';

const TEMPLATES = {
  guide: GuideTemplate,
  quiz: QuizTemplate,
  challenge: ChallengeTemplate,
  tracker: TrackerTemplate,
  calculator: CalculatorTemplate,
  special: null,
};

const SPECIAL = {
  'year-review': YearReviewTemplate,
  'goal-setter': GoalSetterTemplate,
};

const UpdatePage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const update = UPDATES.find(u => u.id === slug);

  if (!update) {
    return (
      <div className="p-5 text-center pt-20">
        <p className="text-gray-500 text-sm">Update not found.</p>
        <button onClick={() => navigate('/features')} className="mt-3 text-sm font-medium text-[#6B3FA0]">Back to Tools</button>
      </div>
    );
  }

  const now = new Date();
  now.setHours(23, 59, 59);
  if (releaseDate(update) > now) {
    return (
      <div className="p-5 text-center pt-20">
        <p className="text-gray-500 text-sm">Coming soon!</p>
        <p className="text-xs text-gray-500 mt-1">Available {releaseDate(update).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        <button onClick={() => navigate('/features')} className="mt-3 text-sm font-medium text-[#6B3FA0]">Back to Tools</button>
      </div>
    );
  }

  if (update.type === 'special') {
    const SpecialComp = SPECIAL[update.content.type];
    if (SpecialComp) return <SpecialComp update={update} />;
  }

  const Template = TEMPLATES[update.type];
  if (!Template) {
    return (
      <div className="p-5 text-center pt-20">
        <p className="text-gray-500 text-sm">Template not available.</p>
        <button onClick={() => navigate('/features')} className="mt-3 text-sm font-medium text-[#6B3FA0]">Back to Tools</button>
      </div>
    );
  }

  return <Template update={update} />;
};

export default UpdatePage;
