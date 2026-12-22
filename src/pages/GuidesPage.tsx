import { useEffect, useState } from 'react';
import { ArrowUpRight, Bot, Check, CheckCircle2, Circle, Copy } from 'lucide-react';
import { WORKFLOW_GUIDES } from '../data/studioData';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import type { AiTopicId } from '../types/studio';

const GUIDE_PROGRESS_KEY = 'aether_render_guide_progress_v1';

interface GuidesPageProps {
  onAskAi: (question: string, topic?: AiTopicId) => void;
}

function loadCompletedSteps(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(GUIDE_PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function mapGuideToTopic(guideId: string): AiTopicId {
  if (guideId.includes('vfx')) return 'vfx-compositing';
  if (guideId.includes('glass')) return 'shaders-lighting';
  return 'unreal-engine';
}

export function GuidesPage({ onAskAi }: GuidesPageProps) {
  const [selectedGuideId, setSelectedGuideId] = useState(WORKFLOW_GUIDES[0].id);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() =>
    loadCompletedSteps()
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(GUIDE_PROGRESS_KEY, JSON.stringify(completedSteps));
    } catch {
      // Ignore storage failures
    }
  }, [completedSteps]);

  const activeGuide =
    WORKFLOW_GUIDES.find((g) => g.id === selectedGuideId) || WORKFLOW_GUIDES[0];

  const completedCount = activeGuide.steps.filter((step) => completedSteps[step.id]).length;
  const totalSteps = activeGuide.steps.length;
  const progressPct = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const toggleStep = (stepId: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  const handleCopyRecipe = async (guideId: string, recipe: string) => {
    try {
      await navigator.clipboard.writeText(recipe);
      setCopiedId(guideId);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="mx-auto max-w-[1360px] px-5 pt-10 sm:px-8">
      <div>
        <p className="text-sm font-medium text-[#00F0FF]">Interactive Workflows</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F2F4F8] sm:text-4xl">
          How-To Guides &amp; Look-Dev Pipelines
        </h1>
        <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-slate-300">
          Follow structured production steps from raw 3D blockout to lit VFX renders. Track your
          progress locally, copy shader &amp; lighting checklists, or ask zinter AI to walk you
          through any step.
        </p>
      </div>

      {/* Guide Selector Tabs */}
      <div
        className="mt-8 grid gap-4 md:grid-cols-3"
        role="tablist"
        aria-label="Choose a workflow guide"
      >
        {WORKFLOW_GUIDES.map((guide) => {
          const isSelected = guide.id === activeGuide.id;
          const done = guide.steps.filter((s) => completedSteps[s.id]).length;
          return (
            <button
              key={guide.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedGuideId(guide.id)}
              className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#00F0FF]/70 bg-[#00F0FF]/[0.08]'
                  : 'border-white/[0.08] bg-[#11111A]/75 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className={isSelected ? 'text-[#00F0FF]' : 'text-slate-400'}>
                  {guide.number}. {guide.category}
                </span>
                <span className="font-mono tabular-nums">
                  {done}/{guide.steps.length}
                </span>
              </div>
              <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-[#F2F4F8]">
                {guide.title}
              </h2>
              <p className="mt-2 text-xs text-slate-400">
                {guide.difficulty} · {guide.duration}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Guide Detail */}
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
        {/* Left: Before / After Visual + Pipeline Recipe */}
        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-[#F2F4F8]">
                Visual Comparison
              </h3>
              <span className="text-xs text-slate-400">
                {activeGuide.difficulty} · {activeGuide.duration}
              </span>
            </div>

            <BeforeAfterSlider
              beforeImage={activeGuide.beforeImage}
              afterImage={activeGuide.afterImage}
              beforeLabel={activeGuide.beforeLabel}
              afterLabel={activeGuide.afterLabel}
              altTitle={activeGuide.title}
            />

            <p className="mt-5 text-sm leading-relaxed text-slate-300">{activeGuide.summary}</p>
          </div>

          {/* Pipeline Quick Recipe */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-semibold text-[#F2F4F8]">
                Pipeline Quick Recipe
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyRecipe(activeGuide.id, activeGuide.pipelineRecipe)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#00F0FF]/45 hover:text-[#00F0FF] cursor-pointer whitespace-nowrap"
                >
                  {copiedId === activeGuide.id ? (
                    <Check className="h-3.5 w-3.5 text-[#00F0FF]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedId === activeGuide.id ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-[#09090E]/90 p-4 font-mono text-xs leading-relaxed text-slate-200">
              {activeGuide.pipelineRecipe}
            </pre>

            <button
              type="button"
              onClick={() => onAskAi(activeGuide.aiQuestion, mapGuideToTopic(activeGuide.id))}
              className="mt-4 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#00F0FF] px-4 py-2 text-sm font-semibold text-[#09090E] cyan-glow-btn cursor-pointer whitespace-nowrap"
            >
              <Bot className="h-4 w-4" aria-hidden="true" />
              <span>Ask zinter AI About This Pipeline</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right: Step Checklist */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-xl font-semibold text-[#F2F4F8]">Workflow Steps</h3>
            <span className="font-mono text-xs tabular-nums text-[#00F0FF]">
              {progressPct}% complete
            </span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#8A2BE2] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <ol className="mt-6 divide-y divide-white/[0.07]">
            {activeGuide.steps.map((step, index) => {
              const isDone = Boolean(completedSteps[step.id]);
              return (
                <li key={step.id} className="py-5 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    onClick={() => toggleStep(step.id)}
                    className="flex w-full items-start gap-3.5 text-left group cursor-pointer"
                    aria-pressed={isDone}
                  >
                    <span className="mt-0.5 shrink-0 transition-colors">
                      {isDone ? (
                        <CheckCircle2 className="h-5 w-5 text-[#00F0FF]" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-500 group-hover:text-slate-300" />
                      )}
                    </span>

                    <div className="space-y-1.5">
                      <p
                        className={`font-display text-base font-semibold transition-colors ${
                          isDone ? 'text-slate-400 line-through' : 'text-[#F2F4F8]'
                        }`}
                      >
                        0{index + 1}. {step.title}
                      </p>
                      <p className="text-sm leading-relaxed text-slate-400">{step.detail}</p>
                      <p className="text-xs text-[#00F0FF]/90">Tip: {step.tip}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
