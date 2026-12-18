import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // pdfkit loads its .afm font metrics from node_modules at runtime –
  // keep it external so the files aren't traced into .next
  serverExternalPackages: ["pdfkit"],
};

export default nextConfig;
