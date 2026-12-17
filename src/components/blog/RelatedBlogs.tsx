import type { BlogAuthor, BlogCategory, BlogPost } from "../../types/blog.types";
import BlogCard from "./BlogCard";

interface RelatedBlogsProps {
  posts: BlogPost[];
  categories: BlogCategory[];
  authors: BlogAuthor[];
}

export default function RelatedBlogs({ posts, categories, authors }: RelatedBlogsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="related-blogs section">
      <div className="related-blogs-heading">
        <p className="eyebrow">CONTINUE READING</p>
        <h2>Related perspectives</h2>
      </div>
      <div className="related-blog-grid">
        {posts.map((post, index) => (
          <BlogCard
            key={post.id}
            post={post}
            index={index}
            category={categories.find((category) => category.id === post.categoryId)}
            author={authors.find((author) => author.id === post.authorId)}
          />
        ))}
      </div>
    </section>
  );
}
