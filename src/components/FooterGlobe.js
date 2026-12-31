"use client";

import { useEffect, useRef } from "react";

// A live globe rising behind the end of the page. Phones, visitors who prefer less motion,
// and browsers without WebGL see the still image instead.
export default function FooterGlobe({ children }) {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const wanted =
      window.matchMedia("(min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !navigator.connection?.saveData;
    if (!wanted) return;

    let globe = null;
    let loading = false;
    let gone = false;
    let visible = false;

    const getLayout = () => {
      const w = box.offsetWidth;
      const r = w * 0.45;
      return { w, h: box.offsetHeight, x: w / 2, y: box.offsetHeight * 0.4 + r, r, pinned: false };
    };
    // The globe rises a little while the visitor scrolls to the end.
    const getProgress = () => {
      const seen = (window.innerHeight - box.getBoundingClientRect().top) / (window.innerHeight * 0.9);
      return Math.min(Math.max(seen, 0), 1) * 0.36;
    };
    const showImage = () => box.removeAttribute("data-globe");
    const play = () => {
      if (visible && !document.hidden) globe?.start();
      else globe?.stop();
    };

    async function begin() {
      loading = true;
      try {
        const { createGlobe } = await import("./heroGlobeScene");
        if (gone) return;
        const made = await createGlobe({
          canvas, small: false, getLayout, getProgress, tilt: -6, routeWidth: 0.6, sunDepth: -0.62, startLon: 92,
          onReady: () => !gone && box.setAttribute("data-globe", "on"),
          onLost: showImage,
        });
        if (gone) return made.dispose();
        globe = made;
        play();
      } catch (e) {
        console.warn("Footer globe not available, showing the image instead.", e);
        showImage();
      }
    }

    // Load only when the visitor gets near the end of the page.
    const near = new IntersectionObserver(([e]) => e.isIntersecting && !loading && begin(), { rootMargin: "900px" });
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      play();
    });
    const sized = new ResizeObserver(() => globe?.resize());
    near.observe(box);
    seen.observe(box);
    sized.observe(box);
    document.addEventListener("visibilitychange", play);

    return () => {
      gone = true;
      near.disconnect();
      seen.disconnect();
      sized.disconnect();
      document.removeEventListener("visibilitychange", play);
      showImage();
      globe?.dispose();
    };
  }, []);

  return (
    <div ref={boxRef} className="cr-foot-earth" aria-hidden="true">
      {children}
      <canvas ref={canvasRef} />
    </div>
  );
}
