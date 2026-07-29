import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist/server", { recursive: true });
await cp("out", "dist/client", { recursive: true });
await cp(".openai", "dist/.openai", { recursive: true });
await cp("scripts/static-worker.js", "dist/server/index.js");
