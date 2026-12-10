import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

        <div className="flex items-center gap-3">

          <Image
            src="/logo/logo.jpg"
            alt="Gurukul Academy Logo"
            width={60}
            height={60}
            className="rounded-full bg-white p-1"
          />

          <div>
            <h1 className="text-2xl font-bold">
              Gurukul Academy
            </h1>

            <p className="text-sm">
              An English Medium School
            </p>
          </div>

        </div>

        <ul className="hidden md:flex gap-8 font-medium">

  <li>
    <a
      href="#home"
      className="hover:text-yellow-300 transition"
    >
      Home
    </a>
  </li>

  <li>
    <a
      href="#about"
      className="hover:text-yellow-300 transition"
    >
      About
    </a>
  </li>

  <li>
    <a
      href="#admissions"
      className="hover:text-yellow-300 transition"
    >
      Admissions
    </a>
  </li>

  <li>
    <a
      href="#gallery"
      className="hover:text-yellow-300 transition"
    >
      Gallery
    </a>
  </li>

  <li>
    <a
      href="#contact"
      className="hover:text-yellow-300 transition"
    >
      Contact
    </a>
  </li>

</ul>
      </div>
    </nav>
  );
}