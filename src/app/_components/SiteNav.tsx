"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type NavItem =
  | { kind: "link"; label: string; href: string; highlight?: boolean }
  | { kind: "action"; label: string; onSelect: () => void }
  | { kind: "status"; label: string };

type Tone = "light" | "dark";

const TONES: Record<Tone, { nav: string; toggle: string; menu: string; item: string; highlight: string; status: string }> = {
  light: {
    nav: "sticky top-0 border-slate-200 bg-white/80 backdrop-blur",
    toggle: "text-slate-600 hover:text-slate-900",
    menu: "border-slate-200 bg-white [@media(min-width:40rem)]:gap-5",
    item: "text-slate-600 hover:text-slate-900",
    highlight: "font-medium text-emerald-600 hover:text-emerald-700",
    status: "border-slate-200 text-slate-600",
  },
  dark: {
    nav: "relative border-slate-800",
    toggle: "text-slate-400 hover:text-slate-100",
    menu: "border-slate-800 bg-slate-950 [@media(min-width:40rem)]:gap-4",
    item: "text-slate-400 hover:text-slate-100",
    highlight: "font-medium text-emerald-400 hover:text-emerald-300",
    status: "border-slate-700 text-slate-300",
  },
};

type Props = {
  brand: ReactNode;
  items: NavItem[];
  tone?: Tone;
  /** 메뉴 줄 아래에 펼치는 영역 (예: 플랜 키 입력) */
  children?: ReactNode;
};

// 분기점은 rem 기준(40rem = 기본 글자 크기에서 640px).
// 브라우저 글자 크기를 키우면 분기점도 함께 커져, 넓은 화면에서도 메뉴가 눌리지 않는다.
export default function SiteNav({ brand, items, tone = "light", children }: Props) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const t = TONES[tone];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const itemClass = "whitespace-nowrap py-3 text-left [@media(min-width:40rem)]:py-0";

  const renderItem = (item: NavItem) => {
    if (item.kind === "status") {
      return (
        <span key="status" className={`my-2 self-start whitespace-nowrap rounded-full border px-3 py-0.5 [@media(min-width:40rem)]:my-0 [@media(min-width:40rem)]:self-auto ${t.status}`}>
          {item.label}
        </span>
      );
    }
    if (item.kind === "action") {
      return (
        <button key={item.label} type="button" onClick={() => { if (open) buttonRef.current?.focus(); setOpen(false); item.onSelect(); }} className={`${itemClass} ${t.item}`}>
          {item.label}
        </button>
      );
    }
    return (
      <a key={item.href} href={item.href} onClick={() => setOpen(false)} className={`${itemClass} ${item.highlight ? t.highlight : t.item}`}>
        {item.label}
      </a>
    );
  };

  return (
    <nav className={`z-10 border-b ${t.nav}`}>
      <div className="relative mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <span className="whitespace-nowrap font-bold tracking-tight">{brand}</span>
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
          className={`-my-2.5 -mr-2.5 flex h-11 w-11 items-center justify-center rounded-lg [@media(min-width:40rem)]:hidden ${t.toggle}`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
        <div
          id="site-menu"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] flex-col overflow-y-auto border-b px-5 py-2 text-sm shadow-sm [@media(min-width:40rem)]:static [@media(min-width:40rem)]:flex [@media(min-width:40rem)]:max-h-none [@media(min-width:40rem)]:flex-row [@media(min-width:40rem)]:items-center [@media(min-width:40rem)]:overflow-visible [@media(min-width:40rem)]:border-0 [@media(min-width:40rem)]:bg-transparent [@media(min-width:40rem)]:p-0 [@media(min-width:40rem)]:shadow-none ${t.menu}`}
        >
          {items.map(renderItem)}
        </div>
      </div>
      {children}
    </nav>
  );
}
