const { Client } = require('pg');
module.exports = async (req, res) => {
  const u = new URL(process.env.POSTGRES_URL_NON_POOLING); u.search = '';
  const c = new Client({ connectionString: u.toString(), ssl: { rejectUnauthorized: false } });
  try { await c.connect();
    const q = async s => (await c.query(s)).rows;
    res.status(200).json({ now: (await q('select now()'))[0].now,
      players: await q("select name, created_at from public.players order by created_at"),
      rounds: await q("select name, course, label, tee, diff, total, to_par, created_at from public.rounds order by created_at"),
      live: await q("select name, course, label, thru, holes, to_par, updated_at from public.live order by updated_at"),
      tee_times: await q("select id, course, at, started_at from public.tee_times order by at") });
  } catch (e) { res.status(500).json({ error: String(e.message).slice(0, 200) }); } finally { try { await c.end(); } catch (_) {} }
};
