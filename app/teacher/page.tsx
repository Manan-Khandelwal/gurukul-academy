
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function TeacherLogin() {
  const router = useRouter();

  const [teacherId, setTeacherId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!/^[a-zA-Z0-9_-]{3,30}$/.test(teacherId)) {
      setError("Please enter a valid Teacher ID.");
      return;
    }

    setLoading(true);

    try {
      const email = `teacher_${teacherId.toLowerCase()}@gurukul-login.com`;

      await signInWithEmailAndPassword(auth, email, password);

      router.push("/teacher/dashboard");
    } catch {
      setError("Invalid Teacher ID or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">👩‍🏫</div>

          <h1 className="text-3xl font-bold text-red-900">
            Teacher Login
          </h1>

          <p className="text-gray-500 mt-2">
            Gurukul Academy
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Teacher ID
            </label>

            <input
              type="text"
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
              placeholder="Enter your Teacher ID"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-red-900"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-red-900"
              required
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-900 text-white py-3 rounded-lg font-bold hover:bg-red-800 disabled:opacity-60"
          >
            {loading ? "Please wait..." : "Login"}
          </button>

        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          For login assistance, please contact the school office.
        </p>

      </div>
    </main>
  );
}
