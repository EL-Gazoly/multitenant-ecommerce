import { redirect } from "next/navigation";
import { caller } from "@/trpc/server";
import { ProductView, ProductViewSkeleton } from "@/modules/library/ui/view/product-view";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";
import type { Metadata } from "next";
import { noIndex } from "@/lib/seo";
export const metadata: Metadata = { title: "Your library", robots: noIndex };
interface ProductPageProps {
  params: Promise<{
    productId: string;
  }>;
}
const LibraryPage = async ({ params }: ProductPageProps) => {
  const session = await caller.auth.session();
  if (!session?.user) redirect("/sign-in");
  const { productId } = await params;
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(
    trpc.library.getOne.queryOptions({
      productId,
    })
  );
  void queryClient.prefetchQuery(
    trpc.reviews.getOne.queryOptions({
      productId,
    })
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense fallback={<ProductViewSkeleton />}>
        <ProductView productId={productId} />
      </Suspense>
    </HydrationBoundary>
  );
};

export default LibraryPage;
