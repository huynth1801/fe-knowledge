'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  ExternalLink,
  Languages,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  INTERVIEW_CATEGORIES,
  InterviewCategory,
  SENIOR_FRONTEND_QA,
} from '@/lib/data/senior-frontend-qa';
import { TopicId } from '@/lib/types';

interface SeniorFrontendQaCheatsheetProps {
  /** 'workbench' renders in light paper mode; 'adaptive' follows Landing CSS theme tokens */
  variant?: 'workbench' | 'adaptive';
  /** Optional handler when running inside Workbench to switch topic directly */
  onNavigateTopic?: (topicId: TopicId) => void;
}

const STORAGE_KEY = 'fe-viz-senior-qa-mastered-v1';
const STORAGE_EVENT = 'fe-viz-senior-qa-mastered-change';

function subscribeMastered(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getMasteredSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '[]';
  } catch {
    return '[]';
  }
}

function getMasteredServerSnapshot(): string {
  return '[]';
}

export function SeniorFrontendQaCheatsheet({
  variant = 'workbench',
  onNavigateTopic,
}: SeniorFrontendQaCheatsheetProps) {
  const [selectedCategory, setSelectedCategory] = useState<InterviewCategory>('Tất cả');
  const [selectedLevel, setSelectedLevel] = useState<'Tất cả' | 'Mid' | 'Senior'>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOriginalEn, setShowOriginalEn] = useState(false);
  const [openAnswers, setOpenAnswers] = useState<Record<number, boolean>>({ 1: true });

  const masteredRaw = useSyncExternalStore(
    subscribeMastered,
    getMasteredSnapshot,
    getMasteredServerSnapshot
  );

  const masteredIds = useMemo<number[]>(() => {
    try {
      const parsed = JSON.parse(masteredRaw);
      return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
    } catch {
      return [];
    }
  }, [masteredRaw]);

  const persistMastered = (next: number[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleMastered = (id: number) => {
    const exists = masteredIds.includes(id);
    const next = exists ? masteredIds.filter((item) => item !== id) : [...masteredIds, id];
    persistMastered(next);
  };

  const toggleAnswer = (id: number) => {
    setOpenAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SENIOR_FRONTEND_QA.filter((item) => {
      if (selectedCategory !== 'Tất cả' && item.category !== selectedCategory) return false;
      if (selectedLevel !== 'Tất cả' && item.level !== selectedLevel) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.originalQuestion.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        String(item.id).padStart(2, '0').includes(q)
      );
    });
  }, [selectedCategory, selectedLevel, searchQuery]);

  const allFilteredOpen =
    filteredQuestions.length > 0 && filteredQuestions.every((item) => Boolean(openAnswers[item.id]));

  const toggleAllFiltered = () => {
    const nextState = { ...openAnswers };
    const targetValue = !allFilteredOpen;
    for (const item of filteredQuestions) {
      nextState[item.id] = targetValue;
    }
    setOpenAnswers(nextState);
  };

  const isAdaptive = variant === 'adaptive';

  const cardSurface = isAdaptive
    ? 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)]'
    : 'border-zinc-200 bg-white text-zinc-900';
  const subtleSurface = isAdaptive
    ? 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text)]'
    : 'border-zinc-200 bg-[#FBF9F7] text-zinc-900';
  const mutedText = isAdaptive ? 'text-[var(--text-muted)]' : 'text-zinc-600';
  const bodyText = isAdaptive ? 'text-[var(--text)]' : 'text-zinc-800';
  const accentText = isAdaptive ? 'text-[var(--accent)]' : 'text-[#BD5332]';
  const accentBg = isAdaptive
    ? 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white'
    : 'bg-[#BD5332] hover:bg-[#A84526] text-white';
  const accentBadge = isAdaptive
    ? 'bg-[var(--accent-subtle)] text-[var(--accent)] border-[var(--accent-border)]'
    : 'bg-orange-50 text-[#BD5332] border-orange-200';

  const masteredCount = masteredIds.length;
  const progressPercent = Math.round((masteredCount / SENIOR_FRONTEND_QA.length) * 100);

  return (
    <article
      className={`space-y-6 animate-in fade-in mx-auto pb-12 ${isAdaptive ? 'max-w-5xl' : 'max-w-5xl'}`}
      aria-label="30 Câu hỏi Phỏng vấn Frontend Mid & Senior"
    >
      {/* Breadcrumb (Workbench only) */}
      {!isAdaptive && (
        <nav className="flex items-center gap-2 text-[13px] text-zinc-600 font-semibold" aria-label="Breadcrumb">
          <span>Phỏng vấn Thực chiến</span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-500" />
          <span className="text-zinc-900 font-bold">30 Câu hỏi Frontend (Mid &amp; Senior)</span>
        </nav>
      )}

      {/* Hero Header */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-semibold shadow-2xs w-fit tracking-tight border-current/15 bg-transparent">
              <Sparkles className={`w-3.5 h-3.5 ${accentText}`} aria-hidden="true" />
              <span className={accentText}>Việt hoá trọn bộ · Mid &amp; Senior Mental Models</span>
            </div>

            <h1
              className={`text-3xl sm:text-4xl font-bold tracking-tight font-serif ${
                isAdaptive ? 'text-[var(--text)]' : 'text-zinc-950'
              }`}
            >
              30 Câu hỏi Phỏng vấn Frontend (Mid &amp; Senior)
            </h1>

            <p className={`text-[15px] sm:text-[16px] leading-relaxed max-w-3xl ${mutedText}`}>
              Tổng hợp và Việt hoá đầy đủ 30 câu hỏi kèm đáp án thực chiến về Browser Storage, Performance, Critical CSS,
              Event Loop, Closures, React Fiber, Hydration, Bảo mật XSS/JWT và Kiến trúc Micro Frontends.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start">
            <span
              className={`px-3 py-1 rounded-full border text-[12px] font-semibold flex items-center gap-1.5 shadow-2xs ${subtleSurface}`}
            >
              <BookOpen className={`w-3.5 h-3.5 ${accentText}`} aria-hidden="true" />
              30 Câu Q&amp;A
            </span>
            <span
              className={`px-3 py-1 rounded-full border text-[12px] font-semibold flex items-center gap-1.5 shadow-2xs ${subtleSurface}`}
            >
              <Clock className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              20 phút ôn tập
            </span>
          </div>
        </div>

        {/* Study Progress & Controls Card */}
        <div className={`rounded-xl border p-4 sm:p-5 space-y-4 shadow-2xs ${subtleSurface}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1 flex-1">
              <div className="flex items-center justify-between sm:justify-start gap-3 text-xs font-mono">
                <span className="font-bold">
                  Tiến độ ôn tập: {masteredCount}/{SENIOR_FRONTEND_QA.length} câu đã nắm vững ({progressPercent}%)
                </span>
                {masteredCount > 0 && (
                  <button
                    onClick={() => persistMastered([])}
                    className={`inline-flex items-center gap-1 text-[11px] hover:underline cursor-pointer ${mutedText}`}
                    title="Đặt lại tiến độ"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Đặt lại</span>
                  </button>
                )}
              </div>
              <div
                className={`w-full max-w-md h-2 rounded-full overflow-hidden ${
                  isAdaptive ? 'bg-[var(--border)]' : 'bg-zinc-200'
                }`}
              >
                <div
                  className={`h-full transition-all duration-300 ${
                    isAdaptive ? 'bg-[var(--accent)]' : 'bg-[#BD5332]'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                onClick={() => setShowOriginalEn((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  showOriginalEn
                    ? accentBadge
                    : `${cardSurface} hover:opacity-85`
                }`}
              >
                <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showOriginalEn ? 'Đang hiện câu gốc EN' : 'Hiện câu gốc EN'}</span>
              </button>

              <button
                onClick={toggleAllFiltered}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer shadow-2xs ${accentBg}`}
              >
                {allFilteredOpen ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ẩn tất cả đáp án</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Mở tất cả đáp án</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col md:flex-row gap-3 pt-2 border-t border-current/10">
            <div className="relative flex-1">
              <Search
                className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${mutedText}`}
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm câu hỏi, đáp án hoặc tag (vd: XSS, Fiber, CLS, cookie, hydration...)"
                className={`w-full pl-9 pr-3 py-2 rounded-lg border text-xs sm:text-sm outline-none transition-colors ${cardSurface} focus:border-[#BD5332]`}
                aria-label="Tìm kiếm câu hỏi phỏng vấn"
              />
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-lg border text-xs font-mono shrink-0 overflow-x-auto bg-transparent border-current/15">
              {(['Tất cả', 'Mid', 'Senior'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedLevel === lvl
                      ? `${accentBadge} border font-bold`
                      : `${mutedText} hover:opacity-80`
                  }`}
                >
                  {lvl === 'Tất cả' ? 'Mọi cấp độ' : lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {INTERVIEW_CATEGORIES.map((cat) => {
              const count =
                cat === 'Tất cả'
                  ? SENIOR_FRONTEND_QA.length
                  : SENIOR_FRONTEND_QA.filter((q) => q.category === cat).length;
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? `${accentBadge} font-bold`
                      : `${cardSurface} ${mutedText} hover:opacity-85`
                  }`}
                >
                  {cat} <span className="font-mono opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Questions List */}
      <section className="space-y-3" aria-label="Danh sách câu hỏi phỏng vấn">
        {filteredQuestions.length === 0 ? (
          <div className={`rounded-xl border p-8 text-center space-y-2 ${cardSurface}`}>
            <p className="font-serif font-bold text-lg">Không tìm thấy câu hỏi phù hợp</p>
            <p className={`text-sm ${mutedText}`}>
              Hãy thử xoá bộ lọc hoặc tìm với từ khoá khác như &ldquo;React&rdquo;, &ldquo;CDN&rdquo;, &ldquo;JWT&rdquo;.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Tất cả');
                setSelectedLevel('Tất cả');
                setSearchQuery('');
              }}
              className={`mt-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${accentBg}`}
            >
              Hiển thị lại cả 30 câu
            </button>
          </div>
        ) : (
          filteredQuestions.map((item) => {
            const isOpen = Boolean(openAnswers[item.id]);
            const isMastered = masteredIds.includes(item.id);
            const numLabel = String(item.id).padStart(2, '0');

            return (
              <div
                key={item.id}
                id={`qa-${item.id}`}
                className={`rounded-xl border transition-all shadow-2xs overflow-hidden ${cardSurface} ${
                  isMastered ? 'ring-1 ring-emerald-500/35' : ''
                }`}
              >
                {/* Question Header */}
                <div className="p-4 sm:p-5 flex items-start gap-3 sm:gap-4">
                  <span
                    className={`font-mono text-xs font-bold px-2 py-1 rounded-md border shrink-0 mt-0.5 ${accentBadge}`}
                  >
                    {numLabel}
                  </span>

                  <div className="flex-1 min-w-0 space-y-2">
                    <button
                      onClick={() => toggleAnswer(item.id)}
                      className="w-full text-left flex items-start justify-between gap-3 group cursor-pointer"
                      aria-expanded={isOpen}
                      aria-controls={`qa-answer-${item.id}`}
                    >
                      <div className="space-y-1">
                        <h2 className="font-serif font-bold text-base sm:text-lg leading-snug group-hover:opacity-80 transition-opacity">
                          {item.id}. {item.question}
                        </h2>
                        {showOriginalEn && (
                          <p className={`text-xs font-mono italic ${mutedText}`}>
                            EN: {item.originalQuestion}
                          </p>
                        )}
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 mt-0.5 transition-transform duration-200 ${mutedText} ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Meta row */}
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <span
                        className={`text-[11px] font-mono px-2 py-0.5 rounded border ${subtleSurface}`}
                      >
                        {item.category}
                      </span>
                      <span
                        className={`text-[11px] font-mono px-2 py-0.5 rounded border font-semibold ${
                          item.level === 'Senior'
                            ? 'border-amber-300/70 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                            : 'border-sky-300/70 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                        }`}
                      >
                        {item.level}
                      </span>

                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${
                            isAdaptive ? 'bg-[var(--bg-subtle)] text-[var(--text-muted)]' : 'bg-zinc-100 text-zinc-600'
                          }`}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Collapsible Answer Body */}
                {isOpen && (
                  <div
                    id={`qa-answer-${item.id}`}
                    className={`px-4 sm:px-5 pb-5 pt-3 border-t space-y-4 animate-in fade-in ${
                      isAdaptive ? 'border-[var(--border)] bg-[var(--bg-subtle)]/40' : 'border-zinc-100 bg-[#FBF9F7]/60'
                    }`}
                  >
                    <div className={`text-sm sm:text-[15px] leading-relaxed whitespace-pre-line ${bodyText}`}>
                      {item.answer}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-current/10">
                      <button
                        onClick={() => toggleMastered(item.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                          isMastered
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                            : `${cardSurface} ${mutedText} hover:opacity-85`
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isMastered ? 'Đã nắm vững' : 'Đánh dấu đã thuộc'}</span>
                      </button>

                      {item.relatedTopicId && item.relatedTopicLabel && (
                        onNavigateTopic ? (
                          <button
                            onClick={() => onNavigateTopic(item.relatedTopicId!)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold transition-colors cursor-pointer ${accentBadge} hover:opacity-85`}
                          >
                            <span>Thực hành: {item.relatedTopicLabel}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </button>
                        ) : (
                          <Link
                            href={`/workbench?topic=${item.relatedTopicId}`}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold transition-colors ${accentBadge} hover:opacity-85`}
                          >
                            <span>Thực hành: {item.relatedTopicLabel}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>

      {/* Attribution Footer */}
      <footer className={`rounded-xl border p-4 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${subtleSurface}`}>
        <p className={mutedText}>
          Nội dung được biên dịch &amp; Việt hoá từ bộ 30 câu hỏi phỏng vấn Mid &amp; Senior Frontend của{' '}
          <a
            href="https://theseniordev.com/senior-software-engineer-mental-models/frontend-interview-questions/"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold underline hover:opacity-80 ${accentText}`}
          >
            theSeniorDev
          </a>
          .
        </p>
        {isAdaptive && (
          <Link
            href="/workbench?topic=senior-frontend-qa"
            className={`font-mono font-semibold inline-flex items-center gap-1 ${accentText} hover:underline shrink-0`}
          >
            <span>Mở trong Workbench</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        )}
      </footer>
    </article>
  );
}
