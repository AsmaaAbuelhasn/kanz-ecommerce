
import {
  FiRefreshCw,
  FiShield,
  FiTruck,
  FiHeadphones,
} from "react-icons/fi";

export default function WhyChooseKanz() {
  const services = [
    {
      icon: <FiTruck />,
      title: "Complimentary Shipping",
      description: "On selected orders and destinations.",
      color: "bg-kanz-sage text-kanz-sage-dark",
    },
    {
      icon: <FiShield />,
      title: "Secure Shopping",
      description: "A safe and trusted shopping experience.",
      color: "bg-kanz-blush text-kanz-terracotta",
    },
    {
      icon: <FiRefreshCw />,
      title: "Easy Returns",
      description: "Hassle-free returns for peace of mind.",
      color: "bg-kanz-butter text-kanz-brown",
    },
    {
      icon: <FiHeadphones />,
      title: "Dedicated Support",
      description: "We're here whenever you need us.",
      color: "bg-kanz-cream text-kanz-gold",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-kanz-ivory px-5 py-20 md:px-12 md:py-28">

      <div className="relative z-10 mx-auto max-w-[1440px]">

        {/* Heading */}
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-kanz-gold" />
            <p className="text-xs tracking-[4px] text-kanz-gold">
              THE KANZ PROMISE
            </p>
            <span className="h-px w-10 bg-kanz-gold" />
          </div>

          <h2 className="font-heading text-4xl text-kanz-charcoal md:text-5xl">
            A Better Way to Discover
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-kanz-gray">
            Every little detail matters. Enjoy a shopping experience
            designed around you.
          </p>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-tl-[55px] rounded-br-[55px] rounded-tr-2xl rounded-bl-2xl border border-kanz-border/70 bg-white p-8 text-center shadow-kanz transition-all duration-500 hover:-translate-y-2 hover:shadow-kanz-hover"
            >
              {/* Decorative circle */}
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-kanz-cream/60 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative z-10">
                <div
                  className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full text-2xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 ${service.color}`}
                >
                  {service.icon}
                </div>

                <span className="mb-3 block text-[10px] tracking-[3px] text-kanz-gold">
                  0{index + 1}
                </span>

                <h3 className="font-heading text-xl text-kanz-charcoal md:text-2xl">
                  {service.title}
                </h3>

                <p className="mx-auto mt-3 max-w-[220px] text-xs leading-7 text-kanz-gray">
                  {service.description}
                </p>

                <div className="mx-auto mt-6 h-px w-10 bg-kanz-gold/60 transition-all duration-500 group-hover:w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-kanz-blush/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-kanz-sage/30 blur-3xl" />

    </section>
  );
}
