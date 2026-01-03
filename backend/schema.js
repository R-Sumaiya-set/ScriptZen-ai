import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const content = pgTable('content', {
  id: serial('id').primaryKey(),
  original_text: text('original_text').notNull(),
  optimized_text: text('optimized_text'),
  scheduled_at: timestamp('scheduled_at'),
});