import type { ReactNode } from "react";

interface ToastOptions {
  message: string;
  title?: string;
  variant?: ToastVariants;
  duration?: number;
}

interface ToastRecord extends ToastOptions {
  id: string;
}

interface ToastContextValue {
  addToast: (options: ToastOptions) => void;
}

interface ToastProviderProps {
  children: ReactNode;
  maxToasts?: number;
}

type ToastVariants = "info" | "success" | "warning" | "error";

export type { ToastOptions, ToastRecord, ToastContextValue, ToastProviderProps, ToastVariants };
