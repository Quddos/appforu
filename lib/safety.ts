/**
 * TikTok content-safety rules for "earning" posts.
 *
 * A FundInTech video about a micro-task platform was removed (Nov 2026) for Community Guidelines,
 * most likely because it looked like "make money online" / get-rich-quick content: money hashtags,
 * hourly pay figures, payment-app names and "get paid" wording. Contests (hackathons, Kaggle, startup
 * competitions) may still show their official prize amounts; work platforms may not show pay at all.
 */

/** Hashtags that TikTok associates with get-rich-quick content. */
const RISKY_TAGS = /^#(makemoneyonline|makemoney|moneyonline|earnmoney|earnmoneyonline|sidehustle|sidehustles|passiveincome|getpaid|paidstudies|cashapp|moneytips|richlife|nofaceaccount|workfromhome)$/i;

/** Words and figures that must not appear in posts about work platforms. */
export const RISKY_TEXT =
  /paypal|payoneer|airtm|tipalti|cash ?out|get(ting)? paid|make money|earn money|passive income|per hour|\/\s*(hr|hour)\b|\$\s?\d[\d,]*\s*(\+|–|-|to)?\s*\$?\d*\s*\/|£\s?\d|€\s?\d+\s*\/\s*(hr|hour)/i;

/** Contests may mention their official prize money. */
export function isContest(o: { label?: string; highlightLabel?: string; title?: string }) {
  return /hackathon|competition|challenge|kaggle|prize|imagine cup|contest/i.test(`${o.label ?? ""} ${o.highlightLabel ?? ""} ${o.title ?? ""}`);
}

export function safeTags(tags: string[]): string[] {
  const kept = tags.filter((t) => !RISKY_TAGS.test(t.trim()));
  return [...new Set(kept)];
}

/** Remove risky hashtags from free-text captions (story videos). */
export function safeCaption(caption: string): string {
  return caption
    .split(/(\s+)/)
    .filter((w) => !(w.startsWith("#") && RISKY_TAGS.test(w)))
    .join("")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

export const EARN_DISCLAIMER = "🚫 Not sponsored. Free to join: never pay anyone to get work.";

/** Problems that would make an earning post risky (empty = fine). */
export function riskyBits(texts: string[]): string[] {
  return texts.filter((t) => RISKY_TEXT.test(t));
}
