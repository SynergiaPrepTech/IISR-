import { FormField, inputStyles, type FieldProps } from "./FormField";
/** The browser's own file control, which also opens the camera on phones. */
export function FormFileUpload({
  label,
  hint,
  error,
  ...props
}: FieldProps & Omit<React.ComponentProps<"input">, "type">) {
  return (
    <FormField label={label} hint={hint} error={error}>
      {(field) => (
        <input
          type="file"
          className={`${inputStyles} file:bg-soft-cream file:text-text-primary file:mr-3.5 file:cursor-pointer file:rounded-[3px] file:border-0 file:px-3 file:py-1.5 file:font-semibold`}
          {...field}
          {...props}
        />
      )}
    </FormField>
  );
}
