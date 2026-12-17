import type { TableOfContentsItem } from "../../utils/blogContent";

interface BlogTableOfContentsProps {
  items: TableOfContentsItem[];
}

export default function BlogTableOfContents({ items }: BlogTableOfContentsProps) {
  return (
    <aside className="blog-toc">
      <span>IN THIS ARTICLE</span>
      <nav>
        {items.map((item, index) => (
          <a key={item.id} href={`#${item.id}`} className={item.level === 3 ? "nested" : ""}>
            <small>{String(index + 1).padStart(2, "0")}</small>
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
