export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
        <p>TechQuizzes — practice quizzes for people who work on computers.</p>
        <p className="font-mono text-xs text-slate/80">no login required · your results stay on this device</p>
      </div>
    </footer>
  );
}
