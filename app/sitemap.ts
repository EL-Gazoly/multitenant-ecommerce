import config from "@payload-config";
import { getPayload } from "payload";
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { generateTenantUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

// shortcut: one sitemap lists every store's URLs, even on other subdomains;
// search engines only fully trust that after each subdomain is verified, so upgrade then.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/guide", "/about", "/features", "/pricing", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
  try {
    const payload = await getPayload({ config });
    const [categories, tenants, products] = await Promise.all([
      payload.find({ collection: "categories", pagination: false, depth: 1, limit: 1000 }),
      payload.find({ collection: "tenants", pagination: false, depth: 0, limit: 1000 }),
      payload.find({
        collection: "products",
        pagination: false,
        depth: 1,
        limit: 5000,
        where: { isArchived: { not_equals: true }, isPrivate: { not_equals: true } },
        select: { updatedAt: true, tenant: true },
      }),
    ]);
    return [
      ...pages,
      ...categories.docs
        .filter((c) => c.slug !== "all")
        .map((c) => ({
          url: `${siteUrl}/${c.parent && typeof c.parent === "object" ? `${c.parent.slug}/` : ""}${c.slug}`,
        })),
      ...tenants.docs.map((t) => ({ url: generateTenantUrl(t.slug) })),
      ...products.docs.flatMap((p) =>
        p.tenant && typeof p.tenant === "object"
          ? [{ url: `${generateTenantUrl(p.tenant.slug)}/products/${p.id}`, lastModified: p.updatedAt }]
          : []
      ),
    ];
  } catch {
    return pages;
  }
}
