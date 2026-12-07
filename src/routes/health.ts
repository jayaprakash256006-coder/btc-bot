import { createFileRoute } from "@tanstack/react-router";

const headers = { "cache-control": "no-store" };

export const Route = createFileRoute("/health")({
  server: {
    handlers: {
      GET: async () => {
        const daemon = await import("@/lib/latch/daemon.server");
        daemon.noteHealthCheck("/health");
        return Response.json(daemon.health(), { headers });
      },
    },
  },
});
