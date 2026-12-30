/** Hands a file in memory to the browser as a download. */
export function saveFile(file: Blob, name: string) {
  const url = URL.createObjectURL(file);
  // These characters are not allowed in file names everywhere.
  const download = name.replace(/[\\/:*?"<>|]+/g, " ");
  Object.assign(document.createElement("a"), { href: url, download }).click();
  // Some browsers read the address only after the click has been handled.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
