export default { async fetch(request, env) { const res = await env.ASSETS.fetch(request); return res.status === 404 ? env.ASSETS.fetch(new Request(new URL("/", request.url), request)) : res; } };
