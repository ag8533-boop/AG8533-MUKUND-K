import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  UserRound,
} from 'lucide-react';
import { CREATOR_PROFILE } from '../data/creatorConfig';
import type { PageRoute } from '../types/studio';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const FEATURES_OVERVIEW: {
  route: PageRoute;
  index: string;
  title: string;
  desc: string;
  action: string;
}[] = [
  {
    route: 'studio',
    index: '01',
    title: 'Built-In zinter AI Assistant',
    desc: 'Ask any question about Blender, Unreal Engine 5, VFX compositing, shaders, lighting, color theory, or graphic design and get clear step-by-step guidance instantly.',
    action: 'Ask zinter AI',
  },
  {
    route: 'guides',
    index: '02',
    title: 'Step-by-Step Look-Dev Guides',
    desc: 'Learn how raw clay blockouts become lit VFX scenes using interactive before/after sliders, pipeline recipes, and saved progress checklists.',
    action: 'View Guides',
  },
  {
    route: 'tools',
    index: '03',
    title: 'Free & Open Tools Directory',
    desc: 'Discover 12 vetted free and open-source apps for 2D vector & raster design, 3D modeling, video editing, and film compositing.',
    action: 'Browse Tools',
  },
  {
    route: 'learn',
    index: '04',
    title: 'Helpful Tutorials & Practice Hub',
    desc: 'Watch curated YouTube lessons across Beginner, Intermediate, and Pro tracks with clear key takeaways and daily lighting/3D challenges.',
    action: 'Start Learning',
  },
];

const AFTER_LEARNING_PATHS: { title: string; desc: string }[] = [
  {
    title: 'Design Logos, Posters & Social Media Visuals',
    desc: 'Use Figma, Inkscape, and Krita to create original thumbnails, brand marks, typography posters, and clean visual layouts.',
  },
  {
    title: 'Build 3D Worlds & Game Assets',
    desc: 'Use Blender, Spline, or Unreal Engine 5 to sculpt environments, hard-surface props, shaders, and interactive web scenes.',
  },
  {
    title: 'Produce Short Films & VFX Shots',
    desc: 'Combine particle simulations and camera tracking in DaVinci Resolve Fusion or Houdini Apprentice to composite dramatic sequences.',
  },
  {
    title: 'Prototype Product & Architecture Concepts',
    desc: 'Stage materials, glass refraction, and natural studio lighting in 3D before committing hours to final production.',
  },
  {
    title: 'Create a Standout Creative Portfolio',
    desc: 'Showcase finished renders, lighting studies, and clay-to-final breakdowns to apply for internships, design schools, or freelance work.',
  },
  {
    title: 'Learn Faster With Instant AI Feedback',
    desc: 'Whenever you hit a dark glass shader bug or render noise problem, ask zinter AI for exact node fixes and render settings.',
  },
];

const LEARNING_ROADMAP: { step: string; title: string; desc: string }[] = [
  {
    step: 'Step 1',
    title: 'Ask questions freely inside zinter AI',
    desc: 'Never stay stuck on a confusing menu or shader error—pick a specialty like 3D & Blender or VFX & Compositing and ask zinter AI directly.',
  },
  {
    step: 'Step 2',
    title: 'Study lighting & shaders in Guides',
    desc: 'Walk through the interactive before/after comparisons to see how silhouette, matte vs. glossy roughness, and dual-tone lighting shape a frame.',
  },
  {
    step: 'Step 3',
    title: 'Pick your core free tools',
    desc: 'Install Blender for 3D, DaVinci Resolve for editing & VFX compositing, or open Figma and Spline right inside your browser.',
  },
  {
    step: 'Step 4',
    title: 'Follow a helpful tutorial track daily',
    desc: 'Watch one Beginner → Intermediate → Pro lesson, read the key takeaways, and practice the daily study brief at your own pace.',
  },
];

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'Who made this website?',
    answer:
      'Zinter studio was created by Mukund k to provide a clean, free, and beginner-friendly workspace for graphics Q&A, 3D design, and VFX learning.',
  },
  {
    question: 'What can zinter AI help me with?',
    answer:
      'zinter AI is a standalone built-in assistant inside Zinter studio—with zero external AI APIs or limits—to help with Blender shortcuts, glass & PBR shaders, Unreal Engine 5 lighting, DaVinci Resolve VFX compositing, typography, color harmony, and choosing free tools.',
  },
  {
    question: 'Is this website completely free to use?',
    answer:
      'Yes. All guides, tool listings, video tutorial tracks, and zinter AI Q&A are free to explore with zero paywalls or paid software requirements.',
  },
  {
    question: 'Do I need to enter my own API key or create an account?',
    answer:
      'No. You do not need to create an account or enter any API key to browse the site or chat with zinter AI.',
  },
  {
    question: 'Where are my chat history and tutorial checklists saved?',
    answer:
      'Your zinter AI conversation history, completed guide steps, and finished daily practice briefs are saved privately inside your own browser on your device.',
  },
  {
    question: 'What can I build after learning these skills?',
    answer:
      'You can design logos, social thumbnails, 3D worlds, interactive Spline web visuals, product lighting studies, and VFX shots—and assemble them into a creative portfolio.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const hasLinks = Boolean(CREATOR_PROFILE.email) || CREATOR_PROFILE.socialLinks.length > 0;

  return (
    <div className="mx-auto max-w-[1160px] px-5 pt-10 sm:px-8">
      {/* Header */}
      <div>
        <p className="text-sm font-medium text-[#00F0FF]">About This Website</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F2F4F8] sm:text-5xl">
          Made by {CREATOR_PROFILE.name} to make creative learning free.
        </h1>
        <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-slate-300">
          {CREATOR_PROFILE.mission}
        </p>
      </div>

      {/* Creator Story Card */}
      <section
        className="glass-panel mt-10 rounded-2xl p-6 sm:p-8"
        aria-label="Creator profile"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]">
            <UserRound className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1 space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="text-[#00F0FF]">{CREATOR_PROFILE.role}</span>
                <span aria-hidden="true">·</span>
                <span>Zinter studio</span>
                {CREATOR_PROFILE.location && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{CREATOR_PROFILE.location}</span>
                  </>
                )}
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F2F4F8] sm:text-3xl">
                {CREATOR_PROFILE.name}
              </h2>
            </div>

            <p className="max-w-[68ch] text-sm leading-relaxed text-slate-300 sm:text-base">
              {CREATOR_PROFILE.bio}
            </p>

            {hasLinks && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {CREATOR_PROFILE.email && (
                  <a
                    href={`mailto:${CREATOR_PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#00F0FF] px-4 py-2 text-xs font-semibold text-[#09090E] cyan-glow-btn whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{CREATOR_PROFILE.email}</span>
                  </a>
                )}

                {CREATOR_PROFILE.socialLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/14 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#00F0FF]/45 hover:text-[#00F0FF] whitespace-nowrap"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* What You Can Do on This Website */}
      <section className="mt-14" aria-label="What this website offers">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#F2F4F8] sm:text-3xl">
          Everything Inside Zinter studio
        </h2>
        <p className="mt-2 max-w-[62ch] text-sm text-slate-400">
          Four connected workspaces built to answer your graphics questions and guide you from zero
          to finished 3D &amp; VFX projects.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {FEATURES_OVERVIEW.map((item) => (
            <div
              key={item.route}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <p className="font-mono text-xs text-[#00F0FF] tabular-nums">{item.index}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F2F4F8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(item.route)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#00F0FF] hover:text-white transition-colors self-start cursor-pointer"
              >
                <span>{item.action}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* How to Learn & Start */}
      <section className="mt-16" aria-label="How to get started">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#F2F4F8] sm:text-3xl">
          How to Learn Step by Step
        </h2>
        <p className="mt-2 max-w-[62ch] text-sm text-slate-400">
          New to graphics, 3D, or VFX? Follow this simple four-step routine at your own pace.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {LEARNING_ROADMAP.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/[0.08] bg-[#11111A]/65 p-6 backdrop-blur-md"
            >
              <p className="text-xs font-medium text-[#c492ff]">{item.step}</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#F2F4F8]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What You Can Do After Learning */}
      <section className="mt-16" aria-label="What you can build after learning">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#F2F4F8] sm:text-3xl">
          What You Can Create After Learning
        </h2>
        <p className="mt-2 max-w-[64ch] text-sm text-slate-400">
          Once you master lighting, shaders, composition, and free 3D/VFX apps, here are practical
          ways to put your skills to work.
        </p>

        <div className="mt-6 grid gap-x-8 gap-y-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {AFTER_LEARNING_PATHS.map((path) => (
            <div key={path.title} className="space-y-1.5">
              <h3 className="font-display text-base font-semibold text-[#F2F4F8]">
                {path.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">{path.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="mt-16" aria-label="Frequently asked questions">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#F2F4F8] sm:text-3xl">
          Common Questions
        </h2>

        <div className="mt-6 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#11111A]/65 backdrop-blur-md">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02] cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-semibold text-[#F2F4F8]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#00F0FF] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-sm leading-relaxed text-slate-300 max-w-[74ch]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Platform Highlights */}
      <section className="mt-12 grid gap-5 sm:grid-cols-2" aria-label="Platform highlights">
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-xs font-medium text-[#00F0FF]">Standalone Graphics AI</p>
          <h3 className="mt-2 font-display text-lg font-semibold text-[#F2F4F8]">
            Zero External AI Dependencies
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            zinter AI runs directly inside the website without external API keys, rate limits, or
            paid servers—so it answers reliably anytime you visit.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <p className="text-xs font-medium text-[#c492ff]">Local Privacy</p>
          <h3 className="mt-2 font-display text-lg font-semibold text-[#F2F4F8]">
            Your Progress Stays on Your Device
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Your zinter AI chat history, completed guide checklists, and daily study progress are
            saved locally in your browser rather than on a third-party account database.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-12 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onNavigate('studio')}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#00F0FF] px-6 py-3 text-sm font-semibold text-[#09090E] cyan-glow-btn cursor-pointer"
        >
          <span>Ask zinter AI Now</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('learn')}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/14 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#8A2BE2]/60 hover:text-white cursor-pointer"
        >
          <span>Browse Helpful Tutorials</span>
        </button>
      </div>
    </div>
  );
}
