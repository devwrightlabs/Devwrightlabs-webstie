interface Env {
  ASSETS: Fetcher;
}

/**
 * Serve static assets normally. Unknown routes keep Cloudflare's real 404
 * document and add X-Robots-Tag: noindex, nofollow so crawlers do not index them.
 * Successful responses are returned unchanged, including existing security headers.
 */
export const onRequest: PagesFunction<Env> = async (context) => {
  const response = await context.env.ASSETS.fetch(context.request);
  if (response.status !== 404) return response;

  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  const body = context.request.method === "HEAD" ? null : response.body;
  return new Response(body, {
    status: 404,
    statusText: response.statusText,
    headers,
  });
};
