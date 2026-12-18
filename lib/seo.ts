import config from "@payload-config";
import { getPayload } from "payload";
import type { Metadata } from "next";
import { coverUrl } from "./cover";
import { generateTenantUrl } from "./utils";
import type { Media, Tenant } from "@/payload-types";

export const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
export const siteName = "funroad";

/** Plain text of a Lexical rich-text value. */
export function lexicalToText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as { text?: string; root?: unknown; children?: unknown[] };
  if (n.root) return lexicalToText(n.root);
  return (n.text ?? "") + (n.children ?? []).map(lexicalToText).join(" ");
}

/** Published product with its tenant and review summary, or null. */
export async function getProductSeo(id: string) {
  try {
    const payload = await getPayload({ config });
    const product = await payload.findByID({
      collection: "products",
      id,
      depth: 2,
      select: { content: false },
    });
    if (!product || product.isArchived) return null;
    const reviews = await payload.find({
      collection: "reviews",
      where: { product: { equals: id } },
      pagination: false,
      depth: 0,
    });
    const rating = reviews.totalDocs
      ? reviews.docs.reduce((sum, r) => sum + r.rating, 0) / reviews.totalDocs
      : 0;
    const tenant = product.tenant as Tenant;
    const image = (product.image as Media | null)?.url;
    return {
      product,
      tenant,
      reviewCount: reviews.totalDocs,
      rating,
      description: lexicalToText(product.description).trim().slice(0, 160) || `${product.name} by ${tenant.name}`,
      image: image || coverUrl(product.name, tenant.slug),
      url: `${generateTenantUrl(tenant.slug)}/products/${product.id}`,
    };
  } catch {
    return null;
  }
}

export async function getTenantSeo(slug: string) {
  try {
    const payload = await getPayload({ config });
    const found = await payload.find({
      collection: "tenants",
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 1,
    });
    return found.docs[0] ?? null;
  } catch {
    return null;
  }
}

export async function getCategorySeo(slug: string) {
  try {
    const payload = await getPayload({ config });
    const found = await payload.find({
      collection: "categories",
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
    });
    return found.docs[0] ?? null;
  } catch {
    return null;
  }
}

/** Private pages: keep out of search results. */
export const noIndex: Metadata["robots"] = { index: false, follow: false };
