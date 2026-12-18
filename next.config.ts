import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const nextConfig: NextConfig = {
  // A lockfile outside this repo was making Next treat the home directory as the root.
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
};

export default withPayload(nextConfig);
