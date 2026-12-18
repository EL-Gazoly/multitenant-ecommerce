import { Card, CardGrid, CtaButton, PageShell } from "@/modules/home/ui/components/page-shell";

export const metadata = {
  title: "Pricing",
  description: "No monthly fees. funroad takes a 10% platform fee on each sale, and you keep the rest.",
  alternates: { canonical: "/pricing" },
};

const Pricing = () => (
  <PageShell
    title="Pricing"
    intro="No monthly fees. You only pay when you make a sale."
  >
    <CardGrid>
      <Card title="Free to join">Create an account and open your storefront at no cost.</Card>
      <Card title="10% platform fee">funroad keeps 10% of each sale. Stripe processing fees apply separately.</Card>
      <Card title="Fast payouts">Earnings go straight to your connected Stripe account.</Card>
    </CardGrid>
    <CtaButton href="/sign-up">Get started</CtaButton>
  </PageShell>
);

export default Pricing;
