import { useEffect, useMemo, useState } from "react";
import BlogCard from "../components/blog/BlogCard";
import BlogCategoryFilter from "../components/blog/BlogCategoryFilter";
import BlogSearch from "../components/blog/BlogSearch";
import FeaturedBlog from "../components/blog/FeaturedBlog";
import { blogAuthors } from "../data/blogsData";
import { useBlogCategories, useBlogPosts } from "../hooks/useBlogData";

const PAGE_SIZE = 4;

export default function BlogPage() {
  const [posts] = useBlogPosts();
  const [categories] = useBlogCategories();
  const [categoryId, setCategoryId] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    document.title = "Insights & Ideas | Aadharshila Construction";
    const description =
      "Thoughtful perspectives on architecture, construction, materials and building better spaces.";
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, []);

  const published = useMemo(
    () =>
      posts
        .filter((post) => post.status === "Published")
        .sort((a, b) =>
          sort === "newest"
            ? b.publishedAt.localeCompare(a.publishedAt)
            : a.publishedAt.localeCompare(b.publishedAt),
        ),
    [posts, sort],
  );

  const featured = published.find((post) => post.featured) ?? published[0];
  const filtered = published.filter((post) => {
    const matchesCategory = categoryId === "all" || post.categoryId === categoryId;
    const query = `${post.title} ${post.excerpt} ${post.keywords.join(" ")}`.toLowerCase();
    return matchesCategory && query.includes(search.toLowerCase());
  });

  useEffect(() => setVisibleCount(PAGE_SIZE), [categoryId, search, sort]);

  return (
    <>
      <section className="blog-page-hero">
        <div>
          <p className="eyebrow">THE AADHARSHILA JOURNAL</p>
          <h1>
            Insights <em>& Ideas</em>
          </h1>
        </div>
        <p>
          Explore thoughtful perspectives on architecture, construction, materials and the art of
          building better spaces.
        </p>
        <span>JOURNAL / NEPAL</span>
      </section>
      {featured && (
        <section className="featured-blog-section">
          <FeaturedBlog
            post={featured}
            category={categories.find((category) => category.id === featured.categoryId)}
            author={blogAuthors.find((author) => author.id === featured.authorId)}
          />
        </section>
      )}
      <section className="blog-index section">
        <div className="blog-index-heading">
          <div>
            <p className="eyebrow">LATEST STORIES</p>
            <h2>Notes on building well.</h2>
          </div>
          <BlogSearch value={search} sort={sort} onChange={setSearch} onSortChange={setSort} />
        </div>
        <BlogCategoryFilter
          categories={categories}
          activeId={categoryId}
          onChange={setCategoryId}
        />
        {filtered.length > 0 ? (
          <>
            <div className="blog-editorial-grid">
              {filtered.slice(0, visibleCount).map((post, index) => (
                <BlogCard
                  key={post.id}
                  post={post}
                  index={index}
                  category={categories.find((category) => category.id === post.categoryId)}
                  author={blogAuthors.find((author) => author.id === post.authorId)}
                />
              ))}
            </div>
            {visibleCount < filtered.length && (
              <div className="blog-load-more">
                <button onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                  Load more stories <span>↓</span>
                </button>
                <small>
                  Showing {Math.min(visibleCount, filtered.length)} of {filtered.length}
                </small>
              </div>
            )}
          </>
        ) : (
          <div className="blog-empty">
            <span>NO RESULTS</span>
            <h2>No stories match your search.</h2>
            <p>Try a broader term or explore another category.</p>
            <button
              onClick={() => {
                setSearch("");
                setCategoryId("all");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}
