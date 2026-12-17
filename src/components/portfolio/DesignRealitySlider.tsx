import { useState } from "react";
import type { DesignRealityComparison } from "../../types/portfolio.types";

interface DesignRealitySliderProps {
  comparison: DesignRealityComparison;
}

export default function DesignRealitySlider({ comparison }: DesignRealitySliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="reality-slider">
      <img
        className="reality-image"
        src={comparison.completedImage.url}
        alt={comparison.completedImage.caption}
      />
      <div className="reality-before" style={{ width: `${position}%` }}>
        <img src={comparison.designImage.url} alt={comparison.designImage.caption} />
      </div>
      <span className="reality-label design">ORIGINAL DESIGN</span>
      <span className="reality-label built">COMPLETED HOUSE</span>
      <i style={{ left: `${position}%` }} aria-hidden="true" />
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Compare design and completed image for ${comparison.title}`}
      />
    </div>
  );
}
