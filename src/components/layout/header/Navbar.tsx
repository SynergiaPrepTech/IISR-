"use client";
import { useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { links } from "@/config/site.config";
import { navigation } from "@/config/navigation.config";
import { Action } from "@/components/shared/CallToAction";

function NavItems({ close }: { close?: () => void }) {
  const [open, set] = useState("");
  const nav = useRef<HTMLElement>(null);
  return (
    <nav
      aria-label="Main"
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
            aria-current={label === "Home" ? "page" : undefined}
            onClick={() => {
              set("");
              close?.();
            }}
          >
            {label}
          </a>
        ) : (
          <div key={label} className="dropdown">
            <button
              aria-expanded={open === label}
              onMouseDown={(e) => e.currentTarget.focus()}
              onClick={() => set(open === label ? "" : label)}
            >
              {label}
              <ChevronDown size={14} />
            </button>
            {open === label && (
              <div className="panel">
                {target.map(([name, href]) => (
                  <a
                    key={name}
                    href={href}
                    onClick={() => {
                      set("");
                      close?.();
                    }}
                  >
                    {name}
                  </a>
                ))}
              </div>
            )}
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
      <div className="desktop">
        <NavItems />
      </div>
      <button
        className="hamburger"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => drawer.current?.showModal()}
      >
        <Menu />
      </button>
      <dialog
        ref={drawer}
        className="drawer"
        aria-label="Navigation menu"
        onClick={(e) => {
          if (e.target === drawer.current) close();
        }}
      >
        <div>
          <button aria-label="Close menu" onClick={close}>
            <X />
          </button>
          <NavItems close={close} />
          <Action variant="solid" href={links.guide}>
            Author Guidelines
          </Action>
        </div>
      </dialog>
    </>
  );
}
