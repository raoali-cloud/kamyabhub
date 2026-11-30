// YouTube lecture auto-pick used by index.html.
// Request:  GET /.netlify/functions/yt?q=<subject chapter class lecture>
// Response: { "id": "<videoId>" } when a video is found,
//           { "error": "..." } otherwise (index.html then shows the paste-a-link box).
// No API key needed: reads the public YouTube search results page.

const MAX_QUERY_CHARS = 200;

const json = (body, status = 200, cache = "no-store") =>
  Response.json(body, { status, headers: { "Cache-Control": cache } });

export default async (req) => {
  const q = (new URL(req.url).searchParams.get("q") || "").trim().slice(0, MAX_QUERY_CHARS);
  if (!q) return json({ error: "q parameter missing" }, 400);

  const url = "https://www.youtube.com/results?hl=en&gl=PK&search_query=" + encodeURIComponent(q);

  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(8000),
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    if (!res.ok) {
      console.error("yt: YouTube page error", res.status);
      return json({ error: "Video search failed" }, 502);
    }
    const html = await res.text();
    const m = html.match(/"videoId":"([A-Za-z0-9_-]{11})"/) || html.match(/\/watch\?v=([A-Za-z0-9_-]{11})/);
    const id = m?.[1];
    if (!id) return json({ error: "No video found" }, 404, "public, max-age=3600");

    // Cache results on Netlify's CDN so repeat chapter views don't refetch.
    return Response.json(
      { id },
      {
        headers: {
          "Cache-Control": "public, max-age=86400",
          "Netlify-CDN-Cache-Control": "public, s-maxage=604800, stale-while-revalidate=86400, durable",
        },
      },
    );
  } catch (err) {
    console.error("yt: request failed", err?.message);
    return json({ error: "Video search failed" }, 502);
  }
};
