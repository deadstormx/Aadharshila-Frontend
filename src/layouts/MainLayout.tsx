import { useEffect } from "react";
import { ScrollRestoration, useLocation } from "react-router";
import RouteTransition from "../components/animations/RouteTransition";
import FestivalAnnouncementBar from "../components/festivals/FestivalAnnouncementBar";
import Footer from "../components/navigation/Footer";
import MainNavbar from "../components/navigation/MainNavbar";
import { useCompanySettingsData } from "../hooks/useCmsData";
import WhatsAppButton from "../components/common/WhatsAppButton";
import SeoManager from "../components/common/SeoManager";
import IntroSplash from "../components/common/IntroSplash";

export default function MainLayout() {
  const { pathname } = useLocation();
  const [settings] = useCompanySettingsData();

  useEffect(() => {
    if (pathname.startsWith("/blog")) return;
    document.title = settings.metaTitle || "Aadharshila Construction | Nepal";
    const description =
      settings.metaDescription || "Thoughtful architecture, engineering and construction in Nepal.";
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [pathname, settings.metaDescription, settings.metaTitle]);

  return (
    <>
      <FestivalAnnouncementBar />
      <MainNavbar />
      <main>
        <RouteTransition />
      </main>
      <Footer />
      <WhatsAppButton />
      <IntroSplash />
      <SeoManager />
      <ScrollRestoration />
    </>
  );
}
