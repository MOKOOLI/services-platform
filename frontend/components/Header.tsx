"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Close, Menu } from "@/components/Icons";
import Mark from "@/components/Mark";
import ThemeToggle from "@/components/ThemeToggle";
import { NAV } from "@/lib/nav";

const MENUS = [
  { label: "خدمات و سفارش", items: [
    { href: "/services", title: "همهٔ خدمات", desc: "مشاهده و جست‌وجوی خدمات آکادمیک و فنی" },
    { href: "/how-it-works", title: "مراحل همکاری", desc: "از ثبت درخواست تا تحویل نهایی" },
    { href: "/track", title: "پیگیری سفارش", desc: "مشاهدهٔ وضعیت سفارش با کد پیگیری" },
  ]},
  { label: "ابزارها و منابع", items: [
    { href: "/tools/test-selector", title: "انتخاب آزمون آماری", desc: "پیدا کردن آزمون متناسب با داده‌ها" },
    { href: "/guides", title: "راهنماهای کاربردی", desc: "نکته‌ها و راهنمای آماده‌سازی پروژه" },
    { href: "/samples", title: "نمونه خروجی‌ها", desc: "آشنایی با قالب گزارش‌ها" },
  ]},
  { label: "آشنایی با ما", items: [
    { href: "/about", title: "دربارهٔ افرا", desc: "آشنایی با مجموعه و رویکرد کاری" },
    { href: "/faq", title: "سوالات متداول", desc: "پاسخ پرسش‌های پرتکرار" },
    { href: "/contact", title: "ارتباط با ما", desc: "طرح سؤال یا ثبت درخواست اختصاصی" },
  ]},
];

export default function Header({ name }: { name: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => path === href || path.startsWith(href + "/");
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
      <div className="wrap header-bar">
        <Link href="/" className="brand" aria-label={name + " - صفحهٔ اصلی"}><Mark /><span>{name}</span></Link>
        <nav className="nav-desktop" aria-label="منوی اصلی">
          {MENUS.map((menu) => (
            <details className="nav-menu" key={menu.label}>
              <summary>{menu.label}<span className="nav-chevron" aria-hidden="true">⌄</span></summary>
              <div className="mega-panel">
                {menu.items.map((item) => (
                  <Link key={item.href} href={item.href} className={active(item.href) ? "mega-link active" : "mega-link"}>
                    <span className="mega-link-title">{item.title}</span>
                    <span className="mega-link-desc">{item.desc}</span>
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </nav>
        <div className="header-actions">
          <Link href="/track" className="nav-pill">پیگیری سفارش</Link>
          <ThemeToggle />
          <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "بستن منو" : "باز کردن منو"} onClick={() => setOpen(!open)}>
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="nav-mobile" aria-label="منوی موبایل">
          <Link href="/track" className="mobile-cta">پیگیری سفارش</Link>
          {MENUS.map((menu) => (
            <div className="mobile-nav-group" key={menu.label}>
              <strong>{menu.label}</strong>
              {menu.items.map((item) => <Link key={item.href} href={item.href} className={active(item.href) ? "active" : ""}>{item.title}</Link>)}
            </div>
          ))}
          {NAV.length === 0 ? null : null}
        </nav>
      )}
    </header>
  );
}
