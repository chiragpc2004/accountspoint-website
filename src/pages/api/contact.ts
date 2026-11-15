import type { APIRoute } from 'astro';

// Runs as a Vercel serverless function (not prerendered).
export const prerender = false;

// Configure in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY      API key from resend.com (required to send email)
//   CONTACT_TO_EMAIL    where submissions go (default: info@accountspoint.com)
//   CONTACT_FROM_EMAIL  verified sender (default: Resend's test sender)
const TO = process.env.CONTACT_TO_EMAIL || 'info@accountspoint.com';
const FROM = process.env.CONTACT_FROM_EMAIL || 'Accounts Point Website <onboarding@resend.dev>';

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { error: 'invalid_body' });
  }
  const get = (k: string, max: number) =>
    String(form.get(k) ?? '')
      .trim()
      .slice(0, max);

  // Honeypot filled in: pretend success so bots learn nothing.
  if (get('website', 200)) return json(200, { ok: true });

  const data = {
    name: get('name', 120),
    email: get('email', 200),
    phone: get('phone', 40),
    company: get('company', 160),
    service: get('service', 80),
    message: get('message', 4000),
  };
  if (!data.name || !data.service || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return json(422, { error: 'invalid_fields' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('contact: RESEND_API_KEY is not set; submission not delivered', {
      email: data.email,
    });
    return json(503, { error: 'not_configured' });
  }

  const rows = Object.entries(data)
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><th align="left" style="padding:4px 12px 4px 0">${k}</th><td>${escape(v).replace(/\n/g, '<br>')}</td></tr>`,
    )
    .join('');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: data.email,
      subject: `New consultation request: ${data.name}${data.company ? ` (${data.company})` : ''}`,
      html: `<h2>New consultation request</h2><table>${rows}</table>`,
    }),
  });

  if (!res.ok) {
    console.error('contact: Resend error', res.status, await res.text());
    return json(502, { error: 'send_failed' });
  }
  return json(200, { ok: true });
};
