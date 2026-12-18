import { z } from "zod";
import { headers as getHeaders } from "next/headers";
import { createTRPCRouter, baseProcedure } from "@/trpc/init";
import type { Sort, Where } from "payload";
import type { Category, Media, Product, Tenant } from "@/payload-types";
import { sortVAlues } from "../hooks/search-params";
import { DEFAULT_LIMIT } from "@/app/constants";
import { TRPCError } from "@trpc/server";
export const productsRouter = createTRPCRouter({
  getOne: baseProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const headers = await getHeaders();
      const session = await ctx.db.auth({ headers });
      const { id } = input;
      const product = await ctx.db.findByID({
        collection: "products",
        depth: 2, // to get the tenant and the image
        id,
        select: {
          content: false,
        },
      });
      let purchased = false;
      if(product?.isArchived) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Product not found" });
      }
      if (session.user) {
        const ordersData = await ctx.db.find({
          collection: "orders",
          depth: 1,
          pagination: false,
          limit: 1,
          where: {
            and: [
              {
                user: {
                  equals: session.user.id,
                },
              },
              {
                products: {
                  equals: id,
                },
              },
            ],
          },
        });
        purchased = !!ordersData.docs[0];
      }
      const isPurchased = purchased;
      const reviews = await ctx.db.find({
        collection: "reviews",
        pagination: false,
        where: {
          product: {
            equals: id,
          },
        },
      });
      const reviewRating = reviews.totalDocs > 0 ? reviews.docs.reduce((acc, review) => acc + review.rating, 0) / reviews.totalDocs : 0;
      const ratingDistribution : Record<number, number> = {
        5: 0,
        4: 0,
        3: 0,
        2: 0,
        1: 0,
      };
      if (reviews.totalDocs > 0) {
        reviews.docs.forEach((review) => {
         const rating = review.rating;
         if (rating >= 1 && rating <= 5) {
          ratingDistribution[rating] = (ratingDistribution[rating] || 0) + 1;
         }
        });
        Object.keys(ratingDistribution).forEach((key) => {
         const rating = Number(key);
         const count = ratingDistribution[rating] || 0;
         ratingDistribution[rating] = Math.round((count / reviews.totalDocs) * 100);
        });
      }
      return {
        ...product,
        isPurchased,
        reviewRating,
        ratingDistribution,
        reviewCount: reviews.totalDocs,
      } as Product & {
        image: Media | null;
        tenant: Tenant & { image: Media | null };
        isPurchased: boolean;
        reviewRating: number;
        ratingDistribution: Record<number, number>;
        reviewCount: number;
      };
    }),
  getProducts: baseProcedure
    .input(
      z.object({
        cursor: z.number().default(1),
        limit: z.number().default(DEFAULT_LIMIT),
        category: z.string().nullable().optional(),
        minPrice: z.number().nullable().optional(),
        maxPrice: z.number().nullable().optional(),
        tags: z.array(z.string()).nullable().optional(),
        sort: z.enum(sortVAlues).nullable().optional(),
        tenantSlug: z.string().nullable().optional(),
        search: z.string().nullable().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const where: Where = {
        price: {},
        isArchived: {
          not_equals: true,
        },
      };
      // hot_and_new is newest first. curated (best rated) and trending (most
      // purchased recently) are ranked from reviews / orders further below.
      const sort: Sort = "-createdAt";
      if (input.minPrice && input.maxPrice) {
        where.price = {
          greater_than_equal: input.minPrice,
          less_than_equal: input.maxPrice,
        };
      } else if (input.minPrice) {
        where.price = {
          greater_than_equal: input.minPrice,
        };
      } else if (input.maxPrice) {
        where.price = {
          less_than_equal: input.maxPrice,
        };
      }
      if (input.tenantSlug) {
        where["tenant.slug"] = {
          equals: input.tenantSlug,
        };
      }else{
        // if no tenant slug, show only public products
        where["isPrivate"] = {
          not_equals: true,
        };
      }

      if (input.category) {
        const categoriesData = await ctx.db.find({
          collection: "categories",
          limit: 1,
          depth: 1,
          pagination: false,
          where: {
            slug: {
              equals: input.category,
            },
          },
        });
        const formattedCategories = categoriesData.docs.map((category) => ({
          ...category,
          subcategories: (category.subcategories?.docs ?? []).map(
            (subcategory) => ({
              ...(subcategory as Category),
              subcategories: undefined,
            })
          ),
        }));
        const subcategories: string[] = [];
        const parentCategory = formattedCategories[0];
        if (parentCategory) {
          subcategories.push(
            ...parentCategory.subcategories.map(
              (subcategory) => subcategory.slug
            )
          );
          where["category.slug"] = {
            in: [parentCategory.slug, ...subcategories],
          };
        }
      }
      if (input.search?.trim()) {
        where.name = {
          like: input.search.trim(),
        };
      }
      if (input.tags && input.tags.length > 0) {
        where["tags.name"] = {
          in: input.tags,
        };
      }
      const rankBy = input.sort === "curated" || input.sort === "trending";
      let products;
      if (!rankBy) {
        products = await ctx.db.find({
          collection: "products",
          depth: 2, // to get the tenant and the image
          where,
          sort,
          page: input.cursor,
          limit: input.limit,
          select: {
            content: false,
          },
        });
      } else {
        const matching = await ctx.db.find({
          collection: "products",
          where,
          pagination: false,
          depth: 0,
          sort: "-createdAt",
          select: { name: true },
        });
        const ids = matching.docs.map((doc) => doc.id);
        const score = new Map<string, number>();
        const tieBreak = new Map<string, number>();
        if (ids.length > 0 && input.sort === "curated") {
          const reviews = await ctx.db.find({
            collection: "reviews",
            where: { product: { in: ids } },
            pagination: false,
            depth: 0,
            select: { product: true, rating: true },
          });
          const totals = new Map<string, { sum: number; count: number }>();
          for (const review of reviews.docs) {
            const key = String(review.product);
            const t = totals.get(key) ?? { sum: 0, count: 0 };
            t.sum += review.rating;
            t.count += 1;
            totals.set(key, t);
          }
          // Average rating damped towards 3 so one 5-star review doesn't beat many 4.8s.
          for (const [key, t] of totals) {
            score.set(key, (t.sum + 3 * 2) / (t.count + 2));
            tieBreak.set(key, t.count);
          }
        } else if (ids.length > 0) {
          const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
          const orders = await ctx.db.find({
            collection: "orders",
            where: {
              products: { in: ids },
              createdAt: { greater_than_equal: since.toISOString() },
            },
            pagination: false,
            depth: 0,
            select: { products: true },
          });
          for (const order of orders.docs) {
            const key = String(order.products);
            score.set(key, (score.get(key) ?? 0) + 1);
          }
        }
        // Stable: ids are already newest first, so ties keep newest first.
        const ranked = [...ids].sort(
          (a, b) =>
            (score.get(b) ?? 0) - (score.get(a) ?? 0) ||
            (tieBreak.get(b) ?? 0) - (tieBreak.get(a) ?? 0)
        );
        const totalDocs = ranked.length;
        const totalPages = Math.max(1, Math.ceil(totalDocs / input.limit));
        const pageIds = ranked.slice(
          (input.cursor - 1) * input.limit,
          input.cursor * input.limit
        );
        const pageDocs = pageIds.length
          ? await ctx.db.find({
              collection: "products",
              depth: 2,
              where: { id: { in: pageIds } },
              pagination: false,
              select: { content: false },
            })
          : { docs: [] };
        const byId = new Map(pageDocs.docs.map((doc) => [doc.id, doc]));
        products = {
          docs: pageIds.flatMap((id) => byId.get(id) ?? []),
          totalDocs,
          limit: input.limit,
          totalPages,
          page: input.cursor,
          pagingCounter: (input.cursor - 1) * input.limit + 1,
          hasPrevPage: input.cursor > 1,
          hasNextPage: input.cursor < totalPages,
          prevPage: input.cursor > 1 ? input.cursor - 1 : null,
          nextPage: input.cursor < totalPages ? input.cursor + 1 : null,
        };
      }
      const dataWithSummarizedReviews = await Promise.all(products.docs.map(async (product) => {
        const reviews = await ctx.db.find({
          collection: "reviews",
          where: {
            product: {
              equals: product.id,
            },
          },
        });
        return {
          ...product,
         reviewCount: reviews.totalDocs,
         reviewRating: reviews.totalDocs > 0 ? reviews.docs.reduce((acc, review) => acc + review.rating, 0) / reviews.totalDocs : 0,
        };
      }));
      return {
        ...products,
        docs: dataWithSummarizedReviews.map((product) => ({
          ...product,
          image: product.image as Media | null,
          tenant: product.tenant as Tenant & { image: Media | null },
        })),
      };
    }),
});
