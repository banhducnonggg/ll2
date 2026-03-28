import path from "node:path";
import { fileURLToPath } from "node:url";

import { withPayload } from "@payloadcms/next/withPayload";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // Explicit root avoids wrong inference when another lockfile exists higher in the tree (e.g. home).
    root: __dirname,
  },
};

export default withPayload(nextConfig);
