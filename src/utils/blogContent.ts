const allowedTags = new Set([
  "P",
  "H2",
  "H3",
  "STRONG",
  "EM",
  "UL",
  "OL",
  "LI",
  "BLOCKQUOTE",
  "A",
  "FIGURE",
  "IMG",
  "FIGCAPTION",
  "BR",
]);

export function sanitizeBlogHtml(html: string) {
  const documentNode = new DOMParser().parseFromString(html, "text/html");
  documentNode.body.querySelectorAll("*").forEach((element) => {
    if (!allowedTags.has(element.tagName)) {
      element.replaceWith(...Array.from(element.childNodes));
      return;
    }

    Array.from(element.attributes).forEach((attribute) => {
      const allowed =
        attribute.name === "id" ||
        attribute.name === "class" ||
        (element.tagName === "A" && attribute.name === "href") ||
        (element.tagName === "IMG" && ["src", "alt"].includes(attribute.name));
      if (!allowed || attribute.name.startsWith("on")) element.removeAttribute(attribute.name);
          if (element.tagName === "IMG" && !/^(https:\/\/|\/)/i.test(element.getAttribute("src") ?? "")) {
      element.remove();
    }
    });

    if (element.tagName === "A") {
      const href = element.getAttribute("href") ?? "";
      if (!href.startsWith("http") && !href.startsWith("/") && !href.startsWith("#")) {
        element.removeAttribute("href");
      }
    }
  });
  return documentNode.body.innerHTML;
}

export interface TableOfContentsItem {
  id: string;
  label: string;
  level: 2 | 3;
}

export function getTableOfContents(html: string): TableOfContentsItem[] {
  const documentNode = new DOMParser().parseFromString(html, "text/html");
  return Array.from(documentNode.querySelectorAll("h2, h3")).map((heading, index) => ({
    id: heading.id || `section-${index + 1}`,
    label: heading.textContent ?? `Section ${index + 1}`,
    level: heading.tagName === "H2" ? 2 : 3,
  }));
}
