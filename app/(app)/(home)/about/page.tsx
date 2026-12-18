import { Card, CardGrid, CtaButton, PageShell } from "@/modules/home/ui/components/page-shell";

export const metadata = {
  title: "About",
  description: "Why funroad exists: a marketplace where creators run their own storefront and sell digital products.",
  alternates: { canonical: "/about" },
};

const About = () => (
  <PageShell
    title="About funroad"
    intro="funroad is a multi-tenant marketplace where creators launch their own storefront and sell digital products to their audience."
  >
    <CardGrid>
      <Card title="Built for creators">
        Every creator gets a dedicated storefront on their own subdomain, with
        their own products, branding and payouts.
      </Card>
      <Card title="Fair and simple">
        Customers buy once and keep access in their library. Creators are paid
        through Stripe Connect, with a small platform fee.
      </Card>
      <Card title="Community reviews">
        Buyers can rate and review products, helping others find work worth
        paying for.
      </Card>
    </CardGrid>
    <CtaButton href="/sign-up">Start selling</CtaButton>
  </PageShell>
);

export default About;
