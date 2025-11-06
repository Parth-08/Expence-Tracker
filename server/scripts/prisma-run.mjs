import { spawn } from "cross-spawn";

function buildPostgresUrlFromEnv() {
  const host = process.env.POSTGRES_HOST || "localhost";
  const user = process.env.POSTGRES_USER || "postgres";
  const password = process.env.POSTGRES_PASSWORD || "postgres";
  const db = process.env.POSTGRES_DB || "ExpenceTracker";
  const port = process.env.POSTGRES_PORT || "5432";
  const schema = process.env.POSTGRES_SCHEMA || "public";
  const encodedPassword = encodeURIComponent(password);
  return `postgresql://${user}:${encodedPassword}@${host}:${port}/${db}?schema=${schema}`;
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("Usage: node scripts/prisma-run.mjs <prisma args...>");
  process.exit(1);
}

process.env.DATABASE_URL = process.env.DATABASE_URL || buildPostgresUrlFromEnv();

const command = process.platform === "win32" ? "npx.cmd" : "npx";
const child = spawn(command, ["prisma", ...args], {
  stdio: "inherit",
  env: process.env,
  shell: process.platform === "win32"  // Use shell only on Windows
});

child.on("exit", (code) => process.exit(code ?? 0));


