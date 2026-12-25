import type { FC, HTMLAttributes, ReactElement, Ref } from "react";
import type { IconNames } from "@/shared/components/ui/Icon";
import cn from "clsx";
import Button from "@/shared/components/ui/Button";
import Icon from "@/shared/components/ui/Icon";
import Typography from "@/shared/components/ui/Typography";

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  icon?: IconNames;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: VoidFunction;
  ref?: Ref<HTMLDivElement>;
}

const EmptyState: FC<EmptyStateProps> = ({
  icon = undefined,
  title,
  description = undefined,
  actionLabel = undefined,
  onAction = undefined,
  className = undefined,
  ref = undefined,
  ...props
}): ReactElement => {

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 select-none max-w-md mx-auto",
        className
      )}
      {...props}
    >
      {
        icon && (
          <div className="size-16 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-400 mb-4">
            <Icon name={icon} size="3xl" color="current" />
          </div>
        )
      }
      <Typography as="h4" variant="title-lg" color="primary" className="font-bold mb-1.5">
        { title }
      </Typography>
      {
        description && (
          <Typography as="p" variant="body-sm" color="secondary" className="leading-relaxed mb-5 max-w-sm">
            { description }
          </Typography>
        )
      }
      {
        actionLabel && onAction && (
          <Button
            type="button"
            variant="fill"
            color="primary"
            onClick={onAction}
          >
            { actionLabel }
          </Button>
        )
      }
    </div>
  );

};

export type { EmptyStateProps };

export default EmptyState;
