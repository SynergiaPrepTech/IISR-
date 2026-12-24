"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { site } from "@/config/site.config";
import type { Home } from "../types/home.types";
import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";

const SLIDE_MS = 6000;
const TRANSITION_MS = 1000;
const SWIPE_PX = 48;
const pad = (n: number) => String(n).padStart(2, "0");

export function HeroSection({ slides }: Pick<Home, "slides">) {
  const count = slides.length;
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const section = useRef<HTMLElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set());
  const [moving, setMoving] = useState(false);
  // Null follows the reduced-motion preference until the visitor chooses.
  const [choice, setChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [announcement, setAnnouncement] = useState("");

  const playing = choice ?? !reduced;
  const running =
    playing &&
    !hovered &&
    !focused &&
    onScreen &&
    tabVisible &&
    !moving &&
    target === null;
  const following = (index + 1) % count;

  const markLoaded = useCallback(
    (i: number) => setLoaded((set) => (set.has(i) ? set : new Set(set).add(i))),
    [],
  );

  // A requested slide is shown once its photograph is ready and any crossfade is over.
  if (target !== null && !moving && loaded.has(target)) {
    setTarget(null);
    if (target !== index) {
      setPrevious(index);
      setIndex(target);
      setMoving(true);
    }
  }
  useEffect(() => {
    if (!moving) return;
    const timer = setTimeout(() => setMoving(false), reduced ? 0 : TRANSITION_MS);
    return () => clearTimeout(timer);
  }, [moving, reduced]);

  useEffect(() => {
    const visibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.25 },
    );
    if (section.current) observer.observe(section.current);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      observer.disconnect();
    };
  }, []);

  const show = (next: number) => {
    const i = (next + count) % count;
    setTarget(i);
    setAnnouncement(
      `${i + 1} of ${count}: ${slides[i].story?.title ?? slides[i].caption}`,
    );
  };
  const step = (delta: number) => show((target ?? index) + delta);

  return (
    <section
      ref={section}
      className="hero"
      aria-roledescription="carousel"
      aria-label="IISRR highlights"
      style={{ "--slide-ms": `${SLIDE_MS}ms` } as CSSProperties}
      // The hero fills the screen, so a resting pointer must not stop it. Only the
      // slide's link holds it, so it cannot change under a click.
      onPointerOver={(e) => {
        const onLink = (e.target as Element).closest(".hero-detail") !== null;
        setHovered(e.pointerType === "mouse" && onLink);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setFocused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (count < 2 || e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      onPointerDown={(e) => {
        swipe.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY };
      }}
      onPointerCancel={() => {
        swipe.current = null;
      }}
      onPointerUp={(e) => {
        const start = swipe.current;
        swipe.current = null;
        if (!start || count < 2) return;
        const x = e.clientX - start.x;
        if (Math.abs(x) > SWIPE_PX && Math.abs(x) > Math.abs(e.clientY - start.y)) {
          step(x < 0 ? 1 : -1);
        }
      }}
    >
      <h1 className="sr-only">{site.name}</h1>
      <div className="hero-photos">
        {slides.map((slide, i) => {
          // Only the slides in play are requested. The next one waits for the current one.
          const needed =
            i === index ||
            i === target ||
            (i === previous && moving) ||
            loaded.has(i) ||
            (i === following && loaded.has(index));
          return needed ? (
            <HeroBackground
              key={slide.src}
              slide={slide}
              active={i === index}
              first={i === 0}
              onReady={() => markLoaded(i)}
            />
          ) : null;
        })}
      </div>
      <div className="wrap hero-copy">
        <div className="hero-stories">
          {slides.map((slide, i) => (
            <HeroContent
              key={slide.src}
              slide={slide}
              position={`${i + 1} of ${count}`}
              active={i === index}
            />
          ))}
        </div>
        <div className="hero-controls">
          {count > 1 && (
            <>
              <span className="hero-count" aria-hidden>
                {pad(index + 1)} <i>/ {pad(count)}</i>
              </span>
              <div className="hero-pages">
                {slides.map((slide, i) => (
                  <button
                    key={slide.src}
                    aria-label={`Show slide ${i + 1}: ${slide.story?.title ?? slide.caption}`}
                    aria-current={i === index}
                    onClick={() => show(i)}
                  >
                    <span>
                      {i === index && (
                        <span
                          key={index}
                          className="hero-progress"
                          data-timed={playing && loaded.has(index)}
                          data-running={running}
                          onAnimationEnd={() => setTarget(following)}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <button aria-label="Previous slide" onClick={() => step(-1)}>
                <ArrowLeft size={19} />
              </button>
              <button
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                onClick={() => {
                  setChoice(!playing);
                  if (!playing) {
                    setHovered(false);
                    setFocused(false);
                  }
                }}
              >
                {playing ? <Pause size={17} /> : <Play size={17} />}
              </button>
              <button aria-label="Next slide" onClick={() => step(1)}>
                <ArrowRight size={19} />
              </button>
            </>
          )}
          <a className="hero-scroll" href="#updates">
            Scroll <ArrowDown size={16} />
          </a>
        </div>
      </div>
      <p className="sr-only" role="status">
        {announcement}
      </p>
    </section>
  );
}
