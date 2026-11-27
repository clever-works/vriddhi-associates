/**
 * A label, one form control (input, select or textarea), and an
 * error message underneath when the value is not valid.
 * Used for every field in the enquiry form so they all look the same.
 */

import type { ReactNode } from "react";

type FormFieldProps = {
  /** Must match the id of the input inside, so clicking the label focuses it. */
  id: string;
  label: string;
  /** Error text to show under the field. Leave empty when the value is fine. */
  error?: string;
  className?: string;
  children: ReactNode;
};

export default function FormField({ id, label, error, className, children }: FormFieldProps) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="font-body text-xs font-semibold uppercase tracking-wide text-slate"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 font-body text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
