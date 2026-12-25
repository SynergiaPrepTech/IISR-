import { ShortName } from "@/components/shared/branding/InstituteName";
import { Loader } from "./Loader";
export function PageLoader() {
  return (
    <div role="status" className="page-loader">
      <Loader />
      <p>
        Loading <ShortName /> publications and programmes…
      </p>
    </div>
  );
}
