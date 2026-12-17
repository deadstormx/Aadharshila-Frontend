import { useCallback, useEffect, useMemo, useState } from "react";
import { initialFestivalCampaigns } from "../data/festivalThemes";
import type { FestivalCampaign, FestivalStatus } from "../types/festival.types";
import { CONTENT_EVENT, readContent, saveContent } from "../lib/contentStore";

export const FESTIVAL_STORAGE_KEY = "aadharshila-festival-campaigns";

function readCampaigns(): FestivalCampaign[] {
  return readContent(FESTIVAL_STORAGE_KEY, initialFestivalCampaigns);
}

export function getCampaignWindow(campaign: FestivalCampaign) {
  const start = new Date(`${campaign.startDate}T${campaign.startTime || "00:00"}`);
  const end = new Date(`${campaign.endDate}T${campaign.endTime || "23:59"}`);
  return { start, end };
}

export function getCampaignStatus(
  campaign: FestivalCampaign,
  now = new Date(),
): FestivalStatus {
  if (campaign.status === "Draft") return "Draft";
  if (!campaign.enabled || campaign.status === "Disabled") return "Disabled";
  if (campaign.status === "Expired") return "Expired";

  const { start, end } = getCampaignWindow(campaign);
  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    start > end
  ) {
    return "Draft";
  }

  if (now > end) return "Expired";
  if (now < start) return "Scheduled";
  return campaign.status === "Active" ? "Active" : "Scheduled";
}

export function selectActiveCampaign(
  campaigns: FestivalCampaign[],
  now = new Date(),
) {
  return (
    campaigns
      .filter((campaign) => getCampaignStatus(campaign, now) === "Active")
      .sort((a, b) => b.priority - a.priority)[0] ?? null
  );
}

export function useFestivalCampaigns() {
  const [campaigns, setState] = useState<FestivalCampaign[]>(readCampaigns);

  useEffect(() => {
    const sync = () => setState(readCampaigns());
    window.addEventListener(CONTENT_EVENT, sync);
    return () => window.removeEventListener(CONTENT_EVENT, sync);
  }, []);

  const setCampaigns = useCallback(
    (next: FestivalCampaign[] | ((current: FestivalCampaign[]) => FestivalCampaign[])) => {
      saveContent(FESTIVAL_STORAGE_KEY, typeof next === "function" ? next(readCampaigns()) : next);
    },
    [],
  );

  return [campaigns, setCampaigns] as const;
}

export function useActiveFestivalCampaign() {
  const [campaigns] = useFestivalCampaigns();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return useMemo(() => selectActiveCampaign(campaigns, now), [campaigns, now]);
}
