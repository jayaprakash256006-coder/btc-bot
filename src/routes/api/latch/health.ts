import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/latch/health")({
  server: {
    handlers: {
      GET: async () => {
        const daemon = await import("@/lib/latch/daemon.server");
        daemon.noteHealthCheck("/api/latch/health");
        return Response.json(daemon.health(), {
          headers: { "cache-control": "no-store" },
        });
      },
    },
  },
});
