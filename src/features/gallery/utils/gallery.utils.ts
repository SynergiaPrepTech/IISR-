import type { GalleryPhoto } from "../types/gallery.types";

/** Photographs by category, in the order categories first appear. One is not a choice. */
export function groupPhotos(photos: GalleryPhoto[]) {
  const names = new Set(photos.flatMap(({ category }) => category ?? []));
  if (names.size < 2) return [];
  return [...names].map((name) => ({
    name,
    photos: photos.filter(({ category }) => category === name),
  }));
}

/** Column spans out of twelve that vary the rows and always fill the last one. */
export function wallSpans(count: number) {
  const rows = [
    [8, 4],
    [4, 4, 4],
    [4, 8],
    [4, 4, 4],
  ];
  const spans: number[] = [];
  for (let i = 0; spans.length < count; i++) {
    const left = count - spans.length;
    const row = rows[i % rows.length];
    if (left === 1) spans.push(8);
    else if (left === 2) spans.push(...(row.length === 2 ? row : [6, 6]));
    else if (left === 3) spans.push(4, 4, 4);
    else if (left === 4) spans.push(8, 4, 4, 8);
    else spans.push(...row);
  }
  return spans;
}
