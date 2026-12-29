import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw, Check, Briefcase, UserCheck } from 'lucide-react';
import { api, ScopeRecommendation } from '../services/api';
import { FreelancerProfile } from '../../server';

interface ProjectScopingProps {
  onPostScopedJob: (scope: ScopeRecommendation) => void;
  onSelectFreelancer: (freelancer: FreelancerProfile) => void;
}

export const ProjectScoping: React.FC<ProjectScopingProps> = ({
  onPostScopedJob,
  onSelectFreelancer
}) => {
  const [step, setStep] = useState<number>(1);
  const [goal, setGoal] = useState<string>('Build a new web or mobile application');
  const [budgetTimeline, setBudgetTimeline] = useState<string>('1 to 3 months / $2,000 - $10,000');
  const [techStack, setTechStack] = useState<string>('Java 21 & Spring Boot Full-Stack');
  const [loading, setLoading] = useState<boolean>(false);
  const [recommendation, setRecommendation] = useState<ScopeRecommendation | null>(null);

  const goalOptions = [
    'Build a new web or mobile application',
    'Save time & automate backend workflows',
    'Modernize legacy Java to Spring Boot 3',
    'Integrate AI Chatbot & LLM Pipelines',
    'Redesign UX with DevPort Air System'
  ];

  const budgetTimelineOptions = [
    'Quick sprint: Under 2 weeks / <$2,000',
    'Core MVP: 1 to 3 months / $2,000 - $10,000',
    'Enterprise initiative: 3+ months / >$10,000'
  ];

  const techStackOptions = [
    'Java 21 & Spring Boot Full-Stack',
    'React, TypeScript & Tailwind CSS',
    'AI & Automation (LangChain / Agents)',
    'Cloud Native Microservices & MySQL',
    'Full-Stack End-to-End Delivery'
  ];

  const handleNextStep = async () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Generate scope
      setLoading(true);
      try {
        const res = await api.generateScope({
          goal,
          budgetTimeline,
          techStack
        });
        setRecommendation(res.recommendation);
      } catch (err) {
        console.error('Scoping generation error:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleReset = () => {
    setStep(1);
    setRecommendation(null);
  };

  return (
    <section className="bg-[#F2F7F2] rounded-3xl border border-[#D5E0D5] p-6 sm:p-10 my-12">
      <div className="max-w-4xl mx-auto">
        {/* Header with New badge */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-[#14A800] text-white rounded-full">
              New
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5E6D55]">
              AI-Powered Project Scoping
            </span>
          </div>

          {!recommendation && (
            <span className="text-xs font-semibold text-[#5E6D55]">
              Question {step} of 3
            </span>
          )}
        </div>

        {!recommendation ? (
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#001E00] mb-2">
              Scope your next project in 60 seconds
            </h2>
            <p className="text-sm text-[#5E6D55] mb-8">
              Answer 3 quick questions to receive a verified project architecture, estimated budget, and matching expert talent.
            </p>

            {/* Step 1: Goal */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="text-sm font-bold text-[#001E00]">
                  1. What is your primary project goal?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {goalOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setGoal(opt)}
                      className={`p-4 rounded-xl text-left text-xs sm:text-sm font-semibold border transition-all cursor-pointer flex items-center justify-between ${
                        goal === opt
                          ? 'bg-white border-[#14A800] text-[#001E00] shadow-sm ring-1 ring-[#14A800]'
                          : 'bg-white/60 border-[#D5E0D5] text-[#5E6D55] hover:bg-white hover:text-[#001E00]'
                      }`}
                    >
                      <span>{opt}</span>
                      {goal === opt && <Check className="w-4 h-4 text-[#14A800] shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Timeline & Budget */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="text-sm font-bold text-[#001E00]">
                  2. What is your anticipated timeline and budget?
                </div>
                <div className="space-y-3">
                  {budgetTimelineOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setBudgetTimeline(opt)}
                      className={`w-full p-4 rounded-xl text-left text-xs sm:text-sm font-semibold border transition-all cursor-pointer flex items-center justify-between ${
                        budgetTimeline === opt
                          ? 'bg-white border-[#14A800] text-[#001E00] shadow-sm ring-1 ring-[#14A800]'
                          : 'bg-white/60 border-[#D5E0D5] text-[#5E6D55] hover:bg-white hover:text-[#001E00]'
                      }`}
                    >
                      <span>{opt}</span>
                      {budgetTimeline === opt && <Check className="w-4 h-4 text-[#14A800] shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Tech Stack */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="text-sm font-bold text-[#001E00]">
                  3. What is your preferred core technology stack?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {techStackOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setTechStack(opt)}
                      className={`p-4 rounded-xl text-left text-xs sm:text-sm font-semibold border transition-all cursor-pointer flex items-center justify-between ${
                        techStack === opt
                          ? 'bg-white border-[#14A800] text-[#001E00] shadow-sm ring-1 ring-[#14A800]'
                          : 'bg-white/60 border-[#D5E0D5] text-[#5E6D55] hover:bg-white hover:text-[#001E00]'
                      }`}
                    >
                      <span>{opt}</span>
                      {techStack === opt && <Check className="w-4 h-4 text-[#14A800] shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Navigation */}
            <div className="mt-8 pt-6 border-t border-[#D5E0D5] flex items-center justify-between">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2 text-xs font-semibold text-[#5E6D55] hover:text-[#001E00] cursor-pointer"
                >
                  ← Back
                </button>
              ) : (
                <div />
              )}

              <button
                onClick={handleNextStep}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs sm:text-sm font-bold rounded-full transition-colors shadow-sm cursor-pointer disabled:opacity-50"
              >
                <span>{step === 3 ? (loading ? 'Generating Plan...' : 'Generate Project Scope') : 'Next Question'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Tailored Project Scope Output */
          <div className="bg-white rounded-2xl border border-[#D5E0D5] p-6 sm:p-8 shadow-sm animate-in fade-in">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs font-bold px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#14A800]" />
                Tailored Recommendation
              </span>
              <button
                onClick={handleReset}
                className="flex items-center gap-1 text-xs text-[#5E6D55] hover:text-[#001E00] font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Adjust Answers</span>
              </button>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#001E00] mb-3">
              {recommendation.recommendedTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#5E6D55] leading-relaxed mb-6">
              {recommendation.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#F2F7F2] rounded-xl mb-6">
              <div>
                <div className="text-[11px] font-semibold text-[#5E6D55] uppercase">Estimated Budget</div>
                <div className="text-base font-bold text-[#001E00]">{recommendation.estimatedBudget}</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[#5E6D55] uppercase">Target Duration</div>
                <div className="text-base font-bold text-[#001E00]">{recommendation.suggestedDuration}</div>
              </div>
            </div>

            {/* Recommended Skills */}
            <div className="mb-6">
              <div className="text-xs font-semibold text-[#5E6D55] mb-2 uppercase">Recommended Skills</div>
              <div className="flex flex-wrap gap-1.5">
                {recommendation.recommendedSkills.map((sk) => (
                  <span
                    key={sk}
                    className="px-3 py-1 text-xs font-medium bg-[#E4EBE4] text-[#001E00] rounded-full"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Matching Talent Previews */}
            {recommendation.matchingTalent.length > 0 && (
              <div className="mb-6">
                <div className="text-xs font-semibold text-[#5E6D55] mb-3 uppercase">
                  Top Recommended Experts Ready For This Scope
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {recommendation.matchingTalent.map((freelancer) => (
                    <div
                      key={freelancer.id}
                      onClick={() => onSelectFreelancer(freelancer)}
                      className="p-3 bg-[#F9F9F9] hover:bg-white rounded-xl border border-[#D5E0D5] hover:border-[#14A800] transition-all cursor-pointer flex items-center gap-3"
                    >
                      <img
                        src={freelancer.avatar}
                        alt={freelancer.name}
                        className="w-10 h-10 rounded-full object-cover border border-[#D5E0D5]"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#001E00] truncate">{freelancer.name}</div>
                        <div className="text-[11px] text-[#5E6D55]">${freelancer.hourlyRate}/hr · ★ {freelancer.rating}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="pt-4 border-t border-[#D5E0D5] flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => onPostScopedJob(recommendation)}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#14A800] hover:bg-[#108A00] text-white text-xs sm:text-sm font-bold rounded-full transition-colors shadow-sm cursor-pointer"
              >
                <Briefcase className="w-4 h-4" />
                <span>Post This Scope as a Job (Free)</span>
              </button>

              <button
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold text-[#5E6D55] hover:text-[#001E00] cursor-pointer"
              >
                Start Over
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
