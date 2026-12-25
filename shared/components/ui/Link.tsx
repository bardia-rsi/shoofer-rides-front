"use client";

import type { AnchorHTMLAttributes, FC, ReactElement, Ref } from "react";
import type { LinkProps as NextLinkProps } from "next/link";
import type { ButtonColors, ButtonSizes, ButtonVariants } from "@/shared/components/ui/Button";
import type { IconNames } from "@/shared/components/ui/Icon";
import NextLink from "next/link";
import Icon from "@/shared/components/ui/Icon";
import { getButtonClassName, sizeStyles, variantStyles } from "@/shared/components/ui/Button";

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof NextLinkProps>, NextLinkProps {
  variant?: ButtonVariants;
  color?: ButtonColors;
  size?: ButtonSizes;
  compact?: boolean;
  full?: boolean;
  disabled?: boolean;
  leftIcon?: IconNames;
  rightIcon?: IconNames;
  ref?: Ref<HTMLAnchorElement>;
}

const Link: FC<LinkProps> = ({
  variant = "link",
  color = "primary",
  size = "md",
  compact = false,
  full = false,
  disabled = false,
  leftIcon = undefined,
  rightIcon = undefined,
  className = undefined,
  children = undefined,
  ref = undefined,
  ...props
}): ReactElement => {

  const currentVariant = variantStyles[variant][color];
  const currentSize = sizeStyles[size];

  return (
    <NextLink
      ref={ref}
      aria-disabled={disabled ? "true" : undefined}
      tabIndex={disabled ? -1 : undefined}
      className={getButtonClassName({ variant, color, size, compact, full, className })}
      {...props}
    >
      {
        compact
          ? leftIcon
            ? <Icon name={leftIcon} size={currentSize.compactIcon} color={currentVariant.iconColor} />
            : rightIcon
              ? <Icon name={rightIcon} size={currentSize.compactIcon} color={currentVariant.iconColor} />
              : children
          : (
            <>
              {
                leftIcon && (
                  <Icon name={leftIcon} size={currentSize.normalIcon} color={currentVariant.iconColor} />
                )
              }
              { children }
              {
                rightIcon && (
                  <Icon name={rightIcon} size={currentSize.normalIcon} color={currentVariant.iconColor} />
                )
              }
            </>
          )
      }
    </NextLink>
  );

};

export type { LinkProps };

export default Link;
