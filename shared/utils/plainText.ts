import sanitizeHtml from "sanitize-html";

export function plainText(html: string) {
  return sanitizeHtml(
    html
      // single line breaks become a space.
      .replaceAll(/<br\s*\/?>/gi, " ")
      // wbr (Word Break Opportunity) become the Unicode zero width space
      .replaceAll(/<wbr\s*\/?>/gi, "\u200B"),
    {
      allowedTags: [],
      allowedAttributes: {},
    },
  ).replaceAll("&amp;", "&");
}
