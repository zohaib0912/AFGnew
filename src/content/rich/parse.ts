import type { RichBlock, RichCopy, RichPageData, RichPageMeta } from "./types";

/**
 * Small Markdown reader for the page copy in this folder. Supports headings,
 * paragraphs, bullet, numbered and "- [ ]" lists, tables and link-only lines
 * (shown as a button). "### Question" blocks become the FAQs. A last section
 * that starts "Talk to us" becomes the closing call to action.
 */

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const cells = (line: string) =>
  line
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => cell.trim());

function toBlock(chunk: string): RichBlock {
  const lines = chunk.split("\n").map((line) => line.trim());
  const strip = (re: RegExp) => lines.map((line) => line.replace(re, ""));

  if (lines[0].startsWith("|")) {
    return { t: "table", head: cells(lines[0]), rows: lines.slice(2).map(cells) };
  }
  if (lines[0].startsWith("- [ ] ")) return { t: "check", items: strip(/^- \[ \] /) };
  if (lines[0].startsWith("- ")) return { t: "ul", items: strip(/^- /) };
  if (/^\d+\. /.test(lines[0])) return { t: "ol", items: strip(/^\d+\. /) };

  const button = /^\[([^\]]+)\]\(([^)]+)\)( or call [\d ]+)?$/.exec(chunk);
  if (button) return { t: "cta", label: button[1], href: button[2] };
  return { t: "p", text: lines.join(" ") };
}

const toBlocks = (text: string) =>
  text
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map(toBlock);

export function parseRichCopy(markdown: string): RichCopy {
  const [top, ...rest] = markdown.trim().split(/^## /m);
  const copy: RichCopy = {
    h1: /^# (.+)$/m.exec(top)?.[1] ?? "",
    intro: toBlocks(top.replace(/^# .+$/m, "")),
    sections: [],
    faqs: [],
    ctaTitle: "",
    ctaText: "",
  };

  for (const part of rest) {
    const end = part.indexOf("\n");
    const h = part.slice(0, end).trim();
    const [body, ...questions] = part.slice(end).split(/^### /m);
    const blocks = toBlocks(body);

    if (h.startsWith("Talk to us")) {
      const first = blocks[0];
      copy.ctaTitle = h;
      copy.ctaText = first?.t === "p" ? first.text : "";
      continue;
    }

    for (const question of questions) {
      const [q, ...answer] = question.trim().split("\n");
      copy.faqs.push({ q: q.trim(), a: answer.join(" ").trim() });
    }
    copy.sections.push({ id: slugify(h), h, kind: questions.length ? "faq" : "body", blocks });
  }

  return copy;
}

export function parseRichPage(meta: RichPageMeta, markdown: string): RichPageData {
  return { ...meta, ...parseRichCopy(markdown) };
}
