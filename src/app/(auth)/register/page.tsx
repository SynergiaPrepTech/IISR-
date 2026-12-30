import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/headings/PageHeader";
import { wrap } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import { SignedOutOnly } from "@/features/auth/components/SignedOutOnly";
import { RegisterForm } from "@/features/auth/forms/RegisterForm";
export const metadata: Metadata = {
  title: "Create an account | " + site.name + " (IISRR)",
  icons: { icon: site.logo },
  robots: { index: false },
};
export default function Register() {
  return (
    <>
      <PageHeader heading="Create an account">
        One account for the institute’s courses and its research journal.
      </PageHeader>
      <div className={`${wrap} py-section`}>
        <div className="max-w-140">
          {/* The page to return to is in the query string, known only on request. */}
          <Suspense>
            <SignedOutOnly>
              <RegisterForm />
            </SignedOutOnly>
          </Suspense>
        </div>
      </div>
    </>
  );
}
