/// <reference types='@cloudflare/workers-types' />

export interface Env {
  CONTACT_TO: string; // destination email
  CONTACT_FROM?: string; // optional from email like noreply@yourdomain.com
  RATE_LIMIT?: KVNamespace; // optional KV for rate limiting
}

type Payload = {
  name?: string;
  email?: string;
  message?: string;
  website?: string; // honeypot
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
  const ua = request.headers.get('user-agent') ?? '';

  let data: Payload | null = null;
  try {
    data = (await request.json()) as Payload;
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  const name = (data?.name ?? '').trim();
  const email = (data?.email ?? '').trim();
  const message = (data?.message ?? '').trim();
  const website = (data?.website ?? '').trim();

  // Honeypot: must be empty
  if (website) return json({ error: 'Rejected' }, 400);

  if (!name || !email || !message) return json({ error: 'Missing fields' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Invalid email' }, 400);

  // Optional KV-based simple rate limit: 5 requests per 60s per IP
  if (env.RATE_LIMIT) {
    const key = `ip:${ip}`;
    const current = await env.RATE_LIMIT.get(key, { type: 'text' });
    let count = current ? parseInt(current, 10) || 0 : 0;
    count += 1;
    if (count > 5) return json({ error: 'Too Many Requests' }, 429);
    // reset every 60s via expiration
    await env.RATE_LIMIT.put(key, String(count), { expirationTtl: 60 });
  }

  const to = env.CONTACT_TO;
  if (!to) return json({ error: 'Server not configured' }, 500);

  const fromEmail = env.CONTACT_FROM || 'noreply@yourdomain.com';
  const subject = `New portfolio inquiry from ${name}`;
  const body = `From: ${name} <${email}>\nIP: ${ip}\nUA: ${ua}\n\n${message}`;

  const mailRes = await fetch('https://api.mailchannels.net/tx/v1/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: fromEmail, name: 'Portfolio Contact' },
      subject,
      content: [
        { type: 'text/plain', value: body },
      ],
    }),
  });

  if (!mailRes.ok) {
    const text = await mailRes.text();
    return json({ error: 'Email failed', detail: text }, 502);
  }

  return json({ ok: true });
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
