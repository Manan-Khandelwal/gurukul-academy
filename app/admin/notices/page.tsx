
"use client";

import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";

import { db, auth } from "@/lib/firebase";

type Notice = {
  id: string;
  title: string;
  date: string;
};

// Same admin credentials as Admissions panel
const ADMIN_ID = "admin";
const ADMIN_EMAIL = "admin5415@gmail.com";
const ADMIN_UID = "zTQr5r2tgsOFiLAvFEjHY5L0IkV2";

export default function NoticePage() {
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Check admin authentication
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    if (currentUser && currentUser.uid === ADMIN_UID) {
      setUser(currentUser);
    } else {
      setUser(null);

      if (currentUser) {
        signOut(auth).catch((error) => {
          console.error("Unauthorized logout:", error);
        });
      }
    }

    setCheckingAuth(false);
  });

  return () => unsubscribe();
}, []);

  // Fetch notices only after login
  useEffect(() => {
    if (!user) {
      setNotices([]);
      return;
    }

    const fetchNotices = async () => {
      try {
        setLoading(true);
        setError("");

        const snapshot = await getDocs(collection(db, "notices"));

        const data = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...(docSnap.data() as Omit<Notice, "id">),
        }));

        setNotices(data);
      } catch (err) {
        console.error("Notice fetch error:", err);
        setError("Notices load nahi ho pa rahe. Firebase permissions check karein.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, [user]);

  // Admin login
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoginLoading(true);
      setLoginError("");

      if (adminId.trim() !== ADMIN_ID) {
        setLoginError("Invalid Admin ID or Password.");
        return;
      }

      const credential = await signInWithEmailAndPassword(
  auth,
  ADMIN_EMAIL,
  password
);

if (credential.user.uid !== ADMIN_UID) {
  await signOut(auth);
  setLoginError("Unauthorized Admin Account.");
  return;
}

    } catch (err) {
      console.error("Login error:", err);
      setLoginError("Invalid Admin ID or Password.");
    } finally {
      setLoginLoading(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Logout error:", err);
      alert("Logout nahi ho paya.");
    }
  };

  // Save notice
  const saveNotice = async () => {
    if (!title.trim() || !date) {
      alert("Please fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "notices"), {
        title: title.trim(),
        date,
        createdAt: new Date(),
      });

      alert("Notice Saved Successfully");

      setTitle("");
      setDate("");

      const snapshot = await getDocs(collection(db, "notices"));

      const data = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<Notice, "id">),
      }));

      setNotices(data);
    } catch (err) {
      console.error("Save notice error:", err);
      alert("Notice save nahi hua. Firebase permissions check karein.");
    }
  };

  // Delete notice
  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this notice?")) return;

    try {
      await deleteDoc(doc(db, "notices", id));

      setNotices((previous) =>
        previous.filter((notice) => notice.id !== id)
      );
    } catch (err) {
      console.error("Delete notice error:", err);
      alert("Notice delete nahi hua. Firebase permissions check karein.");
    }
  };

  // Authentication loading
  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        Checking admin login...
      </div>
    );
  }

  // Login screen
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md"
        >
          <h1 className="text-3xl font-bold text-blue-700 text-center mb-2">
            Gurukul Academy
          </h1>

          <h2 className="text-xl font-semibold text-center mb-6">
            Admin Login
          </h2>

          {loginError && (
            <p className="text-red-600 text-sm mb-4">
              {loginError}
            </p>
          )}

          <label className="block mb-2 font-medium">
            Admin ID
          </label>

          <input
            type="text"
            required
            value={adminId}
            onChange={(e) => setAdminId(e.target.value)}
            placeholder="Enter Admin ID"
            className="w-full border rounded-lg p-3 mb-4"
          />

          <label className="block mb-2 font-medium">
            Password
          </label>

          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password"
            className="w-full border rounded-lg p-3 mb-6"
          />

          <button
            type="submit"
            disabled={loginLoading}
            className="w-full bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white p-3 rounded-lg font-semibold"
          >
            {loginLoading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    );
  }

  // Notice management dashboard
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      <div className="flex justify-between items-center flex-wrap gap-4 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-700">
          Notice Management
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-4 mb-8 flex-wrap">
        <a
          href="/admin"
          className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg"
        >
          Admissions
        </a>

        <a
          href="/admin/notices"
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
        >
          Notices
        </a>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-semibold mb-6">
          Add New Notice
        </h2>

        <input
          type="text"
          placeholder="Notice Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />

        <button
          onClick={saveNotice}
          className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg"
        >
          Save Notice
        </button>

        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">
            All Notices
          </h2>

          {loading ? (
            <p className="text-gray-500">Loading notices...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : notices.length === 0 ? (
            <p className="text-gray-500">No Notices Found</p>
          ) : (
            <div className="space-y-3">
              {notices.map((notice) => (
                <div
                  key={notice.id}
                  className="flex justify-between items-center flex-wrap gap-3 bg-gray-50 border rounded-lg p-4"
                >
                  <div>
                    <p className="font-semibold">{notice.title}</p>
                    <p className="text-sm text-gray-500">
                      {notice.date}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDelete(notice.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
