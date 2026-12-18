import { Card, CardGrid, PageShell } from "@/modules/home/ui/components/page-shell";

export const metadata = {
  title: "Contact",
  description: "Get help with your store, an order or a payout from the funroad team.",
  alternates: { canonical: "/contact" },
};

const Contact = () => (
  <PageShell
    title="Contact"
    intro="Questions about your store, an order or a payout? We're here to help."
  >
    <CardGrid>
      <Card title="Support">
        Email <a className="underline" href="mailto:support@funroad.com">support@funroad.com</a> and
        we&apos;ll reply within two business days.
      </Card>
      <Card title="Sellers">
        Need help with Stripe onboarding or your storefront? Include your
        store name in your message.
      </Card>
    </CardGrid>
  </PageShell>
);

export default Contact;
