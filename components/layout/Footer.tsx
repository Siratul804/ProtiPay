import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { FOOTER_CONTENT } from "@/lib/constants/landing";

/**
 * Deep Cobalt footer with brand logo, navigation links, and contact placeholders.
 */
export function Footer() {
  return (
    <footer id="about" className="bg-[#172B4D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-xs">
              <BrandLogo size="footer" />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F6F8]/80">
              {FOOTER_CONTENT.tagline}
            </p>
            <div
              aria-hidden="true"
              className="mt-5 h-1 w-12 rounded-full bg-[#FF956B]"
            />
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7898C7]">
              {FOOTER_CONTENT.navigationHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_CONTENT.navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#F5F6F8]/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7898C7]">
              {FOOTER_CONTENT.supportHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_CONTENT.supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#F5F6F8]/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7898C7]">
              {FOOTER_CONTENT.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F6F8]/85">
              <li className="flex items-center gap-2.5">
                <Mail
                  strokeWidth={1.75}
                  className="size-4 shrink-0 text-[#7898C7]"
                  aria-hidden="true"
                />
                <span>{FOOTER_CONTENT.contactDetails[0].value}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  strokeWidth={1.75}
                  className="size-4 shrink-0 text-[#7898C7]"
                  aria-hidden="true"
                />
                <span>{FOOTER_CONTENT.contactDetails[1].value}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin
                  strokeWidth={1.75}
                  className="size-4 shrink-0 text-[#7898C7]"
                  aria-hidden="true"
                />
                <span>{FOOTER_CONTENT.contactDetails[2].value}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#7898C7] sm:flex-row sm:items-center">
          <p>{FOOTER_CONTENT.copyright}</p>
          <p>{FOOTER_CONTENT.note}</p>
        </div>
      </div>
    </footer>
  );
}
