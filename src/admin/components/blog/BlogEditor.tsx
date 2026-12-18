import { useRef, type ChangeEvent, type FormEvent } from "react";
import type { BlogImage, BlogPost } from "../../../types/blog.types";
import { api } from "../../../lib/api";
import { shrinkImage } from "../../../lib/shrinkImage";

interface BlogEditorProps {
  post: BlogPost;
  onChange: (post: BlogPost) => void;
}

export default function BlogEditor({ post, onChange }: BlogEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  const runCommand = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    if (editorRef.current) onChange({ ...post, bodyHtml: editorRef.current.innerHTML });
  };

  const addLink = () => {
    const url = window.prompt("Enter link URL");
    if (url) runCommand("createLink", url);
  };

  const addImage = async (event: ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;

  try {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const body = new FormData();
    body.append("image", await shrinkImage(dataUrl));
    const { url } = await api("/comparisons/image", { method: "POST", body });

    const safeName = file.name.replace(/[<>"']/g, "");
    const image: BlogImage = { url, alt: safeName, caption: "" };
    editorRef.current?.focus();
    document.execCommand(
      "insertHTML",
      false,
      `<figure><img src="${url}" alt="${safeName}"><figcaption>${safeName}</figcaption></figure>`,
    );
    onChange({
      ...post,
      bodyHtml: editorRef.current?.innerHTML ?? post.bodyHtml,
      inlineImages: [...post.inlineImages, image],
    });
  } catch {
    window.alert("Could not upload the image. Please try again.");
  }
};

  const updateImage = (index: number, image: BlogImage) =>
    onChange({
      ...post,
      inlineImages: post.inlineImages.map((item, itemIndex) => (itemIndex === index ? image : item)),
    });

  const preventToolbarBlur = (event: FormEvent) => event.preventDefault();

  return (
    <section className="admin-panel admin-form-section admin-rich-editor-section">
      <div className="admin-form-section-head">
        <span>02</span>
        <div>
          <h2>Article content</h2>
          <p>Format the story and manage inline media.</p>
        </div>
      </div>
      <div className="admin-editor-toolbar" onMouseDown={preventToolbarBlur}>
        <select
          aria-label="Text style"
          defaultValue="p"
          onChange={(event) => runCommand("formatBlock", event.target.value)}
        >
          <option value="p">Paragraph</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
          <option value="blockquote">Blockquote</option>
        </select>
        <button type="button" onClick={() => runCommand("bold")}><strong>B</strong></button>
        <button type="button" onClick={() => runCommand("italic")}><em>I</em></button>
        <button type="button" onClick={() => runCommand("insertUnorderedList")}>• List</button>
        <button type="button" onClick={() => runCommand("insertOrderedList")}>1. List</button>
        <button type="button" onClick={addLink}>Link</button>
        <label><input type="file" accept="image/*" onChange={addImage} />+ Image</label>
      </div>
      <div
        ref={editorRef}
        className="admin-rich-editor"
        contentEditable
        suppressContentEditableWarning
        dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
        onInput={(event) => onChange({ ...post, bodyHtml: event.currentTarget.innerHTML })}
      />
      <div className="admin-editor-note">
        Content is sanitized before rendering on the public article page.
      </div>
      {post.inlineImages.length > 0 && (
        <div className="admin-inline-images">
          <h3>Inline image library</h3>
          {post.inlineImages.map((image, index) => (
            <div key={`${image.url.slice(0, 40)}-${index}`}>
              <img src={image.url} alt={image.alt} />
              <label className="admin-field">
                <span>Alt text</span>
                <input
                  value={image.alt}
                  onChange={(event) => updateImage(index, { ...image, alt: event.target.value })}
                />
              </label>
              <label className="admin-field">
                <span>Caption</span>
                <input
                  value={image.caption}
                  onChange={(event) => updateImage(index, { ...image, caption: event.target.value })}
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...post,
                    inlineImages: post.inlineImages.filter((_, itemIndex) => itemIndex !== index),
                  })
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
