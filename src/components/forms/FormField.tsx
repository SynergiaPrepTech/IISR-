import { useId } from "react";
export const inputStyles =
  "block min-h-12 w-full scroll-mt-[calc(var(--masthead)+3rem)] rounded-[3px] border border-text-muted bg-surface px-3.5 py-[11px] text-[1rem] text-text-primary aria-invalid:border-2 aria-invalid:border-error aria-invalid:px-[13px] aria-invalid:py-2.5";
export type FieldProps = { label: string; hint?: string; error?: string };
type ControlProps = {
  id: string;
  required: true;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};
/** Label, hint and error around one control, joined for assistive technology. */
export function FormField({
  label,
  hint,
  error,
  children,
}: FieldProps & { children: (props: ControlProps) => React.ReactNode }) {
  const id = useId();
  const described = [hint && id + "-hint", error && id + "-error"].filter(Boolean);
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}
      </label>
      {hint && (
        <p id={id + "-hint"} className="text-text-secondary -mt-1 mb-2 text-[0.9375rem]">
          {hint}
        </p>
      )}
      {children({
        id,
        required: true,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": described.join(" ") || undefined,
      })}
      {error && (
        <p
          id={id + "-error"}
          className="text-error mt-1.5 max-w-[64ch] text-[0.9375rem] leading-[1.65] font-semibold text-pretty"
        >
          {error}
        </p>
      )}
    </div>
  );
}
