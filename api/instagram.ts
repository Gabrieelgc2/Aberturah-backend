import { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  try {
    const response = await fetch(
      `https://graph.facebook.com/v23.0/${process.env.INSTAGRAM_ID}/media?fields=id,caption,media_url,permalink,timestamp,media_type&access_token=${process.env.INSTAGRAM_TOKEN}`
    );

    const data = await response.json();

    res.setHeader(
      "Cache-Control",
      "s-maxage=3600, stale-while-revalidate"
    );

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({
      error: "Instagram fetch failed",
    });
  }
}