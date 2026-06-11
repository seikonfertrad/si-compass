/* SI Compass sync server — Cloudflare Workers + KV.
   Endpoints (all require `Authorization: Bearer <TEAM_KEY>`):
     POST /submit  {name, role, ratings, opps}  — upsert one person's submission
     GET  /state                                — all submissions
     POST /reset                                — wipe all submissions (new quarter)
*/
export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization'
    };
    const json = (o, s = 200) =>
      new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const auth = request.headers.get('Authorization') || '';
    if (!env.TEAM_KEY || auth !== 'Bearer ' + env.TEAM_KEY) return json({ error: 'unauthorized' }, 401);

    const url = new URL(request.url);

    if (request.method === 'POST' && url.pathname === '/submit') {
      let b;
      try { b = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400); }
      const name = String((b && b.name) || '').trim().slice(0, 40);
      if (!name) return json({ error: 'name required' }, 400);
      const doc = {
        name,
        role: String(b.role || '').slice(0, 60),
        ratings: b.ratings && typeof b.ratings === 'object' ? b.ratings : {},
        opps: Array.isArray(b.opps) ? b.opps.slice(0, 30) : [],
        updatedAt: Date.now()
      };
      const body = JSON.stringify(doc);
      if (body.length > 100000) return json({ error: 'too large' }, 400);
      await env.COMPASS.put('sub:' + name.toLowerCase(), body);
      return json({ ok: true });
    }

    if (request.method === 'GET' && url.pathname === '/state') {
      const list = await env.COMPASS.list({ prefix: 'sub:' });
      const submissions = [];
      for (const k of list.keys) {
        const v = await env.COMPASS.get(k.name);
        if (v) { try { submissions.push(JSON.parse(v)); } catch (e) {} }
      }
      return json({ submissions });
    }

    if (request.method === 'POST' && url.pathname === '/reset') {
      const list = await env.COMPASS.list({ prefix: 'sub:' });
      for (const k of list.keys) await env.COMPASS.delete(k.name);
      return json({ ok: true, deleted: list.keys.length });
    }

    return json({ error: 'not found' }, 404);
  }
};
