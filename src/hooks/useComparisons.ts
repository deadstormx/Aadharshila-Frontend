import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";
import type { DesignRealityComparison, PortfolioImage } from "../types/portfolio.types";
import { shrinkImage } from "../lib/shrinkImage";

export function useComparisons(path: "/comparisons" | "/comparisons/all") {
  const [comparisons, setComparisons] = useState<DesignRealityComparison[]>([]);
  const reload = useCallback(
    () => api(path).then(setComparisons).catch(console.error),
    [path],
  );
  useEffect(() => { reload(); }, [reload]);
  return { comparisons, reload };
}

async function uploadIfNew(image: PortfolioImage) {
  if (!image.url.startsWith("data:")) return image;
  const body = new FormData();
  body.append("image", await shrinkImage(image.url));
  return { ...image, ...(await api("/comparisons/image", { method: "POST", body })) };
}

export async function saveComparison(item: DesignRealityComparison) {
  const designImage = await uploadIfNew(item.designImage);
  const completedImage = await uploadIfNew(item.completedImage);
  await api(item.id ? `/comparisons/${item.id}` : "/comparisons", {
    method: item.id ? "PUT" : "POST",
    body: JSON.stringify({ ...item, designImage, completedImage }),
  });
}