export function GalleryLoading() {
  return (
    <div className="photos-loading" role="status">
      <span className="sr-only">Loading photographs</span>
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
export function GalleryUnavailable({ empty }: { empty: boolean }) {
  return empty ? (
    <p>No photographs have been published yet.</p>
  ) : (
    <p role="alert">We couldn’t load the photographs. Refresh the page to try again.</p>
  );
}
