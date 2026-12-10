import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-gray-100 py-20">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">

        <div>
          <Image
            src="/images/Building.JPG"
            alt="School Building"
            width={700}
            height={500}
            className="rounded-xl shadow-xl"
          />
        </div>

        <div>

          <h2 className="text-4xl font-bold text-blue-700">
            About Gurukul Academy
          </h2>

          <p className="mt-6 text-gray-700 text-lg leading-8">

            Gurukul Academy is committed to providing quality education
            with experienced teachers, modern teaching methods and
            a safe learning environment for every child.

          </p>

          <ul className="mt-8 space-y-4 text-lg">

            <li>✅ English Medium School</li>

            <li>✅ Play Group to Class V</li>

            <li>✅ Experienced Teachers</li>

            <li>✅ Safe Campus</li>

            <li>✅ Smart Learning</li>

          </ul>

        </div>

      </div>

    </section>
  );
}