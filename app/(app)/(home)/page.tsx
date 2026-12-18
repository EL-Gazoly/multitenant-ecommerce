import { SearchParams } from "nuqs/server";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { loadProductFilter } from "@/modules/products/hooks/search-params";
import { ProductListView } from "@/modules/products/ui/views/product-list-view";
import { DEFAULT_LIMIT } from "@/app/constants";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteName, siteUrl } from "@/lib/seo";
export const metadata = { alternates: { canonical: "/" } };
const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: siteName, url: siteUrl, logo: `${siteUrl}/logo.svg` },
    {
      "@type": "WebSite",
      name: siteName,
      url: siteUrl,
      potentialAction: { "@type": "SearchAction", target: `${siteUrl}/?search={search_term_string}`, "query-input": "required name=search_term_string" },
    },
  ],
};
export const dynamic = 'force-dynamic'
interface CategoryPageProps {
  searchParams: Promise<SearchParams>;
}
export default async function CategoryPage({
  searchParams,
}: CategoryPageProps) {
  const filters = await loadProductFilter(searchParams);
  const queryClient = getQueryClient();
  await queryClient.prefetchInfiniteQuery(
    trpc.products.getProducts.infiniteQueryOptions({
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <section className="px-4 lg:px-12 pt-8">
        <div className="border border-black rounded-md bg-pink-400 px-6 py-8 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h1 className="text-3xl lg:text-5xl font-bold">
              Digital goods, straight from the people who make them.
            </h1>
            <p className="text-lg">
              Browse templates, guides and tools from independent creators, or
              open your own store in minutes.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            variant="elevated"
            className="shrink-0 w-fit shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
          >
            <Link href="/sign-up">Start selling</Link>
          </Button>
        </div>
      </section>
      <ProductListView />
    </HydrationBoundary>
  );
}
