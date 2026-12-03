// dist/ の中身を release/<拡張ディレクトリ名>.zip に固める（毎回上書き）。
// ディレクトリ名はハードコードせず、このリポジトリのディレクトリ名から求める。
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const releaseDir = path.join(root, "release");
const out = path.join(releaseDir, `${path.basename(root)}.zip`);
const dist = path.join(root, "dist");
mkdirSync(releaseDir, { recursive: true });
rmSync(out, { force: true });
execFileSync("zip", ["-r", "-q", out, "."], { cwd: dist, stdio: "inherit" });
