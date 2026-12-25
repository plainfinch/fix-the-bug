// Runs the same tests against the answers in solutions/.
import { spawnSync } from "node:child_process";

const run = spawnSync(process.execPath, ["--test"], {
  stdio: "inherit",
  env: { ...process.env, CHECK: "solutions" },
});
process.exit(run.status ?? 1);
