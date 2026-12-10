"use client";

import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

type Notice = {
  id: string;
  title: string;
  date: string;
};

export default function NoticePage() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [notices, setNotices] = useState<Notice[]>([]);

  const fetchNotices = async () => {
    const snapshot = await getDocs(collection(db, "notices"));

    const data = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<Notice, "id">),
    }));

    setNotices(data);
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const saveNotice = async () => {
  console.log("Save button clicked");

  if (!title || !date) {
    alert("Please fill all fields");
    return;
  }

  try {
    console.log("Saving notice...", { title, date });

    const docRef = await addDoc(collection(db, "notices"), {
      title,
      date,
      createdAt: new Date(),
    });

    console.log("Notice saved successfully:", docRef.id);

    alert("Notice Saved Successfully");

    setTitle("");
    setDate("");

    fetchNotices();
  } catch (error: any) {
    console.error("Firebase Error:", error);
    alert(error?.message || "Something went wrong");
  }
};
  const handleDelete = async (id: string) => {
    if (!confirm("Delete this notice?")) return;

    await deleteDoc(doc(db, "notices", id));
    fetchNotices();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-blue-700 mb-8">
        Notice Management
      </h1>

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

          {notices.length === 0 ? (
            <p className="text-gray-500">
              No Notices Found
            </p>
          ) : (
            <div className="space-y-3">
              {notices.map((notice) => (
                <div
                  key={notice.id}
                  className="flex justify-between items-center bg-gray-50 border rounded-lg p-4"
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