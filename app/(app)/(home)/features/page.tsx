import { Card, CardGrid, CtaButton, PageShell } from "@/modules/home/ui/components/page-shell";

export const metadata = {
  title: "Features",
  description: "Storefronts, Stripe payouts, a buyer library, reviews, search and refund policies. Everything a creator needs to sell digital products.",
  alternates: { canonical: "/features" },
};

const Features = () => (
  <PageShell
    title="Features"
    intro="Everything you need to open a store and start selling digital products."
  >
    <CardGrid>
      <Card title="Your own storefront">A dedicated page per creator, with custom products and content.</Card>
      <Card title="Stripe payouts">Connect your Stripe account and get paid directly for every sale.</Card>
      <Card title="Product library">Buyers keep every purchase in a personal library with protected content.</Card>
      <Card title="Categories and tags">Shoppers browse by category, subcategory, tag and price range.</Card>
      <Card title="Ratings and reviews">Verified buyers can review what they bought.</Card>
      <Card title="Refund policies">Choose a refund window per product, from no refunds to 30 days.</Card>
    </CardGrid>
    <CtaButton href="/sign-up">Create your store</CtaButton>
  </PageShell>
);

export default Features;
