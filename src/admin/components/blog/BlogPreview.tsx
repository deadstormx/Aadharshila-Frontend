import { blogAuthors } from "../../../data/blogsData";
import type { BlogCategory, BlogPost } from "../../../types/blog.types";
import { sanitizeBlogHtml } from "../../../utils/blogContent";

interface BlogPreviewProps {
  post: BlogPost;
  categories: BlogCategory[];
  compact?: boolean;
}

export default function BlogPreview({ post, categories, compact = false }: BlogPreviewProps) {
  const category = categories.find((item) => item.id === post.categoryId);
  const author = blogAuthors.find((item) => item.id === post.authorId);

  return (
    <article className={`admin-blog-preview ${compact ? "compact" : ""}`}>
      {post.featuredImage.url ? (
        <img src={post.featuredImage.url} alt={post.featuredImage.alt} />
      ) : (
        <div className="admin-blog-preview-placeholder">FEATURED IMAGE</div>
      )}
      <span>{category?.name ?? "Select a category"}</span>
      <h1>{post.title || "Your article title"}</h1>
      <p>{post.subtitle || post.excerpt || "Article subtitle and introduction will appear here."}</p>
      <small>
        By {author?.name ?? "Select an author"} · {post.readingTime} min read
      </small>
      {!compact && (
        <div
          className="admin-blog-preview-content"
          dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.bodyHtml) }}
        />
      )}
    </article>
  );
}
