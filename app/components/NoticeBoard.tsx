"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";

type Notice = {
  id: string;
  title: string;
  date: string;
};

export default function NoticeBoard() {
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    const q = query(collection(db, "notices"), orderBy("createdAt", "desc"));

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Notice, "id">),
    }));

    setNotices(data);
  };

  return (
    <section className="py-16 bg-yellow-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">
          📢 Latest Notices
        </h2>

        <div className="bg-white rounded-xl shadow-lg p-6">

          {notices.length === 0 ? (
            <p className="text-gray-500 text-center">
              No Notices Available
            </p>
          ) : (
            <ul className="space-y-4">
              {notices.map((notice) => (
                <li
                  key={notice.id}
                  className="border-l-4 border-blue-600 pl-4"
                >
                  <div className="font-semibold">
                    {notice.title}
                  </div>

                  <div className="text-sm text-gray-500">
                    {notice.date}
                  </div>
                </li>
              ))}
            </ul>
          )}

        </div>

      </div>
    </section>
  );
}