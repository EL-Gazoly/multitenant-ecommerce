/**
 * Demo data for local testing. Requires STRIPE_SECRET_KEY to be a TEST key.
 *
 * Creates fully verified Stripe test connected accounts for three demo stores,
 * plus sellers, products, tags, and a buyer (no uploads: products use the placeholder image).
 * Safe to re-run: stores that already exist are skipped.
 *
 *   bun run db:seed        # categories + admin (once)
 *   bun run db:seed:demo   # demo stores, products, buyer
 */
import configPromise from "@payload-config";
import { getPayload } from "payload";
import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY ?? "";
if (!key.startsWith("sk_test_")) {
  throw new Error(
    "seed-demo only runs with a Stripe test key (STRIPE_SECRET_KEY must start with sk_test_)."
  );
}
const stripe = new Stripe(key, { typescript: true });
const password = process.env.SEED_DEMO_PASSWORD || "demo1234";

const stores = [
  {
    name: "Pixel Press",
    slug: "pixelpress",
    color: "#FF90E8",
    email: "pixelpress@demo.com",
    products: [
      { name: "Retro UI Kit", price: 29, category: "design", tags: ["design", "templates"], blurb: "120 chunky, hard-shadow components for Figma." },
      { name: "Icon Pack: 8-bit Office", price: 12, category: "design", tags: ["design", "icons"], blurb: "400 pixel-art icons in SVG and PNG." },
      { name: "Poster Template Bundle", price: 19, category: "design", tags: ["design", "templates"], blurb: "Ten print-ready poster layouts." },
    ],
  },
  {
    name: "Code Cassette",
    slug: "codecassette",
    color: "#FFC900",
    email: "codecassette@demo.com",
    products: [
      { name: "Next.js SaaS Starter Guide", price: 49, category: "software-development", tags: ["coding", "guides"], blurb: "A step-by-step guide to shipping a SaaS on Next.js." },
      { name: "TypeScript Cheatsheet Pack", price: 9, category: "software-development", tags: ["coding", "guides"], blurb: "Printable cheatsheets for everyday TypeScript." },
      { name: "Tailwind Snippets Library", price: 15, category: "software-development", tags: ["coding", "templates"], blurb: "300 copy-paste Tailwind CSS snippets." },
    ],
  },
  {
    name: "Lo-Fi Lab",
    slug: "lofilab",
    color: "#90A8FF",
    email: "lofilab@demo.com",
    products: [
      { name: "Lo-Fi Beats Sample Pack", price: 25, category: "music-sound-design", tags: ["music", "samples"], blurb: "200 dusty drums and tape-warm loops." },
      { name: "Synthwave Preset Bank", price: 18, category: "music-sound-design", tags: ["music", "presets"], blurb: "64 synth presets for the neon-soaked sound." },
      { name: "Home Studio Setup Guide", price: 5, category: "music-sound-design", tags: ["music", "guides"], blurb: "Build a quiet, great-sounding studio on a budget." },
    ],
  },
];

const lexical = (text: string) => ({
  root: {
    type: "root",
    format: "" as const,
    indent: 0,
    version: 1,
    direction: "ltr" as const,
    children: [
      {
        type: "paragraph",
        format: "",
        indent: 0,
        version: 1,
        direction: "ltr" as const,
        textFormat: 0,
        children: [{ type: "text", version: 1, text, detail: 0, format: 0, mode: "normal", style: "" }],
      },
    ],
  },
});

async function waitForCharges(id: string) {
  for (let i = 0; i < 20; i++) {
    const account = await stripe.accounts.retrieve(id);
    if (account.charges_enabled) return;
    await new Promise((r) => setTimeout(r, 2000));
  }
  console.warn(`  ! ${id} is not charge-enabled yet; it should be shortly.`);
}

async function createSellerAccount(email: string) {
  const account = await stripe.accounts.create({
    type: "custom",
    country: "US",
    email,
    capabilities: { card_payments: { requested: true }, transfers: { requested: true } },
    business_type: "individual",
    business_profile: { product_description: "Digital products", mcc: "5815" },
    individual: {
      first_name: "Demo",
      last_name: "Seller",
      dob: { day: 1, month: 1, year: 1901 },
      ssn_last_4: "0000",
      email,
      phone: "0000000000",
      address: { line1: "address_full_match", city: "San Francisco", state: "CA", postal_code: "94111", country: "US" },
    },
    external_account: "btok_us",
    tos_acceptance: { date: Math.floor(Date.now() / 1000), ip: "127.0.0.1" },
  });
  await waitForCharges(account.id);
  return account.id;
}

const payload = await getPayload({ config: configPromise });

const tagCache = new Map<string, string>();
async function tagId(name: string) {
  const cached = tagCache.get(name);
  if (cached) return cached;
  const found = await payload.find({ collection: "tags", where: { name: { equals: name } }, limit: 1 });
  const id = found.docs[0]?.id ?? (await payload.create({ collection: "tags", data: { name } })).id;
  tagCache.set(name, id);
  return id;
}

async function categoryId(slug: string) {
  const found = await payload.find({ collection: "categories", where: { slug: { equals: slug } }, limit: 1 });
  return found.docs[0]?.id;
}

for (const store of stores) {
  const existing = await payload.find({ collection: "tenants", where: { slug: { equals: store.slug } }, limit: 1 });
  if (existing.docs.length) {
    console.log(`- ${store.slug} exists, skipping`);
    continue;
  }
  console.log(`+ ${store.name}`);
  const stripeAccountId = await createSellerAccount(store.email);
  const tenant = await payload.create({
    collection: "tenants",
    data: { name: store.name, slug: store.slug, stripeAccountId, stripeDetailsSubmitted: true },
  });
  await payload.create({
    collection: "users",
    data: {
      username: store.slug,
      email: store.email,
      password,
      roles: ["user"],
      tenants: [{ tenant: tenant.id }],
    },
  });
  for (const product of store.products) {
    const category = await categoryId(product.category);
    await payload.create({
      collection: "products",
      data: {
        name: product.name,
        price: product.price,
        description: lexical(product.blurb),
        content: lexical(`Thanks for buying ${product.name}! Your files and getting-started notes live here.`),
        category: category ? [category] : [],
        tags: await Promise.all(product.tags.map(tagId)),
        refundPolicy: "30-days",
        tenant: tenant.id,
      },
    });
  }
}

const buyer = await payload.find({ collection: "users", where: { email: { equals: "buyer@demo.com" } }, limit: 1 });
if (!buyer.docs.length) {
  await payload.create({
    collection: "users",
    data: { username: "buyer", email: "buyer@demo.com", password, roles: ["user"] },
  });
  console.log("+ buyer@demo.com");
}

console.log("Demo data ready.");
process.exit(0);
