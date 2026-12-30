import { PageLoader } from "@/components/feedback/PageLoader";
import { ErrorState } from "@/components/feedback/ErrorState";
import {
  GalleryLoading,
  GalleryUnavailable,
} from "@/features/gallery/components/GalleryStatus";

export default function P() {
  return (
    <>
      <PageLoader />
      <ErrorState />
      <section className="wrap">
        <GalleryLoading />
        <GalleryUnavailable empty />
        <GalleryUnavailable empty={false} />
      </section>
    </>
  );
}
