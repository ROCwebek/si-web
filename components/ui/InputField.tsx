import type { ComponentProps } from "react";

import { ErrorMessage } from "./ErrorMessage";

type InputFieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  placeholder: string;
  error?: string;
};

export function InputField({
  id,
  label,
  placeholder,
  error,
  required,
  className,
  ...props
}: InputFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className={`flex flex-col gap-4xs ${className ?? ""}`}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>

      <input
        id={id}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="rounded-md border border-dark-grey px-xs py-3xs aria-invalid:border-warning-red"
        {...props}
      />

      {error && <ErrorMessage id={errorId}>{error}</ErrorMessage>}
    </div>
  );
}
