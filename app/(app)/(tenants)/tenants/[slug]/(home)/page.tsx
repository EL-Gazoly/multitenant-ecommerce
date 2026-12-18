import type { Metadata } from "next";
import { getTenantSeo } from "@/lib/seo";
import { generateTenantUrl } from "@/lib/utils";
import { coverUrl } from "@/lib/cover";
import type { SearchParams } from "nuqs/server";
import { DEFAULT_LIMIT } from "@/app/constants";
import { loadProductFilter } from "@/modules/products/hooks/search-params";
import { trpc, getQueryClient } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ProductListView } from "@/modules/products/ui/views/product-list-view";

interface TenantPageProps {
  searchParams: Promise<SearchParams>;
  params: Promise<{ slug: string }>;
}
export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tenant = await getTenantSeo(slug);
  if (!tenant) return { title: "Store not found", robots: { index: false } };
  const description = `Shop digital products from ${tenant.name} on funroad.`;
  return {
    title: tenant.name,
    description,
    alternates: { canonical: generateTenantUrl(slug) },
    openGraph: { title: tenant.name, description, images: [coverUrl(tenant.name, "funroad")] },
  };
}
const TenantPage = async ({ searchParams, params }: TenantPageProps) => {
  const { slug } = await params;
  const filters = await loadProductFilter(searchParams);
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery(
    trpc.products.getProducts.infiniteQueryOptions({
      minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
      maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
      tags: filters.tags,
      search: filters.search || undefined,
      sort: filters.sort,
      tenantSlug: slug,
      limit: DEFAULT_LIMIT,
    })
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductListView tenantSlug={slug} narrowView={true} />
    </HydrationBoundary>
  );
};

export default TenantPage;
