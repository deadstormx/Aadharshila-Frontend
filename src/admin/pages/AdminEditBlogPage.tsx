import { Navigate, useParams } from "react-router";
import AdminBlogForm from "../components/blog/AdminBlogForm";
import { useBlogPosts } from "../../hooks/useBlogData";
import type { BlogPost } from "../../types/blog.types";

export default function AdminEditBlogPage() {
  const { id } = useParams<"id">();
  const [posts, setPosts] = useBlogPosts();
  const post = posts.find((item) => item.id === id);

  if (!post) return <Navigate to="/admin/blogs" replace />;

  const save = (updated: BlogPost) =>
    setPosts(posts.map((item) => (item.id === updated.id ? updated : item)));

  return (
    <div className="admin-page">
      <div className="admin-page-heading compact"><div><span className="admin-kicker">JOURNAL EDITOR</span><h1>Edit article</h1><p>Refine content, metadata and publishing settings.</p></div></div>
      <AdminBlogForm initialPost={post} onSave={save} />
    </div>
  );
}
