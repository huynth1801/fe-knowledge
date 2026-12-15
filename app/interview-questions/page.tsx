import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { LandingHeader } from '@/components/landing/LandingHeader';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { SeniorFrontendQaCheatsheet } from '@/components/visualizer/interview/SeniorFrontendQaCheatsheet';

export const metadata: Metadata = {
  title: '30 Câu hỏi Phỏng vấn Frontend (Mid & Senior) | FE Visualizer',
  description:
    'Tổng hợp và Việt hoá 30 câu hỏi phỏng vấn Frontend thực chiến dành cho Mid & Senior Developer: Storage, Performance, Critical CSS, Event Loop, React Fiber, Hydration, XSS, JWT & Micro Frontends.',
};

export default function InterviewQuestionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
      <LandingHeader />

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Quay lại trang chủ</span>
            </Link>
          </div>

          <SeniorFrontendQaCheatsheet variant="adaptive" />
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
