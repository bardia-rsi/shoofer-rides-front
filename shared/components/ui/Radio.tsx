"use client";

import type { ChangeEvent, FC, InputHTMLAttributes, ReactElement, ReactNode } from "react";
import { useId } from "react";
import { get, useFormContext } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import cn from "clsx";
import Label from "@/shared/components/ui/Label";
import Image from "@/shared/components/ui/Image";
import Typography from "@/shared/components/ui/Typography";

interface RadioOption {
  value: string;
  label: ReactNode;
  description?: string;
  disabled?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  imageClassName?: string;
}

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "defaultValue" | "type" | "value"> {
  options: RadioOption[];
  name?: string;
  value?: string;
  defaultValue?: string;
  variant?: RadioVariants;
  orientation?: RadioOrientations;
  error?: string;
  helperText?: string;
  groupLabel?: string;
  wrapperClassName?: string;
  optionsClassName?: string;
  tileClassName?: string;
}

type RadioVariants = "default" | "tile";

type RadioOrientations = "vertical" | "horizontal";

const Radio: FC<RadioProps> = ({
  options,
  name = undefined,
  value = undefined,
  defaultValue = undefined,
  variant = "default",
  orientation = "vertical",
  error = undefined,
  helperText = undefined,
  groupLabel = undefined,
  wrapperClassName = undefined,
  optionsClassName = undefined,
  tileClassName = undefined,
  className = undefined,
  disabled = false,
  required = false,
  onChange = undefined,
  ...props
}): ReactElement => {

  const generatedId = useId();
  const formContext = useFormContext();
  const registration = formContext && name ? formContext.register(name) : undefined;
  const contextError = formContext && name
    ? (get(formContext.formState.errors, name) as { message?: string } | undefined)?.message
    : undefined;
  const contextValue = formContext && name ? formContext.watch(name) : undefined;

  const selectedValue = value ?? contextValue ?? defaultValue;
  const errorMessage = error ?? contextError;
  const groupName = name ?? generatedId;
  const errorId = `${groupName}-error`;
  const helperId = `${groupName}-helper`;
  const hasError = Boolean(errorMessage);
  const isHorizontal = orientation === "horizontal";
  const isTile = variant === "tile";

  const changeHandler = (event: ChangeEvent<HTMLInputElement>): void => {

    registration?.onChange(event);

    onChange?.(event);

  };

  return (
    <div
      role="radiogroup"
      aria-labelledby={groupLabel ? `${groupName}-label` : undefined}
      aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
      className={cn("flex flex-col gap-y-2.5", wrapperClassName)}
    >
      {
        groupLabel && (
          <Label
            id={`${groupName}-label`}
            required={required}
            disabled={disabled}
            error={hasError}
          >
            { groupLabel }
          </Label>
        )
      }
      <div
        className={cn(
          "flex select-none",
          isHorizontal
            ? cn("flex-row flex-wrap items-center", isTile ? "gap-2.5" : "gap-6")
            : cn("flex-col", isTile ? "gap-y-2.5" : "gap-y-3"),
          optionsClassName
        )}
      >
        {
          options.map((option) => {

            const optionId = `${groupName}-${option.value}`;
            const isOptionDisabled = disabled || option.disabled;
            const isChecked = selectedValue === option.value;

            if (isTile) {
              return (
                <label
                  key={option.value}
                  htmlFor={optionId}
                  className={cn(
                    "relative inline-flex flex-col items-center justify-center min-w-10 h-8 px-3.5",
                    "rounded-lg border transition-all duration-150 select-none",
                    "has-focus-visible:ring-2 has-focus-visible:ring-black",
                    "has-focus-visible:ring-offset-2",
                    isOptionDisabled ? "cursor-not-allowed opacity-45 line-through" : "cursor-pointer",
                    isChecked
                      ? "border-black bg-neutral-100 text-black font-semibold"
                      : cn(
                        "border-neutral-200 bg-white text-black",
                        !isOptionDisabled && "hover:border-neutral-400",
                        hasError && "border-[#E11900]"
                      ),
                    tileClassName,
                    className
                  )}
                >
                  <input
                    {...props}
                    ref={registration?.ref}
                    id={optionId}
                    name={groupName}
                    type="radio"
                    value={option.value}
                    checked={isChecked}
                    disabled={isOptionDisabled}
                    required={required}
                    onChange={changeHandler}
                    className="sr-only"
                  />
                  {
                    option.imageSrc && (
                      <Image
                        src={option.imageSrc}
                        alt={option.imageAlt ?? (typeof option.label === "string" ? option.label : "")}
                        wrapperClassName={cn("w-16 h-9 mb-1.5 shrink-0", option.imageClassName)}
                        imageClassName="object-contain"
                      />
                    )
                  }
                  {
                    typeof option.label === "string"
                      ? (
                        <Typography
                          as="span"
                          variant="body-sm"
                          color={isOptionDisabled ? "disabled" : "primary"}
                          className={cn("leading-none", isChecked && "font-semibold")}
                        >
                          { option.label }
                        </Typography>
                      )
                      : option.label
                  }
                  {
                    option.description && (
                      <Typography
                        as="span"
                        variant="caption"
                        color="secondary"
                        className="leading-none mt-1"
                      >
                        { option.description }
                      </Typography>
                    )
                  }
                </label>
              );
            }

            return (
              <label
                key={option.value}
                htmlFor={optionId}
                className={cn(
                  "inline-flex items-start gap-x-2.5",
                  isOptionDisabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
                  className
                )}
              >
                <div className="relative flex items-center justify-center mt-0.5 shrink-0">
                  <input
                    {...props}
                    ref={registration?.ref}
                    id={optionId}
                    name={groupName}
                    type="radio"
                    value={option.value}
                    checked={isChecked}
                    disabled={isOptionDisabled}
                    required={required}
                    onChange={changeHandler}
                    className={cn(
                      "peer appearance-none size-5 rounded-full border transition-all duration-150",
                      "cursor-pointer disabled:cursor-not-allowed",
                      "bg-white border-neutral-300 hover:border-black",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black",
                      "focus-visible:ring-offset-2 checked:border-black",
                      hasError && "border-[#E11900] focus-visible:ring-[#E11900]/20"
                    )}
                  />
                  <AnimatePresence initial={false}>
                    {
                      isChecked && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          className="pointer-events-none absolute size-2.5 rounded-full bg-black"
                        />
                      )
                    }
                  </AnimatePresence>
                </div>
                <div className="flex flex-col gap-y-0.5 min-w-0">
                  {
                    typeof option.label === "string"
                      ? (
                        <Typography
                          as="span"
                          variant="body-sm"
                          color={isOptionDisabled ? "disabled" : "primary"}
                          className="font-medium cursor-pointer"
                        >
                          { option.label }
                        </Typography>
                      )
                      : option.label
                  }
                  {
                    option.description && (
                      <Typography
                        as="p"
                        variant="caption"
                        color="secondary"
                        className="leading-snug"
                      >
                        { option.description }
                      </Typography>
                    )
                  }
                </div>
              </label>
            );

          })
        }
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

export type { RadioProps, RadioOption, RadioVariants, RadioOrientations };

export default Radio;
