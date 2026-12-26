"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SiteHeader } from "./SiteHeader";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

interface LayoutScrollContextValue {
  hasSidebar: boolean;
  setHasSidebar: (value: boolean) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
  scrollToTop: () => void;
}

const LayoutScrollContext = createContext<LayoutScrollContextValue>({
  hasSidebar: false,
  setHasSidebar: () => {},
  mobileNavOpen: false,
  setMobileNavOpen: () => {},
  scrollToTop: () => {},
});

export function useLayoutScroll() {
  return useContext(LayoutScrollContext);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const smootherRef = useRef<ScrollSmoother | null>(null);

  const [hasSidebar, setHasSidebar] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (smootherRef.current && !reduced) {
      smootherRef.current.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  };

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const mm = gsap.matchMedia();

    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const y = smootherRef.current ? smootherRef.current.scrollTop() : window.scrollY;
      const ratio = Math.min(1, Math.max(0, y / maxScroll));
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
        barRef.current.style.opacity = y > 12 ? "1" : "0";
      }
    };

    mm.add("(prefers-reduced-motion: reduce)", () => {
      smootherRef.current = null;
      const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      for (const el of elements) el.setAttribute("data-reveal", "visible");
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const smoother = ScrollSmoother.create({
        wrapper,
        content,
        smooth: 1.35,
        effects: true,
        smoothTouch: 0.1,
        onUpdate: updateProgress,
      });
      smootherRef.current = smoother;

      const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      const observer =
        typeof IntersectionObserver !== "undefined"
          ? new IntersectionObserver(
              (entries, obs) => {
                for (const entry of entries) {
                  if (entry.isIntersecting) {
                    entry.target.setAttribute("data-reveal", "visible");
                    obs.unobserve(entry.target);
                  }
                }
              },
              { threshold: 0.05, rootMargin: "0px 0px -20px 0px" },
            )
          : null;

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (!observer || rect.top < window.innerHeight * 0.96) {
          el.setAttribute("data-reveal", "visible");
        } else {
          el.setAttribute("data-reveal", "pending");
          observer.observe(el);
        }
      }

      ScrollTrigger.refresh();
      updateProgress();

      return () => {
        observer?.disconnect();
        smoother.kill();
        smootherRef.current = null;
      };
    });

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.getElementById(hash.slice(1));
      if (target) {
        e.preventDefault();
        if (smootherRef.current) {
          smootherRef.current.scrollTo(target, true, "top 72px");
        } else {
          target.scrollIntoView({ behavior: "auto", block: "start" });
        }
      }
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    document.addEventListener("click", onAnchorClick);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      document.removeEventListener("click", onAnchorClick);
      mm.revert();
    };
  }, [pathname]);

  return (
    <LayoutScrollContext.Provider
      value={{
        hasSidebar,
        setHasSidebar,
        mobileNavOpen,
        setMobileNavOpen,
        scrollToTop,
      }}
    >
      <div
        ref={barRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-teal-600/85 opacity-0 transition-opacity duration-200"
        style={{ transform: "scaleX(0)" }}
      />
      <SiteHeader
        showSidebarToggle={hasSidebar}
        mobileNavOpen={mobileNavOpen}
        onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
      />
      <div id="smooth-wrapper" ref={wrapperRef}>
        <div id="smooth-content" ref={contentRef} className="pt-14">
          {children}
        </div>
      </div>
    </LayoutScrollContext.Provider>
  );
}
