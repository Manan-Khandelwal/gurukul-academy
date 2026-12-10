"use client";

import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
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

export default function AdminPage() {
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [search, setSearch] = useState("");
  const [selectedAdmission, setSelectedAdmission] = useState<Admission | null>(null);

  const fetchAdmissions = async () => {
    const querySnapshot = await getDocs(collection(db, "admissions"));

    const data = querySnapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<Admission, "id">),
    }));

    setAdmissions(data);
  };

  useEffect(() => {
    fetchAdmissions();
  }, []);

  const handleDelete = async (id: string) => {
    const ok = window.confirm("Delete this admission?");

    if (!ok) return;

    await deleteDoc(doc(db, "admissions", id));

    fetchAdmissions();
  };

  const downloadExcel = () => {
  const data = admissions.map((item) => ({
    "Student Name": item.studentName,
    "Father Name": item.fatherName,
    "Mother Name": item.motherName,
    "Mobile": item.mobile,
    "Class": item.studentClass,
    "Address": item.address,
  }));

  const downloadPDF = (item: Admission) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("GURUKUL ACADEMY", 20, 20);

  doc.setFontSize(14);
  doc.text("Admission Enquiry Details", 20, 30);

  doc.setFontSize(12);
  doc.text(`Student Name : ${item.studentName}`, 20, 50);
  doc.text(`Father Name  : ${item.fatherName}`, 20, 60);
  doc.text(`Mother Name  : ${item.motherName}`, 20, 70);
  doc.text(`Mobile       : ${item.mobile}`, 20, 80);
  doc.text(`Class        : ${item.studentClass}`, 20, 90);
  doc.text(`Address      : ${item.address}`, 20, 100);

  doc.save(`${item.studentName}.pdf`);
};
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Admissions");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const file = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  saveAs(file, "Gurukul_Academy_Admissions.xlsx");
};
  const filteredAdmissions = admissions.filter((item) =>
    item.studentName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-blue-700 mb-8">
        Gurukul Academy Admin Panel
      </h1>

<div className="flex gap-4 mb-8 flex-wrap">
  <a
    href="/admin"
    className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg"
  >
    📋 Admissions
  </a>

  <a
    href="/admin/notices"
    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
  >
    📢 Notices
  </a>

</div>

      {/* Dashboard Cards */}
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
    📥 Download Excel
  </button>
</div>

      {/* Search Box */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <input
          type="text"
          placeholder="🔍 Search Student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg p-3"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">
          Admission Enquiries
        </h2>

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
                    <td className="border p-3">
                      {item.studentName}
                    </td>

                    <td className="border p-3">
                      {item.fatherName}
                    </td>

                    <td className="border p-3">
                      {item.mobile}
                    </td>

                    <td className="border p-3">
                      {item.studentClass}
                    </td>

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
      </div>
      {selectedAdmission && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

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

      <div className="flex gap-3 mt-6">

  <button
    onClick={() => downloadPDF(selectedAdmission)}
    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
  >
    📄 Download PDF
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