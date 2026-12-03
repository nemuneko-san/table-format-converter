import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";

const releaseDir = new URL("../release/", import.meta.url).pathname;
const out = new URL("../release/table-format-converter.zip", import.meta.url).pathname;
const dist = new URL("../dist", import.meta.url).pathname;
mkdirSync(releaseDir, { recursive: true });
rmSync(out, { force: true });
execFileSync("zip", ["-r", "-q", out, "."], { cwd: dist, stdio: "inherit" });
