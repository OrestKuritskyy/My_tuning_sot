
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    const backend = process.env.BACKEND_URL ?? "http://localhost:5080";

    return {
      allowedDevOrigins: [
        "unfitting-atlas-coherence.ngrok-free.dev",
      ],
      async rewrites() {
        return [
          {
            source: "/api/:path*",
            destination: `${backend}/api/:path*`,
          },
        ];
      },
    };
  }

  return { output: "export", trailingSlash: true };
}
