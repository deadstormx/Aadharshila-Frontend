import { useState, type FormEvent } from "react";
import AdminModal from "../components/AdminModal";
import { useBlogCategories, useBlogPosts } from "../../hooks/useBlogData";
import type { BlogCategory } from "../../types/blog.types";
import { notifyAdmin } from "../utils/adminNotifications";

const emptyCategory: BlogCategory = { id: "", name: "", slug: "", description: "" };

export default function AdminBlogCategoriesPage() {
  const [categories, setCategories] = useBlogCategories();
  const [posts] = useBlogPosts();
  const [editing, setEditing] = useState<BlogCategory | null>(null);
  const [deleting, setDeleting] = useState<BlogCategory | null>(null);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing?.name.trim()) return;
    const saved = {
      ...editing,
      id: editing.id || crypto.randomUUID(),
      slug:
        editing.slug ||
        editing.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    };
    setCategories(
      editing.id
        ? categories.map((item) => (item.id === editing.id ? saved : item))
        : [...categories, saved],
    );
    setEditing(null);
    notifyAdmin("Blog category saved.");
  };

  const publishedCount = (categoryId: string) =>
    posts.filter((post) => post.categoryId === categoryId && post.status === "Published").length;

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div><span className="admin-kicker">JOURNAL TAXONOMY</span><h1>Blog categories</h1><p>Organise articles into clear editorial themes.</p></div>
        <button className="admin-button primary" onClick={() => setEditing(emptyCategory)}>+ Create category</button>
      </div>
      <section className="admin-panel admin-category-list">
        <div className="admin-category-list-head"><span>Category</span><span>Description</span><span>Articles</span><span>Actions</span></div>
        {categories.map((category, index) => {
          const count = posts.filter((post) => post.categoryId === category.id).length;
          return <article key={category.id}><span className="admin-category-index">{String(index + 1).padStart(2, "0")}</span><div><strong>{category.name}</strong><small>/blog/category/{category.slug}</small></div><p>{category.description}</p><span className="admin-category-count"><strong>{count}</strong> articles</span><div className="admin-card-actions"><button onClick={() => setEditing(category)}>Edit</button><button className="danger-link" onClick={() => setDeleting(category)}>Delete</button></div></article>;
        })}
      </section>
      <AdminModal open={editing !== null} title={editing?.id ? "Edit category" : "Create category"} onClose={() => setEditing(null)}>
        {editing && <form className="admin-modal-form" onSubmit={save}><label className="admin-field"><span>Category name</span><input value={editing.name} onChange={(event) => setEditing({ ...editing, name: event.target.value, slug: editing.id ? editing.slug : event.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") })} required /></label><label className="admin-field"><span>URL slug</span><input value={editing.slug} onChange={(event) => setEditing({ ...editing, slug: event.target.value })} /></label><label className="admin-field"><span>Description</span><textarea rows={4} value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} /></label><button className="admin-button primary" type="submit">Save category</button></form>}
      </AdminModal>
      <AdminModal open={deleting !== null} title={`Delete ${deleting?.name ?? "category"}?`} description={deleting && publishedCount(deleting.id) > 0 ? `This category contains ${publishedCount(deleting.id)} published article(s). Deleting it will leave those articles uncategorised. Confirm only after reviewing them.` : "This category contains no published articles."} confirmLabel={deleting && publishedCount(deleting.id) > 0 ? "Delete anyway" : "Delete category"} tone="danger" onClose={() => setDeleting(null)} onConfirm={() => { if (deleting) setCategories(categories.filter((item) => item.id !== deleting.id)); setDeleting(null); notifyAdmin("Category deleted.", "warning"); }} />
    </div>
  );
}
