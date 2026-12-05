import { startDaemon } from "../../src/lib/latch/daemon.server";

/** Long-lived Node servers start the paper loop with the process, not with a browser tab. */
export default function latchDaemon() {
  startDaemon();
}
