/** Why the whole form was not accepted. Errors in one field appear beside that field. */
export function FormError({ heading, message }: { heading: string; message: string }) {
  return (
    <div role="alert" className="border-error bg-surface border-l-4 py-1 pl-4">
      <p className="font-semibold">{heading}</p>
      <p className="text-text-secondary">{message}</p>
    </div>
  );
}
