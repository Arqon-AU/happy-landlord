import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const env = { ...process.env };
env.SUPABASE_TELEMETRY_DISABLED ??= "1";
env.SUPABASE_NO_UPDATE_NOTIFIER ??= "1";
const envPath = resolve(".env.local");

if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match || (env[match[1]] && match[1] !== "SUPABASE_ACCESS_TOKEN")) continue;
    env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
  }
}

function projectRef(value, name) {
  if (!value) throw new Error(`Set ${name} in .env.local.`);
  const url = new URL(value);
  const match = url.hostname.match(/^([a-z0-9-]+)\.supabase\.co$/);
  if (url.protocol !== "https:" || !match) {
    throw new Error(`${name} must be a Supabase project URL.`);
  }
  return match[1];
}

const salesRef = projectRef(env.NEXT_PUBLIC_SALES_SUPABASE_URL, "NEXT_PUBLIC_SALES_SUPABASE_URL");
const authRef = projectRef(env.NEXT_PUBLIC_AUTH_SUPABASE_URL, "NEXT_PUBLIC_AUTH_SUPABASE_URL");
if (salesRef === authRef) {
  throw new Error("Sales and Key Manager Auth must use different Supabase projects.");
}
env.SUPABASE_PROJECT_ID = salesRef;

const commands = {
  check: null,
  link: ["link", salesRef],
  baseline: ["db", "pull", "--remote"],
  pull: ["db", "pull", "--declarative", "--remote"],
  generate: ["db", "schema", "declarative", "sync", "--no-apply", "--fail-on-destructive"],
  status: ["migration", "list", "--remote"],
  push: ["db", "push", "--remote"],
  types: ["gen", "types", "typescript", "--remote"],
};

const command = process.argv[2];
if (!Object.hasOwn(commands, command) || process.argv.length !== 3) {
  throw new Error(`Usage: node scripts/sales-db.mjs <${Object.keys(commands).join("|")}>`);
}

if (command === "check") {
  process.stdout.write("Sales and Key Manager Auth project URLs are distinct.\n");
  process.exit(0);
}

const npmBinDir = env.npm_execpath
  ? dirname(env.npm_execpath)
  : resolve(dirname(process.execPath), "node_modules", "npm", "bin");
const npxCliPath = resolve(npmBinDir, "npx-cli.js");
if (!existsSync(npxCliPath)) {
  throw new Error(`Could not locate npm's npx CLI at ${npxCliPath}`);
}

const result = spawnSync(process.execPath, [npxCliPath, "supabase", ...commands[command]], {
  env,
  encoding: command === "types" ? "utf8" : undefined,
  stdio: command === "types" ? ["inherit", "pipe", "inherit"] : "inherit",
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

if (command === "types") {
  const output = resolve("src/types/sales-database.ts");
  const temporary = `${output}.tmp`;
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(temporary, result.stdout, "utf8");
  renameSync(temporary, output);
  process.stdout.write("Updated src/types/sales-database.ts.\n");
}
