"use client";

import type { ChangeEvent, FC, FocusEvent, InputHTMLAttributes, ReactElement, ReactNode, Ref } from "react";
import type { IconNames } from "@/shared/components/ui/Icon";
import { useId, useImperativeHandle, useRef } from "react";
import { get, useFormContext } from "react-hook-form";
import cn from "clsx";
import Icon from "@/shared/components/ui/Icon";
import Label from "@/shared/components/ui/Label";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "defaultValue"> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: IconNames;
  rightIcon?: IconNames;
  leftAdornment?: ReactNode;
  rightAdornment?: ReactNode;
  wrapperClassName?: string;
  inputClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

const Input: FC<InputProps> = ({
  id = undefined,
  name = undefined,
  type = "text",
  label = undefined,
  error = undefined,
  helperText = undefined,
  leftIcon = undefined,
  rightIcon = undefined,
  leftAdornment = undefined,
  rightAdornment = undefined,
  wrapperClassName = undefined,
  inputClassName = undefined,
  className = undefined,
  disabled = false,
  required = false,
  ref = undefined,
  ...props
}): ReactElement => {

  const generatedId = useId();

  const formContext = useFormContext();

  const registration = formContext && name ? formContext.register(name) : undefined;

  const contextError = formContext && name
    ? (get(formContext.formState.errors, name) as { message?: string } | undefined)?.message
    : undefined;

  const errorMessage = error ?? contextError;

  const inputId = id ?? name ?? generatedId;

  const errorId = `${inputId}-error`;

  const helperId = `${inputId}-helper`;

  const hasError = Boolean(errorMessage);

  const innerRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => innerRef.current as HTMLInputElement);

  const assignedRef = (element: HTMLInputElement | null): void => {
    innerRef.current = element;
    registration?.ref(element);
  };

  const changeHandler = (event: ChangeEvent<HTMLInputElement>): void => {
    registration?.onChange(event);
    props.onChange?.(event);
  };

  const blurHandler = (event: FocusEvent<HTMLInputElement>): void => {
    registration?.onBlur(event);
    props.onBlur?.(event);
  };

  return (
    <div className={cn("w-full flex flex-col gap-y-1.5", wrapperClassName)}>
      {
        label && (
          <Label htmlFor={inputId} required={required} disabled={disabled} error={hasError}>
            { label }
          </Label>
        )
      }
      <div
        className={cn(
          "w-full h-10 flex items-center rounded-lg border bg-neutral-100 px-3.5 gap-x-2 transition-colors duration-150",
          disabled
            ? "border-transparent bg-neutral-100 cursor-not-allowed text-neutral-400"
            : hasError
              ? cn(
                "border-[#E11900] bg-white text-[#E11900]",
                "focus-within:border-[#E11900] focus-within:ring-2 focus-within:ring-[#E11900]/15"
              )
              : cn(
                "border-transparent hover:bg-neutral-200/70 text-neutral-500",
                "focus-within:bg-white focus-within:border-black focus-within:ring-2",
                "focus-within:ring-black/10 focus-within:text-black"
              ),
          className
        )}
      >
        { rightAdornment && <span className="text-sm text-neutral-500 select-none">{ rightAdornment }</span> }
        { rightIcon && <Icon name={rightIcon} size="md" color="current" /> }
        <input
          id={inputId}
          ref={assignedRef}
          name={name}
          type={type}
          disabled={disabled}
          required={required}
          aria-invalid={hasError ? "true" : undefined}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
          className={cn(
            "w-full h-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400",
            "focus:outline-none disabled:cursor-not-allowed",
            inputClassName
          )}
          {...props}
          onChange={registration ? changeHandler : props.onChange}
          onBlur={registration ? blurHandler : props.onBlur}
        />
        { leftIcon && <Icon name={leftIcon} size="md" color="current" /> }
        { leftAdornment && <span className="text-sm text-neutral-500 select-none">{ leftAdornment }</span> }
      </div>
      {
        hasError
          ? (
            <p id={errorId} role="alert" className="text-xs text-red-600">
              { errorMessage }
            </p>
          )
          : helperText && (
            <p id={helperId} className="text-xs text-neutral-500">
              { helperText }
            </p>
          )
      }
    </div>
  );

};

export type { InputProps };

export default Input;
