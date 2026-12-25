import type { ComponentType, FC, ReactElement, SVGAttributes } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Banknote,
  Car,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronUp,
  CreditCard,
  Info,
  MapPin,
  Minus,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import cn from "clsx";

interface Props extends SVGAttributes<SVGElement> {
  name: IconNames;
  size?: IconSizes;
  color?: IconColors;
}

type IconNames =
  | "arrow-down"
  | "arrow-left"
  | "arrow-right"
  | "banknote"
  | "car"
  | "caret-double-left"
  | "caret-double-right"
  | "caret-left"
  | "caret-right"
  | "caret-up"
  | "check"
  | "checks"
  | "credit-card"
  | "info"
  | "magnifying-glass"
  | "map-pin"
  | "minus"
  | "plus"
  | "refresh"
  | "sliders"
  | "warning"
  | "x";

type IconSizes = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl";

type IconColors = "current" | "white" | "primary";

const sizeStyles: Record<IconSizes, string> = {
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

const colorStyles: Record<IconColors, string> = {
  current: "text-current",
  white: "text-white",
  primary: "text-black",
};

const iconMap: Record<IconNames, ComponentType<SVGAttributes<SVGElement>>> = {
  "arrow-down": ArrowDown,
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  banknote: Banknote,
  car: Car,
  "caret-double-left": ChevronsLeft,
  "caret-double-right": ChevronsRight,
  "caret-left": ChevronLeft,
  "caret-right": ChevronRight,
  "caret-up": ChevronUp,
  check: Check,
  checks: CheckCheck,
  "credit-card": CreditCard,
  info: Info,
  "magnifying-glass": Search,
  "map-pin": MapPin,
  minus: Minus,
  plus: Plus,
  refresh: RefreshCw,
  sliders: SlidersHorizontal,
  warning: AlertTriangle,
  x: X,
};

const Icon: FC<Props> = ({
  name,
  size = "md",
  color = "current",
  className = undefined,
  ...props
}): ReactElement => {
  const IconComponent = iconMap[name];

  return (
    <IconComponent
      aria-hidden="true"
      className={cn("shrink-0", sizeStyles[size], colorStyles[color], className)}
      {...props}
    />
  );
};

export type { Props as IconProps, IconNames, IconSizes, IconColors };

export default Icon;
