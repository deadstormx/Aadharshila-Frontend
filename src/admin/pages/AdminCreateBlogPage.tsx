import AdminBlogForm from "../components/blog/AdminBlogForm";
import { blogAuthors } from "../../data/blogsData";
import { useBlogCategories, useBlogPosts } from "../../hooks/useBlogData";
import type { BlogPost } from "../../types/blog.types";

export default function AdminCreateBlogPage() {
  const [posts, setPosts] = useBlogPosts();
  const [categories] = useBlogCategories();

  const emptyPost: BlogPost = {
    id: "",
    title: "",
    slug: "",
    subtitle: "",
    excerpt: "",
    categoryId: categories[0]?.id ?? "",
    authorId: blogAuthors[0]?.id ?? "",
    featuredImage: { url: "", alt: "", caption: "" },
    featured: false,
    status: "Draft",
    publishedAt: "",
    scheduledAt: "",
    updatedAt: "",
    readingTime: 5,
    keywords: [],
    bodyHtml: "<p>Begin writing your article here...</p>",
    inlineImages: [],
    seo: { title: "", metaDescription: "", focusKeyword: "", openGraphImage: "", canonicalUrl: "" },
    demo: false,
  };

  const save = (post: BlogPost) =>
    setPosts([...posts, { ...post, id: crypto.randomUUID() }]);

  return (
    <div className="admin-page">
      <div className="admin-page-heading compact"><div><span className="admin-kicker">JOURNAL EDITOR</span><h1>Create a new article</h1><p>Write, preview and prepare a story for publication.</p></div></div>
      <AdminBlogForm initialPost={emptyPost} onSave={save} />
    </div>
  );
}
