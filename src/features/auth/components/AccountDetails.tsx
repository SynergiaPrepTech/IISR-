"use client";
import { FormError } from "@/components/forms/FormError";
import { actionStyles, note, serif } from "@/components/shared/styles";
import { useSubmit } from "@/hooks/useSubmit";
import { logout } from "../services/auth.service";
import { SessionGate } from "./SessionGate";
/** Who is signed in, beside whatever the page shows about them. */
export function AccountDetails({ children }: { children: React.ReactNode }) {
  const { pending, error, submit } = useSubmit();
  const heading = `${serif} mb-6 text-section leading-[1.02] font-normal`;
  return (
    <SessionGate next="/account" prompt="Sign in to see your course applications.">
      {(account) => (
        <div className="max-tablet:grid-cols-[1fr] max-tablet:gap-12 grid grid-cols-[1fr_2fr] gap-[7%]">
          <div>
            <h2 className={heading}>Your details</h2>
            <p className="font-semibold">{account.fullName}</p>
            <p className="mb-3">{account.email}</p>
            <p className={`${note} mb-5`}>
              This account also works on the journal’s site.
            </p>
            {error && (
              <div className="mb-5">
                <FormError heading="You are still signed in" message={error} />
              </div>
            )}
            <button
              className={`${actionStyles.outline} disabled:opacity-70`}
              disabled={pending}
              onClick={() => submit(logout)}
            >
              {pending ? "Signing out…" : "Sign out"}
            </button>
          </div>
          <div>
            <h2 className={heading}>Course applications</h2>
            {children}
          </div>
        </div>
      )}
    </SessionGate>
  );
}
