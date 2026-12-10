import Image from "next/image";

export default function Gallery() {
  const photos = [
    "/gallery/photo1.jpg",
    "/gallery/photo2.jpg",
    "/gallery/photo3.jpg",
    "/gallery/photo4.jpg",
    "/gallery/photo5.jpg",
    "/gallery/photo6.jpg",
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          School Gallery
        </h2>

        <p className="text-center text-gray-600 mt-3 mb-10">
          A glimpse of life at Gurukul Academy
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {photos.map((photo, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src={photo}
                alt={`Gallery ${index + 1}`}
                width={500}
                height={350}
                className="w-full h-72 object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}