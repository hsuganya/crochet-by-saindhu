"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menuItems = [
  { href: "/", label: "Dashboard" },
  { href: "/students", label: "Students" },
  { href: "/attendance", label: "Attendance" },
  { href: "/invoices", label: "Invoices" },
];

const yarnImageUrl = "/images/yarn-background.jpg";

type AppShellProps = {
  children: React.ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-zinc-900">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-16 top-20 z-0 h-80 w-80 rounded-3xl bg-cover bg-center opacity-[0.16] blur-[0.5px]"
        style={{ backgroundImage: `url("${yarnImageUrl}")` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-8 right-8 z-0 h-72 w-72 rotate-6 rounded-3xl bg-cover bg-center opacity-[0.12] blur-[0.5px]"
        style={{ backgroundImage: `url("${yarnImageUrl}")` }}
      />
      <header className="fixed inset-x-0 top-0 z-30 h-16 border-b border-zinc-200/80 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-6">
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="mr-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 text-zinc-700 hover:bg-zinc-50 md:hidden"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
          >
            <span className="sr-only">Toggle navigation menu</span>
            {isMobileMenuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </button>
          <div>
            <p className="text-sm text-zinc-500">Crochet Class Manager</p>
            <p className="text-base font-semibold">Saindhavi Suresh</p>
          </div>
          <button
            type="button"
            className="rounded-lg border border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 md:px-4 md:text-sm"
          >
            Login / Profile
          </button>
        </div>
      </header>

      <aside
        className={`fixed bottom-0 left-0 top-16 z-20 w-64 border-r border-zinc-200/80 bg-white/94 p-4 backdrop-blur-sm transition-transform md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={
                  isActive
                    ? "block rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white"
                    : "block rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
          <p className="text-xs text-zinc-500">Logged in as</p>
          <p className="text-sm font-semibold text-zinc-900">Saindhavi Suresh</p>
          <p className="text-xs text-zinc-600">Crochet Instructor</p>
        </div>
      </aside>

      {isMobileMenuOpen ? (
        <button
          type="button"
          aria-label="Close menu overlay"
          className="fixed inset-0 z-10 bg-black/25 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      ) : null}

      <main className="relative z-10 pt-16 md:pl-64">
        <div className="mx-auto max-w-[1600px] p-4 md:p-6">{children}</div>
      </main>
    </div>
  );
}
