"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type Toast = { message: string; onUndo: () => void };
const UndoContext = createContext<(t: Toast) => void>(() => {});

/** Show "Cleared … · Undo" after a reversible clear, instead of asking "Are you sure?". */
export const useUndo = () => useContext(UndoContext);

/**
 * Its life is a CSS animation (about 3 s), so hovering or focusing the toast pauses it.
 * Under reduced motion it holds without moving for the same time (see `.undo-toast` in globals.css).
 */
export function UndoProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<(Toast & { id: number }) | null>(null);
  const show = useCallback((t: Toast) => setToast({ ...t, id: Date.now() }), []);
  return (
    <UndoContext.Provider value={show}>
      {children}
      <div className="undo-region" role="status" aria-live="polite">
        {toast && (
          <div key={toast.id} className="undo-toast"
            onAnimationEnd={(e) => { if (/undo-(life|hold)/.test(e.animationName)) setToast(null); }}>
            <span>{toast.message}</span>
            <button type="button" className="undo-btn" onClick={() => { setToast(null); toast.onUndo(); }}>Undo</button>
            <button type="button" className="undo-x" aria-label="Dismiss" onClick={() => setToast(null)}>×</button>
          </div>
        )}
      </div>
    </UndoContext.Provider>
  );
}
