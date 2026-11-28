import { STUDENT_PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-white/10 pt-8 pb-24 sm:pb-28">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <p>
          © 2026 {STUDENT_PROFILE.name} · {STUDENT_PROFILE.college}
        </p>

        <div className="flex items-center gap-5">
          <a
            href="#projects"
            className="hover:text-[#111113] dark:hover:text-white transition-colors whitespace-nowrap"
          >
            Projects
          </a>
          <a
            href="#coursework"
            className="hover:text-[#111113] dark:hover:text-white transition-colors whitespace-nowrap"
          >
            Coursework
          </a>
          <a
            href="#top"
            className="hover:text-[#111113] dark:hover:text-white transition-colors whitespace-nowrap"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
