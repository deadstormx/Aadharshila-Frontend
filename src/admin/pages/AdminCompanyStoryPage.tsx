import { useState, type ChangeEvent, type FormEvent } from "react";
import { useCompanyStory } from "../../hooks/usePortfolioContent";
import type { CompanyStory } from "../../types/portfolio.types";
import { notifyAdmin } from "../utils/adminNotifications";

export default function AdminCompanyStoryPage() {
  const [storedStory, setStoredStory] = useCompanyStory();
  const [story, setStory] = useState<CompanyStory>(storedStory);
  const upload = (event: ChangeEvent<HTMLInputElement>) => { const file = event.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { if (typeof reader.result === "string") setStory({ ...story, image: reader.result }); }; reader.readAsDataURL(file); };
  const save = (event: FormEvent) => { event.preventDefault(); setStoredStory(story); notifyAdmin("Company story content saved."); };
  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><span className="admin-kicker">ABOUT CONTENT</span><h1>Company Story / About Content</h1><p>Edit the additional Meaning of Aadharshila section without changing the existing About layout.</p></div></div>
      <form className="admin-project-form" onSubmit={save}><section className="admin-panel admin-form-section"><div className="admin-form-section-head"><span>01</span><div><h2>The Meaning Behind Aadharshila</h2><p>Storytelling content displayed as an additional About section.</p></div></div><label className="admin-field"><span>Section heading</span><input value={story.heading} onChange={(e) => setStory({ ...story, heading: e.target.value })} /></label><label className="admin-field"><span>Introduction</span><textarea rows={4} value={story.introduction} onChange={(e) => setStory({ ...story, introduction: e.target.value })} /></label><label className="admin-field"><span>Philosophy</span><textarea rows={5} value={story.philosophy} onChange={(e) => setStory({ ...story, philosophy: e.target.value })} /></label><label className="admin-field"><span>Vision</span><textarea rows={5} value={story.vision} onChange={(e) => setStory({ ...story, vision: e.target.value })} /></label><label className="admin-field"><span>Values (one per line)</span><textarea rows={4} value={story.values.join("\n")} onChange={(e) => setStory({ ...story, values: e.target.value.split("\n").filter(Boolean) })} /></label></section><aside className="admin-form-side"><section className="admin-panel admin-form-section"><h2>Story image</h2><div className="admin-story-image">{story.image && <img src={story.image} alt="" />}</div><label className="admin-button secondary admin-story-upload"><input type="file" accept="image/*" onChange={upload} />Replace image</label></section><section className="admin-panel admin-form-section"><h2>Publishing</h2><label className="admin-field"><span>Visibility</span><select value={story.publishStatus} onChange={(e) => setStory({ ...story, publishStatus: e.target.value as CompanyStory["publishStatus"] })}><option>Published</option><option>Draft</option></select></label></section><button className="admin-button primary" type="submit">Save company story</button></aside></form>
    </div>
  );
}
