export default async function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, service: 'bypetrov-vercel-tg-relay' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const expectedSecret = process.env.RELAY_SECRET || '';
  if (expectedSecret && req.headers['x-relay-secret'] !== expectedSecret) {
    return res.status(403).json({ ok: false, error: 'Forbidden' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const token = String(body.token || '').trim();
  const chatId = String(body.chat_id || '').trim();
  const text = String(body.text || '').trim();

  if (!token || !chatId || !text) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });
    const raw = await tgRes.text();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(tgRes.status).send(raw);
  } catch (err) {
    return res.status(502).json({ ok: false, error: String(err) });
  }
}
