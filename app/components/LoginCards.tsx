
import Link from "next/link";

export default function LoginCards() {
  const loginOptions = [
    {
      title: "Parent Login",
      icon: "👨‍👩‍👧",
      href: "/parent",
    },
    {
      title: "Student Login",
      icon: "🎓",
      href: "/student",
    },
    {
      title: "Teacher Login",
      icon: "👩‍🏫",
      href: "/teacher",
    },
    {
      title: "Admin Login",
      icon: "🏫",
      href: "/admin",
    },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 md:px-10 pb-20">
      {loginOptions.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100"
        >
          <div className="text-5xl mb-4">{item.icon}</div>

          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            {item.title}
          </h3>

          <span className="inline-block mt-5 bg-red-900 text-white px-6 py-2 rounded-lg font-semibold">
            Login Now →
          </span>
        </Link>
      ))}
    </section>
  );
}
