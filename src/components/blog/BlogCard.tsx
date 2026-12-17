import { Link } from "react-router";
import type { BlogAuthor, BlogCategory, BlogPost } from "../../types/blog.types";

interface BlogCardProps {
  post: BlogPost;
  category?: BlogCategory;
  author?: BlogAuthor;
  index: number;
}

export default function BlogCard({ post, category, author, index }: BlogCardProps) {
  return (
    <article className={`blog-card blog-card--${index % 4}`}>
      <Link to={`/blog/${post.slug}`} className="blog-card-image">
        <img src={post.featuredImage.url} alt={post.featuredImage.alt} />
        <span>Read article ↗</span>
      </Link>
      <div className="blog-card-meta">
        <span>{category?.name ?? "Journal"}</span>
        <time dateTime={post.publishedAt}>
          {new Date(post.publishedAt).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </time>
      </div>
      <h2>
        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p>{post.excerpt}</p>
      <div className="blog-card-foot">
        <span>{author?.name ?? "Aadharshila Editorial"}</span>
        <span>{post.readingTime} min read</span>
      </div>
    </article>
  );
}
