import sanitizeHtmlLib from "sanitize-html";

export function sanitizeHtml(input: string) {
  return sanitizeHtmlLib(input, {
    allowedTags: [
      // Text structure
      "p",
      "br",
      "wbr",
      "hr",

      // Headings
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",

      // Text formatting
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "del",
      "ins",
      "small",
      "sub",
      "sup",

      // Lists
      "ul",
      "ol",
      "li",
      "dl",
      "dt",
      "dd",

      // Links
      "a",

      // Quotes
      "blockquote",
      "q",

      // Code
      "code",
      "pre",
      "kbd",
      "samp",
      "var",
      "tt",

      // Tables
      "table",
      "caption",
      "thead",
      "tbody",
      "tfoot",
      "tr",
      "th",
      "td",

      // Containers
      "div",
      "span",
      "center",
    ],

    allowedAttributes: {
      a: ["href", "target", "rel", "title"],

      // Table attributes
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan"],

      // Lists
      ol: ["start", "type"],
      li: ["value"],
    },

    allowedSchemes: ["http", "https", "mailto"],

    allowProtocolRelative: false,

    transformTags: {
      a: (_tagName, attribs) => {
        const href = attribs.href || "";

        // Normalize absolute URLs; sanitize-html filters unsafe protocols
        let safeHref: string | undefined;
        try {
          const url = new URL(href);
          // Normalize url
          safeHref = url.href;
        } catch {
          // Relative URLs are not allowed here
        }

        return {
          tagName: "a",
          attribs: {
            ...(safeHref ? { href: safeHref } : {}),
            target: "_blank",
            // The rel=nofollow is added so that our service is less attractive to forum spam
            rel: "noopener noreferrer nofollow",
            ...(attribs.title ? { title: attribs.title } : {}),
          },
        };
      },
    },
  });
}
