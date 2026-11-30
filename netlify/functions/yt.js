// YouTube lecture auto-pick used by index.html.
// Request:  GET /.netlify/functions/yt?q=<subject chapter class lecture>
// Response: { "id": "<videoId>" } when a video is found,
//           { "error": "..." } otherwise (index.html then shows the paste-a-link box).
// Requires the YOUTUBE_API_KEY environment variable (YouTube Data API v3).

const MAX_QUERY_CHARS = 200;

const json = (body, status = 200, cache = "no-store") =>
  Response.json(body, { status, headers: { "Cache-Control": cache } });

export default async (req) => {
  const q = (new URL(req.url).searchParams.get("q") || "").trim().slice(0, MAX_QUERY_CHARS);
  if (!q) return json({ error: "q parameter missing" }, 400);

  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return json({ error: "YOUTUBE_API_KEY is not configured" }, 503);

  const url = new URL("https://www.googleapis.com/youtube/v3/search");
  url.search = new URLSearchParams({
    part: "id",
    type: "video",
    maxResults: "1",
    videoEmbeddable: "true",
    safeSearch: "strict",
    regionCode: "PK",
    q,
    key,
  }).toString();

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) {
      console.error("yt: YouTube API error", res.status);
      return json({ error: "Video search failed" }, 502);
    }
    const data = await res.json();
    const id = data.items?.[0]?.id?.videoId;
    if (!id) return json({ error: "No video found" }, 404, "public, max-age=3600");

    // Each search costs 100 units of the 10,000/day YouTube quota, so cache
    // results: same chapter query is answered from Netlify's CDN for a week.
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
