"use client";

import type { FC, ReactElement } from "react";
import type { IconNames } from "@/shared/components/ui/Icon";
import type { ToastRecord, ToastVariants } from "@/shared/components/ui/Toast/Toast.types";
import { useEffect } from "react";
import { motion } from "framer-motion";
import cn from "clsx";
import Button from "@/shared/components/ui/Button";
import Icon from "@/shared/components/ui/Icon";
import Typography from "@/shared/components/ui/Typography";

interface ToastItemProps {
  toast: ToastRecord;
  onDismiss: (id: string) => void;
}

interface ToastVariantStyle {
  container: string;
  iconBg: string;
  iconName: IconNames;
}

const variantStyles: Record<ToastVariants, ToastVariantStyle> = {
  info: {
    container: "bg-white border-neutral-200 text-black shadow-lg shadow-black/5",
    iconBg: "bg-[#276EF1]/10 text-[#276EF1]",
    iconName: "info",
  },
  success: {
    container: "bg-white border-[#05944F]/20 text-black shadow-lg shadow-black/5",
    iconBg: "bg-[#05944F]/10 text-[#05944F]",
    iconName: "check",
  },
  warning: {
    container: "bg-white border-[#FFC043]/40 text-black shadow-lg shadow-black/5",
    iconBg: "bg-[#FFC043]/20 text-[#9F6402]",
    iconName: "warning",
  },
  error: {
    container: "bg-white border-[#E11900]/20 text-black shadow-lg shadow-black/5",
    iconBg: "bg-[#E11900]/10 text-[#E11900]",
    iconName: "x",
  },
};

const ToastItem: FC<ToastItemProps> = ({
  toast,
  onDismiss,
}): ReactElement => {

  const { id, title, message, variant = "info", duration = 4000 } = toast;

  const currentVariant = variantStyles[variant];

  const dismissHandler = (): void => {
    onDismiss(id);
  };

  useEffect(
    () => {

      if (duration === undefined || duration <= 0) {
        return;
      }

      const timer = setTimeout(
        () => {
          onDismiss(id);
        },
        duration
      );

      return (): void => {
        clearTimeout(timer);
      };

    },
    [duration, id, onDismiss]
  );

  return (
    <motion.div
      layout
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.95 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className={cn(
        "pointer-events-auto flex items-center gap-x-3 w-full max-w-sm px-4 py-2 rounded-xl border select-none",
        title && "items-start",
        currentVariant.container
      )}
    >
      <div
        className={cn(
          "shrink-0 size-8 rounded-lg flex items-center justify-center",
          currentVariant.iconBg
        )}
      >
        <Icon name={currentVariant.iconName} size="lg" color="current" />
      </div>
      <div className="flex-1 min-w-0 space-y-0.5">
        {
          title && (
            <Typography as="h6" variant="title-sm" color="primary" className="font-semibold truncate">
              { title }
            </Typography>
          )
        }
        <Typography as="p" variant="body-sm" color="secondary" className="leading-snug wrap-break-word">
          { message }
        </Typography>
      </div>
      {
        duration === undefined && (
          <Button
            variant="text"
            color="neutral"
            size="xs"
            compact
            onClick={dismissHandler}
            aria-label="Dismiss toast"
            className="shrink-0 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"
            leftIcon="x"
          />
        )
      }
    </motion.div>
  );

};

export default ToastItem;
