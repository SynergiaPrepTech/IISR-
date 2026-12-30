import { actionStyles } from "@/components/shared/styles";
export function SubmitButton({
  pending,
  pendingLabel,
  children,
}: {
  pending: boolean;
  pendingLabel: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      className={`${actionStyles.solid} disabled:cursor-progress disabled:opacity-70`}
      disabled={pending}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
