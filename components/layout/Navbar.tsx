"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_ACTIONS, NAV_LINKS } from "@/lib/constants/landing";
import { cn } from "@/lib/utils";

/**
 * Sticky top navigation bar with prominent logo, centered links, and right-aligned action buttons.
 */
export function Navbar() {
  const [activeHref, setActiveHref] = useState<string>("#home");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E9F2] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[84px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <BrandLogo size="navbar" priority />

        {/* Centered Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={cn(
                  "relative rounded-sm py-1 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#345C9C] focus-visible:ring-offset-4",
                  isActive
                    ? "font-semibold text-[#172B4D]"
                    : "text-[#42526E] hover:text-[#345C9C]"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#345C9C]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Desktop Action Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button
            asChild
            variant="outline"
            className="h-10 rounded-lg border-[#345C9C]/45 px-5 text-sm font-semibold text-[#345C9C] hover:border-[#345C9C] hover:bg-[#F5F6F8] hover:text-[#172B4D]"
          >
            <Link href={NAV_ACTIONS.login.href}>{NAV_ACTIONS.login.label}</Link>
          </Button>
          <Button
            asChild
            className="h-10 rounded-lg bg-[#345C9C] px-5 text-sm font-semibold text-white shadow-xs hover:bg-[#28497E]"
          >
            <Link href={NAV_ACTIONS.getApp.href}>
              {NAV_ACTIONS.getApp.label}
            </Link>
          </Button>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        <div className="flex items-center lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="text-[#172B4D] hover:bg-[#F5F6F8]"
              >
                <Menu strokeWidth={1.75} className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col justify-between">
              <div>
                <SheetHeader className="border-b border-[#E5E9F2] pb-4">
                  <SheetTitle className="sr-only">ProtiPay Navigation</SheetTitle>
                  <BrandLogo size="footer" className="w-fit" />
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="mt-6 flex flex-col gap-1.5"
                >
                  {NAV_LINKS.map((item) => {
                    const isActive = activeHref === item.href;
                    return (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setActiveHref(item.href)}
                          className={cn(
                            "rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors",
                            isActive
                              ? "bg-[#F5F6F8] font-semibold text-[#345C9C]"
                              : "text-[#172B4D]/80 hover:bg-[#F5F6F8] hover:text-[#172B4D]"
                          )}
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#E5E9F2] pt-5">
                <SheetClose asChild>
                  <Button
                    asChild
                    variant="outline"
                    className="h-11 w-full rounded-lg border-[#345C9C]/45 font-semibold text-[#345C9C]"
                  >
                    <Link href={NAV_ACTIONS.login.href}>
                      {NAV_ACTIONS.login.label}
                    </Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button
                    asChild
                    className="h-11 w-full rounded-lg bg-[#345C9C] font-semibold text-white hover:bg-[#28497E]"
                  >
                    <Link href={NAV_ACTIONS.getApp.href}>
                      {NAV_ACTIONS.getApp.label}
                    </Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
