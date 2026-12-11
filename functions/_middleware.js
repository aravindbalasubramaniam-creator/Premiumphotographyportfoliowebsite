// Password lock for the private preview.
// The password lives only in Cloudflare, as the secret PREVIEW_PASSWORD.
// With no password set, every page stays locked.

const COOKIE = 'preview_auth';
const LOGIN_PATH = '/__preview-login';
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function sameText(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function readCookie(request, name) {
  const header = request.headers.get('Cookie') || '';
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return '';
}

function safeTarget(value) {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : '/';
}

function page(title, body, status) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #555; color: #fff;
         font: 16px/1.5 system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
  main { width: min(360px, 90vw); }
  h1 { font-size: 1.5rem; margin: 0 0 1rem; }
  label { display: block; margin-bottom: .5rem; }
  input { width: 100%; box-sizing: border-box; padding: .75rem; font-size: 1rem; border: 0; border-radius: 4px; }
  button { margin-top: 1rem; width: 100%; padding: .75rem; font-size: 1rem; border: 0; border-radius: 4px;
           background: #fff; color: #222; cursor: pointer; }
  p.note { color: #ffd2d2; }
</style>
</head>
<body><main>${body}</main></body>
</html>`;
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

function loginPage(target, wrong) {
  const note = wrong ? '<p class="note">That password didn\'t match. Try again.</p>' : '';
  return page(
    'Private preview',
    `<h1>Private preview</h1>${note}
<form method="post" action="${LOGIN_PATH}">
  <input type="hidden" name="target" value="${target.replace(/"/g, '&quot;')}">
  <label for="password">Password</label>
  <input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
  <button type="submit">Open the site</button>
</form>`,
    401,
  );
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const password = env.PREVIEW_PASSWORD;

  if (!password) {
    return page(
      'Private preview',
      '<h1>Private preview</h1><p>This site is locked while it\'s being built.</p>',
      503,
    );
  }

  const expected = await sha256(`aravindbala-preview:${password}`);
  const url = new URL(request.url);

  if (url.pathname === LOGIN_PATH && request.method === 'POST') {
    const form = await request.formData();
    const given = String(form.get('password') || '');
    const target = safeTarget(form.get('target'));
    if (sameText(given, password)) {
      return new Response(null, {
        status: 303,
        headers: {
          Location: target,
          'Set-Cookie': `${COOKIE}=${expected}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
          'Cache-Control': 'no-store',
        },
      });
    }
    return loginPage(target, true);
  }

  if (sameText(readCookie(request, COOKIE), expected)) {
    const response = await next();
    const locked = new Response(response.body, response);
    locked.headers.set('Cache-Control', 'private, no-store');
    locked.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return locked;
  }

  return loginPage(safeTarget(url.pathname + url.search), false);
}
