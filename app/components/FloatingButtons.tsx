export default function FloatingButtons() {
  return (
    <>
      {/* WhatsApp */}

      <a
        href="https://wa.me/917357845415?text=Hello%20Gurukul%20Academy,%20I%20want%20admission%20information."
        target="_blank"
        className="fixed bottom-24 right-6 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition"
      >
        💬
      </a>

      {/* Call */}

      <a
        href="tel:+917357845415"
        className="fixed bottom-6 right-6 bg-blue-700 text-white w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition"
      >
        📞
      </a>
    </>
  );
}