"use client";

import type { FormHTMLAttributes, ReactElement, ReactNode, Ref } from "react";
import type { FieldValues, SubmitErrorHandler, SubmitHandler, UseFormReturn } from "react-hook-form";
import { FormProvider } from "react-hook-form";
import cn from "clsx";

interface FormProps<TFieldValues extends FieldValues = FieldValues>
  extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "onError"> {
  form: UseFormReturn<TFieldValues>;
  onSubmit?: SubmitHandler<TFieldValues>;
  onError?: SubmitErrorHandler<TFieldValues>;
  children?: ReactNode;
  ref?: Ref<HTMLFormElement>;
}

const Form = <TFieldValues extends FieldValues = FieldValues>({
  form,
  onSubmit = undefined,
  onError = undefined,
  children = undefined,
  className = undefined,
  noValidate = true,
  ref = undefined,
  ...props
}: FormProps<TFieldValues>): ReactElement => {

  const submitHandler = onSubmit
    ? form.handleSubmit(onSubmit, onError)
    : undefined;

  return (
    <FormProvider {...form}>
      <form
        ref={ref}
        noValidate={noValidate}
        onSubmit={submitHandler}
        className={cn("w-full", className)}
        {...props}
      >
        { children }
      </form>
    </FormProvider>
  );

};

export type { FormProps };

export default Form;
