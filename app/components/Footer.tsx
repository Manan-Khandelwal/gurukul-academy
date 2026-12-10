import {
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">

        {/* School */}

        <div>
          <h2 className="text-2xl font-bold">
            Gurukul Academy
          </h2>

          <p className="mt-4 text-gray-300">
            English Medium School
            <br />
            Play Group to Class V
          </p>
        </div>

        {/* Quick Links */}

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2">

            <li>Home</li>

            <li>About</li>

            <li>Admissions</li>

            <li>Gallery</li>

            <li>Contact</li>

          </ul>

        </div>

        {/* Contact */}

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>

          <div className="space-y-3">

            <p className="flex gap-2">
              <MapPin size={18} />
              237, Shree Rani Nagar,
              <br />
              Paldi Meena, Agra Road,
              <br />
              Jaipur
            </p>

            <p className="flex gap-2">
              <Phone size={18} />
              +91 7357845415
            </p>


          </div>

        </div>

        {/* Social */}

        <div>
            <h3 className="text-xl font-semibold mb-4">
            Follow Us
            </h3>

  <div className="space-y-2">

    <a
      href="https://instagram.com/gurukul_academy_237"
      target="_blank"
      className="hover:text-yellow-300"
    >
      📷 Instagram
    </a>

    <br />


  </div>
</div>


      </div>

      <div className="border-t border-blue-700 py-5 text-center text-sm">

        © 2026 Gurukul Academy | All Rights Reserved

      </div>

    </footer>
  );
}