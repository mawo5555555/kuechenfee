// Küchenfee-Abgleich: speichert nur verschlüsselte Blöcke je Haushalt.
// HAUS (Secret) = SHA-256-Hashes der erlaubten Zugangsschlüssel, durch Komma getrennt.
const ORIGIN = /^(https:\/\/mawo5555555\.github\.io|http:\/\/localhost(:\d+)?)$/;
const MAXD = 1800000, SEITE = 1500000;

const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ORIGIN.test(o) ? o : 'https://mawo5555555.github.io', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
    const json = (b, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const url = new URL(req.url);
    if (url.pathname !== '/v1/sync') return json({ fehler: 'unbekannt' }, 404);
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
    const haus = await sha(token);
    if (!token || !String(env.HAUS || '').split(',').includes(haus)) return json({ fehler: 'kein Zugang' }, 401);

    if (req.method === 'GET') {
      const seit = +url.searchParams.get('seit') || 0;
      // erst Größen holen, dann nur so viele Zeilen laden, wie in eine Seite passen
      const kopf = (await env.DB.prepare('SELECT seq, length(d) AS n FROM items WHERE haus=? AND seq>? ORDER BY seq LIMIT 200').bind(haus, seit).all()).results;
      if (!kopf.length) return json({ items: [], seq: seit, mehr: false });
      let bis = 0, sum = 0, anzahl = 0;
      for (const z of kopf) { if (anzahl && sum + z.n > SEITE) break; sum += z.n; bis = z.seq; anzahl++; }
      const items = (await env.DB.prepare('SELECT k, seq, del, d FROM items WHERE haus=? AND seq>? AND seq<=? ORDER BY seq').bind(haus, seit, bis).all()).results;
      return json({ items, seq: bis, mehr: anzahl < kopf.length || kopf.length === 200 });
    }

    if (req.method === 'POST') {
      let items;
      try { items = (await req.json()).items; } catch { return json({ fehler: 'kein JSON' }, 400); }
      if (!Array.isArray(items) || items.length > 20) return json({ fehler: 'höchstens 20 Einträge' }, 400);
      const ok = [], konflikt = [];
      for (const x of items) {
        if (!x || !/^[re]:[\w-]{1,40}$/.test(x.k) || typeof x.d !== 'string' || x.d.length > MAXD || !Number.isInteger(x.base)) { konflikt.push(x && x.k); continue; }
        // Schreiben nur, wenn der Stand noch der ist, den das Gerät kennt. Beim Löschen bleibt der alte Inhalt stehen.
        const next = '(SELECT COALESCE(MAX(seq),0)+1 FROM items WHERE haus=?1)';
        const stmt = x.base === 0
          ? env.DB.prepare(`INSERT INTO items (haus,k,seq,del,d) VALUES (?1,?2,${next},?3,?4) ON CONFLICT DO NOTHING RETURNING seq`).bind(haus, x.k, x.del ? 1 : 0, x.d)
          : env.DB.prepare(`UPDATE items SET seq=${next}, del=?3, d=CASE WHEN ?3=1 THEN d ELSE ?4 END WHERE haus=?1 AND k=?2 AND seq=?5 RETURNING seq`).bind(haus, x.k, x.del ? 1 : 0, x.d, x.base);
        const row = await stmt.first();
        if (row) ok.push({ k: x.k, seq: row.seq }); else konflikt.push(x.k);
      }
      return json({ ok, konflikt });
    }
    return json({ fehler: 'Methode' }, 405);
  }
};
