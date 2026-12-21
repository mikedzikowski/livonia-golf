const { Client } = require('pg');
module.exports = async (req, res) => {
  const U = process.env.SUPABASE_URL, K = process.env.SUPABASE_ANON_KEY, out = {};
  const call = async (path, body, method) => {
    const r = await fetch(U + path, { method: method || (body ? 'POST' : 'GET'), headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    let j = null; try { j = await r.json(); } catch (_) {}
    return { s: r.status, j };
  };
  const tok = 'selftest-token-0123456789abcdef', sc = [4, 3, 5, 4, 4, 5, 3, 4, 4];
  try {
    const a = await call('/rest/v1/rpc/register_player', { p_name: 'Zz Selftest', p_token: tok }); out.register = a.s; const pid = a.j;
    const b = await call('/rest/v1/rpc/register_player', { p_name: 'zz  selftest', p_token: tok + 'x' }); out.nameTaken = [b.s, b.j && b.j.message];
    const L = await call('/rest/v1/rpc/post_live', { p_player: pid, p_token: tok, p_course: 'fox-creek', p_label: 'F9', p_tee: 'g', p_diff: 'std', p_thru: 2, p_holes: 9, p_total: 7, p_to_par: -1 }); out.live = [L.s, L.j && L.j.message];
    const L2 = await call('/rest/v1/live?name=eq.Zz%20Selftest&select=name,thru,to_par'); out.liveRead = L2.j;
    const L3 = await call('/rest/v1/rpc/post_live', { p_player: pid, p_token: 'bad-bad-bad-bad-bad-bad-bad-bad', p_course: 'fox-creek', p_label: 'F9', p_tee: 'g', p_diff: 'std', p_thru: 2, p_holes: 9, p_total: 7, p_to_par: -1 }); out.liveWrong = [L3.s, L3.j && L3.j.message];
    const c = await call('/rest/v1/rpc/post_round', { p_player: pid, p_token: tok, p_course: 'fox-creek', p_label: 'F9', p_tee: 'g', p_diff: 'std', p_rules: 2, p_scores: sc, p_to_par: 1 }); out.post = c.s;
    { const pg1 = await call('/rest/v1/rpc/player_progress', { p_player: pid, p_token: tok }); out.progress = pg1.j; const rr = await call('/rest/v1/rounds?name=eq.Zz%20Selftest&select=xp,lvl'); out.roundXp = rr.j; }
    const d = await call('/rest/v1/rpc/post_round', { p_player: pid, p_token: 'wrong-token-wrong-token-wrong', p_course: 'fox-creek', p_label: 'F9', p_tee: 'g', p_diff: 'std', p_rules: 2, p_scores: sc, p_to_par: 1 }); out.wrongToken = [d.s, d.j && d.j.message];
    const e2 = await call('/rest/v1/rpc/post_round', { p_player: pid, p_token: tok, p_course: 'fox-creek', p_label: '18', p_tee: 'g', p_diff: 'std', p_rules: 2, p_scores: [1, 'x'], p_to_par: 0 }); out.badScores = [e2.s, e2.j && e2.j.message];
    const f = await call('/rest/v1/rounds', { player_id: pid, name: 'Cheat', course: 'fox-creek', label: '18', scores: [1], total: 1, to_par: -70 }); out.directInsert = [f.s, f.j && f.j.message];
    const g = await call('/rest/v1/players?select=*'); out.readPlayers = [g.s, Array.isArray(g.j) ? g.j.length : g.j && g.j.message];
    const h = await call('/rest/v1/rounds?name=eq.Zz%20Selftest&select=name,label,total,to_par,diff'); out.readRounds = [h.s, h.j];
    const L4 = await call('/rest/v1/live?name=eq.Zz%20Selftest&select=name'); out.liveAfterFinish = L4.j;
    { const P = { p_player: pid, p_token: tok }, at = new Date(Date.now() + 86400e3).toISOString();
      const t1 = await call('/rest/v1/rpc/create_tee_time', { ...P, p_course: 'fox-creek', p_tee: 'g', p_diff: 'std', p_label: '18', p_at: at }); out.teeCreate = [t1.s, typeof t1.j === 'string' ? t1.j.length : t1.j]; const code = t1.j;
      const names = ['Zz Two', 'Zz Three', 'Zz Four', 'Zz Five'], rs = [];
      for (const nm of names) { const pr = await call('/rest/v1/rpc/register_player', { p_name: nm, p_token: tok }); const jn = await call('/rest/v1/rpc/join_tee_time', { p_player: pr.j, p_token: tok, p_tee: code }); rs.push([jn.s, jn.j && jn.j.message]); }
      out.teeJoins = rs;
      const rd = await call('/rest/v1/tee_times?id=eq.' + code + '&select=course,at,started_at,tee_players(name)'); out.teeRead = rd.j && rd.j[0] && [rd.j[0].course, rd.j[0].tee_players.map(x => x.name)];
      const p2 = await call('/rest/v1/rpc/register_player', { p_name: 'Zz Two', p_token: tok });
      const st0 = await call('/rest/v1/rpc/start_tee_time', { p_player: p2.j, p_token: tok, p_tee: code }); out.teeStartNotHost = [st0.s, st0.j && st0.j.message];
      const st1 = await call('/rest/v1/rpc/start_tee_time', { ...P, p_tee: code }); out.teeStartHost = st1.s;
      const lv = await call('/rest/v1/rpc/leave_tee_time', { p_player: p2.j, p_token: tok, p_tee: code }); const rd2 = await call('/rest/v1/tee_players?tee_id=eq.' + code + '&select=name'); out.teeAfterLeave = [lv.s, rd2.j.length];
      const lh = await call('/rest/v1/rpc/leave_tee_time', { ...P, p_tee: code }); const rd3 = await call('/rest/v1/tee_times?id=eq.' + code + '&select=id'); out.teeHostLeaves = [lh.s, rd3.j.length]; }
    const i = await call('/rest/v1/rounds?name=eq.Zz%20Selftest', null, 'DELETE'); out.anonDelete = [i.s, i.j && i.j.message];
  } catch (e) { out.error = String(e.message); }
  try {
    const u = new URL(process.env.POSTGRES_URL_NON_POOLING); u.search = '';
    const c = new Client({ connectionString: u.toString(), ssl: { rejectUnauthorized: false } }); await c.connect();
    const r = await c.query("delete from public.players where name_key like 'zz %'"); out.cleaned = r.rowCount;
    const n = await c.query('select (select count(*) from public.players)::int players,(select count(*) from public.rounds)::int rounds'); out.counts = n.rows[0]; await c.end();
  } catch (e) { out.cleanError = String(e.message).slice(0, 200); }
  res.status(200).json(out);
};
