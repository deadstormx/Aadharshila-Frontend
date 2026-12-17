import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
} from "react";
import { useNavigate } from "react-router";
import { blogAuthors } from "../../../data/blogsData";
import { useBlogCategories } from "../../../hooks/useBlogData";
import type { BlogPost, BlogStatus } from "../../../types/blog.types";
import { notifyAdmin } from "../../utils/adminNotifications";
import BlogEditor from "./BlogEditor";
import BlogPreview from "./BlogPreview";
import BlogSEOEditor from "./BlogSEOEditor";

interface AdminBlogFormProps {
  initialPost: BlogPost;
  onSave: (post: BlogPost) => void;
}

export default function AdminBlogForm({ initialPost, onSave }: AdminBlogFormProps) {
  const [post, setPost] = useState(initialPost);
  const [categories] = useBlogCategories();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewOpen, setPreviewOpen] = useState(false);
  const [dirty, setDirty] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const update = (next: BlogPost) => {
    setPost(next);
    setDirty(true);
  };

  const uploadFeatured = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      update({
        ...post,
        featuredImage: { url: reader.result, alt: file.name, caption: "" },
        seo: { ...post.seo, openGraphImage: reader.result },
      });
    };
    reader.readAsDataURL(file);
  };

  const save = (
    event: FormEvent<HTMLFormElement> | MouseEvent<HTMLButtonElement>,
    status?: BlogStatus,
  ) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!post.title.trim()) nextErrors.title = "Article title is required.";
    if (!post.slug.trim()) nextErrors.slug = "URL slug is required.";
    if (!post.excerpt.trim()) nextErrors.excerpt = "Add a short excerpt.";
    if (!post.bodyHtml.replace(/<[^>]*>/g, "").trim()) nextErrors.body = "Article content is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    const finalStatus = status ?? post.status;
    const saved: BlogPost = {
      ...post,
      status: finalStatus,
      publishedAt:
        finalStatus === "Published" ? post.publishedAt || new Date().toISOString().slice(0, 10) : post.publishedAt,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    onSave(saved);
    setDirty(false);
    notifyAdmin(`Article saved as ${finalStatus.toLowerCase()}.`);
    navigate("/admin/blogs");
  };

  return (
    <form className="admin-blog-form" onSubmit={(event) => save(event)}>
      <div className="admin-blog-form-main">
        <section className="admin-panel admin-form-section">
          <div className="admin-form-section-head">
            <span>01</span>
            <div><h2>Article information</h2><p>Title, summary, ownership and feature media.</p></div>
          </div>
          <label className="admin-field">
            <span>Blog title *</span>
            <input
              value={post.title}
              onChange={(event) => {
                const title = event.target.value;
                update({
                  ...post,
                  title,
                  slug: post.id ? post.slug : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
                });
              }}
            />
            {errors.title && <small className="error">{errors.title}</small>}
          </label>
          <label className="admin-field">
            <span>URL slug *</span>
            <div className="admin-input-prefix"><i>/blog/</i><input value={post.slug} onChange={(event) => update({ ...post, slug: event.target.value })} /></div>
            {errors.slug && <small className="error">{errors.slug}</small>}
          </label>
          <label className="admin-field">
            <span>Subtitle</span>
            <input value={post.subtitle} onChange={(event) => update({ ...post, subtitle: event.target.value })} />
          </label>
          <label className="admin-field">
            <span>Short excerpt *</span>
            <textarea rows={4} maxLength={220} value={post.excerpt} onChange={(event) => update({ ...post, excerpt: event.target.value })} />
            <small>{post.excerpt.length} / 220 characters</small>
            {errors.excerpt && <small className="error">{errors.excerpt}</small>}
          </label>
          <div className="admin-form-grid">
            <label className="admin-field">
              <span>Category</span>
              <select value={post.categoryId} onChange={(event) => update({ ...post, categoryId: event.target.value })}>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </label>
            <label className="admin-field">
              <span>Author</span>
              <select value={post.authorId} onChange={(event) => update({ ...post, authorId: event.target.value })}>
                {blogAuthors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
              </select>
            </label>
          </div>
          <div className="admin-featured-upload">
            {post.featuredImage.url ? <img src={post.featuredImage.url} alt={post.featuredImage.alt} /> : <span>FEATURED IMAGE</span>}
            <div>
              <strong>Featured image</strong>
              <small>Recommended landscape image, at least 1600px wide.</small>
              <label><input type="file" accept="image/*" onChange={uploadFeatured} />{post.featuredImage.url ? "Replace image" : "Upload image"}</label>
            </div>
          </div>
          {post.featuredImage.url && <div className="admin-form-grid">
            <label className="admin-field"><span>Image alt text</span><input value={post.featuredImage.alt} onChange={(event) => update({ ...post, featuredImage: { ...post.featuredImage, alt: event.target.value } })} /></label>
            <label className="admin-field"><span>Image caption</span><input value={post.featuredImage.caption} onChange={(event) => update({ ...post, featuredImage: { ...post.featuredImage, caption: event.target.value } })} /></label>
          </div>}
        </section>
        <BlogEditor post={post} onChange={update} />
        {errors.body && <p className="admin-form-error">{errors.body}</p>}
        <BlogSEOEditor seo={post.seo} slug={post.slug} onChange={(seo) => update({ ...post, seo })} />
      </div>
      <aside className="admin-blog-form-side">
        <section className="admin-panel admin-form-section">
          <h2>Publishing</h2>
          <label className="admin-field"><span>Status</span><select value={post.status} onChange={(event) => update({ ...post, status: event.target.value as BlogStatus })}><option>Draft</option><option>Published</option><option>Scheduled</option><option>Archived</option></select></label>
          {post.status === "Scheduled" && <label className="admin-field"><span>Schedule publication</span><input type="datetime-local" value={post.scheduledAt} onChange={(event) => update({ ...post, scheduledAt: event.target.value })} /><small>Mock state only; frontend scheduling is not reliable background publishing.</small></label>}
          <label className="admin-field"><span>Publication date</span><input type="date" value={post.publishedAt} onChange={(event) => update({ ...post, publishedAt: event.target.value })} /></label>
          <label className="admin-field"><span>Reading time (minutes)</span><input type="number" min="1" value={post.readingTime} onChange={(event) => update({ ...post, readingTime: Number(event.target.value) })} /></label>
          <label className="admin-field"><span>Keywords</span><input value={post.keywords.join(", ")} onChange={(event) => update({ ...post, keywords: event.target.value.split(",").map((item) => item.trim()).filter(Boolean) })} /></label>
          <label className="admin-switch"><input type="checkbox" checked={post.featured} onChange={(event) => update({ ...post, featured: event.target.checked })} /><span /><div><strong>Featured article</strong><small>Highlight on the public journal</small></div></label>
        </section>
        <section className="admin-panel admin-form-section">
          <div className="admin-blog-preview-heading"><h2>Live preview</h2><button type="button" onClick={() => setPreviewOpen((value) => !value)}>{previewOpen ? "Compact" : "Expand"}</button></div>
          <BlogPreview post={post} categories={categories} compact={!previewOpen} />
        </section>
        {dirty && <div className="admin-unsaved-note"><span>!</span><p><strong>Unsaved changes</strong>Your latest edits are not stored yet.</p></div>}
        <div className="admin-blog-save-actions">
          <button className="admin-button secondary" type="button" onClick={(event) => save(event, "Draft")}>Save draft</button>
          <button className="admin-button primary" type="button" onClick={(event) => save(event, post.status === "Scheduled" ? "Scheduled" : "Published")}>{post.status === "Scheduled" ? "Schedule" : "Publish now"}</button>
        </div>
      </aside>
    </form>
  );
}
