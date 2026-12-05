"use client";

import React from "react";
import WebAppHeader from "@/components/WebAppHeader";
import WebAppFooter from "@/components/WebAppFooter";

export default function AppShell({
  children,
  title,
  subtitle,
  breadcrumb,
}: {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumb?: string;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8f3ec] text-plum-deep">
      <WebAppHeader />

      {/* Editorial Page Header Band matching Image 2 */}
      {(title || subtitle) && (
        <section className="border-b border-[#e8dfd5] bg-gradient-to-br from-[#e3e9de] via-[#f1efe8] to-[#f8f3ec] px-4 py-10 sm:px-6">
          <div className="mx-auto max-w-7xl">
            {breadcrumb && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sage-deep">
                {breadcrumb}
              </p>
            )}
            {title && (
              <h1 className="mt-2 font-serif text-4xl text-plum-deep sm:text-5xl">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5e4a56]">
                {subtitle}
              </p>
            )}
          </div>
        </section>
      )}

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>

      <WebAppFooter />
    </div>
  );
}
