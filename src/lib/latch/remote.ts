import { createServerFn } from "@tanstack/react-start";
import type { DeskSettings } from "@/lib/latch/store";

export const getDesk = createServerFn({ method: "POST" }).handler(async () => {
  const daemon = await import("@/lib/latch/daemon.server");
  await daemon.whenReady();
  return daemon.snapshot();
});

export const saveDesk = createServerFn({ method: "POST" })
  .validator((input: DeskSettings) => input)
  .handler(async ({ data }) => {
    const daemon = await import("@/lib/latch/daemon.server");
    await daemon.whenReady();
    daemon.updateSettings(data);
    return daemon.snapshot();
  });

export const setDeskArmed = createServerFn({ method: "POST" })
  .validator((input: { armed: boolean }) => input)
  .handler(async ({ data }) => {
    const daemon = await import("@/lib/latch/daemon.server");
    await daemon.whenReady();
    daemon.updateArmed(Boolean(data.armed));
    return daemon.snapshot();
  });

export const saveKey = createServerFn({ method: "POST" })
  .validator((input: { secret: string }) => input)
  .handler(async ({ data }) => {
    const daemon = await import("@/lib/latch/daemon.server");
    await daemon.whenReady();
    daemon.updateSecret(data.secret);
    return daemon.snapshot();
  });

export const forgetKey = createServerFn({ method: "POST" }).handler(async () => {
  const daemon = await import("@/lib/latch/daemon.server");
  await daemon.whenReady();
  daemon.updateSecret("");
  return daemon.snapshot();
});
