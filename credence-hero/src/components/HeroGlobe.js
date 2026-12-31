"use client";

import { useEffect, useRef } from "react";

const SPHERE = 0.4; // globe radius as a share of the slot width. The poster image uses the same number.

// Draws the 3D globe behind the hero content and moves it as the visitor scrolls.
// The poster image in Hero.js stays visible until the globe is ready, and for visitors
// who prefer less motion, save data, or have no WebGL.
export default function HeroGlobe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas.parentElement;
    const hero = stage.parentElement;
    const slot = stage.querySelector("[data-globe-slot]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || navigator.connection?.saveData) return;

    let globe = null;
    let gone = false;
    let visible = true;
    let idle = 0;

    const pinned = () => hero.offsetHeight - stage.offsetHeight > 40;

    function getProgress() {
      const top = hero.getBoundingClientRect().top;
      const stick = pinned() ? parseFloat(getComputedStyle(stage).top) || 0 : 0;
      const room = pinned() ? hero.offsetHeight - stage.offsetHeight : hero.offsetHeight;
      return Math.min(Math.max((stick - top) / room, 0), 1);
    }

    function getLayout() {
      // offset* values ignore CSS transforms, so the entrance animation cannot disturb them.
      let x = slot.offsetWidth / 2;
      let y = slot.offsetHeight / 2;
      for (let el = slot; el && el !== stage; el = el.offsetParent) {
        x += el.offsetLeft;
        y += el.offsetTop;
      }
      return { w: stage.offsetWidth, h: stage.offsetHeight, x, y, r: slot.offsetWidth * SPHERE, pinned: pinned() };
    }

    const onScroll = () => {
      if (pinned()) hero.style.setProperty("--scroll", getProgress().toFixed(4));
      else hero.style.removeProperty("--scroll");
    };
    const play = () => {
      if (!globe) return;
      if (visible && !document.hidden) globe.start();
      else globe.stop();
    };
    const onPointer = (e) => {
      if (e.pointerType === "mouse") globe?.point((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
    };
    const showPoster = () => hero.removeAttribute("data-globe");

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    const sized = new ResizeObserver(() => {
      onScroll();
      globe?.resize();
    });

    async function begin() {
      try {
        const { createGlobe } = await import("./heroGlobeScene");
        if (gone) return;
        const made = await createGlobe({
          canvas,
          small: window.matchMedia("(max-width: 1023px)").matches,
          getLayout,
          getProgress,
          onReady: () => !gone && hero.setAttribute("data-globe", "on"),
          onLost: showPoster,
        });
        if (gone) return made.dispose();
        globe = made;
        play();
      } catch (e) {
        console.warn("3D globe not available, showing the image instead.", e);
        showPoster();
      }
    }

    // Wait until the page itself has loaded, so the globe never slows down the first view.
    const queue = () => {
      idle = window.requestIdleCallback ? requestIdleCallback(begin, { timeout: 1500 }) : setTimeout(begin, 200);
    };
    if (document.readyState === "complete") queue();
    else window.addEventListener("load", queue, { once: true });

    onScroll();
    seen.observe(stage);
    sized.observe(stage);
    sized.observe(slot);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", play);

    return () => {
      gone = true;
      if (window.cancelIdleCallback) cancelIdleCallback(idle);
      else clearTimeout(idle);
      seen.disconnect();
      sized.disconnect();
      window.removeEventListener("load", queue);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", play);
      showPoster();
      globe?.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="cr-hero-canvas" aria-hidden="true" />;
}
