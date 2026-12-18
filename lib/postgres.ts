import { parseEnv } from "@neon/env";
import neonConfig from "../neon";

const migrationCommand =
  /^(migrate|migrate:create|migrate:down|migrate:fresh|migrate:refresh|migrate:reset|migrate:status)$/;

function usesDirectConnection() {
  return process.argv.some((arg) => migrationCommand.test(arg));
}

// `pg` currently treats sslmode=require as verify-full and warns. Neon writes
// require; map it here so a later env pull does not bring the warning back.
function withVerifyFullSsl(connectionString: string): string {
  return connectionString.replace(
    /([?&])sslmode=require(?=&|$)/,
    "$1sslmode=verify-full",
  );
}

/** Pooled for app traffic. Direct for Payload migrations, which need a session connection. */
export function getDatabaseUrl(): string {
  const connectionString = usesDirectConnection()
    ? parseEnv(neonConfig, ["DATABASE_URL_UNPOOLED"]).postgres
        .databaseUrlUnpooled
    : parseEnv(neonConfig, ["DATABASE_URL"]).postgres.databaseUrl;

  return withVerifyFullSsl(connectionString);
}
