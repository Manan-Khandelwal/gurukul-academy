export default function Map() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700 mb-10">
          Find Us
        </h2>

        <div className="rounded-xl overflow-hidden shadow-lg">

          <iframe
            src="https://www.google.com/maps?q=237,+Shree+Rani+Nagar,+Paldi+Meena,+Agra+Road,+Jaipur&output=embed"
            width="100%"
            height="450"
            loading="lazy"
          ></iframe>

        </div>

      </div>
    </section>
  );
}