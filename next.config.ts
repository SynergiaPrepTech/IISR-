import type { NextConfig } from "next";
import { accountBase, mediaBase } from "./src/config/env.config";

const media = mediaBase();
const localMedia =
  media !== null && ["localhost", "127.0.0.1"].includes(new URL(media).hostname);

/** Course pictures come from the backend for accounts and courses, which can have its own address. */
const account = accountBase();

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  images: {
    // Photographs uploaded to the IISRR backend.
    remotePatterns: [
      ...(media ? [new URL(media + "/**")] : []),
      ...(account ? [new URL(new URL(account).origin + "/**")] : []),
    ],
    // Next.js refuses local addresses by default. Allow a local backend in development only.
    dangerouslyAllowLocalIP: localMedia && process.env.NODE_ENV === "development",
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
