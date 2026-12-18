/** Generated cover image for items with no uploaded image. */
export const coverUrl = (title: string, store?: string) =>
  `/api/cover?title=${encodeURIComponent(title)}${store ? `&store=${encodeURIComponent(store)}` : ""}`;
