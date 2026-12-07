import { createFileRoute } from "@tanstack/react-router";

const headers = { "cache-control": "no-store" };

export const Route = createFileRoute("/health")({
  server: {
    handlers: {
      GET: async () => {
        const daemon = await import("@/lib/latch/daemon.server");
        await daemon.whenReady();
        const report = daemon.noteHealthCheck("/health");
        return Response.json(report, { status: report.httpStatus, headers });
      },
    },
  },
});
