import { ReactNode } from 'react';

interface LayoutProps {
  onNewNote: () => void;
  sidebar: ReactNode;
  main: ReactNode;
}

export function Layout({ onNewNote, sidebar, main }: LayoutProps) {
  return (
    <div className="flex h-screen flex-col bg-background">
      {/* 헤더 */}
      <header className="shrink-0 border-b border-border bg-card px-6 py-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-between gap-4">
          <h1
            className="text-2xl font-bold text-foreground"
            style={{ fontFamily: 'Boogaloo, sans-serif' }}
          >
            📝 Notes
          </h1>
          <button
            onClick={onNewNote}
            className="rounded-xl bg-foreground px-4 py-2 text-sm font-semibold text-card transition-opacity hover:opacity-75"
          >
            + 새 노트
          </button>
        </div>
      </header>

      {/* 바디 */}
      <div className="flex min-h-0 flex-1">
        {/* 사이드바 */}
        <div className="w-72 shrink-0 space-y-2 overflow-y-auto border-r border-border bg-muted/50 p-3">
          {sidebar}
        </div>

        {/* 메인 */}
        <main className="flex-1 overflow-y-auto p-8">{main}</main>
      </div>
    </div>
  );
}
