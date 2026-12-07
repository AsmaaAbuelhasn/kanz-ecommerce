
import Link from "next/link";
import {
  FiArrowRight,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMusic,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

const exploreLinks = [
  { name: "Shop All", href: "/shop" },
  { name: "Our Story", href: "/about" },
  { name: "Our Categories", href: "/categories" },
  { name: "Contact Us", href: "/contact" },
];

const categoryLinks = [
  { name: "Home & Living", href: "/categories" },
  { name: "Food & Drinks", href: "/categories" },
  { name: "Fashion", href: "/categories" },
  { name: "Music & Instruments", href: "/categories" },
];

const supportLinks = [
  { name: "Help Center", href: "/contact" },
  { name: "Shipping Information", href: "/shipping" },
  { name: "Returns & Exchanges", href: "/returns" },
  { name: "FAQs", href: "/faq" },
];

const socialLinks = [
  { icon: FiInstagram, href: "#", label: "Instagram" },
  { icon: FiFacebook, href: "#", label: "Facebook" },
  { icon: FiTwitter, href: "#", label: "Twitter" },
  { icon: FiMusic, href: "#", label: "TikTok" },
];

export default function Footer() {
  return (
    <footer className="relative mt-0 bg-kanz-charcoal text-kanz-ivory">

      {/* Top Wave */}
      {/* Top Wave */}
<div className="absolute bottom-[calc(100%-1px)] left-0 z-10 w-full overflow-hidden leading-[0]">
  <svg
    className="relative block h-[65px] w-full sm:h-[90px]"
    viewBox="0 0 1440 100"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0 55 C180 10 360 10 540 48 C720 88 900 95 1080 55 C1220 25 1340 20 1440 45 L1440 100 L0 100 Z"
      fill="#29231F"
    />
  </svg>
</div>

      {/* Decorative Background */}
     {/* <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-kanz-gold opacity-[0.06] blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-kanz-terracotta opacity-[0.05] blur-3xl" />
      </div>*/}

      <div className="relative mx-auto max-w-[1440px] px-5 pb-8 pt-12 sm:px-8 md:pt-16 lg:px-12">
        {/* Footer Content */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex flex-col">
              <span className="font-heading text-4xl font-semibold tracking-[7px] text-kanz-gold">
                KANZ
              </span>
              <span className="mt-1 text-[9px] tracking-[3px] text-kanz-gold">
                A WORLD OF TREASURES
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">
              A world of endless discoveries. Explore unique finds, everyday
              essentials, and treasures that make life more beautiful.
            </p>

            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-kanz-gold transition-all duration-300 hover:-translate-y-1 hover:border-kanz-gold hover:bg-kanz-gold hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-6 font-heading text-xl text-kanz-ivory">
              Explore
            </h3>

            <ul className="space-y-4">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-kanz-gold"
                  >
                    <FiArrowRight className="text-kanz-gold opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-6 font-heading text-xl text-kanz-ivory">
              Categories
            </h3>

            <ul className="space-y-4">
              {categoryLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-kanz-gold"
                  >
                    <FiArrowRight className="text-kanz-gold opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="mb-6 font-heading text-xl text-kanz-ivory">
              Customer Care
            </h3>

            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-kanz-gold"
                  >
                    <FiArrowRight className="text-kanz-gold opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-heading text-xl text-kanz-ivory">
              Get In Touch
            </h3>

            <p className="mb-6 text-sm leading-7 text-white/55">
              Have a question or need assistance? We'd love to hear from you.
            </p>

            <div className="space-y-5">
              <a
                href="mailto:info@kanz.com"
                className="flex items-center gap-3 text-sm text-white/65 transition-colors hover:text-kanz-gold"
              >
                <FiMail className="shrink-0 text-kanz-gold" />
                info@kanz.com
              </a>

              <a
                href="tel:+201000000000"
                className="flex items-center gap-3 text-sm text-white/65 transition-colors hover:text-kanz-gold"
              >
                <FiPhone className="shrink-0 text-kanz-gold" />
                +20 100 000 0000
              </a>

              <div className="flex items-center gap-3 text-sm text-white/65">
                <FiMapPin className="shrink-0 text-kanz-gold" />
                Egypt
              </div>
            </div>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2 rounded-full border border-kanz-gold px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-kanz-gold transition-all duration-300 hover:bg-kanz-gold hover:text-white"
            >
              Contact Us
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/40">
            © 2026 KANZ. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-white/40">
            <Link
              href="/privacy"
              className="transition-colors hover:text-kanz-gold"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-kanz-gold"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="font-heading text-sm italic text-kanz-gold">
            A World of Treasures.
          </p>
        </div>
      </div>
    </footer>
  );
}
