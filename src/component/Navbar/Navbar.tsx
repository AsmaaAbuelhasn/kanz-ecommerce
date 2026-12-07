
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthActions from "./AuthActions";
import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiMail,
  FiPhone,
  FiArrowRight,
} from "react-icons/fi";
import { useCartCount } from "@/Context/Cart";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Categories", path: "/categories" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
const { cartCount } = useCartCount();
  //CartLength()

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-kanz-charcoal text-kanz-gold">

        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-8 lg:px-12">

          {/* Contact */}
          <div className="flex items-center gap-4 text-[10px] sm:gap-6 sm:text-xs">

            <a
              href="mailto:info@kanz.com"
              className="flex items-center gap-2 transition hover:text-kanz-gold"
            >
              <FiMail className="text-kanz-gold" />
              <span>info@kanz.com</span>
            </a>

            <a
              href="tel:+201000000000"
              className="hidden items-center gap-2 transition hover:text-kanz-gold sm:flex"
            >
              <FiPhone className="text-kanz-gold" />
              +20 100 000 0000
            </a>

          </div>

          {/* Shipping */}
          <p className="text-right text-[8px] font-medium tracking-[1px] text-kanz-cream sm:text-[10px] sm:tracking-[2px]">
            FREE SHIPPING OVER $100
          </p>

        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 overflow-visible border-b border-kanz-border bg-kanz-ivory/95 shadow-[0_4px_20px_rgba(41,35,31,0.04)] backdrop-blur-md">

        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-[76px] sm:px-8 lg:h-[82px] lg:px-12">

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-kanz-cream text-lg text-kanz-charcoal transition-all hover:bg-kanz-gold hover:text-white sm:h-10 sm:w-10 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>

          {/* Logo */}
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="group flex min-w-0 flex-col items-center lg:mr-8"
          >
            <span className="font-heading text-[27px] font-semibold leading-none tracking-[5px] text-kanz-charcoal transition-colors group-hover:text-kanz-gold-hover sm:text-[34px] sm:tracking-[7px] lg:text-[38px]">
              KANZ
            </span>

            <span className="mt-1 whitespace-nowrap text-[6px] font-medium tracking-[2px] text-kanz-gold-hover sm:text-[8px] sm:tracking-[3px]">
              A WORLD OF TREASURES
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-10">

            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`group relative py-3 text-[12px] font-medium uppercase tracking-[1.5px] transition-colors xl:text-[13px] ${
                  isActive(link.path)
                    ? "text-kanz-gold-hover"
                    : "text-kanz-charcoal hover:text-kanz-gold-hover"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-kanz-gold transition-all duration-300 ${
                    isActive(link.path)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}

          </nav>

          {/* Navbar Actions */}
          <div className="flex shrink-0 items-center gap-3 text-base text-kanz-charcoal sm:gap-4 sm:text-lg">

            {/* Search */}
            <button
              type="button"
              aria-label="Search"
              className="hidden transition hover:-translate-y-1 hover:text-kanz-gold-hover sm:flex"
            >
              <FiSearch />
            </button>

            {/* Wishlist */}
            <button
              type="button"
              aria-label="Wishlist"
              className="hidden transition hover:-translate-y-1 hover:text-kanz-gold-hover xl:flex"
            >
              <FiHeart />
            </button>

            {/* Shopping Bag */}
            <Link
              type="button"
              aria-label="Shopping bag"
              className="transition hover:-translate-y-1 hover:text-kanz-gold-hover relative"
              href="/cart"
            >
              <FiShoppingBag />
              <span 
              className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-kanz-gold text-[10px] font-semibold text-kanz-charcoal">
                {cartCount}
              </span>
            </Link>

            {/* Desktop Auth */}
            <div className="hidden lg:block">
              <AuthActions />
            </div>

          </div>

        </div>

        {/* Mobile Navigation */}
        <div
          className={`overflow-hidden border-t border-kanz-border bg-kanz-ivory transition-all duration-500 ease-in-out lg:hidden ${
            isMenuOpen
              ? "max-h-[650px] opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <nav className="mx-auto max-w-[1440px] px-5 py-3 sm:px-10">

            {/* Navigation Links */}
            <div className="divide-y divide-kanz-border">

              {navLinks.map((link, index) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    transitionDelay: `${index * 40}ms`,
                  }}
                  className={`group flex items-center justify-between py-4 text-[11px] font-medium uppercase tracking-[2px] transition-all duration-300 ${
                    isActive(link.path)
                      ? "text-kanz-gold-hover"
                      : "text-kanz-charcoal hover:pl-2 hover:text-kanz-gold-hover"
                  }`}
                >
                  {link.name}

                  <FiArrowRight
                    className={`transition-transform duration-300 group-hover:translate-x-1 ${
                      isActive(link.path)
                        ? "text-kanz-gold"
                        : "text-kanz-gray"
                    }`}
                  />
                </Link>
              ))}

            </div>

            {/* Mobile Auth Actions */}
            <div className="flex justify-center border-b border-kanz-border py-5">
              <AuthActions />
            </div>

            {/* Mobile Contact */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-5 text-[10px] text-kanz-gray sm:text-xs">

              <a
                href="mailto:info@kanz.com"
                className="flex items-center gap-2 transition hover:text-kanz-gold-hover"
              >
                <FiMail className="text-kanz-gold" />
                info@kanz.com
              </a>

              <a
                href="tel:+201000000000"
                className="flex items-center gap-2 transition hover:text-kanz-gold-hover"
              >
                <FiPhone className="text-kanz-gold" />
                +20 100 000 0000
              </a>

            </div>

          </nav>
        </div>

      </header>
    </>
  );
}
