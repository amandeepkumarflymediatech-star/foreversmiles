import React from "react";

interface ParsedHeadElement {
  tag: "script" | "meta" | "link" | "style" | "noscript" | "base";
  props: Record<string, string | boolean>;
  innerHtml?: string;
}

const VOID_HEAD_TAGS = new Set(["meta", "link", "base"]);
const PAIRED_HEAD_TAGS = new Set(["script", "style", "noscript"]);

const ATTR_NAME_MAP: Record<string, string> = {
  class: "className",
  crossorigin: "crossOrigin",
  referrerpolicy: "referrerPolicy",
  fetchpriority: "fetchPriority",
  charset: "charSet",
  "http-equiv": "httpEquiv",
  hreflang: "hrefLang",
  nomodule: "noModule",
  imagesizes: "imageSizes",
  imagesrcset: "imageSrcSet",
  as: "as",
};

const BOOLEAN_ATTRS = new Set(["async", "defer", "nomodule", "disabled"]);

function parseAttributes(attrSource: string): Record<string, string | boolean> {
  const props: Record<string, string | boolean> = {};
  let i = 0;
  const len = attrSource.length;

  while (i < len) {
    while (i < len && /[\s/]/.test(attrSource[i])) i++;
    if (i >= len) break;

    const nameStart = i;
    while (i < len && !/[\s=/>]/.test(attrSource[i])) i++;
    const rawName = attrSource.slice(nameStart, i);
    if (!rawName) {
      i++;
      continue;
    }

    while (i < len && /\s/.test(attrSource[i])) i++;

    let rawValue: string | boolean = true;
    if (i < len && attrSource[i] === "=") {
      i++;
      while (i < len && /\s/.test(attrSource[i])) i++;
      if (i < len && (attrSource[i] === '"' || attrSource[i] === "'")) {
        const quote = attrSource[i];
        i++;
        const valStart = i;
        while (i < len && attrSource[i] !== quote) i++;
        rawValue = attrSource.slice(valStart, i);
        if (i < len && attrSource[i] === quote) i++;
      } else {
        const valStart = i;
        while (i < len && !/[\s>]/.test(attrSource[i])) i++;
        rawValue = attrSource.slice(valStart, i);
      }
    }

    const lower = rawName.toLowerCase();
    // Skip inline event handler strings or invalid React keys
    if (lower.startsWith("on")) continue;

    const propKey = ATTR_NAME_MAP[lower] || (lower.startsWith("data-") ? lower : rawName);
    if (BOOLEAN_ATTRS.has(lower)) {
      props[propKey] = rawValue !== "false";
    } else if (rawValue === true) {
      props[propKey] = "";
    } else {
      props[propKey] = rawValue;
    }
  }

  return props;
}

function findTagEnd(html: string, start: number): number {
  let quote: string | null = null;
  for (let i = start; i < html.length; i++) {
    const ch = html[i];
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === ">") {
      return i;
    }
  }
  return -1;
}

export function parseGlobalHeadHtml(html: string): ParsedHeadElement[] {
  const elements: ParsedHeadElement[] = [];
  const len = html.length;
  let i = 0;

  while (i < len) {
    const lt = html.indexOf("<", i);
    if (lt === -1) break;

    if (html.startsWith("<!--", lt)) {
      const commentEnd = html.indexOf("-->", lt + 4);
      i = commentEnd === -1 ? len : commentEnd + 3;
      continue;
    }

    const tagMatch = html.slice(lt + 1).match(/^([a-zA-Z][a-zA-Z0-9-]*)/);
    if (!tagMatch) {
      i = lt + 1;
      continue;
    }

    const tagName = tagMatch[1].toLowerCase();
    const afterName = lt + 1 + tagMatch[1].length;
    const tagEnd = findTagEnd(html, afterName);
    if (tagEnd === -1) break;

    const attrSource = html.slice(afterName, tagEnd);
    const isSelfClosing = attrSource.trimEnd().endsWith("/");
    const props = parseAttributes(attrSource);
    props["data-fs-global-head"] = "true";

    if (VOID_HEAD_TAGS.has(tagName)) {
      elements.push({
        tag: tagName as ParsedHeadElement["tag"],
        props,
      });
      i = tagEnd + 1;
      continue;
    }

    if (PAIRED_HEAD_TAGS.has(tagName)) {
      if (isSelfClosing) {
        elements.push({
          tag: tagName as ParsedHeadElement["tag"],
          props,
        });
        i = tagEnd + 1;
        continue;
      }

      const closePattern = new RegExp(`</${tagName}\\s*>`, "i");
      const rest = html.slice(tagEnd + 1);
      const closeMatch = closePattern.exec(rest);
      if (!closeMatch) {
        elements.push({
          tag: tagName as ParsedHeadElement["tag"],
          props,
          innerHtml: rest,
        });
        break;
      }

      const innerHtml = rest.slice(0, closeMatch.index);
      elements.push({
        tag: tagName as ParsedHeadElement["tag"],
        props,
        innerHtml,
      });
      i = tagEnd + 1 + closeMatch.index + closeMatch[0].length;
      continue;
    }

    i = tagEnd + 1;
  }

  return elements;
}

export function GlobalHeadScripts({ html }: { html: string }) {
  const trimmed = html.trim();
  if (!trimmed) return null;

  const elements = parseGlobalHeadHtml(trimmed);
  if (elements.length === 0) return null;

  return (
    <>
      {elements.map((el, index) => {
        const Tag = el.tag;
        if (el.innerHtml && el.innerHtml.trim().length > 0) {
          return (
            <Tag
              key={`fs-head-${index}`}
              {...el.props}
              dangerouslySetInnerHTML={{ __html: el.innerHtml }}
            />
          );
        }
        return <Tag key={`fs-head-${index}`} {...el.props} />;
      })}
    </>
  );
}
