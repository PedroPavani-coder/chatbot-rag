import "dotenv/config";
import { sql } from "drizzle-orm";
import { db } from "../src/db";

async function main() {
  const result = await db.execute(
    sql`SELECT extversion FROM pg_extension WHERE extname = 'vector'`
  );
  console.log("pgvector:", result.rows);
  process.exit(0);
}

main();