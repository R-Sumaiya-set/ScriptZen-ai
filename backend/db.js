import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import dotenv from 'dotenv';
import { sql } from 'drizzle-orm';

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://dummy', // Fallback for local testing
});

export const db = drizzle(pool);

// Auto-create table if DB connected (we'll run this on start)
export async function migrate() {
  try {
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS content (
        id SERIAL PRIMARY KEY,
        original_text TEXT NOT NULL,
        optimized_text TEXT,
        scheduled_at TIMESTAMP
      )
    `);
    console.log('✅ Database table ready');
  } catch (error) {
    console.log('ℹ️ DB not connected yet (normal for now) — skipping migration');
  }
}