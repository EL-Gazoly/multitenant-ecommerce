"use client";
import { useTRPC } from "@/trpc/cliient";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { useProductFilter } from "@/modules/products/hooks/use-product-filter";
import { ProductCard, ProductCardSkeleton } from "./product-card";
import { DEFAULT_LIMIT } from "@/app/constants";
import { Button } from "@/components/ui/button";
import { InboxIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const ProductList = ({
  category,
  tenantSlug,
  narrowView,
}: {
  category: string;
  tenantSlug: string;
  narrowView?: boolean;
}) => {
  const [filters] = useProductFilter();
  const trpc = useTRPC();
  const {
    data: products,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useSuspenseInfiniteQuery(
    trpc.products.getProducts.infiniteQueryOptions(
      {
        category,
        minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
        maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
        tags: filters.tags,
        sort: filters.sort,
        limit: DEFAULT_LIMIT,
        tenantSlug,
        search: filters.search || undefined,
      },
      {
        getNextPageParam: (lastPage) => {
          return lastPage.docs.length > 0 ? lastPage.nextPage : undefined;
        },
      }
    )
  );
  if (products?.pages.flatMap((page) => page.docs).length === 0) {
    return (
      <div className="border border-black border-dashed flex items-center justify-center p-10 flex-col gap-y-3 bg-white w-full rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <InboxIcon className="size-8" />
        <p className="text-lg font-medium">No products found</p>
        <p className="text-muted-foreground text-sm text-center">
          Try a different search or clear a filter.
        </p>
      </div>
    );
  }
  return (
    <>
      <div
        className={cn(
          " grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-3 2xl:grid-cols-4 gap-4",
          narrowView && "lg: grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3"
        )}
      >
        {products?.pages
          .flatMap((page) => page.docs)
          .map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              imageUrl={product.image?.url}
              tenantSlug={product.tenant?.slug}
              tenantImageUrl={product.tenant?.image?.url ?? ""}
              reviewRating={product.reviewRating}
              reviewCount={product.reviewCount}
            />
          ))}
      </div>
      <div className=" flex justify-center pt-8">
        {hasNextPage && (
          <Button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className=" font-medium disabled:opacity-50 text-base bg-white"
            variant={"elevated"}
          >
            {isFetchingNextPage ? "Loading more..." : "Load more"}
          </Button>
        )}
      </div>
    </>
  );
};

export const ProductListSkeleton = ({
  narrowView,
}: {
  narrowView?: boolean;
}) => {
  return (
    <div
      className={cn(
        " grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-3 2xl:grid-cols-4 gap-4",
        narrowView && "lg: grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3"
      )}
    >
      {Array.from({ length: DEFAULT_LIMIT }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
};
