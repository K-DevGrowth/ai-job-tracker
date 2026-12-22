import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const g = globalThis as typeof globalThis & { pgClient?: postgres.Sql };

// Dùng lại connection khi hot reload. prepare: false vì pooler ở transaction mode.
const client = (g.pgClient ??= postgres(process.env.DATABASE_URL!, {
  max: 5,
  prepare: false,
}));

export const db = drizzle({ client });
export type DB = typeof db;
export type Tx = Parameters<Parameters<DB["transaction"]>[0]>[0];
