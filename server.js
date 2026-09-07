import 'dotenv/config';
import dns from 'node:dns';
import express from 'express';
import pg from 'pg';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dns.setDefaultResultOrder('ipv4first');

const { Pool } = pg;
const app = express();
const port = Number(process.env.PORT || 4000);
const databaseUrl = process.env.DATABASE_URL || process.env.SUPABASE_DB_URL;
const isProduction = process.env.NODE_ENV === 'production';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: '64kb' }));

const pool = databaseUrl
  ? new Pool({
      connectionString: databaseUrl,
      ssl: process.env.NODE_ENV === 'development' && process.env.PGSSL !== 'require'
        ? false
        : { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    })
  : null;

const validDeviceId = (value) => typeof value === 'string' && /^[a-zA-Z0-9_-]{8,80}$/.test(value);
const validProgress = (body) => {
  const completedMissionIds = Array.isArray(body?.completedMissionIds)
    ? body.completedMissionIds.filter((id) => typeof id === 'string').slice(0, 500)
    : [];
  const wantedLevel = Number.isInteger(body?.wantedLevel)
    ? Math.min(6, Math.max(0, body.wantedLevel))
    : 1;
  return { completedMissionIds, wantedLevel };
};

app.get('/api/health', async (_req, res) => {
  if (!pool) return res.status(503).json({ ok: false, database: 'not-configured' });
  try {
    await pool.query('select 1');
    res.json({ ok: true, database: 'connected' });
  } catch {
    res.status(503).json({ ok: false, database: 'unavailable' });
  }
});

app.get('/api/progress/:deviceId', async (req, res) => {
  if (!pool) return res.status(503).json({ error: 'Database is not configured.' });
  if (!validDeviceId(req.params.deviceId)) return res.status(400).json({ error: 'Invalid device id.' });
  try {
    const result = await pool.query(
      'select completed_mission_ids, wanted_level from public.player_progress where device_id = $1',
      [req.params.deviceId],
    );
    if (!result.rows[0]) return res.json({ completedMissionIds: ['big-smoke', 'ryder'], wantedLevel: 1 });
    res.json({
      completedMissionIds: result.rows[0].completed_mission_ids || [],
      wantedLevel: result.rows[0].wanted_level ?? 1,
    });
  } catch (error) {
    console.error('Progress read failed:', error.message);
    res.status(500).json({ error: 'Unable to read progress.' });
  }
});

app.put('/api/progress/:deviceId', async (req, res) => {
  if (!pool) return res.status(503).json({ error: 'Database is not configured.' });
  if (!validDeviceId(req.params.deviceId)) return res.status(400).json({ error: 'Invalid device id.' });
  const { completedMissionIds, wantedLevel } = validProgress(req.body);
  try {
    await pool.query(
      `insert into public.player_progress (device_id, completed_mission_ids, wanted_level, updated_at)
       values ($1, $2::jsonb, $3, now())
       on conflict (device_id) do update set
         completed_mission_ids = excluded.completed_mission_ids,
         wanted_level = excluded.wanted_level,
         updated_at = now()`,
      [req.params.deviceId, JSON.stringify(completedMissionIds), wantedLevel],
    );
    res.status(204).end();
  } catch (error) {
    console.error('Progress write failed:', error.message);
    res.status(500).json({ error: 'Unable to save progress.' });
  }
});

if (isProduction) {
  const distPath = path.join(__dirname, 'dist');
  app.use(express.static(distPath));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    return res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`GTA SA API listening on port ${port}`);
  if (!databaseUrl) console.warn('DATABASE_URL/SUPABASE_DB_URL is not configured; persistence is disabled.');
});
