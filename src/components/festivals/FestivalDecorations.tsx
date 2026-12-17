import type { FestivalCampaign } from "../../types/festival.types";

interface FestivalDecorationsProps {
  campaign: FestivalCampaign;
}

export default function FestivalDecorations({ campaign }: FestivalDecorationsProps) {
  const { decorations } = campaign;

  if (!Object.values(decorations).some(Boolean)) return null;

  return (
    <div className="festival-decorations" aria-hidden="true">
      {decorations.patterns && <span className="festival-pattern" />}
      {decorations.motifs && (
        <>
          <i className="festival-motif motif-one" />
          <i className="festival-motif motif-two" />
        </>
      )}
      {decorations.animatedBackground && (
        <>
          <b className="festival-orbit orbit-one" />
          <b className="festival-orbit orbit-two" />
        </>
      )}
      {decorations.illustrations && <span className="festival-illustration">A</span>}
    </div>
  );
}
