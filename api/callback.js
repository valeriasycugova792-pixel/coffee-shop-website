// Вход в админку через GitHub (шаг 2): GitHub вернул код — меняем его на токен
// и передаём токен окну админки (только окну с этого же сайта).

function readCookie(req, name) {
  const match = (req.headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? match[1] : null;
}

function renderResult(res, status, content) {
  // экранируем «<», чтобы содержимое не могло закрыть тег <script>
  const message = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`).replace(/</g, '\\u003c');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Set-Cookie', 'decap_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
  res.status(200).send(`<!doctype html><html><body><script>
(function () {
  var message = ${message};
  function receive(e) {
    if (e.origin !== window.location.origin) return;
    window.opener.postMessage(message, e.origin);
    window.removeEventListener('message', receive, false);
  }
  window.addEventListener('message', receive, false);
  window.opener && window.opener.postMessage('authorizing:github', window.location.origin);
})();
</script></body></html>`);
}

export default async function handler(req, res) {
  const url = new URL(req.url, `https://${req.headers.host}`);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');

  if (!code || !state || state !== readCookie(req, 'decap_oauth_state')) {
    renderResult(res, 'error', { message: 'Не удалось подтвердить вход. Попробуйте ещё раз.' });
    return;
  }

  try {
    const response = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    });
    const data = await response.json();

    if (data.access_token) {
      renderResult(res, 'success', { token: data.access_token, provider: 'github' });
    } else {
      renderResult(res, 'error', { message: data.error_description || 'GitHub не выдал доступ' });
    }
  } catch {
    renderResult(res, 'error', { message: 'Ошибка связи с GitHub' });
  }
}
