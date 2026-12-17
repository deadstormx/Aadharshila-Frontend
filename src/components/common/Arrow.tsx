import type { ArrowProps } from "../../types/common.types";

export default function Arrow({ diagonal = false }: ArrowProps) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}
