import Stripe from "stripe";

let stripeClient: Stripe | undefined;

function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not set");
  }
  stripeClient ??= new Stripe(key, {
    apiVersion: "2025-12-15.clover",
    typescript: true,
  });
  return stripeClient;
}

// Constructed on first use so `next build` can load route modules without a Stripe key.
export const stripe: Stripe = new Proxy({} as Stripe, {
  get(_target, prop) {
    const client = getStripe();
    const value = Reflect.get(client, prop, client) as unknown;
    return typeof value === "function" ? value.bind(client) : value;
  },
});
