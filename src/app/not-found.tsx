import type { Metadata } from "next";
import { NotFound } from "@/components/feedback/NotFound";
import { site } from "@/config/site.config";
import PublicLayout from "./(public)/layout";
export const metadata: Metadata = {
  title: "Page not found | " + site.name + " (IISRR)",
  description: "There is no page at this address on the IISRR website.",
  icons: { icon: site.logo },
};
/** Unknown addresses fall outside the public routes, so the public layout is added here. */
export default function NotFoundPage() {
  return (
    <PublicLayout>
      <NotFound />
    </PublicLayout>
  );
}
