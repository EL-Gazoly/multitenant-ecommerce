import type { Metadata } from "next";
import { getCategorySeo } from "@/lib/seo";
import { ProductListView } from "@/modules/products/ui/views/product-list-view";
import { getQueryClient, trpc } from "@/trpc/server";
import { HydrationBoundary } from "@tanstack/react-query";
import { dehydrate } from "@tanstack/react-query";
import { SearchParams } from "nuqs/server";
import { loadProductFilter } from "@/modules/products/hooks/search-params";
import { DEFAULT_LIMIT } from "@/app/constants";

interface SubCategoryPageProps {
  params: Promise<{
    category: string;
    subcategory: string;
  }>;
  searchParams: Promise<SearchParams>;
}
export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: { params: Promise<{ category: string; subcategory: string }> }): Promise<Metadata> {
  const { category, subcategory } = (await params) as { category: string; subcategory?: string };
  const doc = await getCategorySeo(subcategory ?? category);
  const name = doc?.name ?? category;
  return {
    title: `${name} products`,
    description: `Browse ${name} digital products from independent creators on funroad.`,
    alternates: { canonical: `/${category}/${subcategory}` },
  };
}

export default async function SubCategoryPage({
  params,
  searchParams,
}: SubCategoryPageProps) {
  const { subcategory } = await params;
  const filters = await loadProductFilter(searchParams);
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery(
    trpc.products.getProducts.infiniteQueryOptions({
      category: subcategory,
      minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
      maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
      tags: filters.tags,
      search: filters.search || undefined,
      sort: filters.sort,
      limit: DEFAULT_LIMIT,
    })
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductListView category={subcategory} />
    </HydrationBoundary>
  );
}
