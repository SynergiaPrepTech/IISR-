import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/headings/PageHeader";
import { wrap } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import { AccountDetails } from "@/features/auth/components/AccountDetails";
import { ApplicationList } from "@/features/courses/components/ApplicationList";
export const metadata: Metadata = {
  title: "My account | " + site.name + " (IISRR)",
  icons: { icon: site.logo },
  robots: { index: false },
};
export default function Account() {
  return (
    <>
      <PageHeader heading="My account" />
      <div className={`${wrap} py-section`}>
        <AccountDetails>
          <ApplicationList />
        </AccountDetails>
      </div>
    </>
  );
}
