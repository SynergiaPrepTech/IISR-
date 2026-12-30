"use client";
import { Suspense, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { home, links } from "@/config/site.config";
import { navigation } from "@/config/navigation.config";
import { AccountLink } from "@/features/auth/components/AccountLink";
import { Action } from "@/components/shared/CallToAction";
import {
  actionStyles,
  backdrop,
  button,
  link,
  quietLink,
  underline,
} from "@/components/shared/styles";

const item = `${quietLink} group/item relative flex min-w-0 items-center gap-[5px]`;
const subLink = `${link} block py-[11px] font-[550] hover:decoration-institute-primary hover:decoration-2`;
const bar = {
  nav: "flex gap-[clamp(0.95rem,1.75vw,1.9rem)] text-[0.98rem] font-semibold whitespace-nowrap",
  item: `${item} ${underline} min-h-12 after:bottom-1.5 after:bg-text-primary aria-expanded:after:scale-x-100 aria-[current]:after:scale-x-100`,
  toggle: "",
  group: "relative",
  panel:
    "invisible absolute top-full -translate-y-1.5 pt-[calc((var(--masthead)-48px)/2)] opacity-0 [transition:opacity_0.2s,translate_0.25s_var(--ease-editorial),visibility_0.2s] not-inert:visible not-inert:translate-y-0 not-inert:opacity-100",
  narrow: "-left-5",
  wide: "left-1/2 -translate-x-1/2",
  list: "border-t-2 border-institute-primary bg-surface pt-2.5 pb-3.5 shadow-[0_18px_28px_rgb(from_var(--color-text-primary)_r_g_b/14%)]",
  narrowList: "min-w-[236px] px-5",
  wideList: "grid min-w-[520px] grid-cols-[1fr_1fr] gap-x-9 px-[26px]",
  entry: "border-b border-rule last:border-transparent",
  wideEntry: "[&:nth-last-child(-n+2):nth-child(odd)]:border-transparent",
};
const drawerMenu: typeof bar = {
  nav: "",
  item: `${item} min-h-[52px] w-full font-semibold aria-expanded:font-[750] aria-[current]:font-[750]`,
  toggle: "justify-between",
  group: "relative border-b border-rule",
  panel:
    "invisible grid grid-rows-[0fr] [transition:grid-template-rows_0.3s_var(--ease-editorial),visibility_0.3s] not-inert:visible not-inert:grid-rows-[1fr]",
  narrow: "",
  wide: "",
  list: "overflow-hidden pl-4",
  narrowList: "",
  wideList: "",
  entry: "last:pb-3",
  wideEntry: "",
};

type NavProps = { close?: () => void };
/** On pages with an address known only on request, the current page is marked afterwards. */
function MainNav(props: NavProps) {
  return (
    <Suspense fallback={<NavItems {...props} pathname={null} />}>
      <CurrentNav {...props} />
    </Suspense>
  );
}
function CurrentNav(props: NavProps) {
  return <NavItems {...props} pathname={usePathname()} />;
}
function NavItems({ close, pathname }: NavProps & { pathname: string | null }) {
  const [open, set] = useState("");
  const styles = close ? drawerMenu : bar;
  const mouse = useRef(false);
  const nav = useRef<HTMLElement>(null);
  return (
    <nav
      aria-label="Main"
      className={styles.nav}
      ref={nav}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set("");
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          nav.current?.querySelector<HTMLButtonElement>("[aria-expanded=true]")?.focus();
          set("");
        }
      }}
    >
      {navigation.map(([label, target]) =>
        typeof target === "string" ? (
          <a
            key={label}
            href={target}
            className={close ? `${styles.item} border-rule border-b` : styles.item}
            aria-current={
              target === pathname || (target === home && pathname === "/")
                ? "page"
                : undefined
            }
            onClick={() => {
              set("");
              close?.();
            }}
          >
            {label}
          </a>
        ) : (
          <div
            key={label}
            className={styles.group}
            onPointerEnter={(e) => {
              if (!close && e.pointerType === "mouse") set(label);
            }}
            onPointerLeave={(e) => {
              if (
                !close &&
                e.pointerType === "mouse" &&
                !e.currentTarget.querySelector("a:focus")
              ) {
                set((current) => (current === label ? "" : current));
              }
            }}
          >
            <button
              className={`${styles.item} ${styles.toggle}`}
              aria-expanded={open === label}
              onMouseDown={(e) => e.currentTarget.focus()}
              onPointerDown={(e) => {
                mouse.current = e.pointerType === "mouse";
              }}
              onClick={(e) => {
                if (close || !mouse.current || e.detail === 0) {
                  set(open === label ? "" : label);
                }
              }}
            >
              {label}
              <ChevronDown
                size={14}
                className="transition-transform duration-220 ease-[ease] group-aria-expanded/item:rotate-180"
              />
            </button>
            <div
              className={`${styles.panel} ${target.length > 6 ? styles.wide : styles.narrow}`}
              inert={open !== label}
            >
              <ul
                className={`${styles.list} ${target.length > 6 ? styles.wideList : styles.narrowList}`}
              >
                {target.map(([name, href]) => (
                  <li
                    key={name}
                    className={`${styles.entry} ${target.length > 6 ? styles.wideEntry : ""}`}
                  >
                    <a
                      href={href}
                      className={subLink}
                      onClick={() => {
                        set("");
                        close?.();
                      }}
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ),
      )}
    </nav>
  );
}
export function Navbar() {
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();
  return (
    <>
      <div className="max-wide:hidden">
        <MainNav />
      </div>
      <button
        className={`${button} wide:hidden grid`}
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => drawer.current?.showModal()}
      >
        <Menu />
      </button>
      <dialog
        ref={drawer}
        className={`${backdrop} border-institute-primary bg-surface my-0 mr-0 ml-auto h-dvh max-h-none w-[min(90vw,400px)] max-w-none translate-x-full overscroll-contain border-t-4 text-inherit [transition:translate_0.32s_var(--ease-editorial),display_0.32s_allow-discrete,overlay_0.32s_allow-discrete] open:translate-x-0 starting:open:translate-x-full`}
        aria-label="Navigation menu"
        onClick={(e) => {
          if (e.target === drawer.current) close();
        }}
      >
        <div className="min-h-full px-6 pt-3.5 pb-[max(28px,env(safe-area-inset-bottom))]">
          <button
            className={`${button} ml-auto grid`}
            aria-label="Close menu"
            onClick={close}
          >
            <X />
          </button>
          <MainNav close={close} />
          <Action variant="solid" className="mt-6" href={links.guide}>
            Author Guidelines
          </Action>
          <AccountLink className={`${actionStyles.outline} mt-3`} />
        </div>
      </dialog>
    </>
  );
}
