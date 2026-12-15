
"use client";

import { useEffect, useState } from "react";
import {
  collection,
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
import * as XLSX from "xlsx";
import jsPDF from "jspdf";

type Admission = {
  id: string;
  studentName: string;
  fatherName: string;
  motherName: string;
  mobile: string;
  studentClass: string;
  address: string;
};

// Admin login details
const ADMIN_ID = "admin";
const ADMIN_EMAIL = "admin5415@gmail.com";
const ADMIN_UID = "zTQr5r2tgsOFiLAvFEjHY5L0IkV2";

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [search, setSearch] = useState("");
  const [selectedAdmission, setSelectedAdmission] =
    useState<Admission | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Check authentication
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    if (currentUser && currentUser.uid === ADMIN_UID) {
      setUser(currentUser);
    } else {
      setUser(null);

      if (currentUser) {
        await signOut(auth);
      }
    }

    setCheckingAuth(false);
  });

  return () => unsubscribe();
}, []);

  // Fetch admissions after login
  useEffect(() => {
    if (!user) {
      setAdmissions([]);
      setLoading(false);
      return;
    }

    const fetchAdmissions = async () => {
      try {
        setLoading(true);
        setError("");

        const querySnapshot = await getDocs(
          collection(db, "admissions")
        );

        const data = querySnapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...(docSnap.data() as Omit<Admission, "id">),
        }));

        setAdmissions(data);
      } catch (err) {
        console.error("Admission fetch error:", err);
        setError(
          "Admissions load nahi ho pa rahe. Firebase Rules aur Admin UID check karein."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAdmissions();
  }, [user]);

  // Admin login using Admin ID and password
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
      setSelectedAdmission(null);
      setPassword("");
    } catch (err) {
      console.error("Logout error:", err);
      alert("Logout nahi ho paya. Dobara try karein.");
    }
  };

  // Delete admission
  const handleDelete = async (id: string) => {
    const ok = window.confirm(
      "Are you sure you want to delete this admission?"
    );

    if (!ok) return;

    try {
      await deleteDoc(doc(db, "admissions", id));

      setAdmissions((previous) =>
        previous.filter((item) => item.id !== id)
      );

      if (selectedAdmission?.id === id) {
        setSelectedAdmission(null);
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Admission delete nahi hua. Firebase permissions check karein.");
    }
  };

  // PDF download
  const downloadPDF = (item: Admission) => {
    const pdf = new jsPDF();

    pdf.setFontSize(18);
    pdf.text("GURUKUL ACADEMY", 20, 20);

    pdf.setFontSize(14);
    pdf.text("Admission Enquiry Details", 20, 30);

    pdf.setFontSize(12);
    pdf.text(`Student Name: ${item.studentName || ""}`, 20, 50);
    pdf.text(`Father Name: ${item.fatherName || ""}`, 20, 60);
    pdf.text(`Mother Name: ${item.motherName || ""}`, 20, 70);
    pdf.text(`Mobile: ${item.mobile || ""}`, 20, 80);
    pdf.text(`Class: ${item.studentClass || ""}`, 20, 90);

    const addressLines = pdf.splitTextToSize(
      `Address: ${item.address || ""}`,
      170
    );

    pdf.text(addressLines, 20, 100);
    pdf.save(`${item.studentName || "Admission"}_Details.pdf`);
  };

  // Excel download
  const downloadExcel = () => {
    if (admissions.length === 0) {
      alert("No admission records available.");
      return;
    }

    const data = admissions.map((item) => ({
      "Student Name": item.studentName,
      "Father Name": item.fatherName,
      "Mother Name": item.motherName,
      Mobile: item.mobile,
      Class: item.studentClass,
      Address: item.address,
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Admissions"
    );

    XLSX.writeFile(
      workbook,
      "Gurukul_Academy_Admissions.xlsx"
    );
  };

  const filteredAdmissions = admissions.filter((item) =>
    item.studentName?.toLowerCase().includes(search.toLowerCase())
  );

  // Authentication loading
  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-lg">Checking admin login...</p>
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

  // Admin dashboard
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="flex justify-between items-center flex-wrap gap-4 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-700">
          Gurukul Academy Admin Panel
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <p className="text-gray-600 mb-6">
        Admin ID: {ADMIN_ID}
      </p>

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

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-gray-500">Total Admissions</h3>
          <p className="text-3xl font-bold text-blue-700">
            {admissions.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-gray-500">Search Results</h3>
          <p className="text-3xl font-bold text-green-600">
            {filteredAdmissions.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-gray-500">Classes</h3>
          <p className="text-xl font-bold text-purple-600">
            Play Group - V
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-gray-500">School Status</h3>
          <p className="text-xl font-bold text-orange-600">
            Active
          </p>
        </div>
      </div>

      <div className="flex justify-end mb-6">
        <button
          onClick={downloadExcel}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-semibold"
        >
          Download Excel
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <input
          type="text"
          placeholder="Search Student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">
          Admission Enquiries
        </h2>

        {loading ? (
          <p className="text-center p-6">Loading admissions...</p>
        ) : error ? (
          <p className="text-center p-6 text-red-600">{error}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-700 text-white">
                  <th className="p-3">Student</th>
                  <th className="p-3">Father</th>
                  <th className="p-3">Mobile</th>
                  <th className="p-3">Class</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredAdmissions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="border p-6 text-center text-gray-500"
                    >
                      No admissions found.
                    </td>
                  </tr>
                ) : (
                  filteredAdmissions.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-100">
                      <td className="border p-3">{item.studentName}</td>
                      <td className="border p-3">{item.fatherName}</td>
                      <td className="border p-3">{item.mobile}</td>
                      <td className="border p-3">{item.studentClass}</td>

                      <td className="border p-3 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => setSelectedAdmission(item)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                          >
                            View
                          </button>

                          <button
                            onClick={() => handleDelete(item.id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedAdmission && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-lg">
            <h2 className="text-2xl font-bold text-blue-700 mb-6">
              Admission Details
            </h2>

            <div className="space-y-3">
              <p><strong>Student:</strong> {selectedAdmission.studentName}</p>
              <p><strong>Father:</strong> {selectedAdmission.fatherName}</p>
              <p><strong>Mother:</strong> {selectedAdmission.motherName}</p>
              <p><strong>Mobile:</strong> {selectedAdmission.mobile}</p>
              <p><strong>Class:</strong> {selectedAdmission.studentClass}</p>
              <p><strong>Address:</strong> {selectedAdmission.address}</p>
            </div>

            <div className="flex gap-3 mt-6 flex-wrap">
              <button
                onClick={() => downloadPDF(selectedAdmission)}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
              >
                Download PDF
              </button>

              <button
                onClick={() => setSelectedAdmission(null)}
                className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
