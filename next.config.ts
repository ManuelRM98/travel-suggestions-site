import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    // AVIF preferred, WebP fallback (~20% smaller; cuts LCP bandwidth
    // contention flagged by the perf audit).
    formats: ["image/avif", "image/webp"],
  },
};

export default withNextIntl(nextConfig);
