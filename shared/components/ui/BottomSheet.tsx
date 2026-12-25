"use client";

import type { Dispatch, FC, PointerEvent as ReactPointerEvent, ReactElement, ReactNode, SetStateAction } from "react";
import type { PanInfo } from "framer-motion";
import { useId } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import cn from "clsx";
import useScrollLock from "@/shared/hooks/useScrollLock";
import Button from "@/shared/components/ui/Button";
import Typography from "@/shared/components/ui/Typography";

interface BottomSheetProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  size?: BottomSheetSizes;
  title?: string;
  description?: string;
  closeOnOverlayClick?: boolean;
  showCloseButton?: boolean;
  showDragHandle?: boolean;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
  overlayClassName?: string;
}

type BottomSheetSizes = "sm" | "md" | "lg" | "xl" | "full";

const sizeStyles: Record<BottomSheetSizes, string> = {
  sm: "max-h-[35dvh]",
  md: "max-h-[50dvh]",
  lg: "max-h-[70dvh]",
  xl: "max-h-[85dvh]",
  full: "max-h-dvh",
};

const BottomSheet: FC<BottomSheetProps> = ({
  isOpen,
  setIsOpen,
  size = "full",
  title = undefined,
  description = undefined,
  closeOnOverlayClick = true,
  showCloseButton = false,
  showDragHandle = true,
  children = undefined,
  footer = undefined,
  className = undefined,
  overlayClassName = undefined,
}): ReactElement | null => {

  const generatedId = useId();

  const titleId = `${generatedId}-title`;
  const descriptionId = `${generatedId}-desc`;

  const dragControls = useDragControls();

  useScrollLock(isOpen);

  const backdropClickHandler = (): void => {
    if (closeOnOverlayClick) {
      setIsOpen(false);
    }
  };

  const closeButtonClickHandler = (): void => {
    setIsOpen(false);
  };

  const dragHandlePointerDownHandler = (event: ReactPointerEvent<HTMLDivElement>): void => {
    dragControls.start(event);
  };

  const dragEndHandler = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo): void => {
    if (info.offset.y > 20) {
      setIsOpen(false);
    }
  };

  if (typeof document === "undefined") {
    return null;
  }

  const hasHeader = Boolean(title || description || showCloseButton);

  return createPortal(
    <AnimatePresence>
      {
        isOpen && (
          <div
            role="presentation"
            className={cn(
              "fixed inset-0 z-50 flex flex-col justify-end select-none",
              overlayClassName
            )}
          >
            <motion.div
              onClick={backdropClickHandler}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="fixed inset-0 bg-neutral-950/40 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={title ? titleId : undefined}
              aria-describedby={description ? descriptionId : undefined}
              drag="y"
              dragListener={false}
              dragControls={dragControls}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.2, bottom: 0.6 }}
              onDragEnd={dragEndHandler}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "relative z-10 w-full bg-white border-t border-neutral-200",
                "shadow-2xl shadow-neutral-950/15 flex flex-col",
                "rounded-t-3xl touch-none",
                sizeStyles[size],
                className
              )}
            >
              <div
                aria-hidden="true"
                className="absolute top-full inset-x-0 h-screen bg-white pointer-events-none"
              />
              {
                showDragHandle && (
                  <div
                    onPointerDown={dragHandlePointerDownHandler}
                    className={cn(
                      "w-full flex items-center justify-center pt-3 pb-2",
                      "cursor-grab active:cursor-grabbing touch-none select-none"
                    )}
                  >
                    <div className="w-12 h-1.5 rounded-full bg-neutral-300" />
                  </div>
                )
              }
              {
                hasHeader && (
                  <div className="flex items-center justify-between px-6 pt-3 pb-4 border-b border-neutral-100 gap-x-4">
                    <div className="flex flex-col gap-y-1 min-w-0 flex-1">
                      {
                        title && (
                          <Typography
                            id={titleId}
                            as="h4"
                            variant="title-lg"
                            color="primary"
                            className="font-bold truncate"
                          >
                            { title }
                          </Typography>
                        )
                      }
                      {
                        description && (
                          <Typography
                            id={descriptionId}
                            as="p"
                            variant="body-sm"
                            color="secondary"
                            className="leading-snug"
                          >
                            { description }
                          </Typography>
                        )
                      }
                    </div>
                    {
                      showCloseButton && (
                        <Button
                          variant="text"
                          color="neutral"
                          size="sm"
                          compact
                          onClick={closeButtonClickHandler}
                          aria-label="Close bottom sheet"
                          className="shrink-0 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"
                          leftIcon="x"
                        />
                      )
                    }
                  </div>
                )
              }
              <div className="px-6 py-5 overflow-y-auto flex-1">
                { children }
              </div>
              {
                footer && (
                  <div
                    className={cn(
                      "flex items-center justify-end px-6 py-4 bg-neutral-50/70",
                      "border-t border-neutral-100 gap-x-3"
                    )}
                  >
                    { footer }
                  </div>
                )
              }
            </motion.div>
          </div>
        )
      }
    </AnimatePresence>,
    document.body
  );

};

export type { BottomSheetProps, BottomSheetSizes };

export default BottomSheet;
