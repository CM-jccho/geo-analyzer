"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#features", label: "기능" },
  { href: "#levels", label: "성숙도" },
  { href: "#pricing", label: "가격" },
  { href: "#contact", label: "문의" },
  { href: "/security", label: "보안 스캔", highlight: true },
  { href: "/login", label: "로그인" },
];

// 분기점은 rem 기준(40rem = 기본 글자 크기에서 640px).
// 브라우저 글자 크기를 키우면 분기점도 함께 커져, 넓은 화면에서도 메뉴가 눌리지 않는다.
export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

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

  return (
    <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="relative mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <span className="whitespace-nowrap font-bold tracking-tight">GEO Analyzer</span>
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
          className="-my-2.5 -mr-2.5 flex h-11 w-11 items-center justify-center rounded-lg text-slate-600 hover:text-slate-900 [@media(min-width:40rem)]:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
        <div
          id="site-menu"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] flex-col overflow-y-auto border-b border-slate-200 bg-white px-5 py-2 text-sm text-slate-600 shadow-sm [@media(min-width:40rem)]:static [@media(min-width:40rem)]:flex [@media(min-width:40rem)]:max-h-none [@media(min-width:40rem)]:flex-row [@media(min-width:40rem)]:gap-5 [@media(min-width:40rem)]:overflow-visible [@media(min-width:40rem)]:border-0 [@media(min-width:40rem)]:bg-transparent [@media(min-width:40rem)]:p-0 [@media(min-width:40rem)]:shadow-none`}
        >
          {LINKS.map(({ href, label, highlight }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`whitespace-nowrap py-3 [@media(min-width:40rem)]:py-0 ${highlight ? "font-medium text-emerald-600 hover:text-emerald-700" : "hover:text-slate-900"}`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
