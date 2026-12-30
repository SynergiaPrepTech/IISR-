import { FormField, inputStyles, type FieldProps } from "./FormField";
export function FormSelect({
  label,
  hint,
  error,
  options,
  ...props
}: FieldProps & { options: [string, string][] } & React.ComponentProps<"select">) {
  return (
    <FormField label={label} hint={hint} error={error}>
      {(field) => (
        <select className={inputStyles} {...field} {...props}>
          {options.map(([value, name]) => (
            <option key={value} value={value}>
              {name}
            </option>
          ))}
        </select>
      )}
    </FormField>
  );
}
