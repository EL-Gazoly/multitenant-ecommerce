import { CheckoutView } from "@/modules/checkout/ui/views/checkout-view";
import type { Metadata } from "next";
import { noIndex } from "@/lib/seo";
export const metadata: Metadata = { title: "Checkout", robots: noIndex };

interface CheckOutPageProps {
  params: Promise<{ slug: string }>;
}
const CheckOutPage = async ({ params }: CheckOutPageProps) => {
  const { slug } = await params;
  return <CheckoutView tenantSlug={slug} />;
};

export default CheckOutPage;
