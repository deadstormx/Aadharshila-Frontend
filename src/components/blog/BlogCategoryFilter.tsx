import type { BlogCategory } from "../../types/blog.types";

interface BlogCategoryFilterProps {
  categories: BlogCategory[];
  activeId: string;
  onChange: (categoryId: string) => void;
}

export default function BlogCategoryFilter({
  categories,
  activeId,
  onChange,
}: BlogCategoryFilterProps) {
  return (
    <div className="blog-category-filter" aria-label="Blog categories">
      <button className={activeId === "all" ? "active" : ""} onClick={() => onChange("all")}>
        All stories
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          className={activeId === category.id ? "active" : ""}
          onClick={() => onChange(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
