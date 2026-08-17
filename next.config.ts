import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root: an unrelated package-lock.json in the parent
  // directory otherwise makes Turbopack infer the wrong root.
  turbopack: {
    root: __dirname,
  },
  // The flagship moved from /smart-school-erp to the product shelf. Keep the
  // old path working so existing links and search results don't 404.
  async redirects() {
    return [
      {
        source: "/smart-school-erp",
        destination: "/products/heyschoolai",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
