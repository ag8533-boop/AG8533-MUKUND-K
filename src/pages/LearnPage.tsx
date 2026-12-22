import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Circle,
  ExternalLink,
  Play,
  RefreshCw,
} from 'lucide-react';
import { DAILY_CHALLENGES, VIDEO_TUTORIALS } from '../data/studioData';
import type { AiTopicId, LearningTrack } from '../types/studio';
import { ImageWithFallback } from '../components/ImageWithFallback';

const CHALLENGE_DONE_KEY = 'aether_render_challenges_v1';

type TrackFilter = 'All' | LearningTrack;
const TRACK_FILTERS: TrackFilter[] = ['All', 'Beginner', 'Intermediate', 'Pro'];

interface LearnPageProps {
  onAskAi: (question: string, topic?: AiTopicId) => void;
}

function loadChallengeDone(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(CHALLENGE_DONE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function mapTutorialTopicToAi(topic: string): AiTopicId {
  const lower = topic.toLowerCase();
  if (lower.includes('ue5') || lower.includes('unreal')) return 'unreal-engine';
  if (lower.includes('houdini') || lower.includes('vfx') || lower.includes('node')) {
    return 'vfx-compositing';
  }
  return '3d-blender';
}

export function LearnPage({ onAskAi }: LearnPageProps) {
  const [activeTrack, setActiveTrack] = useState<TrackFilter>('All');
  const [playingIds, setPlayingIds] = useState<Record<string, boolean>>({});
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [completedChallenges, setCompletedChallenges] = useState<Record<string, boolean>>(() =>
    loadChallengeDone()
  );

  useEffect(() => {
    try {
      localStorage.setItem(CHALLENGE_DONE_KEY, JSON.stringify(completedChallenges));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedChallenges]);

  const challenge = DAILY_CHALLENGES[challengeIndex % DAILY_CHALLENGES.length];
  const isChallengeDone = Boolean(completedChallenges[challenge.id]);

  const filteredVideos = useMemo(() => {
    if (activeTrack === 'All') return VIDEO_TUTORIALS;
    return VIDEO_TUTORIALS.filter((video) => video.track === activeTrack);
  }, [activeTrack]);

  const toggleChallengeComplete = () => {
    setCompletedChallenges((prev) => ({
      ...prev,
      [challenge.id]: !prev[challenge.id],
    }));
  };

  return (
    <div className="mx-auto max-w-[1360px] px-5 pt-10 sm:px-8">
      <div>
        <p className="text-sm font-medium text-[#00F0FF]">Helpful Video Lessons &amp; Takeaways</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F2F4F8] sm:text-4xl">
          Daily Learning &amp; Tutorials Hub
        </h1>
        <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-slate-300">
          Progress from beginner 3D fundamentals to feature-film VFX simulations with curated
          YouTube courses, clear key takeaways on every lesson, and instant help from zinter AI.
        </p>
      </div>

      {/* Daily Practice Brief Feature Card */}
      <section
        className="mt-8 overflow-hidden rounded-2xl border border-[#8A2BE2]/35 bg-gradient-to-br from-[#141122]/90 via-[#0F0F19]/90 to-[#0D1A22]/90 backdrop-blur-xl p-6 sm:p-8"
        aria-label="Daily Practice Brief"
      >
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr] lg:items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#00F0FF] font-medium">{challenge.dayLabel}</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-slate-300">{challenge.constraints}</span>
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F2F4F8] sm:text-3xl">
              {challenge.title}
            </h2>
            <p className="max-w-[62ch] text-sm leading-relaxed text-slate-300">
              {challenge.brief}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <button
              type="button"
              onClick={() => onAskAi(challenge.aiQuestion, 'shaders-lighting')}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#00F0FF] px-5 py-2.5 text-sm font-semibold text-[#09090E] cyan-glow-btn cursor-pointer lg:w-auto lg:min-w-[235px] whitespace-nowrap"
            >
              <Bot className="h-4 w-4" aria-hidden="true" />
              <span>Get Step-by-Step AI Plan</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex w-full items-center gap-2 lg:w-auto lg:min-w-[235px]">
              <button
                type="button"
                onClick={toggleChallengeComplete}
                className={`inline-flex flex-1 min-h-[40px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isChallengeDone
                    ? 'border-[#00F0FF]/55 bg-[#00F0FF]/12 text-[#00F0FF]'
                    : 'border-white/14 bg-white/[0.04] text-slate-200 hover:border-white/30'
                }`}
              >
                {isChallengeDone ? (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{isChallengeDone ? 'Completed' : 'Mark complete'}</span>
              </button>

              <button
                type="button"
                onClick={() => setChallengeIndex((prev) => prev + 1)}
                className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-lg border border-white/14 bg-white/[0.04] text-slate-200 hover:border-[#8A2BE2]/60 hover:text-white cursor-pointer"
                title="Switch study brief"
                aria-label="Show next study brief"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Track Filter Header */}
      <div className="mt-12 flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#11111A]/80 p-1"
          role="tablist"
          aria-label="Filter tutorials by skill track"
        >
          {TRACK_FILTERS.map((track) => {
            const isActive = activeTrack === track;
            return (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTrack(track)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#00F0FF] text-[#09090E]'
                    : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {track === 'All' ? 'All Tracks' : track}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-slate-400 tabular-nums">
          {filteredVideos.length} curated tutorials
        </p>
      </div>

      {/* Embedded Tutorial Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredVideos.map((video) => {
          const isPlaying = Boolean(playingIds[video.id]);
          const trackColor =
            video.track === 'Beginner'
              ? 'text-[#00F0FF]'
              : video.track === 'Intermediate'
              ? 'text-[#c492ff]'
              : 'text-slate-200';

          return (
            <article
              key={video.id}
              className="glass-panel flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-[#00F0FF]/35"
            >
              {/* Video Embed / Fast Facade Preview */}
              <div className="relative aspect-[16/9] w-full bg-[#09090E]">
                {isPlaying ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setPlayingIds((prev) => ({
                        ...prev,
                        [video.id]: true,
                      }))
                    }
                    className="group relative h-full w-full overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                    aria-label={`Play ${video.title}`}
                  >
                    <ImageWithFallback
                      src={video.thumbnailFallback}
                      alt={`${video.title} preview`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      fallbackTitle={video.topic}
                    />
                    <div className="absolute inset-0 bg-[#09090E]/45 transition-colors group-hover:bg-[#09090E]/30" />
                    <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#00F0FF]/70 bg-[#09090E]/82 text-[#00F0FF] backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
                      <Play className="h-5 w-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </button>
                )}
              </div>

              {/* Metadata, Takeaways & AI Mentor */}
              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className={`font-medium ${trackColor}`}>{video.track}</span>
                    <span aria-hidden="true">·</span>
                    <span>{video.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{video.duration}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#F2F4F8]">
                    {video.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {video.channel} · Tool: <span className="text-slate-300">{video.recommendedApp}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{video.summary}</p>

                  <div className="mt-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#00F0FF]">
                      What you will learn
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                      {video.keyTakeaways.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-3 border-t border-white/[0.07] pt-3.5 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      onAskAi(video.aiQuestion, mapTutorialTopicToAi(video.topic))
                    }
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#00F0FF]/35 bg-[#00F0FF]/[0.08] px-3 py-2 font-medium text-[#00F0FF] transition-colors hover:bg-[#00F0FF] hover:text-[#09090E] cursor-pointer"
                  >
                    <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ask zinter AI about this lesson</span>
                  </button>

                  <div className="flex items-center justify-between">
                    {!isPlaying ? (
                      <button
                        type="button"
                        onClick={() =>
                          setPlayingIds((prev) => ({
                            ...prev,
                            [video.id]: true,
                          }))
                        }
                        className="inline-flex items-center gap-1.5 font-medium text-slate-200 hover:text-[#00F0FF] transition-colors cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Play embedded</span>
                      </button>
                    ) : (
                      <span className="text-slate-400">Playing embedded</span>
                    )}

                    <a
                      href={video.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-400 hover:text-[#F2F4F8] transition-colors"
                    >
                      <span>Open YouTube</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
