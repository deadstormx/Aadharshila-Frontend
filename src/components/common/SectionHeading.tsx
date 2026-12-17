import type { ContentHeadingProps } from "../../types/common.types";

export default function SectionHeading({ label, title, text }: ContentHeadingProps) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {text && <p className="section-intro">{text}</p>}
    </div>
  );
}
