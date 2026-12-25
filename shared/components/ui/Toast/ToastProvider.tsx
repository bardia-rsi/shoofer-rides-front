"use client";

import type { FC, ReactElement } from "react";
import type { ToastContextValue, ToastOptions, ToastProviderProps, ToastRecord } from "@/shared/components/ui/Toast/Toast.types";
import { createContext, useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import ToastItem from "@/shared/components/ui/Toast/ToastItem";

const ToastContext = createContext<ToastContextValue | null>(null);

const ToastProvider: FC<ToastProviderProps> = ({
  children,
  maxToasts = 5,
}): ReactElement => {

  const [toasts, setToasts] = useState<Array<ToastRecord>>([]);

  const addToast = useCallback(
    (options: ToastOptions): void => {

      const newToast: ToastRecord = { id: crypto.randomUUID(), ...options };

      setToasts((previous) => [newToast, ...previous].slice(0, maxToasts));

    },
    [maxToasts]
  );

  const dismissToast = useCallback(
    (id: string): void => {
      setToasts((previous) => previous.filter((toast) => toast.id !== id));
    },
    []
  );

  return (
    <ToastContext.Provider value={{ addToast }}>
      { children }
      <aside
        aria-label="Notifications"
        className="fixed top-4 inset-x-0 z-60 flex flex-col items-center gap-y-2 pointer-events-none px-4"
      >
        <AnimatePresence mode="popLayout">
          {
            toasts.map((toast) => {
              return (
                <ToastItem key={toast.id} toast={toast} onDismiss={dismissToast} />
              );
            })
          }
        </AnimatePresence>
      </aside>
    </ToastContext.Provider>
  );

};

export { ToastContext };

export default ToastProvider;
