export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Contact Us
        </h2>

        <p className="text-center text-gray-600 mt-3 mb-12">
          Get in touch with Gurukul Academy
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left */}

          <div className="bg-white p-8 rounded-xl shadow">

            <h3 className="text-2xl font-bold mb-6">
              School Information
            </h3>

            <p className="mb-4">
              📍 237, Shree Rani Nagar,
              <br />
              Paldi Meena,
              Agra Road,
              Jaipur
            </p>

            <p className="mb-4">
              📞 +91 7357845415
            </p>

            <p className="mb-4">
              📷 @gurukul_academy_237
            </p>

          </div>

          {/* Right */}

          <div className="bg-white p-8 rounded-xl shadow">

            <h3 className="text-2xl font-bold mb-6">
              Send Message
            </h3>

            <input
              placeholder="Your Name"
              className="w-full border p-3 rounded mb-4"
            />

            <input
              placeholder="Mobile Number"
              className="w-full border p-3 rounded mb-4"
            />

            <textarea
              placeholder="Message"
              rows={5}
              className="w-full border p-3 rounded mb-4"
            />

            <button className="bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-900">
              Send Message
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}