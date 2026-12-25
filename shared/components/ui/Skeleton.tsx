import type { FC, HTMLAttributes, ReactElement, Ref } from "react";
import cn from "clsx";

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  ref?: Ref<HTMLDivElement>;
}

type SkeletonVariant = "rounded" | "circular" | "rectangular";

const variantStyles: Record<SkeletonVariant, string> = {
  rounded: "rounded-lg",
  circular: "rounded-full",
  rectangular: "rounded-none",
};

const Skeleton: FC<SkeletonProps> = ({
  variant = "rounded",
  className = undefined,
  children = undefined,
  ref = undefined,
  ...props
}): ReactElement => {

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden bg-neutral-200/70 animate-pulse select-none",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      { children }
    </div>
  );

};

export type { SkeletonProps, SkeletonVariant };

export default Skeleton;
