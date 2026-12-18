import type { Metadata } from "next";
import { getProductSeo, siteUrl } from "@/lib/seo";
import { ProductView, ProductViewSkeleton } from "@/modules/products/ui/views/product-view";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";
interface ProductPageProps {
  params: Promise<{ slug: string; productId: string }>;
}
export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { productId } = await params;
  const seo = await getProductSeo(productId);
  if (!seo) return { title: "Product not found", robots: { index: false } };
  const title = `${seo.product.name} by ${seo.tenant.name}`;
  return {
    title,
    description: seo.description,
    alternates: { canonical: seo.url },
    robots: seo.product.isPrivate ? { index: false } : undefined,
    openGraph: { type: "website", title, description: seo.description, images: [seo.image] },
    twitter: { card: "summary_large_image", title, description: seo.description, images: [seo.image] },
  };
}
export const ProductPage = async ({ params }: ProductPageProps) => {
  const { slug, productId } = await params;
  const seo = await getProductSeo(productId);
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(
    trpc.products.getOne.queryOptions({ id: productId })
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {seo && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: seo.product.name,
              description: seo.description,
              image: new URL(seo.image, siteUrl).toString(),
              brand: { "@type": "Brand", name: seo.tenant.name },
              offers: { "@type": "Offer", price: seo.product.price, priceCurrency: "USD", availability: "https://schema.org/InStock", url: seo.url },
              ...(seo.reviewCount > 0 && { aggregateRating: { "@type": "AggregateRating", ratingValue: Number(seo.rating.toFixed(1)), reviewCount: seo.reviewCount } }),
            }),
          }}
        />
      )}
      <Suspense fallback={<ProductViewSkeleton />}>
      <ProductView productId={productId} tenantSlug={slug} />
      </Suspense>
    </HydrationBoundary>
  );
};

export default ProductPage;
