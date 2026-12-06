'use client';

// Enrolment state shared by every page. No database or login: it lives in memory and in
// sessionStorage, so a refresh or the phone's back button doesn't lose the parent's choices.

import { useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { GROUPS, SEASONS, byId, type ShiftId } from './data';
import { describeChildren, totals, type ChildPlan } from './pricing';

export type Draft = { period: string | null; shift: ShiftId | null; group: string | null };
export type Booking = { ref: string; seasonId: string; children: ChildPlan[]; total: number };

type State = {
  season: string | null;
  children: ChildPlan[];
  draft: Draft;
  method: string;
  phone: string;
  booking: Booking | null;
};

type Toast = { id: number; message: string } | null;

const emptyDraft = (): Draft => ({ period: null, shift: null, group: null });
const initialState = (): State => ({ season: null, children: [], draft: emptyDraft(), method: 'phone', phone: '', booking: null });
const STORAGE_KEY = 'swim-club-enrolment';

type Ctx = {
  state: State;
  /** False until saved state has been read back after a reload. */
  ready: boolean;
  toast: Toast;
  chooseSeason: (id: string) => void;
  startChild: () => void;
  setDraft: <K extends keyof Draft>(key: K, value: Draft[K]) => void;
  saveChild: () => number;
  removeChild: (index: number) => void;
  setMethod: (id: string) => void;
  setPhone: (phone: string) => void;
  completePayment: () => Booking | null;
  reset: () => void;
  showToast: (message: string) => void;
  dismissToast: () => void;
};

const EnrolmentContext = createContext<Ctx | null>(null);

export function EnrolmentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initialState);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<Toast>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) setState({ ...initialState(), ...JSON.parse(saved) });
    } catch { /* ignore broken storage */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* private mode */ }
  }, [state, ready]);

  const showToast = useCallback((message: string) => setToast({ id: Date.now(), message }), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const chooseSeason = useCallback((id: string) => {
    const season = byId(SEASONS, id);
    if (!season || !season.open) return;
    // Children are tied to a season's periods, so a different season starts over.
    setState((s) => (s.season === id ? s : { ...s, season: id, children: [], draft: emptyDraft(), booking: null }));
  }, []);

  const startChild = useCallback(() => setState((s) => ({ ...s, draft: emptyDraft(), booking: null })), []);

  const setDraft = useCallback(<K extends keyof Draft>(key: K, value: Draft[K]) => {
    setState((s) => {
      const draft = { ...s.draft, [key]: value };
      // A new time can make the chosen group full: drop it so it isn't saved by mistake.
      if (key === 'shift' && draft.group) {
        const g = byId(GROUPS, draft.group);
        if (g && value && g.spots[value as ShiftId] === 0) draft.group = null;
      }
      return { ...s, draft };
    });
  }, []);

  const saveChild = useCallback(() => {
    const { period, shift, group } = state.draft;
    if (!period || !shift || !group) return state.children.length;
    const next = state.children.length + 1;
    // The draft is kept until the next "Add a child", so the page being left doesn't
    // redirect itself while the router moves on.
    setState((s) => ({ ...s, children: [...s.children, { period, shift, group }] }));
    return next;
  }, [state.draft, state.children.length]);

  const removeChild = useCallback((index: number) => {
    setState((s) => ({ ...s, children: s.children.filter((_, i) => i !== index) }));
  }, []);

  const setMethod = useCallback((id: string) => setState((s) => ({ ...s, method: id })), []);
  const setPhone = useCallback((phone: string) => setState((s) => ({ ...s, phone })), []);

  // Simulated payment: no real gateway. It always succeeds and makes a booking reference.
  const completePayment = useCallback(() => {
    if (!state.season || !state.children.length) return null;
    const total = totals(describeChildren(state.season, state.children)).total;
    const booking: Booking = {
      ref: 'SC-' + String(Math.floor(10000 + Math.random() * 90000)),
      seasonId: state.season,
      children: state.children,
      total
    };
    setState((s) => ({ ...s, booking }));
    return booking;
  }, [state.season, state.children]);

  const reset = useCallback(() => setState(initialState()), []);

  const value = useMemo<Ctx>(() => ({
    state, ready, toast, chooseSeason, startChild, setDraft, saveChild, removeChild,
    setMethod, setPhone, completePayment, reset, showToast, dismissToast
  }), [state, ready, toast, chooseSeason, startChild, setDraft, saveChild, removeChild,
    setMethod, setPhone, completePayment, reset, showToast, dismissToast]);

  return <EnrolmentContext.Provider value={value}>{children}</EnrolmentContext.Provider>;
}

export function useEnrolment() {
  const ctx = useContext(EnrolmentContext);
  if (!ctx) throw new Error('useEnrolment must be used inside EnrolmentProvider');
  return ctx;
}

/** Sends the parent back to `to` when they land on a step they can't use yet (e.g. a fresh tab). */
export function useStepGuard(ok: boolean, to: string) {
  const { ready } = useEnrolment();
  const router = useRouter();
  useEffect(() => {
    if (ready && !ok) router.replace(to);
  }, [ready, ok, to, router]);
  return ready && ok;
}
