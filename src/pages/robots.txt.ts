import type { APIRoute } from 'astro';

// Every crawler is allowed, AI crawlers included (owner's decision, 2027-01):
// visibility in assistants is worth more to this site than blocking training bots.
const robotsTxt = `
User-agent: *
Allow: /
Disallow: /404.html
Disallow: /500.html
Disallow: /favicon.ico

Host: ${new URL(import.meta.env.SITE).host}

Sitemap: ${new URL('sitemap-index.xml', import.meta.env.SITE).href}
`.trim();

export const GET: APIRoute = () => {
    return new Response(robotsTxt, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
};