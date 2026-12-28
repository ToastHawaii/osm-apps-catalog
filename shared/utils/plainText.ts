import sanitizeHtml from "sanitize-html";

export function plainText(html: string) {
  return sanitizeHtml(
    html
      // single line breaks become a space.
      .replaceAll(/<br\s*\/?>/gi, " "),
    {
      allowedTags: [],
      allowedAttributes: {},
    },
  ).replaceAll("&amp;", "&");
}
