import { createServerFn } from "@tanstack/react-start";
import { loadSnapshot, type FeedSnapshot } from "@/lib/latch/polymarket";

/** Browser → our server → Polymarket. The desk never calls Gamma or the CLOB itself. */
export const pullFeed = createServerFn({ method: "POST" }).handler(async (): Promise<FeedSnapshot> => {
  return loadSnapshot();
});
