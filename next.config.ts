import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
    // Local images with a query string (generated covers) must be allow-listed.
    localPatterns: [
      { pathname: "/api/cover" },
      { pathname: "/api/media/**" },
      { pathname: "/placeholder.png" },
    ],
  },
  // A lockfile outside this repo was making Next treat the home directory as the root.
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
};

export default withPayload(nextConfig);
