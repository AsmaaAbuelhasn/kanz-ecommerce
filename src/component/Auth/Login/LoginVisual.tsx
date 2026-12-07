export default function LoginVisual() {
  return (
    <section className="hidden lg:flex relative items-center justify-center overflow-hidden bg-[#242321]">

      <img
        src="/Images/login-cover.jpg"
        alt="KANZ Lifestyle"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      <div className="relative z-10 text-center text-white px-10">
        <h1 className="font-heading text-7xl font-semibold">
          KANZ
        </h1>

        <p className="text-[#E5C995] tracking-[5px] mt-4">
          A WORLD OF TREASURES
        </p>

        <p className="mt-8 text-white/80 leading-8 max-w-md">
          Discover extraordinary treasures
          and make every moment special.
        </p>
      </div>

    </section>
  );
}