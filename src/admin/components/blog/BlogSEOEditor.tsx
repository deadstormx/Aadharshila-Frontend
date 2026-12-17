import type { BlogSEO } from "../../../types/blog.types";

interface BlogSEOEditorProps {
  seo: BlogSEO;
  slug: string;
  onChange: (seo: BlogSEO) => void;
}

export default function BlogSEOEditor({ seo, slug, onChange }: BlogSEOEditorProps) {
  return (
    <section className="admin-panel admin-form-section">
      <div className="admin-form-section-head">
        <span>03</span>
        <div>
          <h2>Search & social</h2>
          <p>Metadata used for search and sharing previews.</p>
        </div>
      </div>
      <label className="admin-field">
        <span>SEO title</span>
        <input
          value={seo.title}
          maxLength={70}
          onChange={(event) => onChange({ ...seo, title: event.target.value })}
        />
        <small>{seo.title.length} / 70 characters</small>
      </label>
      <label className="admin-field">
        <span>Meta description</span>
        <textarea
          rows={4}
          value={seo.metaDescription}
          maxLength={160}
          onChange={(event) => onChange({ ...seo, metaDescription: event.target.value })}
        />
        <small>{seo.metaDescription.length} / 160 characters</small>
      </label>
      <div className="admin-form-grid">
        <label className="admin-field">
          <span>Focus keyword</span>
          <input
            value={seo.focusKeyword}
            onChange={(event) => onChange({ ...seo, focusKeyword: event.target.value })}
          />
        </label>
        <label className="admin-field">
          <span>Canonical URL</span>
          <input
            type="url"
            value={seo.canonicalUrl}
            placeholder={`https://example.com/blog/${slug}`}
            onChange={(event) => onChange({ ...seo, canonicalUrl: event.target.value })}
          />
        </label>
      </div>
      <div className="admin-seo-preview">
        <span>SEARCH PREVIEW</span>
        <strong>{seo.title || "Article title | Aadharshila Journal"}</strong>
        <small>example.com/blog/{slug || "article-slug"}</small>
        <p>{seo.metaDescription || "A concise article description will appear here."}</p>
      </div>
    </section>
  );
}
