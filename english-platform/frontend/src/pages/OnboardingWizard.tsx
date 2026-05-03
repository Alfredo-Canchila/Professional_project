import React, { useState } from 'react';
import api from '../utils/api';
import { ChevronRight, ChevronLeft, Zap } from 'lucide-react';

const LEVELS = [
  {
    id: 'A1',
    emoji: '🌱',
    label: 'A1 — Beginner',
    description: 'I know very little English. I can introduce myself and name basic objects.',
    color: 'from-green-400 to-emerald-500',
    lightColor: 'bg-green-50 border-green-200 text-green-700',
  },
  {
    id: 'A2',
    emoji: '🌿',
    label: 'A2 — Elementary',
    description: 'I can handle simple conversations about daily life, shopping, and travel.',
    color: 'from-teal-400 to-cyan-500',
    lightColor: 'bg-teal-50 border-teal-200 text-teal-700',
  },
  {
    id: 'B1',
    emoji: '🌳',
    label: 'B1 — Intermediate',
    description: 'I can express opinions, describe experiences, and understand most TV shows.',
    color: 'from-blue-400 to-indigo-500',
    lightColor: 'bg-blue-50 border-blue-200 text-blue-700',
  },
  {
    id: 'B2',
    emoji: '🚀',
    label: 'B2 — Upper-Intermediate',
    description: 'I can debate, write essays, and communicate fluently with native speakers.',
    color: 'from-violet-400 to-purple-500',
    lightColor: 'bg-violet-50 border-violet-200 text-violet-700',
  },
];

const GOALS = [
  { id: 'travel', emoji: '✈️', label: 'Travel' },
  { id: 'work', emoji: '💼', label: 'Work / Career' },
  { id: 'study', emoji: '📚', label: 'Study Abroad' },
  { id: 'fun', emoji: '🎉', label: 'Personal Growth' },
  { id: 'exams', emoji: '📝', label: 'Exams (IELTS / TOEFL)' },
  { id: 'conversation', emoji: '💬', label: 'Fluent Conversations' },
];

interface OnboardingWizardProps {
  onComplete: () => void;
}

const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [selectedLevel, setSelectedLevel] = useState<string>('');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  const TOTAL_STEPS = 3;

  const toggleGoal = (id: string) => {
    setSelectedGoals(prev =>
      prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]
    );
  };

  const handleFinish = async () => {
    setSaving(true);
    try {
      // Save bio (preferences) to user profile
      const bio = `Level: ${selectedLevel} | Goals: ${selectedGoals.join(', ')}`;
      await api.patch('/users/me/', { bio });
    } catch (err) {
      console.error('Failed to save preferences', err);
    } finally {
      setSaving(false);
      localStorage.setItem('onboarding_complete', 'true');
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8">

        {/* Logo + Brand */}
        <div className="text-center">
          <div className="text-5xl mb-3">🧠</div>
          <h2 className="text-2xl font-extrabold text-gray-800">Welcome to Brainny English</h2>
          <p className="text-gray-400 text-sm mt-1">Let's personalize your learning experience</p>
        </div>

        {/* Step Indicator */}
        <div className="flex gap-3 justify-center">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-500 ${i + 1 <= step ? 'bg-primary-600 w-10' : 'bg-gray-200 w-6'}`}
            />
          ))}
        </div>

        {/* Step Content */}
        <div className="soft-ui-box p-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

          {/* Step 1: Name */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-gray-800">What should we call you? 👋</h3>
                <p className="text-gray-400 mt-2">This is just for personalization — your username won't change.</p>
              </div>
              <input
                type="text"
                placeholder="Your preferred name..."
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-6 py-5 text-xl font-bold bg-gray-50 border-none rounded-2xl soft-ui-inset outline-none focus:ring-2 focus:ring-primary-500 placeholder-gray-300 transition-all"
                autoFocus
              />
            </div>
          )}

          {/* Step 2: Level Selection */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-gray-800">What's your current level? 📊</h3>
                <p className="text-gray-400 mt-2">Be honest — we'll place you in the right starting point.</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {LEVELS.map(level => (
                  <button
                    key={level.id}
                    onClick={() => setSelectedLevel(level.id)}
                    className={`flex items-center gap-5 p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                      selectedLevel === level.id
                        ? `${level.lightColor} border-2 scale-[1.02] shadow-md`
                        : 'bg-gray-50 border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <span className="text-4xl">{level.emoji}</span>
                    <div>
                      <p className="font-extrabold text-gray-800">{level.label}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{level.description}</p>
                    </div>
                    {selectedLevel === level.id && (
                      <div className="ml-auto w-6 h-6 rounded-full bg-current flex items-center justify-center text-white text-xs shrink-0">✓</div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Goals */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-gray-800">What's your goal? 🎯</h3>
                <p className="text-gray-400 mt-2">Select all that apply — we'll tailor your content.</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {GOALS.map(goal => (
                  <button
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    className={`flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                      selectedGoals.includes(goal.id)
                        ? 'bg-primary-50 border-primary-400 text-primary-700 scale-[1.02] shadow-sm'
                        : 'bg-gray-50 border-gray-100 hover:border-gray-200 text-gray-600'
                    }`}
                  >
                    <span className="text-2xl">{goal.emoji}</span>
                    <span className="font-bold text-sm">{goal.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center pt-4">
            {step > 1 ? (
              <button
                onClick={() => setStep(s => s - 1)}
                className="soft-ui-box px-5 py-3 font-bold text-gray-500 hover:text-gray-700 flex items-center gap-2 transition-colors"
              >
                <ChevronLeft size={18} />
                Back
              </button>
            ) : (
              <div />
            )}

            {step < TOTAL_STEPS ? (
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={step === 2 && !selectedLevel}
                className={`px-8 py-4 font-bold rounded-2xl flex items-center gap-3 transition-all ${
                  step === 2 && !selectedLevel
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-primary-600 text-white shadow-lg hover:bg-primary-700 hover:-translate-y-0.5'
                }`}
              >
                Continue
                <ChevronRight size={18} />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={saving}
                className="px-8 py-4 bg-secondary text-white font-bold rounded-2xl shadow-lg hover:bg-secondary/90 hover:-translate-y-0.5 transition-all flex items-center gap-3"
              >
                <Zap size={18} />
                {saving ? 'Setting up...' : "Let's Go!"}
              </button>
            )}
          </div>
        </div>

        {/* Skip option */}
        <p className="text-center text-sm text-gray-400">
          <button
            onClick={() => {
              localStorage.setItem('onboarding_complete', 'true');
              onComplete();
            }}
            className="hover:text-gray-600 underline transition-colors"
          >
            Skip for now
          </button>
        </p>
      </div>
    </div>
  );
};

export default OnboardingWizard;
