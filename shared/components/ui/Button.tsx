"use client";

import type { ButtonHTMLAttributes, FC, ReactElement, Ref } from "react";
import type { IconColors, IconNames, IconSizes } from "@/shared/components/ui/Icon";
import type { SpinnerColors, SpinnerSizes } from "@/shared/components/ui/Spinner";
import cn from "clsx";
import Icon from "@/shared/components/ui/Icon";
import Spinner from "@/shared/components/ui/Spinner";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSizes;
  compact?: boolean;
  full?: boolean;
  loading?: boolean;
  isLoading?: boolean;
  leftIcon?: IconNames;
  rightIcon?: IconNames;
  leftIconClassName?: string;
  rightIconClassName?: string;
  ref?: Ref<HTMLButtonElement>;
}

type ButtonVariants = "fill" | "outline" | "text" | "link";
type ButtonVariant = ButtonVariants;

type ButtonColors = "primary" | "blue" | "neutral" | "danger";
type ButtonColor = ButtonColors;

type ButtonSizes = "2xs" | "xs" | "sm" | "md" | "lg" | "xl";

interface ButtonVariantStyle {
  className: string;
  iconColor: IconColors;
  spinnerColor: SpinnerColors;
}

interface ButtonSizeStyle {
  normal: string;
  compact: string;
  normalIcon: IconSizes;
  compactIcon: IconSizes;
  normalSpinner: SpinnerSizes;
  compactSpinner: SpinnerSizes;
}

interface GetButtonClassNameOptions {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSizes;
  compact?: boolean;
  full?: boolean;
  className?: string;
}

const focusRingStyles: Record<ButtonColor, string> = {
  primary: "focus-visible:ring-black",
  blue: "focus-visible:ring-[#276EF1]",
  neutral: "focus-visible:ring-neutral-400",
  danger: "focus-visible:ring-[#E11900]",
};

const sizeStyles: Record<ButtonSizes, ButtonSizeStyle> = {
  "2xs": {
    normal: "h-5 px-1.5 text-[10px] gap-x-0.5 rounded",
    compact: "size-4 p-0 shrink-0 rounded-full",
    normalIcon: "xs",
    compactIcon: "xs",
    normalSpinner: "xs",
    compactSpinner: "xs",
  },
  xs: {
    normal: "h-7 px-2.5 text-xs gap-x-1 rounded-md",
    compact: "size-7 p-0 shrink-0 rounded-md",
    normalIcon: "xs",
    compactIcon: "sm",
    normalSpinner: "xs",
    compactSpinner: "sm",
  },
  sm: {
    normal: "h-8 px-3 text-xs gap-x-1.5 rounded-lg",
    compact: "size-8 p-0 shrink-0 rounded-lg",
    normalIcon: "sm",
    compactIcon: "md",
    normalSpinner: "sm",
    compactSpinner: "md",
  },
  md: {
    normal: "h-10 px-5 text-sm gap-x-2 rounded-lg",
    compact: "size-10 p-0 shrink-0 rounded-lg",
    normalIcon: "md",
    compactIcon: "xl",
    normalSpinner: "md",
    compactSpinner: "xl",
  },
  lg: {
    normal: "h-12 px-6 text-base gap-x-2.5 rounded-xl",
    compact: "size-12 p-0 shrink-0 rounded-xl",
    normalIcon: "lg",
    compactIcon: "2xl",
    normalSpinner: "lg",
    compactSpinner: "2xl",
  },
  xl: {
    normal: "h-14 px-8 text-lg gap-x-3 rounded-xl",
    compact: "size-14 p-0 shrink-0 rounded-xl",
    normalIcon: "xl",
    compactIcon: "3xl",
    normalSpinner: "xl",
    compactSpinner: "3xl",
  },
};

const linkSizeStyles: Record<ButtonSizes, string> = {
  "2xs": "text-[10px] gap-x-0.5",
  xs: "text-xs gap-x-1",
  sm: "text-xs gap-x-1.5",
  md: "text-sm gap-x-2",
  lg: "text-base gap-x-2.5",
  xl: "text-lg gap-x-3",
};

const variantStyles: Record<ButtonVariant, Record<ButtonColor, ButtonVariantStyle>> = {
  fill: {
    primary: {
      className: "bg-black text-white hover:bg-neutral-800 active:bg-neutral-900 disabled:bg-neutral-200 disabled:text-neutral-400",
      iconColor: "white",
      spinnerColor: "white",
    },
    blue: {
      className: "bg-[#276EF1] text-white hover:bg-[#1E56BE] active:bg-[#174291] disabled:bg-neutral-200 disabled:text-neutral-400",
      iconColor: "white",
      spinnerColor: "white",
    },
    neutral: {
      className: "bg-neutral-100 text-black hover:bg-neutral-200 active:bg-neutral-300 disabled:bg-neutral-100 disabled:text-neutral-400",
      iconColor: "current",
      spinnerColor: "current",
    },
    danger: {
      className: "bg-[#E11900] text-white hover:bg-[#AB1300] active:bg-[#870F00] disabled:bg-neutral-200 disabled:text-neutral-400",
      iconColor: "white",
      spinnerColor: "white",
    },
  },
  outline: {
    primary: {
      className: "border border-black text-black bg-transparent hover:bg-neutral-100 active:bg-neutral-200 disabled:border-neutral-200 disabled:text-neutral-400",
      iconColor: "primary",
      spinnerColor: "primary",
    },
    blue: {
      className: "border border-[#276EF1] text-[#276EF1] bg-transparent hover:bg-blue-50 active:bg-blue-100 disabled:border-neutral-200 disabled:text-neutral-400",
      iconColor: "current",
      spinnerColor: "current",
    },
    neutral: {
      className: "border border-neutral-300 text-neutral-900 bg-transparent hover:bg-neutral-100 active:bg-neutral-200 disabled:border-neutral-200 disabled:text-neutral-400",
      iconColor: "current",
      spinnerColor: "current",
    },
    danger: {
      className: "border border-[#E11900] text-[#E11900] bg-transparent hover:bg-red-50 active:bg-red-100 disabled:border-neutral-200 disabled:text-neutral-400",
      iconColor: "current",
      spinnerColor: "current",
    },
  },
  text: {
    primary: {
      className: "text-black bg-transparent hover:bg-neutral-100 active:bg-neutral-200 disabled:text-neutral-400",
      iconColor: "primary",
      spinnerColor: "primary",
    },
    blue: {
      className: "text-[#276EF1] bg-transparent hover:bg-blue-50 active:bg-blue-100 disabled:text-neutral-400",
      iconColor: "current",
      spinnerColor: "current",
    },
    neutral: {
      className: "text-neutral-700 bg-transparent hover:bg-neutral-100 active:bg-neutral-200 disabled:text-neutral-400",
      iconColor: "current",
      spinnerColor: "current",
    },
    danger: {
      className: "text-[#E11900] bg-transparent hover:bg-red-50 active:bg-red-100 disabled:text-neutral-400",
      iconColor: "current",
      spinnerColor: "current",
    },
  },
  link: {
    primary: {
      className: "text-black border-b border-transparent hover:border-black pb-0.5 rounded-none disabled:text-neutral-400 disabled:hover:border-transparent",
      iconColor: "primary",
      spinnerColor: "primary",
    },
    blue: {
      className: "text-[#276EF1] border-b border-transparent hover:border-[#276EF1] pb-0.5 rounded-none disabled:text-neutral-400 disabled:hover:border-transparent",
      iconColor: "current",
      spinnerColor: "current",
    },
    neutral: {
      className: "text-neutral-700 border-b border-transparent hover:border-neutral-700 pb-0.5 rounded-none disabled:text-neutral-400 disabled:hover:border-transparent",
      iconColor: "current",
      spinnerColor: "current",
    },
    danger: {
      className: "text-[#E11900] border-b border-transparent hover:border-[#E11900] pb-0.5 rounded-none disabled:text-neutral-400 disabled:hover:border-transparent",
      iconColor: "current",
      spinnerColor: "current",
    },
  },
};

const getButtonClassName = ({
  variant = "fill",
  color = "primary",
  size = "md",
  compact = false,
  full = false,
  className = undefined,
}: GetButtonClassNameOptions): string => {
  const isLink = variant === "link";
  const resolvedSize = isLink
    ? linkSizeStyles[size]
    : compact
      ? sizeStyles[size].compact
      : sizeStyles[size].normal;

  return cn(
    "inline-flex items-center justify-center font-medium whitespace-nowrap select-none cursor-pointer",
    "transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed disabled:pointer-events-none",
    focusRingStyles[color],
    resolvedSize,
    variantStyles[variant][color].className,
    full && "w-full",
    className
  );
};

const Button: FC<ButtonProps> = ({
  type = "button",
  variant = "fill",
  color = "primary",
  size = "md",
  compact = false,
  full = false,
  loading = false,
  isLoading = false,
  disabled = false,
  leftIcon = undefined,
  rightIcon = undefined,
  leftIconClassName = undefined,
  rightIconClassName = undefined,
  className = undefined,
  children = undefined,
  ref = undefined,
  ...props
}): ReactElement => {
  const activeLoading = loading || isLoading;
  const variantStyle = variantStyles[variant][color];
  const sizeStyle = sizeStyles[size];
  const iconSize = compact ? sizeStyle.compactIcon : sizeStyle.normalIcon;
  const spinnerSize = compact ? sizeStyle.compactSpinner : sizeStyle.normalSpinner;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || activeLoading}
      aria-busy={activeLoading || undefined}
      className={getButtonClassName({ variant, color, size, compact, full, className })}
      {...props}
    >
      {activeLoading ? (
        <Spinner size={spinnerSize} color="current" />
      ) : (
        leftIcon && (
          <Icon
            name={leftIcon}
            size={iconSize}
            color={variantStyle.iconColor}
            className={leftIconClassName}
          />
        )
      )}
      {!compact && children}
      {compact && !activeLoading && !leftIcon && !rightIcon && children}
      {!activeLoading && rightIcon && (
        <Icon
          name={rightIcon}
          size={iconSize}
          color={variantStyle.iconColor}
          className={rightIconClassName}
        />
      )}
    </button>
  );
};

export type {
  ButtonProps,
  ButtonVariant,
  ButtonVariants,
  ButtonColor,
  ButtonColors,
  ButtonSizes,
  GetButtonClassNameOptions,
};

export { getButtonClassName, sizeStyles, variantStyles };

export default Button;
