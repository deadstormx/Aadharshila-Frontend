import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router";
import BlogAuthorInfo from "../components/blog/BlogAuthorInfo";
import BlogTableOfContents from "../components/blog/BlogTableOfContents";
import RelatedBlogs from "../components/blog/RelatedBlogs";
import ButtonLink from "../components/common/ButtonLink";
import mixedUseImage from "../assets/images/mixed-use.webp";
import { blogAuthors } from "../data/blogsData";
import { useBlogCategories, useBlogPosts } from "../hooks/useBlogData";
import { getTableOfContents, sanitizeBlogHtml } from "../utils/blogContent";

export default function BlogDetailsPage() {
  const { slug } = useParams<"slug">();
  const [posts] = useBlogPosts();
  const [categories] = useBlogCategories();
  const [copied, setCopied] = useState(false);
  const post = posts.find((item) => item.slug === slug && item.status === "Published");

  const sanitizedBody = useMemo(() => sanitizeBlogHtml(post?.bodyHtml ?? ""), [post?.bodyHtml]);
  const tableOfContents = useMemo(() => getTableOfContents(sanitizedBody), [sanitizedBody]);

  useEffect(() => {
    if (!post) return;
    document.title = post.seo.title || `${post.title} | Aadharshila Journal`;
    const metadata: Array<[string, string, string]> = [
      ["name", "description", post.seo.metaDescription || post.excerpt],
      ["property", "og:title", post.seo.title || post.title],
      ["property", "og:description", post.seo.metaDescription || post.excerpt],
      ["property", "og:image", post.seo.openGraphImage || post.featuredImage.url],
    ];
    metadata.forEach(([attribute, name, content]) => {
      let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.content = content;
    });
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = post.seo.canonicalUrl || window.location.href;
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const category = categories.find((item) => item.id === post.categoryId);
  const author = blogAuthors.find((item) => item.id === post.authorId);
  const related = posts
    .filter(
      (item) =>
        item.id !== post.id &&
        item.status === "Published" &&
        item.categoryId === post.categoryId,
    )
    .slice(0, 2);

  const shareUrl = encodeURIComponent(window.location.href);

  return (
    <article className="blog-article">
      <header className="blog-article-header">
        <nav aria-label="Breadcrumb">
          <Link to="/">Home</Link><span>/</span><Link to="/blog">Journal</Link><span>/</span><span>{category?.name}</span>
        </nav>
        <p className="eyebrow">{category?.name}</p>
        <h1>{post.title}</h1>
        <p className="blog-article-subtitle">{post.subtitle}</p>
        <div className="blog-article-byline">
          <span className="blog-author-avatar">{author?.name.slice(0, 2)}</span>
          <div><strong>{author?.name}</strong><small>{author?.role}</small></div>
          <i />
          <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>
          <span>{post.readingTime} min read</span>
        </div>
      </header>
      <figure className="blog-article-hero">
        <img src={post.featuredImage.url} alt={post.featuredImage.alt} />
        <figcaption>{post.featuredImage.caption}</figcaption>
      </figure>
      <div className="blog-reading-layout">
        <BlogTableOfContents items={tableOfContents} />
        <div className="blog-article-content">
          <div dangerouslySetInnerHTML={{ __html: sanitizedBody }} />
          {post.inlineImages
            .filter((image) => !sanitizedBody.includes(image.url))
            .map((image) => (
              <figure key={image.url}>
                <img src={image.url} alt={image.alt} />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          <BlogAuthorInfo author={author} />
          <div className="blog-share">
            <span>SHARE THIS ARTICLE</span>
            <div>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noreferrer">Facebook ↗</a>
              <button onClick={() => { void navigator.clipboard.writeText(window.location.href); setCopied(true); }}>Copy link {copied ? "✓" : ""}</button>
            </div>
          </div>
          <Link to="/blog" className="blog-back-link">← Back to all stories</Link>
        </div>
      </div>
      <RelatedBlogs posts={related} categories={categories} authors={blogAuthors} />
      <section className="blog-contact-cta">
        <img src={mixedUseImage} alt="Contemporary Aadharshila project" />
        <div />
        <div><p className="eyebrow">FROM IDEA TO REALITY</p><h2>Thinking about<br /><em>your own project?</em></h2><ButtonLink to="/contact" light>Begin a conversation</ButtonLink></div>
      </section>
    </article>
  );
}
