/**
 * Attach an Unsplash photo to each demo product that has no image.
 * Needs UNSPLASH_ACCESS_KEY and BLOB_READ_WRITE_TOKEN. Safe to re-run.
 *
 *   bun run db:seed:images
 */
import configPromise from "@payload-config";
import { getPayload } from "payload";
import { stores } from "./seed-data";

const key = process.env.UNSPLASH_ACCESS_KEY;
if (!key) throw new Error("UNSPLASH_ACCESS_KEY is not set");
const headers = { Authorization: `Client-ID ${key}` };

const queries = Object.fromEntries(stores.flatMap((s) => s.products.map((p) => [p.name, p.photo])));

const payload = await getPayload({ config: configPromise });
const products = await payload.find({ collection: "products", pagination: false, depth: 0, limit: 200 });
const used = new Set<string>();

for (const product of products.docs) {
  const query = queries[product.name];
  if (!query || product.image) continue;
  const response = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=10&orientation=squarish&content_filter=high`,
    { headers }
  );
  if (!response.ok) {
    // Demo keys allow about 50 requests per hour; re-run later to finish the rest.
    console.warn(`Unsplash returned ${response.status} (rate limit?). Stopping; re-run later.`);
    break;
  }
  const search = await response.json();
  const photo = search.results?.find((p: { id: string }) => !used.has(p.id));
  if (!photo) {
    console.warn(`- no photo for ${product.name}`);
    continue;
  }
  used.add(photo.id);
  // Unsplash API guidelines: report each photo that is actually used.
  await fetch(photo.links.download_location, { headers });
  const res = await fetch(photo.urls.regular);
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !type.startsWith("image/")) {
    console.warn(`- bad download for ${product.name} (${res.status} ${type})`);
    continue;
  }
  const data = Buffer.from(await res.arrayBuffer());
  const media = await payload.create({
    collection: "media",
    data: { alt: `${product.name}. Photo by ${photo.user.name} on Unsplash`, tenant: product.tenant as string },
    file: { data, mimetype: type, name: `${photo.id}.jpg`, size: data.length },
  });
  await payload.update({ collection: "products", id: product.id, data: { image: media.id } });
  console.log(`+ ${product.name}: photo by ${photo.user.name}`);
}
process.exit(0);
