// Written by `hax site setup:vercel` (the HAX CLI). Vercel runs it only for a
// request that matched no page or file of this site and asked for JSON or
// markdown, or named a .json or .md file (vercel.json "rewrites", which come
// after the site's own files). It answers with a 404 an agent can read: JSON
// for JSON, markdown otherwise, pointing at the site's guide, sitemap and
// outline. Browsers still get the site's own 404 page. Safe to delete along
// with its rewrites in vercel.json.
"use strict";

// where an agent can go next; every one is a file the static build writes
const LINKS = [
  ["guide", "/llms.txt", "Guide to this site for agents"],
  ["sitemap", "/sitemap.xml", "Every page"],
  ["outline", "/site.json", "The site and its pages (JSON Outline Schema)"],
];

// the missing path, as the rewrite passed it: printable, short, no markup
function missingPath(req) {
  let value = "";
  try {
    const url = new URL(req.url || "/", "http://localhost");
    value = url.searchParams.get("missing") || url.pathname || "";
  } catch (e) {
    value = "";
  }
  value = "/" + String(value).replace(/^\/+/, "");
  value = value.replace(/[^\x21-\x7e]/g, "").replace(/[<>`"\\]/g, "");
  return value.length > 200 ? value.substring(0, 200) + "..." : value;
}

function handler(req, res) {
  const accept = String((req.headers && req.headers.accept) || "").toLowerCase();
  const missing = missingPath(req);
  const wantsJson =
    /\.json$/i.test(missing) ||
    (accept.indexOf("json") !== -1 && accept.indexOf("markdown") === -1);
  res.statusCode = 404;
  res.setHeader("Vary", "Accept");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("X-Robots-Tag", "noindex");
  if (wantsJson) {
    const links = {};
    for (const [key, href] of LINKS) {
      links[key] = href;
    }
    res.setHeader(
      "Content-Type",
      accept.indexOf("problem+json") !== -1
        ? "application/problem+json; charset=utf-8"
        : "application/json; charset=utf-8",
    );
    res.end(
      JSON.stringify({
        type: "about:blank",
        title: "Not Found",
        status: 404,
        code: "not_found",
        detail: "There is no page or file at " + missing + " on this site.",
        instance: missing,
        hint: "Read /llms.txt for a guide to this site, /sitemap.xml for every page, or /site.json for its outline. Each page's markdown is at its address with .md added.",
        links,
      }),
    );
    return;
  }
  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  res.end(
    "# Page not found\n\n" +
      "There is no page or file at `" +
      missing +
      "` on this site.\n\n" +
      LINKS.map((link) => "- [" + link[2] + "](" + link[1] + ")").join("\n") +
      "\n\nEach page's markdown is at its address with .md added.\n",
  );
}

module.exports = handler;
