import { Loader } from "./Loader";
export function PageLoader() {
  return (
    <div role="status" className="page-loader">
      <Loader />
      <p>Loading IISRR publications and programmes…</p>
    </div>
  );
}
