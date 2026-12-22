import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Bot,
  Check,
  Copy,
  MessageSquare,
  PanelLeft,
  Plus,
  RefreshCw,
  Send,
  Sparkles,
  Square,
  Trash2,
  UserRound,
} from 'lucide-react';
import { AI_STARTER_QUESTIONS, AI_TOPICS } from '../data/studioData';
import type { AiTopicId, ChatMessage, ChatThread, ZinterModeId } from '../types/studio';
import { deriveThreadTitle, generateLocalZinterReply } from '../utils/zinterLocalEngine';

const THREADS_STORAGE_KEY = 'zinter_ai_threads_v2';

interface StudioPageProps {
  initialQuestion?: string;
  initialTopic?: AiTopicId;
  onConsumeSeed?: () => void;
}

const MODE_OPTIONS: { id: ZinterModeId; label: string; hint: string }[] = [
  { id: 'core', label: 'zinter Core', hint: 'Balanced step-by-step answers' },
  { id: 'pro', label: 'zinter Pro', hint: 'Deeper shader & render values' },
  { id: 'coach', label: 'zinter Coach', hint: 'Beginner tips & shortcuts' },
];

function createEmptyThread(topic: AiTopicId = 'general', mode: ZinterModeId = 'core'): ChatThread {
  return {
    id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: 'New chat',
    topic,
    mode,
    messages: [],
    updatedAt: Date.now(),
  };
}

function loadThreads(): ChatThread[] {
  try {
    const raw = localStorage.getItem(THREADS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, 25);
  } catch {
    return [];
  }
}

function renderInlineFormatting(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[0.85em] text-[#00F0FF]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#F2F4F8]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedAiReply({ content, isStreaming }: { content: string; isStreaming?: boolean }) {
  const lines = content.split('\n');
  const blocks: ReactNode[] = [];
  let listItems: { ordered: boolean; text: string }[] = [];
  let codeLines: string[] | null = null;

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    const isOrdered = listItems[0].ordered;
    const Tag = isOrdered ? 'ol' : 'ul';
    blocks.push(
      <Tag
        key={`${keyPrefix}-list`}
        className={`my-2.5 space-y-1.5 pl-5 text-sm leading-relaxed text-slate-200 ${
          isOrdered ? 'list-decimal marker:text-[#00F0FF]' : 'list-disc marker:text-[#00F0FF]'
        }`}
      >
        {listItems.map((item, idx) => (
          <li key={idx}>{renderInlineFormatting(item.text)}</li>
        ))}
      </Tag>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trimEnd();

    if (line.trim().startsWith('```')) {
      flushList(`b-${index}`);
      if (codeLines === null) {
        codeLines = [];
      } else {
        blocks.push(
          <pre
            key={`code-${index}`}
            className="my-3 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#09090E]/95 p-3.5 font-mono text-xs leading-relaxed text-[#00F0FF]"
          >
            <code>{codeLines.join('\n')}</code>
          </pre>
        );
        codeLines = null;
      }
      return;
    }

    if (codeLines !== null) {
      codeLines.push(rawLine);
      return;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      flushList(`b-${index}`);
      return;
    }

    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      if (listItems.length > 0 && listItems[0].ordered) flushList(`b-${index}`);
      listItems.push({ ordered: false, text: bulletMatch[1] });
      return;
    }

    const numMatch = trimmed.match(/^\d+[.)]\s+(.+)$/);
    if (numMatch) {
      if (listItems.length > 0 && !listItems[0].ordered) flushList(`b-${index}`);
      listItems.push({ ordered: true, text: numMatch[1] });
      return;
    }

    flushList(`b-${index}`);

    const headingMatch = trimmed.match(/^#{1,3}\s+(.+)$/);
    if (headingMatch) {
      blocks.push(
        <h4
          key={`h-${index}`}
          className="mt-3.5 mb-1.5 font-display text-base font-semibold text-[#00F0FF]"
        >
          {renderInlineFormatting(headingMatch[1])}
        </h4>
      );
      return;
    }

    blocks.push(
      <p key={`p-${index}`} className="my-2 text-sm leading-relaxed text-slate-200 first:mt-0 last:mb-0">
        {renderInlineFormatting(trimmed)}
      </p>
    );
  });

  flushList('end');
  if (codeLines !== null) {
    blocks.push(
      <pre
        key="code-end"
        className="my-3 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#09090E]/95 p-3.5 font-mono text-xs leading-relaxed text-[#00F0FF]"
      >
        <code>{(codeLines as string[]).join('\n')}</code>
      </pre>
    );
  }

  return (
    <div className="space-y-0.5">
      {blocks}
      {isStreaming && (
        <span
          className="inline-block h-4 w-1.5 align-middle bg-[#00F0FF] animate-pulse ml-1"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

export function StudioPage({
  initialQuestion,
  initialTopic,
  onConsumeSeed,
}: StudioPageProps) {
  const [threads, setThreads] = useState<ChatThread[]>(() => {
    const saved = loadThreads();
    return saved.length > 0 ? saved : [createEmptyThread(initialTopic || 'general', 'core')];
  });
  const [activeThreadId, setActiveThreadId] = useState<string>(() => {
    const saved = loadThreads();
    return saved[0]?.id || '';
  });

  const [input, setInput] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inputWarning, setInputWarning] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const streamTimerRef = useRef<number | null>(null);
  const seededRef = useRef<string | null>(null);

  const activeThread =
    threads.find((t) => t.id === activeThreadId) || threads[0] || createEmptyThread();

  useEffect(() => {
    if (!activeThreadId && threads[0]) {
      setActiveThreadId(threads[0].id);
    }
  }, [activeThreadId, threads]);

  useEffect(() => {
    try {
      const nonEmpty = threads.filter((t) => t.messages.length > 0 || t.id === activeThread.id);
      localStorage.setItem(THREADS_STORAGE_KEY, JSON.stringify(nonEmpty.slice(0, 25)));
    } catch {
      // Ignore storage quota errors
    }
  }, [threads, activeThread.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeThread.messages.length, isThinking, streamingMsgId]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) window.clearTimeout(streamTimerRef.current);
    };
  }, []);

  const stopStreaming = () => {
    if (streamTimerRef.current) {
      window.clearTimeout(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setIsThinking(false);
    setStreamingMsgId(null);
  };

  const updateActiveThread = (updater: (thread: ChatThread) => ChatThread) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? updater(t) : t))
    );
  };

  const streamAssistantReply = (
    targetThreadId: string,
    fullText: string,
    followUps: string[],
    topic: AiTopicId,
    mode: ZinterModeId
  ) => {
    const assistantId = `a-${Date.now()}`;
    const placeholderMsg: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      topic,
      mode,
      followUps,
      createdAt: Date.now(),
    };

    setIsThinking(true);

    streamTimerRef.current = window.setTimeout(() => {
      setIsThinking(false);
      setStreamingMsgId(assistantId);
      setThreads((prev) =>
        prev.map((t) =>
          t.id === targetThreadId
            ? { ...t, messages: [...t.messages, placeholderMsg], updatedAt: Date.now() }
            : t
        )
      );

      const tokens = fullText.split(/(\s+)/);
      let cursor = 0;

      const stepStream = () => {
        const chunkSize = Math.min(4, tokens.length - cursor);
        cursor += chunkSize;
        const partial = tokens.slice(0, cursor).join('');

        setThreads((prev) =>
          prev.map((t) =>
            t.id === targetThreadId
              ? {
                  ...t,
                  messages: t.messages.map((m) =>
                    m.id === assistantId ? { ...m, content: partial } : m
                  ),
                }
              : t
          )
        );

        if (cursor < tokens.length) {
          streamTimerRef.current = window.setTimeout(stepStream, 24);
        } else {
          setStreamingMsgId(null);
          streamTimerRef.current = null;
        }
      };

      stepStream();
    }, 320);
  };

  const sendMessage = (
    rawText: string,
    overrideTopic?: AiTopicId,
    overrideThreadId?: string
  ) => {
    const clean = rawText.trim();
    if (!clean) {
      setInputWarning('Ask any question about graphics, 3D, VFX, shaders, or design first.');
      return;
    }
    if (isThinking || streamingMsgId) return;

    setInputWarning(null);
    const targetThread =
      (overrideThreadId && threads.find((t) => t.id === overrideThreadId)) || activeThread;
    const chosenTopic = overrideTopic ?? targetThread.topic;
    const chosenMode = targetThread.mode;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: clean,
      topic: chosenTopic,
      mode: chosenMode,
      createdAt: Date.now(),
    };

    const nextTitle =
      targetThread.messages.length === 0 ? deriveThreadTitle(clean) : targetThread.title;

    const updatedHistory = [...targetThread.messages, userMsg];

    setThreads((prev) =>
      prev.map((t) =>
        t.id === targetThread.id
          ? {
              ...t,
              title: nextTitle,
              topic: chosenTopic,
              messages: updatedHistory,
              updatedAt: Date.now(),
            }
          : t
      )
    );
    setInput('');

    const { reply, followUps } = generateLocalZinterReply({
      message: clean,
      topic: chosenTopic,
      mode: chosenMode,
      history: targetThread.messages,
    });

    streamAssistantReply(targetThread.id, reply, followUps, chosenTopic, chosenMode);
  };

  const handleRegenerate = (assistantIndex: number) => {
    if (isThinking || streamingMsgId) return;
    const targetUserMsg = [...activeThread.messages.slice(0, assistantIndex)]
      .reverse()
      .find((m) => m.role === 'user');
    if (!targetUserMsg) return;

    const trimmedMessages = activeThread.messages.slice(0, assistantIndex);
    const nextMode: ZinterModeId =
      activeThread.mode === 'core' ? 'pro' : activeThread.mode === 'pro' ? 'coach' : 'core';

    updateActiveThread((t) => ({
      ...t,
      mode: nextMode,
      messages: trimmedMessages,
      updatedAt: Date.now(),
    }));

    const { reply, followUps } = generateLocalZinterReply({
      message: targetUserMsg.content,
      topic: activeThread.topic,
      mode: nextMode,
      history: trimmedMessages,
    });

    streamAssistantReply(activeThread.id, reply, followUps, activeThread.topic, nextMode);
  };

  const handleNewChat = (topic: AiTopicId = 'general') => {
    stopStreaming();
    const fresh = createEmptyThread(topic, activeThread.mode);
    setThreads((prev) => [fresh, ...prev].slice(0, 25));
    setActiveThreadId(fresh.id);
    setInput('');
    setInputWarning(null);
  };

  const handleDeleteThread = (threadId: string) => {
    if (threadId === activeThread.id) stopStreaming();
    setThreads((prev) => {
      const remaining = prev.filter((t) => t.id !== threadId);
      if (remaining.length === 0) {
        const fresh = createEmptyThread();
        setActiveThreadId(fresh.id);
        return [fresh];
      }
      if (threadId === activeThread.id) {
        setActiveThreadId(remaining[0].id);
      }
      return remaining;
    });
  };

  useEffect(() => {
    if (initialQuestion && seededRef.current !== initialQuestion) {
      seededRef.current = initialQuestion;
      const targetTopic = initialTopic || 'general';
      onConsumeSeed?.();

      if (activeThread.messages.length > 0) {
        const fresh = createEmptyThread(targetTopic, activeThread.mode);
        setThreads((prev) => [fresh, ...prev].slice(0, 25));
        setActiveThreadId(fresh.id);
        window.setTimeout(() => {
          sendMessage(initialQuestion, targetTopic, fresh.id);
        }, 40);
      } else {
        sendMessage(initialQuestion, targetTopic, activeThread.id);
      }
    } else if (initialTopic && !initialQuestion) {
      updateActiveThread((t) => ({ ...t, topic: initialTopic }));
      onConsumeSeed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuestion, initialTopic]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const isGenerating = isThinking || Boolean(streamingMsgId);
  const currentTopicOption =
    AI_TOPICS.find((t) => t.id === activeThread.topic) || AI_TOPICS[0];

  return (
    <div className="mx-auto max-w-[1360px] px-4 pt-6 sm:px-8">
      {/* Main ChatGPT/Gemini-Style Workspace Shell */}
      <div className="glass-panel flex min-h-[78vh] max-h-[84vh] overflow-hidden rounded-2xl">
        {/* Left Conversation Sidebar */}
        {sidebarOpen && (
          <aside
            className="hidden md:flex w-[275px] shrink-0 flex-col border-r border-white/[0.08] bg-[#0B0B13]/85"
            aria-label="Conversation history"
          >
            <div className="p-3.5 border-b border-white/[0.07]">
              <button
                type="button"
                onClick={() => handleNewChat(activeThread.topic)}
                className="inline-flex w-full items-center justify-between rounded-xl border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-3.5 py-2.5 text-xs font-semibold text-[#00F0FF] transition-colors hover:bg-[#00F0FF] hover:text-[#09090E] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>New chat</span>
                </span>
                <span className="font-mono text-[10px] opacity-80">zinter AI</span>
              </button>
            </div>

            {/* Thread List */}
            <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
              <p className="px-2 py-1 text-[11px] font-medium text-slate-500">Recent chats</p>
              {threads.map((thread) => {
                const isSelected = thread.id === activeThread.id;
                return (
                  <div
                    key={thread.id}
                    className={`group flex items-center justify-between gap-1 rounded-xl px-2.5 py-2 text-xs transition-colors ${
                      isSelected
                        ? 'bg-white/[0.08] text-[#F2F4F8]'
                        : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        stopStreaming();
                        setActiveThreadId(thread.id);
                      }}
                      className="flex min-w-0 flex-1 items-center gap-2 text-left cursor-pointer"
                    >
                      <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#00F0FF]/80" aria-hidden="true" />
                      <span className="truncate">{thread.title}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteThread(thread.id)}
                      className="opacity-0 group-hover:opacity-100 rounded p-1 text-slate-500 hover:text-rose-400 transition-opacity cursor-pointer"
                      aria-label={`Delete ${thread.title}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Topic Focus Quick Switcher */}
            <div className="border-t border-white/[0.07] p-3 space-y-2">
              <p className="text-[11px] font-medium text-slate-400">Specialty lens</p>
              <div className="grid grid-cols-2 gap-1.5">
                {AI_TOPICS.map((item) => {
                  const selected = activeThread.topic === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        updateActiveThread((t) => ({ ...t, topic: item.id }))
                      }
                      title={item.hint}
                      className={`truncate rounded-lg border px-2 py-1.5 text-left text-[11px] font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#00F0FF]/60 bg-[#00F0FF]/12 text-[#00F0FF]'
                          : 'border-white/[0.08] bg-white/[0.02] text-slate-400 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        )}

        {/* Right Primary Chat Surface */}
        <section className="flex min-w-0 flex-1 flex-col" aria-label="zinter AI chat workspace">
          {/* Top Chat Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B0B13]/60 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSidebarOpen((prev) => !prev)}
                className="hidden md:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 hover:border-[#00F0FF]/45 hover:text-[#00F0FF] cursor-pointer"
                aria-label="Toggle chat history sidebar"
                title="Toggle sidebar"
              >
                <PanelLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => handleNewChat(activeThread.topic)}
                className="md:hidden inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-2.5 text-xs font-medium text-[#00F0FF] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>New</span>
              </button>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-base font-bold text-[#F2F4F8]">
                    zinter AI
                  </span>
                  <span className="text-xs text-[#00F0FF]">· {currentTopicOption.label}</span>
                </div>
                <p className="hidden sm:block text-[11px] text-slate-400">
                  Instant standalone graphics assistant · Zero external APIs or limits
                </p>
              </div>
            </div>

            {/* Mode Selector (Like picking AI mode/model in ChatGPT / Claude) */}
            <div
              className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#09090E]/80 p-1"
              role="tablist"
              aria-label="Select zinter AI response style"
            >
              {MODE_OPTIONS.map((mode) => {
                const selected = activeThread.mode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    title={mode.hint}
                    onClick={() =>
                      updateActiveThread((t) => ({ ...t, mode: mode.id }))
                    }
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#00F0FF] text-[#09090E]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conversation Stream */}
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
            <div className="mx-auto max-w-[820px] space-y-6">
              {activeThread.messages.length === 0 ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center py-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00F0FF]/40 bg-[#00F0FF]/12 text-[#00F0FF] shadow-[0_0_36px_-8px_rgba(0,240,255,0.55)]">
                    <Bot className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F2F4F8] sm:text-3xl">
                    How can zinter AI help you create today?
                  </h1>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-slate-300">
                    Ask anything about 3D modeling, Blender shaders, VFX compositing, Unreal Engine
                    5 lighting, graphic design, or free creative tools.
                  </p>

                  <div className="mt-7 grid w-full gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-left">
                    {AI_STARTER_QUESTIONS.map((starter) => (
                      <button
                        key={starter.label}
                        type="button"
                        onClick={() => sendMessage(starter.question, starter.topic)}
                        className="rounded-xl border border-white/[0.09] bg-white/[0.03] p-3.5 transition-all hover:border-[#00F0FF]/45 hover:bg-[#00F0FF]/[0.06] cursor-pointer"
                      >
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#F2F4F8]">
                          <Sparkles className="h-3.5 w-3.5 text-[#00F0FF] shrink-0" aria-hidden="true" />
                          <span className="truncate">{starter.label}</span>
                        </p>
                        <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                          {starter.question}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                activeThread.messages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  const isMsgStreaming = msg.id === streamingMsgId;
                  const topicName =
                    AI_TOPICS.find((t) => t.id === msg.topic)?.label || 'All Graphics';

                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser && (
                        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#00F0FF]/35 bg-[#00F0FF]/12 text-[#00F0FF]">
                          <Bot className="h-4 w-4" aria-hidden="true" />
                        </div>
                      )}

                      <div
                        className={`max-w-[90%] sm:max-w-[84%] space-y-2.5 ${
                          isUser ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div
                          className={`rounded-2xl px-4 py-3.5 ${
                            isUser
                              ? 'border border-[#00F0FF]/35 bg-[#00F0FF]/[0.12] text-[#F2F4F8]'
                              : 'border border-white/[0.09] bg-[#09090E]/82 text-slate-200'
                          }`}
                        >
                          <div className="mb-1.5 flex items-center justify-between gap-4 text-[11px]">
                            <span
                              className={
                                isUser ? 'text-[#00F0FF] font-medium' : 'text-[#c492ff] font-medium'
                              }
                            >
                              {isUser ? 'You' : 'zinter AI'} · {topicName}
                            </span>

                            {!isUser && !isMsgStreaming && (
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => handleRegenerate(idx)}
                                  className="inline-flex items-center gap-1 text-slate-400 hover:text-[#00F0FF] transition-colors cursor-pointer"
                                  title="Try a different response depth"
                                >
                                  <RefreshCw className="h-3 w-3" />
                                  <span>Switch depth</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleCopy(msg.id, msg.content)}
                                  className="inline-flex items-center gap-1 text-slate-400 hover:text-[#00F0FF] transition-colors cursor-pointer"
                                  aria-label="Copy answer"
                                >
                                  {copiedId === msg.id ? (
                                    <Check className="h-3 w-3 text-[#00F0FF]" />
                                  ) : (
                                    <Copy className="h-3 w-3" />
                                  )}
                                  <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                                </button>
                              </div>
                            )}
                          </div>

                          {isUser ? (
                            <p className="whitespace-pre-wrap text-sm leading-relaxed">
                              {msg.content}
                            </p>
                          ) : (
                            <FormattedAiReply
                              content={msg.content}
                              isStreaming={isMsgStreaming}
                            />
                          )}
                        </div>

                        {/* Clickable follow-up suggestions like modern AI assistants */}
                        {!isUser &&
                          !isMsgStreaming &&
                          !isGenerating &&
                          idx === activeThread.messages.length - 1 &&
                          msg.followUps &&
                          msg.followUps.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {msg.followUps.map((followUp) => (
                                <button
                                  key={followUp}
                                  type="button"
                                  onClick={() => sendMessage(followUp)}
                                  className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-slate-300 transition-colors hover:border-[#00F0FF]/45 hover:text-[#00F0FF] cursor-pointer text-left"
                                >
                                  {followUp}
                                </button>
                              ))}
                            </div>
                          )}
                      </div>

                      {isUser && (
                        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#8A2BE2]/40 bg-[#8A2BE2]/15 text-[#c492ff]">
                          <UserRound className="h-4 w-4" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {isThinking && (
                <div className="flex items-start gap-3.5">
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#00F0FF]/35 bg-[#00F0FF]/12 text-[#00F0FF]">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-[#09090E]/82 px-4 py-3 text-sm text-slate-300">
                    <span className="h-2 w-2 rounded-full bg-[#00F0FF] animate-bounce" />
                    <span
                      className="h-2 w-2 rounded-full bg-[#00F0FF] animate-bounce"
                      style={{ animationDelay: '140ms' }}
                    />
                    <span
                      className="h-2 w-2 rounded-full bg-[#00F0FF] animate-bounce"
                      style={{ animationDelay: '280ms' }}
                    />
                    <span className="ml-1 text-xs text-slate-400">Thinking...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Bottom Floating Prompt Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="border-t border-white/[0.08] bg-[#0B0B13]/85 px-4 py-3.5 sm:px-8"
          >
            <div className="mx-auto max-w-[820px]">
              {inputWarning && (
                <p className="mb-2 text-xs text-rose-400" role="alert">
                  {inputWarning}
                </p>
              )}

              <div className="flex items-end gap-2.5 rounded-2xl border border-white/12 bg-[#09090E]/95 p-2 focus-within:border-[#00F0FF]/60 focus-within:ring-2 focus-within:ring-[#00F0FF]/15">
                <label htmlFor="zinter-ai-input" className="sr-only">
                  Message zinter AI
                </label>
                <textarea
                  id="zinter-ai-input"
                  rows={1}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (inputWarning) setInputWarning(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder={`Message zinter AI about ${currentTopicOption.label.toLowerCase()}...`}
                  className="max-h-36 min-h-[40px] flex-1 resize-none bg-transparent px-2.5 py-2 text-sm leading-relaxed text-[#F2F4F8] placeholder:text-slate-500 focus:outline-none"
                />

                {isGenerating ? (
                  <button
                    type="button"
                    onClick={stopStreaming}
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.08] px-3.5 text-xs font-semibold text-white hover:bg-white/[0.14] cursor-pointer"
                    aria-label="Stop generating"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Stop</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#00F0FF] px-4 text-xs font-semibold text-[#09090E] cyan-glow-btn cursor-pointer whitespace-nowrap"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send</span>
                  </button>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                <span>Enter to send · Shift + Enter for new line</span>
                <span>100% built-in · No external API or sign-up required</span>
              </div>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
