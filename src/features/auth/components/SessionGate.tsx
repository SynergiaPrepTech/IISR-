"use client";
import { actionStyles, prose, title } from "@/components/shared/styles";
import { TableSkeleton } from "@/components/feedback/skeletons/TableSkeleton";
import { accountApiUrl } from "@/config/public-env.config";
import { useSession } from "../hooks/useSession";
import { retrySession } from "../services/auth.service";
import type { Account } from "../types/auth.types";
import { withNext } from "../utils/next-path.utils";

/** Draws the page for a visitor or a signed-in person, once it is known which one it is. */
export function SessionScope({
  children,
}: {
  children: (account: Account | null) => React.ReactNode;
}) {
  return accountApiUrl ? (
    <Connected>{children}</Connected>
  ) : (
    <p className={`${prose} text-prose`}>Accounts are not available on this site yet.</p>
  );
}
function Connected({ children }: Parameters<typeof SessionScope>[0]) {
  const session = useSession();
  if (session.status === "loading")
    return (
      <div role="status">
        <span className="sr-only">Loading your account</span>
        <TableSkeleton rows={2} />
      </div>
    );
  if (session.status === "failed")
    return (
      <div role="alert">
        <h2 className={`${title} text-title`}>Your account did not load</h2>
        <p className={`${prose} text-prose mb-4`}>{session.message}</p>
        <button className={actionStyles.outline} onClick={() => void retrySession()}>
          Try again
        </button>
      </div>
    );
  return children(session.status === "user" ? session.account : null);
}

/** Only for signed-in people. The backend checks every request again. */
export function SessionGate({
  next,
  prompt,
  children,
}: {
  next: string;
  prompt: string;
  children: (account: Account) => React.ReactNode;
}) {
  return (
    <SessionScope>
      {(account) =>
        account ? (
          children(account)
        ) : (
          <div>
            <p className={`${prose} text-prose mb-5`}>{prompt}</p>
            <div className="flex flex-wrap gap-3">
              <a className={actionStyles.solid} href={withNext("/login", next)}>
                Sign in
              </a>
              <a className={actionStyles.outline} href={withNext("/register", next)}>
                Create an account
              </a>
            </div>
          </div>
        )
      }
    </SessionScope>
  );
}
