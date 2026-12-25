'use strict';

/**
 * Returns HTTP 410 Gone for permanently retired routes (e.g. /pages/manpower.html)
 * so search engines and AI answer engines drop them from their index promptly.
 */
module.exports = function handler(req, res) {
  res.statusCode = 410;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet');
  res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
  res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow, noarchive">
  <title>410 Gone | Page Removed — Prakhar India</title>
  <style>
    body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#0b0f19;color:#f8fafc;display:grid;place-items:center;min-height:100vh;padding:24px;text-align:center}
    main{max-width:460px;background:#111827;border:1px solid #1f2937;border-radius:14px;padding:28px}
    a{display:inline-block;margin:8px 6px 0;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:700;background:#c9a96e;color:#0b0f19}
    a.alt{background:transparent;color:#e7cb8f;border:1px solid #c9a96e}
  </style>
</head>
<body>
  <main>
    <h1 style="margin:0 0 10px;font-size:1.45rem;">410 — Page Permanently Removed</h1>
    <p style="margin:0 0 16px;color:#cbd5e1;font-size:0.95rem;line-height:1.55;">This page has been permanently removed from Prakhar India. Explore our turnkey home construction and UP-RERA plot services below.</p>
    <a href="/">Go to Homepage</a>
    <a href="/pages/construction.html" class="alt">Turnkey Construction</a>
  </main>
</body>
</html>`);
};
