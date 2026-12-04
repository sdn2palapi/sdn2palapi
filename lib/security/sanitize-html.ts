import "server-only";
import sanitizeHtml from "sanitize-html";
import { sanitizeUrl } from "./safe-url.ts";

const APPROVED_IFRAME_HOSTS = new Set([
  "www.youtube.com",
  "www.youtube-nocookie.com",
]);

/**
 * Sanitasi HTML konten Blogger berbasis allowlist ketat di sisi server.
 * Menghapus <script>, event handler (on*), <form>, <object>, <embed>, style arbitrer,
 * serta skema URL berbahaya sebelum dirender.
 */
export function sanitizeBloggerHtml(dirtyHtml: string): string {
  if (!dirtyHtml) return "";

  return sanitizeHtml(dirtyHtml, {
    allowedTags: [
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "p",
      "br",
      "hr",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "blockquote",
      "ul",
      "ol",
      "li",
      "a",
      "img",
      "figure",
      "figcaption",
      "table",
      "thead",
      "tbody",
      "tfoot",
      "tr",
      "th",
      "td",
      "caption",
      "code",
      "pre",
      "span",
      "div",
      "iframe",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      iframe: [
        "src",
        "title",
        "width",
        "height",
        "allow",
        "allowfullscreen",
        "loading",
      ],
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowedSchemesByTag: {
      img: ["https"],
      iframe: ["https"],
    },
    allowProtocolRelative: false,
    allowedIframeHostnames: Array.from(APPROVED_IFRAME_HOSTS),
    transformTags: {
      h1: "h2",
      a: (_tagName, attribs) => {
        const safeHref = sanitizeUrl(attribs.href, {
          allowContactProtocols: true,
          allowRelative: true,
        });
        if (!safeHref) {
          return { tagName: "span", attribs: {} };
        }
        const nextAttribs: Record<string, string> = { href: safeHref };
        if (attribs.title) nextAttribs.title = attribs.title;
        if (attribs.target === "_blank" || safeHref.startsWith("http")) {
          nextAttribs.target = "_blank";
          nextAttribs.rel = "noopener noreferrer";
        }
        return { tagName: "a", attribs: nextAttribs };
      },
      img: (_tagName, attribs) => {
        const safeSrc = sanitizeUrl(attribs.src, {
          allowRelative: true,
          requireHttps: !attribs.src?.startsWith("/"),
        });
        if (!safeSrc) {
          return { tagName: "span", attribs: {} };
        }
        return {
          tagName: "img",
          attribs: {
            src: safeSrc,
            alt: attribs.alt ?? "",
            loading: "lazy",
            ...(attribs.width ? { width: attribs.width } : {}),
            ...(attribs.height ? { height: attribs.height } : {}),
          },
        };
      },
    },
  });
}
