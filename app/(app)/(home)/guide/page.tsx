import Link from "next/link";
import { Card, CardGrid, CtaButton, PageShell } from "@/modules/home/ui/components/page-shell";

export const metadata = {
  title: "How it works",
  description: "Demo logins, how to buy with a Stripe test card, and how to open your own store on its own subdomain.",
  alternates: { canonical: "/guide" },
};

const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "funroad-demo.site";

const logins = [
  { role: "Buyer", email: "buyer@demo.com", note: "Browse, buy, review, use the library" },
  { role: "Seller: Pixel Press", email: "pixelpress@demo.com", note: "Design assets" },
  { role: "Seller: Code Cassette", email: "codecassette@demo.com", note: "Developer guides" },
  { role: "Seller: Lo-Fi Lab", email: "lofilab@demo.com", note: "Music samples" },
  { role: "Seller: Fit Forge", email: "fitforge@demo.com", note: "Workout and wellness plans" },
  { role: "Seller: Lens Lab", email: "lenslab@demo.com", note: "Photography presets and guides" },
];

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="bg-pink-100 border border-black/20 rounded px-1.5 py-0.5 text-sm text-black">
    {children}
  </code>
);

const Step = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
  <li className="flex gap-4">
    <span className="shrink-0 size-8 rounded-full bg-black text-white flex items-center justify-center font-medium">
      {n}
    </span>
    <div className="flex flex-col gap-1">
      <h3 className="font-medium text-lg">{title}</h3>
      <div className="text-muted-foreground flex flex-col gap-1">{children}</div>
    </div>
  </li>
);

const Guide = () => (
  <PageShell
    title="How funroad works"
    intro="funroad is a demo marketplace. Every store lives on its own subdomain, and all payments run in Stripe test mode, so no real money moves."
  >
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-medium">Demo logins</h2>
      <div className="border rounded-md bg-white overflow-x-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <table className="w-full text-left">
          <thead className="border-b bg-pink-400">
            <tr>
              <th className="p-3 font-medium">Account</th>
              <th className="p-3 font-medium">Email</th>
              <th className="p-3 font-medium">Password</th>
              <th className="p-3 font-medium hidden md:table-cell">Good for</th>
            </tr>
          </thead>
          <tbody>
            {logins.map((l) => (
              <tr key={l.email} className="border-b last:border-b-0">
                <td className="p-3">{l.role}</td>
                <td className="p-3"><Code>{l.email}</Code></td>
                <td className="p-3"><Code>demo1234</Code></td>
                <td className="p-3 hidden md:table-cell text-muted-foreground">{l.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-3">
        <CtaButton href="/sign-in">Log in</CtaButton>
      </div>
      <p className="text-muted-foreground max-w-2xl">
        These accounts are shared, so please don&apos;t change their passwords.
        Don&apos;t enter real personal or payment information anywhere on this site.
      </p>
    </section>

    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-medium">Buy something</h2>
      <ol className="flex flex-col gap-5 max-w-2xl">
        <Step n={1} title="Log in as the buyer">
          Use <Code>buyer@demo.com</Code> and the password above.
        </Step>
        <Step n={2} title="Open a store and add a product">
          Browse the marketplace on the <Link className="underline" href="/">home page</Link>,
          or open a store directly, for example{" "}
          <Code>pixelpress.{rootDomain}</Code>. Click a product, then <b>Add to Cart</b>.
        </Step>
        <Step n={3} title="Check out with a test card">
          Open the cart and click <b>Checkout</b>. On the Stripe page enter card{" "}
          <Code>4242 4242 4242 4242</Code>, any future expiry such as <Code>12/30</Code>,
          any 3-digit security code and any name.
        </Step>
        <Step n={4} title="Find it in your library">
          After paying you return to the store. Open <Link className="underline" href="/library">Library</Link> to
          read the protected content, and leave a rating and review.
        </Step>
      </ol>
    </section>

    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-medium">Open your own store</h2>
      <p className="text-muted-foreground max-w-2xl">
        Your username becomes your store&apos;s address. Sign up as{" "}
        <Code>mystore</Code> and your store is live at <Code>mystore.{rootDomain}</Code>.
      </p>
      <ol className="flex flex-col gap-5 max-w-2xl">
        <Step n={1} title="Sign up">
          Click <Link className="underline" href="/sign-up">Start selling</Link> and choose a username
          (lowercase letters, numbers and single hyphens). This creates your store
          and a Stripe test account for it.
        </Step>
        <Step n={2} title="Open the dashboard">
          After signing up, click <b>Dashboard</b> in the top bar. This is the seller
          admin where you manage your store.
        </Step>
        <Step n={3} title="Verify your Stripe account">
          You can&apos;t create products until Stripe is verified. In the dashboard click{" "}
          <b>Verify Stripe Account</b> and finish Stripe&apos;s test-mode form. Stripe accepts
          its documented test values: ID last four digits <Code>0000</Code>, phone{" "}
          <Code>000 000 0000</Code>, address line <Code>address_full_match</Code>, routing number{" "}
          <Code>110000000</Code> and account number <Code>000123456789</Code>. Use a past
          date of birth such as 01/01/1901.
        </Step>
        <Step n={4} title="Add products">
          In the dashboard open <b>Products</b> and create one: name, price in USD, category,
          tags, refund policy and the protected content buyers get after paying. Leave{" "}
          <b>Private</b> and <b>Archive</b> unticked so it shows up in the marketplace.
        </Step>
        <Step n={5} title="Share your store">
          Visit <Code>yourname.{rootDomain}</Code>. Buyers can find your products there or in the
          main marketplace. You keep 90% of every sale and the platform fee is 10%.
        </Step>
      </ol>
    </section>

    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-medium">Good to know</h2>
      <CardGrid>
        <Card title="Subdomains">
          Each store has its own address. Your login works across all of them.
        </Card>
        <Card title="Test mode only">
          Payments use Stripe&apos;s sandbox. Only Stripe test cards work, and no real
          money is charged or paid out.
        </Card>
        <Card title="Search and filters">
          Search by name, filter by category, tag and price, and sort by curated (best rated),
          trending (most bought this month) or hot and new.
        </Card>
        <Card title="Reviews">
          Only buyers can review a product. Reviews feed the star ratings and the curated sort.
        </Card>
        <Card title="Log out">
          Use the <b>Log out</b> button in the top bar, or in the menu on mobile.
        </Card>
        <Card title="Questions">
          See <Link className="underline" href="/contact">Contact</Link> or the{" "}
          <Link className="underline" href="/features">feature list</Link>.
        </Card>
      </CardGrid>
    </section>
  </PageShell>
);

export default Guide;
