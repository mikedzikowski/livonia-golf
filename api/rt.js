// Concept test: can two ordinary visitors share a live "room" (who is here + messages) with only the public key?
const WebSocket = require('ws');
module.exports = async (req, res) => {
  const U = process.env.SUPABASE_URL.replace('https://', 'wss://') + '/realtime/v1/websocket?apikey=' + process.env.SUPABASE_ANON_KEY + '&vsn=1.0.0';
  const K = process.env.SUPABASE_ANON_KEY, topic = 'realtime:teetime-selftest-' + Date.now(), out = { joined: [], got: [], presence: [] }, t0 = Date.now();
  const mk = (name) => new Promise((ok, no) => {
    const ws = new WebSocket(U); let ref = 0;
    ws.on('open', () => { ws.send(JSON.stringify({ topic, event: 'phx_join', payload: { config: { broadcast: { self: false, ack: false }, presence: { key: name }, postgres_changes: [], private: false }, access_token: K }, ref: String(++ref), join_ref: '1' })); });
    ws.on('message', (m) => { let d; try { d = JSON.parse(m.toString()); } catch (_) { return; }
      if (d.event === 'phx_reply' && d.ref === '1') { out.joined.push([name, d.payload && d.payload.status, Date.now() - t0]); ok({ ws, send: (event, payload) => ws.send(JSON.stringify({ topic, event, payload, ref: String(++ref), join_ref: '1' })) }); }
      if (d.event === 'broadcast') out.got.push([name, d.payload && d.payload.event, d.payload && d.payload.payload, Date.now() - t0]);
      if (d.event === 'presence_state' || d.event === 'presence_diff') out.presence.push([name, d.event, Object.keys(d.event === 'presence_state' ? d.payload : (d.payload.joins || {})), Date.now() - t0]);
    });
    ws.on('error', (e) => no(e)); setTimeout(() => no(new Error('timeout ' + name)), 8000);
  });
  try {
    const a = await mk('mike'), b = await mk('kenny');
    a.send('presence', { type: 'presence', event: 'track', payload: { name: 'Mike' } });
    b.send('presence', { type: 'presence', event: 'track', payload: { name: 'Kenny' } });
    await new Promise(r => setTimeout(r, 800));
    const s = Date.now();
    a.send('broadcast', { type: 'broadcast', event: 'shot', payload: { club: 4, p: .93, aim: 1.2, sent: s } });
    await new Promise(r => setTimeout(r, 1500));
    b.send('broadcast', { type: 'broadcast', event: 'ready', payload: { hole: 1 } });
    await new Promise(r => setTimeout(r, 1200));
    a.ws.close(); b.ws.close(); out.ok = true;
  } catch (e) { out.error = String(e.message).slice(0, 200); }
  res.status(200).json(out);
};
