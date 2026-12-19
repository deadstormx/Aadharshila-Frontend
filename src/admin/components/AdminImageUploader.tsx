import type { ChangeEvent } from "react";
import type { AdminImage } from "../types/admin.types";

interface AdminImageUploaderProps {
  images: AdminImage[];
  onChange: (images: AdminImage[]) => void;
  multiple?: boolean;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Invalid file read result"));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error("File read failed"));
    reader.readAsDataURL(file);
  });
}

export default function AdminImageUploader({
  images,
  onChange,
  multiple = true,
}: AdminImageUploaderProps) {
  const handleFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;

    const results = await Promise.allSettled(files.map((file) => readFileAsDataUrl(file)));
    const uploaded: AdminImage[] = [];

    results.forEach((result, fileIndex) => {
      if (result.status !== "fulfilled") return;
      uploaded.push({
        id: crypto.randomUUID(),
        url: result.value,
        caption: "",
        isCover: images.length === 0 && fileIndex === 0,
      });
    });

    if (uploaded.length === 0) return;
    onChange(multiple ? [...images, ...uploaded] : [uploaded[0]]);
  };

  const move = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= images.length) return;
    const next = [...images];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    onChange(next);
  };

  return (
    <div className="admin-uploader">
      <label className="admin-upload-drop">
        <input type="file" accept="image/*" multiple={multiple} onChange={handleFiles} />
        <span>+</span>
        <strong>Upload {multiple ? "project images" : "an image"}</strong>
        <small>PNG, JPG or WebP • Compressed automatically</small>
      </label>
      {images.length > 0 && (
        <div className="admin-image-grid">
          {images.map((image, index) => (
            <div className={`admin-image-item ${image.isCover ? "is-cover" : ""}`} key={image.id}>
              <div>
                <img src={image.url} alt={image.caption || `Upload ${index + 1}`} />
                {image.isCover && <span>Cover</span>}
              </div>
              <input
                value={image.caption}
                placeholder="Image caption"
                onChange={(event) =>
                  onChange(
                    images.map((item) =>
                      item.id === image.id ? { ...item, caption: event.target.value } : item,
                    ),
                  )
                }
              />
              <div className="admin-image-actions">
                <button type="button" onClick={() => move(index, -1)} disabled={index === 0}>
                  ←
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChange(images.map((item) => ({ ...item, isCover: item.id === image.id })))
                  }
                >
                  Set cover
                </button>
                <button type="button" onClick={() => move(index, 1)} disabled={index === images.length - 1}>
                  →
                </button>
                <button
                  type="button"
                  className="remove"
                  onClick={() => onChange(images.filter((item) => item.id !== image.id))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
