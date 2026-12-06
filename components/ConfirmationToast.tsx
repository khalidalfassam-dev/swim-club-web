'use client';

import { useEffect } from 'react';
import { useEnrolment } from '@/lib/store';
import { CloseIcon, TickIcon } from './icons';

/** A short message at the top of the screen after something is saved or paid. Hides after 4 seconds. */
export default function ConfirmationToast() {
  const { toast, dismissToast } = useEnrolment();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(dismissToast, 4000);
    return () => clearTimeout(t);
  }, [toast, dismissToast]);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.id}>
          <span className="toast-icon"><TickIcon size={16} /></span>
          <span className="toast-text">{toast.message}</span>
          <button type="button" className="toast-close" onClick={dismissToast} aria-label="Dismiss">
            <CloseIcon />
          </button>
        </div>
      )}
    </div>
  );
}
