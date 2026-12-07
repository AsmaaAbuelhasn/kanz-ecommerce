
"use client";

import { useState } from "react";
import {
  FiArrowUpRight,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiMessageCircle,
  FiHeart,
} from "react-icons/fi";

const contactInfo = [
  {
    icon: FiMail,
    title: "Email Us",
    value: "support@kanz.com",
    description: "Send us an email anytime",
    href: "mailto:support@kanz.com",
  },
  {
    icon: FiPhone,
    title: "Call Us",
    value: "+20 100 000 0000",
    description: "We're happy to hear from you",
    href: "tel:+201000000000",
  },
  {
    icon: FiMapPin,
    title: "Our Location",
    value: "Egypt",
    description: "A world of treasures, wherever you are",
    href: null,
  },
  {
    icon: FiClock,
    title: "Working Hours",
    value: "Sunday – Thursday",
    description: "9:00 AM – 5:00 PM",
    href: null,
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // UI only: connect this form to your contact API later.
    setSubmitted(true);
  }

  return (
    <main className="overflow-hidden bg-kanz-ivory">

      {/* Hero */}
      <section className="relative px-5 pb-16 pt-24 md:px-10 md:pb-24 md:pt-32">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-kanz-gold/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-kanz-gold/40 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-kanz-gold">
            <FiMessageCircle size={14} />
            We'd Love to Hear from You
          </span>

          <h1 className="font-heading text-5xl font-medium leading-tight text-kanz-charcoal md:text-7xl">
            Let's Start a
            <span className="block italic text-kanz-gold">
              Conversation.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-kanz-gray md:text-base">
            Have a question, need some help, or simply want to say hello?
            We're always happy to hear from you.
          </p>

          <div className="mt-8 flex items-center justify-center gap-3 text-sm text-kanz-gray">
            <a href="/" className="transition hover:text-kanz-gold">
              Home
            </a>
            <span className="text-kanz-gold">/</span>
            <span className="font-medium text-kanz-charcoal">
              Contact
            </span>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Contact Information */}
          <div className="relative overflow-hidden rounded-[2rem] bg-kanz-charcoal p-8 text-kanz-ivory md:p-10">
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full border border-kanz-gold/20" />

            <div className="relative">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-kanz-gold">
                Get in Touch
              </span>

              <h2 className="mt-5 font-heading text-4xl leading-tight md:text-5xl">
                We're Here
                <span className="block italic text-kanz-gold">
                  to Help.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/60">
                Your experience matters to us. Reach out through any of
                the channels below and we'll be glad to assist.
              </p>

              <div className="mt-12 space-y-8">
                {contactInfo.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-kanz-gold/15 text-kanz-gold">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-kanz-ivory">
                          {item.title}
                        </h3>

                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-1 block text-sm text-kanz-gold transition hover:text-white"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm text-kanz-gold">
                            {item.value}
                          </p>
                        )}

                        <p className="mt-1 text-xs text-white/45">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-12 border-t border-white/10 pt-7">
                <p className="font-heading text-2xl italic text-kanz-gold">
                  KANZ — A World of Treasures
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-[2rem] border border-kanz-border bg-white/70 p-7 md:p-10">
            <div className="mb-9">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-kanz-gold">
                Send a Message
              </span>

              <h2 className="mt-4 font-heading text-4xl text-kanz-charcoal md:text-5xl">
                Get in Touch
              </h2>

              <p className="mt-3 text-sm leading-7 text-kanz-gray">
                Fill out the form below and tell us how we can help.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl border border-kanz-gold/30 bg-kanz-cream p-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-kanz-gold text-white">
                  <FiSend size={26} />
                </div>

                <h3 className="mt-5 font-heading text-3xl text-kanz-charcoal">
                  Thank You!
                </h3>

                <p className="mt-3 text-sm leading-7 text-kanz-gray">
                  Your message has been validated successfully.
                  Please note that message delivery is not connected yet.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-6 rounded-full bg-kanz-charcoal px-7 py-3 text-sm text-white transition hover:bg-kanz-gold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-kanz-charcoal"
                    >
                      Your Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-kanz-border bg-kanz-ivory px-4 py-4 text-sm text-kanz-charcoal outline-none transition placeholder:text-kanz-gray/60 focus:border-kanz-gold"
                    />

                    {errors.name && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-kanz-charcoal"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-kanz-border bg-kanz-ivory px-4 py-4 text-sm text-kanz-charcoal outline-none transition placeholder:text-kanz-gray/60 focus:border-kanz-gold"
                    />

                    {errors.email && (
                      <p className="mt-2 text-xs text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-kanz-charcoal"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-kanz-border bg-kanz-ivory px-4 py-4 text-sm text-kanz-charcoal outline-none transition placeholder:text-kanz-gray/60 focus:border-kanz-gold"
                  />

                  {errors.subject && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-kanz-charcoal"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-xl border border-kanz-border bg-kanz-ivory px-4 py-4 text-sm text-kanz-charcoal outline-none transition placeholder:text-kanz-gray/60 focus:border-kanz-gold"
                  />

                  {errors.message && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-kanz-charcoal px-7 py-4 text-sm font-semibold text-white transition hover:bg-kanz-gold"
                >
                  Send Message
                  <FiArrowUpRight
                    size={18}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Message */}
      <section className="bg-kanz-cream px-5 py-20 text-center md:px-10">
        <div className="mx-auto max-w-3xl">
          <FiHeart className="mx-auto text-kanz-gold" size={28} />

          <h2 className="mt-5 font-heading text-3xl text-kanz-charcoal md:text-4xl">
            Every great connection starts with a hello.
          </h2>

          <p className="mt-4 text-sm leading-7 text-kanz-gray">
            Thank you for being part of the KANZ journey.
          </p>
        </div>
      </section>
    </main>
  );
}
