import { existsSync } from "node:fs";
import path from "node:path";

/** True if a file exists under /public (path like "/me.jpg"). Server-only; checked at build time. */
export function publicFileExists(src: string): boolean {
  return existsSync(path.join(process.cwd(), "public", src));
}
