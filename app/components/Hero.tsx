import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative">

      <Image
        src="/images/Building.JPG"
        alt="School Building"
        width={1600}
        height={900}
        className="w-full h-[550px] object-cover"
      />

      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white">

        <h2 className="text-6xl font-bold">
          Gurukul Academy
        </h2>

        <p className="mt-5 text-2xl">
          Admissions Open 2026-27
        </p>

        <button className="mt-8 bg-yellow-400 text-black px-8 py-3 rounded-lg font-bold hover:bg-yellow-300">
          Apply Now
        </button>

      </div>

    </section>
  );
}