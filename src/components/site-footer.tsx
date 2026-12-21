"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { HearthLogo } from "@/components/hearth-logo";
import { BRAND, DALLAS_LOCATIONS, LOCATIONS } from "@/lib/hearth-data";
import { useHostBrand } from "@/lib/use-host-brand";

interface SiteFooterProps {
  tone?: "dark" | "light";
}

export function SiteFooter({ tone = "dark" }: SiteFooterProps) {
  const hostBrand = useHostBrand();
  const isLight = tone === "light";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim().includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <div className={isLight ? "bg-canvas" : "bg-charcoal"}>
      <footer
        className={`pb-28 pt-16 sm:pt-20 ${
          isLight
            ? "border-t border-line bg-stone text-ink"
            : "bg-[#303030] text-white"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Top Brand + 3 Columns + Newsletter */}
          <div className="grid gap-12 pb-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <HearthLogo tone={isLight ? "dark" : "light"} />
              <p
                className={`mt-5 max-w-xs text-sm leading-relaxed ${
                  isLight ? "text-muted-ink" : "text-muted-inverse"
                }`}
              >
                {isLight
                  ? "Neighborhood coffee bars paired with quiet oak desks, acoustic call booths, and private meeting suites in Dallas & Austin."
                  : "Neighborhood coffee bars paired with quiet oak desks, acoustic call booths, and private meeting suites across Deep Ellum, Bishop Arts & Uptown, Dallas."}
              </p>
              <p
                className={`mt-4 font-mono text-[12px] tracking-[0.04em] ${
                  isLight ? "text-muted-ink" : "text-white/60"
                }`}
              >
                {BRAND.hours}
              </p>
              <p
                className={`mt-1.5 font-mono text-[12px] tabular-nums ${
                  isLight ? "text-charcoal" : "text-white/80"
                }`}
              >
                {BRAND.phone} · {BRAND.email}
              </p>
            </div>

            {/* 3 Clean Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5 lg:pl-4">
              {/* 01 — Spaces */}
              <div>
                <h3
                  className={`font-mono text-[12px] font-semibold uppercase tracking-[0.18em] ${
                    isLight ? "text-terracotta" : "text-muted-inverse"
                  }`}
                >
                  <span className="text-terracotta-light">01</span> — Spaces
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    { href: "/#passes", label: "Shared Table Seats" },
                    { href: "/#passes", label: "Full Day Pass" },
                    { href: "/#passes", label: "Solo Call Booths" },
                    { href: "/#rooms", label: "Meeting Rooms" },
                    { href: "/#menu", label: "Espresso & Bakery" },
                  ].map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={`transition-colors ${
                          isLight
                            ? "text-ink/85 hover:text-terracotta"
                            : "text-white/80 hover:text-terracotta-light"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 02 — Locations */}
              <div>
                <h3
                  className={`font-mono text-[12px] font-semibold uppercase tracking-[0.18em] ${
                    isLight ? "text-terracotta" : "text-muted-inverse"
                  }`}
                >
                  <span className="text-terracotta-light">02</span> — Locations
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {(isLight
                    ? LOCATIONS.map((loc) => ({
                        id: loc.id,
                        name: loc.name,
                        address: loc.address,
                      }))
                    : DALLAS_LOCATIONS.map((loc) => ({
                        id: loc.id,
                        name: loc.neighborhood,
                        address: loc.address,
                      }))
                  ).map((loc) => (
                    <li key={loc.id} className="leading-snug">
                      <p
                        className={`inline-flex items-center gap-1.5 font-medium ${
                          isLight ? "text-charcoal" : "text-white"
                        }`}
                      >
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-terracotta-light"
                          aria-hidden="true"
                        />
                        {loc.name}
                      </p>
                      <p
                        className={`mt-0.5 pl-5 text-xs ${
                          isLight ? "text-muted-ink" : "text-white/55"
                        }`}
                      >
                        {loc.address}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 03 — Demo Tiers */}
              <div className="col-span-2 sm:col-span-1">
                <h3
                  className={`font-mono text-[12px] font-semibold uppercase tracking-[0.18em] ${
                    isLight ? "text-terracotta" : "text-muted-inverse"
                  }`}
                >
                  <span className="text-terracotta-light">03</span> — Explore
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/basic"
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/85 hover:text-terracotta"
                          : "text-white/80 hover:text-terracotta-light"
                      }`}
                    >
                      Basic Brochure
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/85 hover:text-terracotta"
                          : "text-white/80 hover:text-terracotta-light"
                      }`}
                    >
                      Premium Flagship
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/funnel"
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/85 hover:text-terracotta"
                          : "text-white/80 hover:text-terracotta-light"
                      }`}
                    >
                      Qualifier + CRM
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#faq"
                      className={`transition-colors ${
                        isLight
                          ? "text-ink/85 hover:text-terracotta"
                          : "text-white/80 hover:text-terracotta-light"
                      }`}
                    >
                      Space &amp; Wi-Fi FAQ
                    </Link>
                  </li>
                  <li>
                    <a
                      href={hostBrand.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-semibold underline underline-offset-4 transition-colors ${
                        isLight
                          ? "text-charcoal hover:text-terracotta"
                          : "text-white hover:text-terracotta-light"
                      }`}
                    >
                      Book this build →
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Newsletter Demo Form */}
            <div className="lg:col-span-4 lg:pl-6">
              <h3
                className={`font-mono text-[12px] font-semibold uppercase tracking-[0.18em] ${
                  isLight ? "text-terracotta" : "text-muted-inverse"
                }`}
              >
                Roastery &amp; Desk Dispatch
              </h3>
              <p
                className={`mt-4 text-sm leading-relaxed ${
                  isLight ? "text-muted-ink" : "text-muted-inverse"
                }`}
              >
                Seasonal single-origin drops, quiet-hour events, and new private
                booth openings across Dallas &amp; Austin.
              </p>

              {subscribed ? (
                <div
                  className={`mt-4 flex items-center gap-2.5 rounded-[8px] border px-4 py-3 text-xs font-medium ${
                    isLight
                      ? "border-terracotta/30 bg-white text-charcoal"
                      : "border-terracotta/50 bg-charcoal-elevated text-white"
                  }`}
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-terracotta-light"
                    aria-hidden="true"
                  />
                  Added in demo mode — no real emails sent.
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-4 flex flex-col gap-2.5 sm:flex-row"
                >
                  <label htmlFor="hearth-footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="hearth-footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`min-w-0 flex-1 rounded-[8px] border px-4 py-2.5 text-sm outline-none transition-colors ${
                      isLight
                        ? "border-line bg-white text-ink placeholder:text-muted-ink/60 focus:border-terracotta"
                        : "border-white/15 bg-charcoal-elevated text-white placeholder:text-muted-inverse/60 focus:border-terracotta-light"
                    }`}
                  />
                  <button
                    type="submit"
                    className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-[8px] px-5 py-2.5 text-sm font-semibold transition-colors ${
                      isLight
                        ? "bg-terracotta text-white hover:bg-terracotta-hover"
                        : "bg-terracotta text-white hover:bg-terracotta-hover"
                    }`}
                  >
                    Join
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}

              <p
                className={`mt-3 font-mono text-[12px] ${
                  isLight ? "text-muted-ink" : "text-white/45"
                }`}
              >
                {BRAND.wifiSpec} · {BRAND.locationsCount}
              </p>
            </div>
          </div>

          {/* Bottom Legal / Host-Aware Credit */}
          <div
            className={`flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
              isLight
                ? "border-line text-muted-ink"
                : "border-white/12 text-white/55"
            }`}
          >
            <p>
              © 2026 {BRAND.name} · Fictional coffee &amp; coworking concept
              demo with illustrative pricing
            </p>
            <p>
              Concept Demo by{" "}
              <a
                href={hostBrand.homeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`underline underline-offset-4 transition-colors ${
                  isLight
                    ? "text-charcoal hover:text-terracotta"
                    : "text-white/85 hover:text-terracotta-light"
                }`}
              >
                {hostBrand.label}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
