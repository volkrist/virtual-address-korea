import path from "path";
import { fileURLToPath } from "url";
import type { NextConfig } from "next";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Keeps tracing rooted in this project when another lockfile exists on the parent Desktop folder. */
const nextConfig: NextConfig = {
  output: "export",
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
