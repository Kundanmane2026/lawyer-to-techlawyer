/*
 * ─────────────────────────────────────────────────────────────────────────
 *  Vidhilikit AI Tech — Backend AI Proxy  (template)
 * ─────────────────────────────────────────────────────────────────────────
 *  WHY THIS EXISTS
 *  The app's AI features (Courtroom, Notes, Tutor) must NOT call Anthropic
 *  directly from the browser, because that would expose your API key inside
 *  the installed app (anyone could extract and abuse it). Instead, the app
 *  calls THIS function, and this function adds the secret key server-side.
 *
 *  HOW TO USE IN BASE44 (Builder plan)
 *  1. In your Base44 app, create a Backend Function (server function).
 *  2. Add a Secret named  ANTHROPIC_API_KEY  with your Anthropic key.
 *  3. Paste the logic below into the function (adapt to Base44's function
 *     signature — ask the Base44 AI chat: "create a backend function that
 *     proxies POST {system, messages, model, max_tokens} to the Anthropic
 *     Messages API using my ANTHROPIC_API_KEY secret and returns {text}").
 *  4. Copy the function's public URL into the app's CONFIG.proxyUrl.
 *
 *  The app sends:  POST { system, messages, model, max_tokens }
 *  The app expects: { "text": "...model output..." }
 * ─────────────────────────────────────────────────────────────────────────
 */

// Generic handler (Node/Deno-style). Adapt request/response objects to Base44.
export default async function handler(req, res) {
  try {
    const { system, messages, model, max_tokens } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "messages[] required" });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY; // <- stored as a Base44 secret
    if (!apiKey) return res.status(500).json({ error: "API key not configured" });

    const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: model || "claude-sonnet-4-6",
        max_tokens: max_tokens || 1000,
        system: system || "",
        messages
      })
    });

    if (!anthropicRes.ok) {
      const detail = await anthropicRes.text();
      return res.status(anthropicRes.status).json({ error: "Upstream error", detail });
    }

    const data = await anthropicRes.json();
    const text = (data.content || [])
      .filter(b => b.type === "text")
      .map(b => b.text)
      .join("\n");

    return res.status(200).json({ text });
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
