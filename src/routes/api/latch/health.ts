import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/latch/health")({
  server: {
    handlers: {
      GET: async () => {
        const daemon = await import("@/lib/latch/daemon.server");
        await daemon.whenReady();
        const report = daemon.noteHealthCheck("/api/latch/health");
        return Response.json(report, {
          status: report.httpStatus,
          headers: { "cache-control": "no-store" },
        });
      },
    },
  },
});
