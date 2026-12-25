import type { ElementType, FC, HTMLAttributes, ReactElement, ReactNode, Ref } from "react";
import cn from "clsx";

interface TypographyProps extends Omit<HTMLAttributes<HTMLElement>, "color"> {
  variant: TypographyVariantsProp;
  as?: TypographyTags;
  color?: TypographyColors;
  className?: string;
  children?: ReactNode;
  ref?: Ref<HTMLElement>;
}

type TypographyTags =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "label"
  | "small"
  | "strong"
  | "b"
  | "em"
  | "time"
  | "mark"
  | "del";

type TypographyVariants =
  | "display-lg"
  | "display-sm"
  | "heading-1"
  | "heading-2"
  | "heading-3"
  | "heading-4"
  | "title-lg"
  | "title-sm"
  | "body-lg"
  | "body"
  | "body-sm"
  | "label-lg"
  | "label-sm"
  | "caption"
  | "caption-sm"
  | "badge"
  | "tag"
  | "overline"
  | "number-lg"
  | "number"
  | "number-sm";

interface ResponsiveTypographyVariants {
  base?: TypographyVariants;
  sm?: TypographyVariants;
  md?: TypographyVariants;
  lg?: TypographyVariants;
  xl?: TypographyVariants;
  "2xl"?: TypographyVariants;
}

type TypographyVariantsProp = TypographyVariants | ResponsiveTypographyVariants;

type TypographyColors =
  | "primary"
  | "secondary"
  | "tertiary"
  | "disabled"
  | "link"
  | "inverted"
  | "error"
  | "success"
  | "warning";

const colorStyles: Record<TypographyColors, string> = {
  primary: "text-black",
  secondary: "text-neutral-600",
  tertiary: "text-neutral-500",
  disabled: "text-neutral-400",
  link: "text-[#276EF1]",
  inverted: "text-white",
  error: "text-[#E11900]",
  success: "text-[#05944F]",
  warning: "text-[#9F6402]",
};

const variantStyles: Record<TypographyVariants, string> = {
  "display-lg": "text-4xl font-bold leading-tight tracking-tight",
  "display-sm": "text-3xl font-bold leading-tight tracking-tight",
  "heading-1": "text-2xl font-bold leading-snug",
  "heading-2": "text-xl font-semibold leading-snug",
  "heading-3": "text-lg font-semibold leading-snug",
  "heading-4": "text-base font-semibold leading-normal",
  "title-lg": "text-base font-medium leading-normal",
  "title-sm": "text-sm font-medium leading-normal",
  "body-lg": "text-base font-normal leading-relaxed",
  body: "text-sm font-normal leading-relaxed",
  "body-sm": "text-xs font-normal leading-relaxed",
  "label-lg": "text-sm font-medium leading-none",
  "label-sm": "text-xs font-medium leading-none",
  caption: "text-xs font-normal leading-normal",
  "caption-sm": "text-[11px] font-normal leading-normal",
  badge: "text-[11px] font-medium leading-none",
  tag: "text-xs font-medium leading-none",
  overline: "text-[11px] font-semibold uppercase tracking-wider",
  "number-lg": "text-lg font-semibold tabular-nums",
  number: "text-sm font-medium tabular-nums",
  "number-sm": "text-xs font-medium tabular-nums",
};

const Typography: FC<TypographyProps> = ({
  variant,
  as: Component = "span",
  color = undefined,
  className = undefined,
  children = undefined,
  ref = undefined,
  ...props
}): ReactElement => {

  const Tag = Component as ElementType;

  const resolvedVariantClass = typeof variant === "string"
    ? variantStyles[variant]
    : cn(
      variant.base && variantStyles[variant.base],
      variant.sm && `sm:${variantStyles[variant.sm]}`,
      variant.md && `md:${variantStyles[variant.md]}`,
      variant.lg && `lg:${variantStyles[variant.lg]}`,
      variant.xl && `xl:${variantStyles[variant.xl]}`,
      variant["2xl"] && `2xl:${variantStyles[variant["2xl"]]}`
    );

  return (
    <Tag
      ref={ref}
      className={cn(
        resolvedVariantClass,
        color && colorStyles[color],
        className
      )}
      {...props}
    >
      { children }
    </Tag>
  );

};

export type {
  TypographyProps,
  TypographyTags,
  TypographyVariants,
  ResponsiveTypographyVariants,
  TypographyVariantsProp,
  TypographyColors,
};

export default Typography;
