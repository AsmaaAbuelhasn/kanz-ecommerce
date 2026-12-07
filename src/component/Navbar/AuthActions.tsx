
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

import {
  FiUser,
  FiChevronDown,
  FiPackage,
  FiHeart,
  FiMapPin,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

export default function AuthActions() {
  const { data: session, status } = useSession();

  const [open, setOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const user = session?.user;

async function handleLogout() {
  try {
    setOpen(false);

    await signOut({
      redirect: false,
      callbackUrl: "/",
    });

    router.replace("/");
    router.refresh();
  } catch (error) {
    console.error("Logout Error:", error);
  }
}

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (status === "loading") return null;

  // Before Login
  if (!user) {
    return (
      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href="/auth/login"
          className="text-sm font-medium text-kanz-charcoal hover:text-kanz-gold transition-colors duration-300"
        >
          Login
        </Link>

        <Link
          href="/auth/signup"
          className="rounded-full bg-kanz-charcoal px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-white hover:bg-kanz-gold transition-all duration-300"
        >
          Sign Up
        </Link>
      </div>
    );
  }

  // After Login
  return (
    <div className="relative flex items-center" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="User menu"
        className="flex items-center gap-2 rounded-full p-1.5 transition-all duration-300 hover:bg-kanz-cream"
      >
        <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-kanz-gold/30 bg-kanz-cream text-kanz-gold">
          <FiUser size={21} />
        </span>

        <span className="hidden sm:block max-w-24 truncate text-sm font-medium text-kanz-charcoal">
          {user.name || "User"}
        </span>

        <FiChevronDown
          className={`text-kanz-gray transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className="
            fixed sm:absolute
            left-1/2 sm:left-auto
            right-auto sm:right-0
            top-[75px] sm:top-full
            -translate-x-1/2 sm:translate-x-0
            sm:mt-3
            z-[9999]
            w-[calc(100vw-24px)]
            max-w-80
            overflow-hidden
            rounded-2xl
            border border-kanz-border
            bg-white
            shadow-2xl
            animate-in fade-in slide-in-from-top-2 duration-200
          "
        >
          {/* User Information */}
          <div className="flex items-center gap-3 border-b border-kanz-border/60 bg-kanz-ivory p-4 sm:p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-kanz-gold/30 bg-kanz-cream text-kanz-gold">
              <FiUser size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-kanz-charcoal">
                {user.name || "User"}
              </p>

              <p className="truncate text-xs sm:text-sm text-kanz-gray">
                {user.email}
              </p>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {[
              { href: "/profile", label: "My Profile", icon: FiUser },
              { href: "/orders", label: "My Orders", icon: FiPackage },
              { href: "/wishlist", label: "My Wishlist", icon: FiHeart },
              { href: "/addresses", label: "Addresses", icon: FiMapPin },
              { href: "/settings", label: "Settings", icon: FiSettings },
            ].map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 px-5 py-3 text-sm text-kanz-charcoal/80 transition-all duration-200 hover:bg-kanz-ivory hover:text-kanz-gold"
              >
                <Icon size={19} />
                {label}
              </Link>
            ))}
          </div>

          {/* Sign Out */}
          <div className="border-t border-kanz-border/60 py-2">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-4 px-5 py-3 text-sm text-kanz-gold transition-all duration-200 hover:bg-kanz-ivory hover:text-kanz-charcoal"
            >
              <FiLogOut size={19} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
