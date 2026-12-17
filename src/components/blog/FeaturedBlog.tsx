import { Link } from "react-router";
import type { BlogAuthor, BlogCategory, BlogPost } from "../../types/blog.types";

interface FeaturedBlogProps {
  post: BlogPost;
  category?: BlogCategory;
  author?: BlogAuthor;
}

export default function FeaturedBlog({ post, category, author }: FeaturedBlogProps) {
  return (
    <article className="featured-blog">
      <Link to={`/blog/${post.slug}`} className="featured-blog-image">
        <img src={post.featuredImage.url} alt={post.featuredImage.alt} />
        <span>FEATURED STORY</span>
      </Link>
      <div className="featured-blog-copy">
        <div className="featured-blog-meta">
          <span>{category?.name}</span>
          <span>{post.readingTime} MIN READ</span>
        </div>
        <h2>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p>{post.excerpt}</p>
        <div>
          <span>
            By {author?.name} ·{" "}
            {new Date(post.publishedAt).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          <Link to={`/blog/${post.slug}`}>Read article <i>→</i></Link>
        </div>
      </div>
    </article>
  );
}
