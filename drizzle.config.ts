import { defineConfig } from "drizzle-kit";

// drizzle-kit does not read .env.local on its own, so the db:* scripts would
// otherwise see an undefined DATABASE_URL on a developer machine. Node's
// built-in loader keeps this dependency-free. On Vercel and in CI there is no
// .env.local and the variable comes from the environment already.
if (!process.env.DATABASE_URL) {
  try {
    process.loadEnvFile(".env.local");
  } catch {
    // No .env.local here; the check below reports the missing variable.
  }
}

const url = process.env.DATABASE_URL;

// The previous `process.env.DATABASE_URL!` passed undefined straight through,
// so drizzle-kit failed later with a confusing connection error instead.
if (!url) {
  throw new Error(
    "DATABASE_URL is not set. Add it to .env.local, or export it before running the db:* scripts.",
  );
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url,
  },
});
