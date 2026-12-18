import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { payloadCloudPlugin } from "@payloadcms/payload-cloud";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig, Config } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";
import { attachDatabasePool } from "@vercel/functions";
import { getDatabaseUrl } from "./lib/postgres";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Categories } from "./collections/Categories";
import { Products } from "./collections/Products";
import { Tags } from "./collections/Tags";
import { Tenants } from "./collections/Tenants";
import { multiTenantPlugin } from "@payloadcms/plugin-multi-tenant";
import { Orders } from "./collections/Orders";
import { Reviews } from "./collections/Reviews";
import { isSuperAdmin } from "./lib/access";
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeNavLinks : ["@/components/stripe-verify#StripeVerify"],
    },
  },
  collections: [
    Users,
    Media,
    Categories,
    Products,
    Tags,
    Tenants,
    Orders,
    Reviews,
  ],
  cookiePrefix: "funroad",
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: getDatabaseUrl(),
      max: 10,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 10_000,
    },
    // UUID ids stay strings, matching the existing app types from MongoDB.
    idType: "uuid",
    push: false,
    disableCreateDatabase: true,
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  sharp,
  onInit: async (payload) => {
    const pool = payload.db.pool;
    pool.on("error", (error: Error) => {
      payload.logger.error(`Postgres pool error: ${error.message}`);
    });
    attachDatabasePool(pool);
  },
  plugins: [
    payloadCloudPlugin(),
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: { disablePayloadAccessControl: true } },
      // Media is public, so serve straight from Blob instead of proxying through the app.
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
    multiTenantPlugin<Config>({
      collections: {
        products: {},
        media: {},
      },
      tenantsArrayField: {
        includeDefaultField: false,
      },
        userHasAccessToAllTenants: (user) =>
          isSuperAdmin(user),
    }),

  ],
});
