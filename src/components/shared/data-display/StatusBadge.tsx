import { Check, Clock, X } from "lucide-react";
const looks = {
  pending: [Clock, "Waiting for a decision", "border-accent-dark bg-soft-cream"],
  approved: [Check, "Approved", "border-text-primary bg-surface"],
  rejected: [X, "Not approved", "border-burgundy bg-surface text-burgundy"],
} as const;
export function StatusBadge({ status }: { status: keyof typeof looks }) {
  const [Icon, label, look] = looks[status];
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-sm font-[650] ${look}`}
    >
      <Icon aria-hidden size={15} />
      {label}
    </span>
  );
}
