import type { BlogAuthor } from "../../types/blog.types";

interface BlogAuthorInfoProps {
  author?: BlogAuthor;
}

export default function BlogAuthorInfo({ author }: BlogAuthorInfoProps) {
  if (!author) return null;

  return (
    <aside className="blog-author-info">
      <span className="blog-author-avatar">
        {author.image ? <img src={author.image} alt={author.name} /> : author.name.slice(0, 2)}
      </span>
      <div>
        <span>WRITTEN BY</span>
        <strong>{author.name}</strong>
        <small>{author.role}</small>
        <p>{author.biography}</p>
      </div>
    </aside>
  );
}
