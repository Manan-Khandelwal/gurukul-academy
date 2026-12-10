export default function Features() {
  const features = [
    {
      title: "Smart Classes",
      icon: "📚",
      desc: "Interactive learning with modern teaching methods.",
    },
    {
      title: "Computer Lab",
      icon: "💻",
      desc: "Basic computer education for students.",
    },
    {
      title: "Sports",
      icon: "⚽",
      desc: "Indoor & outdoor sports activities.",
    },
    {
      title: "Library",
      icon: "📖",
      desc: "Books to improve reading habits.",
    },
    {
      title: "Safe Campus",
      icon: "🛡️",
      desc: "Safe and secure environment for children.",
    },
    {
      title: "Qualified Teachers",
      icon: "👩‍🏫",
      desc: "Experienced and dedicated teaching staff.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Why Choose Gurukul Academy?
        </h2>

        <p className="text-center text-gray-600 mt-3 mb-10">
          Providing quality education with modern facilities.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-blue-50 rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
            >
              <div className="text-5xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-blue-700">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}