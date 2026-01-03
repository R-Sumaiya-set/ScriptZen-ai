import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { serve } from '@hono/node-server';  // ← NEW: Import serve
import { ContentOptimizer } from './optimizer.js';
import { db, migrate } from './db.js';
import { content } from './schema.js';
import { eq } from 'drizzle-orm';


const app = new Hono();
app.use('*', cors());
const optimizer = new ContentOptimizer();

// Run migration on startup
migrate();

// Simple middleware skip for MVP
app.use('*', async (c, next) => {
  await next();
});

// Root route
app.get('/', (c) => c.text('ScriptZen AI Backend Live! 🚀 Zen mode activated.'));

// Optimize endpoint
app.post('/optimize', async (c) => {
  const { text = '', locale = 'en' } = await c.req.json();
  if (!text) return c.json({ error: 'Text required' }, 400);

  const optimized = await optimizer.optimize(text, locale);

  let savedId = null;
  try {
    const result = await db.insert(content).values({
      original_text: text,
      optimized_text: optimized,
    }).returning({ id: content.id });
    savedId = result[0]?.id;
  } catch (e) {
    console.log('DB save skipped (not connected yet)');
  }

  return c.json({ id: savedId, original: text, optimized });
});

// Schedule endpoint
app.post('/schedule', async (c) => {
  const { id, delayMinutes = 5 } = await c.req.json();
  if (!id) return c.json({ error: 'ID required' }, 400);

  const [item] = await db.select().from(content).where(eq(content.id, id)).limit(1);
  if (!item) return c.json({ error: 'Content not found' }, 404);

  const scheduledTime = optimizer.schedule(item.optimized_text, delayMinutes);

  try {
    await db.update(content).set({ scheduled_at: scheduledTime }).where(eq(content.id, id));
  } catch (e) {
    // Ignore if no DB
  }

  return c.json({ message: 'Scheduled successfully!', scheduledTime });
});

// History
app.get('/contents', async (c) => {
  try {
    const results = await db.select().from(content).orderBy(content.id);
    return c.json(results);
  } catch (e) {
    return c.json([]);
  }
});

// ← NEW: Start the server!
serve({
  fetch: app.fetch,
  port: 3000,  // Explicitly set to 3000
}, (info) => {
  console.log(`🚀 ScriptZen AI Backend running at http://localhost:${info.port}`);
});
