'use client';

// Screen frame pieces: the header with the 5-step progress bar, the title block, the
// scrolling content area and the bottom action bar.

import Link from 'next/link';
import { useEffect, useRef, type ReactNode } from 'react';
import { BackIcon, LogoIcon } from './icons';

export function AppHeader({ step, backHref }: { step: number; backHref?: string }) {
  return (
    <header className="header">
      <div className="header-row">
        {backHref ? (
          <Link href={backHref} className="back-btn" aria-label="Back"><BackIcon /></Link>
        ) : (
          <div className="logo">
            <span className="logo-mark"><LogoIcon /></span>
            <span className="logo-text">Swim Club</span>
          </div>
        )}
        <span className="step-count">Step {step} of 5</span>
      </div>
      <div className="progress" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((x) => <span key={x} className={x <= step ? 'on' : undefined} />)}
      </div>
    </header>
  );
}

/** Page title. Takes focus when the screen opens so screen readers announce it. */
export function ScreenIntro({ title, lede }: { title: string; lede?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return (
    <div className="intro">
      <h1 ref={ref} tabIndex={-1}>{title}</h1>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}

export function Content({ children, className }: { children: ReactNode; className?: string }) {
  return <main className={`content${className ? ' ' + className : ''}`}>{children}</main>;
}

type ActionBarProps = {
  children?: ReactNode;
  label?: string;
  onClick?: () => void;
  /** When set, the button is disabled and this hint explains why. */
  hint?: string | false;
  note?: [string, string];
};

/** Sticky bottom bar with the main action, in thumb reach. */
export function ActionBar({ children, label, onClick, hint, note }: ActionBarProps) {
  return (
    <footer className="footer">
      {note && (
        <div className="footer-note">
          <span className="muted" style={{ fontWeight: 700 }}>{note[0]}</span>
          <span style={{ fontWeight: 800 }}>{note[1]}</span>
        </div>
      )}
      {children ?? (
        <>
          <button type="button" className="primary-btn" disabled={!!hint} onClick={onClick}>{label}</button>
          {hint && <span className="footer-hint">{hint}</span>}
        </>
      )}
    </footer>
  );
}

export function DetailPanel({ icon, eyebrow, children, footnote }: { icon: ReactNode; eyebrow: string; children: ReactNode; footnote?: string }) {
  return (
    <div className="panel">
      <div className="panel-row">
        <span className="icon-tile sm" style={{ background: 'var(--teal-soft)' }}>{icon}</span>
        <span className="card-body">
          <span className="muted" style={{ fontSize: 13, fontWeight: 700 }}>{eyebrow}</span>
          {children}
        </span>
      </div>
      {footnote && <p className="muted" style={{ margin: 0, fontSize: 14, lineHeight: 1.45 }}>{footnote}</p>}
    </div>
  );
}
