export default function Stats() {
  const stats = [
    { number: "13+", title: "Years of Excellence" },
    { number: "100+", title: "Students" },
    { number: "15+", title: "Qualified Teachers" },
    { number: "100%", title: "Safe Campus" },
  ];

  return (
    <section className="bg-blue-700 text-white py-16">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Our Achievements
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="text-center bg-white/10 rounded-xl p-6"
            >
              <h3 className="text-5xl font-bold">
                {item.number}
              </h3>

              <p className="mt-3 text-lg">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}