import type { FC, HTMLAttributes, ReactElement } from "react";
import cn from "clsx";

interface Props extends HTMLAttributes<HTMLSpanElement> {
  size?: SpinnerSizes;
  color?: SpinnerColors;
}

type SpinnerSizes = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl";

type SpinnerColors = "current" | "white" | "primary";

const sizeStyles: Record<SpinnerSizes, string> = {
  xs: "size-3",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-4.5",
  xl: "size-5",
  "2xl": "size-6",
  "3xl": "size-8",
  "4xl": "size-10",
  "5xl": "size-12",
  "6xl": "size-14",
  "7xl": "size-16",
};

const colorStyles: Record<SpinnerColors, string> = {
  current: "text-current",
  white: "text-white",
  primary: "text-black",
};

const Spinner: FC<Props> = ({
  size = "md",
  color = "current",
  className = undefined,
  ...props
}): ReactElement => {

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block border-2 border-current border-t-transparent rounded-full animate-spin shrink-0",
        sizeStyles[size],
        colorStyles[color],
        className
      )}
      {...props}
    />
  );

};

export type { Props as SpinnerProps, SpinnerSizes, SpinnerColors };

export default Spinner;
