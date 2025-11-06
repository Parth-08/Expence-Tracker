import { PrismaClient } from "@prisma/client";

function buildPostgresUrlFromEnv() {
  const host = process.env.POSTGRES_HOST || "localhost";
  const user = process.env.POSTGRES_USER || "postgres";
  const password = process.env.POSTGRES_PASSWORD || "postgres";
  const db = process.env.POSTGRES_DB || "ExpenceTracker";
  const port = process.env.POSTGRES_PORT || "5432";
  const schema = process.env.POSTGRES_SCHEMA || "public";
  // Encode password to safely handle special chars
  const encodedPassword = encodeURIComponent(password);
  return `postgresql://${user}:${encodedPassword}@${host}:${port}/${db}?schema=${schema}`;
}

const datasourceUrl = process.env.DATABASE_URL || buildPostgresUrlFromEnv();

export const prisma = new PrismaClient({
  datasources: {
    db: { url: datasourceUrl }
  }
});


