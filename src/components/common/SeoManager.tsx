import { useEffect } from "react";
import { useLocation } from "react-router";
import { useCompanySettingsData } from "../../hooks/useCmsData";

const PAGE_TITLES: [string, string][] = [
  ["/about", "About Us"],
  ["/services", "Services"],
  ["/projects", "Projects"],
  ["/construction-projects", "Completed Construction"],
  ["/designs", "Architectural Designs"],
  ["/under-construction", "Ongoing Construction"],
  ["/vision-to-reality", "Design vs Reality"],
  ["/blog", "Blog"],
  ["/contact", "Contact Us"],
];

function setMeta(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export default function SeoManager() {
  const { pathname } = useLocation();
  const [settings] = useCompanySettingsData();

  useEffect(() => {
    const name = settings.companyName || "Aadharshila Construction";
    const page = PAGE_TITLES.find(([path]) => pathname === path || pathname.startsWith(`${path}/`))?.[1];
    const title = page ? `${page} | ${name}` : settings.metaTitle || name;
    const description = settings.metaDescription || settings.tagline || "";

    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", name);
  }, [pathname, settings]);

  return null;
}