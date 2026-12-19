import { useEffect, useState } from "react";
import mark from "../../assets/intro/mark.webp";
import sub from "../../assets/intro/sub.webp";
import word from "../../assets/intro/word.webp";

const SHOW_ONCE_PER_SESSION = true; // false = play on every page load
const SEEN_KEY = "aadharshila-intro-seen";
const FADE_MS = 900;

const alreadySeen = () => {
  try {
    return SHOW_ONCE_PER_SESSION && window.sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

export default function IntroSplash() {
  const [state, setState] = useState<"loading" | "playing" | "hiding" | "gone">(
    alreadySeen() ? "gone" : "loading",
  );

  // Wait until the pictures are ready so the animation never stutters
  useEffect(() => {
    if (state !== "loading") return;
    const start = () => setState((current) => (current === "loading" ? "playing" : current));
    Promise.all(
      [mark, word, sub].map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => resolve();
            img.src = src;
          }),
      ),
    ).then(start);
    const fallback = window.setTimeout(start, 2000);
    return () => window.clearTimeout(fallback);
  }, [state]);

  useEffect(() => {
    if (state !== "playing") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
    const timer = window.setTimeout(() => setState("hiding"), reduced ? 1200 : 5200);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [state]);

  useEffect(() => {
    if (state !== "hiding") return;
    const timer = window.setTimeout(() => setState("gone"), FADE_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  if (state === "gone") return null;

  const className = `intro-splash${state === "playing" || state === "hiding" ? " play" : ""}${
    state === "hiding" ? " hide" : ""
  }`;

  return (
    <div className={className} role="img" aria-label="Aadharshila Engineering and Construction">
      <button className="intro-skip" type="button" onClick={() => setState("hiding")}>
        SKIP
      </button>
      <div className="intro-logo">
        <div className="intro-mark-wrap" style={{ ["--mark" as string]: `url(${mark})` }}>
          <div className="intro-mark" />
          <div className="intro-shine" />
        </div>
        <img className="intro-word" alt="" src={word} />
        <img className="intro-sub" alt="" src={sub} />
      </div>
      <div className="intro-bar">
        <i />
      </div>
    </div>
  );
}