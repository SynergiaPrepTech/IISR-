"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { button, quietLink, wrap } from "@/components/shared/styles";
import { site } from "@/config/site.config";
import type { Home } from "../types/home.types";
import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";

const SLIDE_MS = 6000;
const TRANSITION_MS = 1000;
const SWIPE_PX = 48;
const pad = (n: number) => String(n).padStart(2, "0");

const hero = [
  "relative isolate grid min-h-[calc(100svh-var(--bar)-var(--masthead))] touch-pan-y touch-pinch-zoom overflow-hidden bg-text-primary text-surface",
  "[--focus-gap:var(--color-text-primary)] [--focus-ring:var(--color-primary-light)]",
  "[--photo-width:min(100vw,max(1680px,80vw))]",
  "[--photo-height:clamp(calc(var(--photo-width)/2.8),calc(100%-7.5rem),calc(var(--photo-width)/2.3))]",
  "max-laptop:[--photo-height:clamp(calc(var(--photo-width)/2.8),calc(100%-13rem),calc(var(--photo-width)/0.85))]",
  "short-phone:[--photo-height:max(calc(var(--photo-width)/2.8),calc(100%-15rem))]",
  "scroll-driven:[view-timeline:--hero_block]",
].join(" ");
/* A charcoal fade that keeps the words legible over any photograph. */
const scrim = [
  "after:absolute after:inset-0 after:z-2",
  "after:bg-[linear-gradient(to_top,rgb(from_var(--color-text-primary)_r_g_b/92%)_6rem,rgb(from_var(--color-text-primary)_r_g_b/62%)_10rem,rgb(from_var(--color-text-primary)_r_g_b/0%)_15rem)]",
  "max-laptop:after:bg-[linear-gradient(to_top,rgb(from_var(--color-text-primary)_r_g_b/92%)_9rem,rgb(from_var(--color-text-primary)_r_g_b/62%)_13rem,rgb(from_var(--color-text-primary)_r_g_b/0%)_18rem)]",
  "landscape-phone:after:bg-[linear-gradient(to_top,rgb(from_var(--color-text-primary)_r_g_b/92%)_6rem,rgb(from_var(--color-text-primary)_r_g_b/60%)_9rem,rgb(from_var(--color-text-primary)_r_g_b/0%)_13rem)]",
  "short-phone:after:bg-[linear-gradient(to_top,rgb(from_var(--color-text-primary)_r_g_b/92%)_14rem,rgb(from_var(--color-text-primary)_r_g_b/0%)_19rem)]",
].join(" ");
const control = `${button} grid rounded-[3px] border border-surface/60 hover:border-institute-primary hover:bg-institute-primary hover:text-text-primary`;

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
      className={`hero ${hero}`}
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
      <div
        className={`absolute inset-0 -z-1 ${scrim} scroll-driven:animate-hero-leave scroll-driven:[animation-range:exit_0%_exit_100%] scroll-driven:[animation-timeline:--hero]`}
      >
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
      <div
        className={`${wrap} max-laptop:pt-[clamp(7rem,min(34vw,18svh),20rem)] max-phone:pb-[max(0.5rem,env(safe-area-inset-bottom))] landscape-phone:pt-52 self-end pt-[clamp(7rem,min(23vw,20svh),20rem)] pb-4`}
      >
        <div className="scroll-driven:animate-hero-copy-leave scroll-driven:[animation-range:exit_20%_exit_80%] scroll-driven:[animation-timeline:--hero] grid items-end">
          {slides.map((slide, i) => (
            <HeroContent
              key={slide.src}
              slide={slide}
              position={`${i + 1} of ${count}`}
              active={i === index}
            />
          ))}
        </div>
        <div className="max-phone:gap-2 mt-3 flex items-center gap-1.5 text-[0.9rem] font-semibold tabular-nums max-[381px]:flex-wrap max-[381px]:justify-end max-[381px]:gap-y-0">
          {count > 1 && (
            <>
              <span
                className="hero-count max-phone:mr-1 mr-3.5 max-[381px]:hidden"
                aria-hidden
              >
                {pad(index + 1)}{" "}
                <i className="max-phone:hidden font-normal not-italic">/ {pad(count)}</i>
              </span>
              <div className="max-phone:gap-[3px] mr-auto flex max-w-[460px] flex-1 gap-2 max-[381px]:flex-[1_0_158px] max-[351px]:max-w-none max-[351px]:basis-full">
                {slides.map((slide, i) => (
                  <button
                    key={slide.src}
                    className={`${quietLink} group/page grid min-h-11 min-w-6 flex-1 items-center justify-items-stretch`}
                    aria-label={`Show slide ${i + 1}: ${slide.story?.title ?? slide.caption}`}
                    aria-current={i === index}
                    onClick={() => show(i)}
                  >
                    <span className="bg-surface/50 group-hover/page:bg-surface block h-0.5 overflow-hidden transition-[background-color] duration-200 ease-[ease]">
                      {i === index && (
                        <span
                          key={index}
                          className="hero-progress bg-institute-primary data-[timed=true]:animate-hero-progress! block h-full origin-left [--progress-state:paused] data-[running=true]:[--progress-state:running]"
                          data-timed={playing && loaded.has(index)}
                          data-running={running}
                          onAnimationEnd={() => setTarget(following)}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <button
                className={control}
                aria-label="Previous slide"
                onClick={() => step(-1)}
              >
                <ArrowLeft size={19} />
              </button>
              <button
                className={control}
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
              <button className={control} aria-label="Next slide" onClick={() => step(1)}>
                <ArrowRight size={19} />
              </button>
            </>
          )}
          <a
            className={`${quietLink} group/scroll max-phone:hidden ml-5 flex min-h-11 items-center gap-2`}
            href="#updates"
          >
            Scroll{" "}
            <ArrowDown
              size={16}
              className="ease-editorial transition-transform duration-[250ms] group-hover/scroll:translate-y-1"
            />
          </a>
        </div>
      </div>
      <p className="sr-only" role="status">
        {announcement}
      </p>
    </section>
  );
}
