interface BlogSearchProps {
  value: string;
  sort: "newest" | "oldest";
  onChange: (value: string) => void;
  onSortChange: (sort: "newest" | "oldest") => void;
}

export default function BlogSearch({
  value,
  sort,
  onChange,
  onSortChange,
}: BlogSearchProps) {
  return (
    <div className="blog-search">
      <label>
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search insights and ideas"
        />
      </label>
      <select
        value={sort}
        onChange={(event) => onSortChange(event.target.value as "newest" | "oldest")}
        aria-label="Sort articles"
      >
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
    </div>
  );
}
