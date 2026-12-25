import type { FC, LabelHTMLAttributes, ReactElement, Ref } from "react";
import cn from "clsx";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  disabled?: boolean;
  error?: boolean;
  ref?: Ref<HTMLLabelElement>;
}

const Label: FC<LabelProps> = ({
  children = undefined,
  className = undefined,
  required = false,
  disabled = false,
  error = false,
  ref = undefined,
  ...props
}): ReactElement => {

  return (
    <label
      ref={ref}
      className={cn(
        "text-sm font-medium transition-colors duration-150 select-none",
        disabled ? "text-neutral-400 cursor-not-allowed" : "text-black",
        error && "text-[#E11900]",
        className
      )}
      {...props}
    >
      { children }
      { required && <span className="text-red-500 ms-1">*</span> }
    </label>
  );

};

export type { LabelProps };

export default Label;
