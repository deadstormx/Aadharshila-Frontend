import { useMemo, useState } from "react";
import { Link } from "react-router";
import AdminDataTable from "../components/AdminDataTable";
import AdminModal from "../components/AdminModal";
import DashboardStatCard from "../components/DashboardStatCard";
import BlogStatusBadge from "../components/blog/BlogStatusBadge";
import { blogAuthors } from "../../data/blogsData";
import { useBlogCategories, useBlogPosts } from "../../hooks/useBlogData";
import type { BlogPost, BlogStatus } from "../../types/blog.types";
import type { AdminTableColumn } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";

const filters: Array<"All" | BlogStatus | "Featured"> = [
  "All",
  "Published",
  "Draft",
  "Scheduled",
  "Featured",
  "Archived",
];
const PAGE_SIZE = 5;

export default function AdminBlogsPage() {
  const [posts, setPosts] = useBlogPosts();
  const [categories] = useBlogCategories();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<BlogPost | null>(null);

  const filtered = useMemo(
    () =>
      posts
        .filter((post) => {
          const matchesFilter =
            filter === "All" ||
            post.status === filter ||
            (filter === "Featured" && post.featured);
          const query = `${post.title} ${post.excerpt} ${post.keywords.join(" ")}`.toLowerCase();
          return matchesFilter && query.includes(search.toLowerCase());
        })
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [filter, posts, search],
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const changeStatus = (post: BlogPost, status: BlogStatus) => {
    setPosts(
      posts.map((item) =>
        item.id === post.id
          ? {
              ...item,
              status,
              publishedAt:
                status === "Published"
                  ? item.publishedAt || new Date().toISOString().slice(0, 10)
                  : item.publishedAt,
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : item,
      ),
    );
    notifyAdmin(`${post.title} marked ${status.toLowerCase()}.`);
  };

  const duplicate = (post: BlogPost) => {
    setPosts([
      ...posts,
      {
        ...post,
        id: crypto.randomUUID(),
        title: `${post.title} — Copy`,
        slug: `${post.slug}-copy-${Date.now()}`,
        status: "Draft",
        featured: false,
        publishedAt: "",
        updatedAt: new Date().toISOString().slice(0, 10),
        demo: false,
      },
    ]);
    notifyAdmin("Article duplicated as a draft.");
  };

  const columns: AdminTableColumn<BlogPost>[] = [
    {
      key: "article",
      label: "Article",
      render: (row) => (
        <div className="admin-blog-cell">
          <img src={row.featuredImage.url} alt="" />
          <div><strong>{row.title}</strong><span>{row.featured ? "Featured · " : ""}{row.readingTime} min read</span></div>
        </div>
      ),
    },
    { key: "category", label: "Category", render: (row) => categories.find((item) => item.id === row.categoryId)?.name ?? "Uncategorised" },
    { key: "author", label: "Author", render: (row) => blogAuthors.find((item) => item.id === row.authorId)?.name ?? "Editorial" },
    { key: "status", label: "Status", render: (row) => <BlogStatusBadge status={row.status} /> },
    { key: "published", label: "Publication", render: (row) => row.status === "Scheduled" ? row.scheduledAt.replace("T", " ") : row.publishedAt || "Not published" },
    { key: "updated", label: "Updated", render: (row) => row.updatedAt },
    {
      key: "actions",
      label: "Actions",
      className: "actions",
      render: (row) => (
        <div className="admin-blog-actions">
          {row.status === "Published" && <Link to={`/blog/${row.slug}`} target="_blank">View</Link>}
          <Link to={`/admin/blogs/edit/${row.id}`}>Edit</Link>
          <button onClick={() => changeStatus(row, row.status === "Published" ? "Draft" : "Published")}>{row.status === "Published" ? "Unpublish" : "Publish"}</button>
          <button onClick={() => duplicate(row)}>Duplicate</button>
          <button className="danger-link" onClick={() => setDeleting(row)}>Delete</button>
        </div>
      ),
    },
  ];

  const published = posts.filter((post) => post.status === "Published").length;
  const drafts = posts.filter((post) => post.status === "Draft").length;
  const scheduled = posts.filter((post) => post.status === "Scheduled").length;
  const featured = posts.filter((post) => post.featured).length;

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div><span className="admin-kicker">JOURNAL MANAGEMENT</span><h1>Blog management</h1><p>Create, publish and organise architecture journal content.</p></div>
        <div className="admin-heading-actions"><Link className="admin-button secondary" to="/admin/blogs/categories">Manage categories</Link><Link className="admin-button primary" to="/admin/blogs/create">+ Create blog</Link></div>
      </div>
      <div className="admin-demo-strip"><strong>Frontend publishing demo</strong><span>Publishing updates the public journal in this browser through localStorage.</span></div>
      <section className="admin-stats admin-blog-stats">
        <DashboardStatCard label="Total blogs" value={posts.length} detail="All content" code="BL" />
        <DashboardStatCard label="Published" value={published} detail="Visible publicly" code="PB" delay={0.03} />
        <DashboardStatCard label="Drafts" value={drafts} detail="Work in progress" code="DR" delay={0.06} />
        <DashboardStatCard label="Scheduled" value={scheduled} detail="Mock schedules" code="SC" delay={0.09} />
        <DashboardStatCard label="Featured" value={featured} detail="Journal highlights" code="FT" delay={0.12} />
      </section>
      <div className="admin-blog-recent-grid">
        <section className="admin-panel">
          <div className="admin-panel-head"><div><span className="admin-kicker">RECENTLY CREATED</span><h2>Latest drafts and stories</h2></div></div>
          {posts.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 3).map((post) => <Link className="admin-recent-blog" key={post.id} to={`/admin/blogs/edit/${post.id}`}><img src={post.featuredImage.url} alt="" /><div><strong>{post.title}</strong><span>{post.updatedAt}</span></div><BlogStatusBadge status={post.status} /></Link>)}
        </section>
        <section className="admin-panel admin-blog-published">
          <div className="admin-panel-head"><div><span className="admin-kicker">RECENTLY PUBLISHED</span><h2>Live in the journal</h2></div></div>
          {posts
            .filter((post) => post.status === "Published")
            .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
            .slice(0, 2)
            .map((post) => (
              <Link className="admin-published-blog" key={post.id} to={`/blog/${post.slug}`} target="_blank">
                <span>{new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</span>
                <strong>{post.title}</strong>
                <i>↗</i>
              </Link>
            ))}
          <Link className="admin-blog-create-link" to="/admin/blogs/create">+ Quick create blog</Link>
        </section>
      </div>
      <section className="admin-panel admin-blog-table-panel">
        <div className="admin-toolbar">
          <label className="admin-list-search"><span>⌕</span><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search articles and keywords..." /></label>
          <div className="admin-filter-tabs">{filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => { setFilter(item); setPage(1); }}>{item}</button>)}</div>
          <span className="admin-result-count">{filtered.length} articles</span>
        </div>
        <AdminDataTable columns={columns} rows={visible} emptyTitle="No matching articles" emptyText="Try another filter or create a new article." />
        <div className="admin-pagination">
          <button disabled={page === 1} onClick={() => setPage((value) => value - 1)}>← Previous</button>
          <span>Page {page} of {pageCount}</span>
          <button disabled={page === pageCount} onClick={() => setPage((value) => value + 1)}>Next →</button>
        </div>
      </section>
      <AdminModal open={deleting !== null} title={`Delete ${deleting?.title ?? "article"}?`} description="This permanently removes the article from the local demo journal." confirmLabel="Delete article" tone="danger" onClose={() => setDeleting(null)} onConfirm={() => { if (deleting) setPosts(posts.filter((item) => item.id !== deleting.id)); setDeleting(null); notifyAdmin("Article deleted.", "warning"); }} />
    </div>
  );
}
