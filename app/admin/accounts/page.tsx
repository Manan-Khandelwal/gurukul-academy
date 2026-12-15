
"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import Link from "next/link";

export default function AccountsPage() {
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);

  const [role, setRole] = useState("parent");
  const [name, setName] = useState("");
  const [loginId, setLoginId] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    console.log("Current Login UID:", user?.uid);

    if (user) {
      setAuthorized(true);
    } else {
      setAuthorized(false);
    }

    setChecking(false);
  });

  return () => unsubscribe();
}, []);

  async function createAccount(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError(false);

    try {
      const user = auth.currentUser;

      if (!user) {
        throw new Error("Please login as Admin first.");
      }

      const token = await user.getIdToken();

      const response = await fetch("/api/admin/create-account" , {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          role,
          name,
          loginId,
          password,
          mobile,
        }),
      });

      const responseText = await response.text();

let result;

try {
  result = responseText ? JSON.parse(responseText) : {};
} catch {
  throw new Error(
    `Server returned an invalid response. Status: ${response.status}. Response: ${responseText.slice(0, 300) || "Empty response"}`
  );
}

if (!response.ok) {
  throw new Error(result.error || "Account creation failed.");
}
      setMessage(result.message);
      setName("");
      setLoginId("");
      setMobile("");
      setPassword("");
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  if (checking) {
    return <div className="p-10 text-center">Checking Admin Login...</div>;
  }

  if (!authorized) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold">Admin Login Required</h2>
        <Link href="/admin" className="bg-red-800 text-white px-6 py-3 rounded-lg">
          Go to Admin Login
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-5 md:p-10">
      <div className="max-w-2xl mx-auto">
        <Link href="/admin" className="text-red-800 font-semibold">
          ← Back to Admin Dashboard
        </Link>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mt-5">
          <h1 className="text-2xl font-bold text-red-900">
            Manage Accounts
          </h1>
          <p className="text-gray-600 mt-2 mb-6">
            Create Parent and Teacher login accounts.
          </p>

          <form onSubmit={createAccount} className="space-y-5">
            <div>
              <label className="block font-semibold mb-2">Account Type</label>
              <select
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  setLoginId("");
                  setMobile("");
                }}
                className="w-full border rounded-lg p-3"
              >
                <option value="parent">Parent Account</option>
                <option value="teacher">Teacher Account</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-2">Full Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                {role === "parent" ? "Parent Mobile Number (Login ID)" : "Teacher ID (Login ID)"}
              </label>
              <input
                required
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder={role === "parent" ? "10-digit mobile number" : "Example: TCH001"}
                className="w-full border rounded-lg p-3"
              />
            </div>

            {role === "teacher" && (
              <div>
                <label className="block font-semibold mb-2">Mobile Number (Optional)</label>
                <input
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Teacher mobile number"
                  className="w-full border rounded-lg p-3"
                />
              </div>
            )}

            <div>
              <label className="block font-semibold mb-2">Password</label>
              <input
                required
                type="password"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full border rounded-lg p-3"
              />
            </div>

            {message && (
              <div className={`p-3 rounded-lg ${error ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-900 hover:bg-red-800 text-white font-bold py-3 rounded-lg disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
