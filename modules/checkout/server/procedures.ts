import { Media, Tenant } from "@/payload-types";
import {
  createTRPCRouter,
  baseProcedure,
  protectedProcedure,
} from "@/trpc/init";
import { TRPCError } from "@trpc/server";
import Stripe from "stripe";
import { z } from "zod";
import { CheckoutMetadata, ProductMetadata } from "../types";
import { stripe } from "@/lib/stripe";
import { PLATFORM_FEE_PERCENT } from "@/app/constants";
import { generateTenantUrl } from "@/lib/utils";
export const checkoutRouter = createTRPCRouter({
  verify: protectedProcedure.mutation(async ({ ctx }) => {
    if(!ctx.session?.user) {
      throw new TRPCError({ code: "UNAUTHORIZED", message: "Unauthorized" });
    }
   const user = await ctx.db.findByID({
    collection: "users",
    id: ctx.session.user.id,
    depth: 0,
   })
   if(!user) {
    throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
   }
   const tenantId = user.tenants?.[0]?.tenant as string ;
   const tenant = await ctx.db.findByID({
    collection: "tenants",
    id: tenantId,
   })
   if(!tenant) {
    throw new TRPCError({ code: "NOT_FOUND", message: "Tenant not found" });
   }
   if (!tenant.stripeAccountId) {
    throw new TRPCError({ code: "NOT_FOUND", message: "Tenant Stripe account not found" });
   }
   const accountLink = await stripe.accountLinks.create({
    account: tenant.stripeAccountId,
    refresh_url: `${process.env.NEXT_PUBLIC_APP_URL}/`,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/`,
    type: "account_onboarding",
   })
   if(!accountLink.url) {
    throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to create account link" });
   }
   return { url: accountLink.url };
  }),
  purchase: protectedProcedure
    .input(
      z.object({
        productIds: z.array(z.string()),
        tenantSlug: z.string().min(1),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { productIds, tenantSlug } = input;
      const products = await ctx.db.find({
        collection: "products",
        depth: 2,
        select: {
          content: false,
        },
        where: {
          and: [
            {
              id: {
                in: productIds,
              },
            },
            {
              "tenant.slug": {
                equals: tenantSlug,
              },
            },
            {
              isArchived: {
                not_equals: true,
              }
            }
          ],
        },
      });
      if (products.docs.length !== productIds.length) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Some products were not found",
        });
      }
      const tenantsData = await ctx.db.find({
        collection: "tenants",
        limit: 1,
        depth: 1,
        pagination: false,
        where: {
          slug: {
            equals: tenantSlug,
          },
        },
      });
      const tenant = tenantsData.docs[0];
      if (!tenant) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Tenant not found" });
      }
      if (!tenant.stripeDetailsSubmitted) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Tenant Stripe details not submitted" });
      }
      const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
        products.docs.map((product) => ({
          price_data: {
            unit_amount: Math.round(product.price * 100), // stripe expects the price in cents
            currency: "usd",
            product_data: {
              name: product.name,
              metadata: {
                stripeAccountId: tenant.stripeAccountId,
                productId: product.id,
                name: product.name,
                price: product.price,
                currency: "usd",
              } as ProductMetadata,
            },
          },
          quantity: 1,
        }));
        const totalAmount = products.docs.reduce((acc, item) => acc + Math.round(item.price * 100), 0);
        const platformFeeAmount = Math.round(totalAmount * (PLATFORM_FEE_PERCENT / 100));
        const domain = generateTenantUrl(tenantSlug);
      const checkout = await stripe.checkout.sessions.create({
        customer_email: ctx?.session?.user?.email ?? "",
        success_url: `${domain}/checkout?success=true`,
        cancel_url: `${domain}/checkout?cancel=true`,
        line_items: lineItems,
        mode: "payment",
        invoice_creation: {
          enabled: true,
        },
        metadata: {
          userId: ctx.session?.user?.id,
        } as CheckoutMetadata,
        payment_intent_data: {
          application_fee_amount: platformFeeAmount,
        },
      }, {
        stripeAccount: tenant.stripeAccountId as string,
      });
      if (!checkout.url) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create checkout session",
        });
      }
      return { url: checkout.url };
    }),
  getProducts: baseProcedure
    .input(
      z.object({
        ids: z.array(z.string()),
      })
    )
    .query(async ({ ctx, input }) => {
      const products = await ctx.db.find({
        collection: "products",
        depth: 2,
        where: {
          and: [
            {
              isArchived: {
                not_equals: true,
              }
            },
            {
              id: {
                in: input.ids,
              },
            }
          ],
        },
      });
      if (products.docs.length !== input.ids.length) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Some products were not found",
        });
      }
      const totalPrice = products.docs.reduce((acc, product) => {
        const price = Number(product.price);
        return acc + (isNaN(price) ? 0 : price);
      }, 0);

      return {
        ...products,
        totalPrice,
        docs: products.docs.map((product) => ({
          ...product,
          image: product.image as Media | null,
          tenant: product.tenant as Tenant & { image: Media | null },
        })),
      };
    }),
});
