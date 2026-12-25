"use client";

import type { ToastContextValue } from "@/shared/components/ui/Toast/Toast.types";
import { useContext } from "react";
import { ToastContext } from "@/shared/components/ui/Toast/ToastProvider";

const useToast = (): ToastContextValue => {

  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }

  return context;

};

export default useToast;
