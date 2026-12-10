"use client";

import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
export default function AdmissionForm() {
    const [formData, setFormData] = useState({
  studentName: "",
  fatherName: "",
  motherName: "",
  mobile: "",
  studentClass: "",
  address: "",
});

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await addDoc(collection(db, "admissions"), {
      ...formData,
      createdAt: new Date(),
    });

    alert("Admission Enquiry Submitted Successfully!");

    setFormData({
      studentName: "",
      fatherName: "",
      motherName: "",
      mobile: "",
      studentClass: "",
      address: "",
    });

  } catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
};
  return (
    <section id="admissions" className="py-20 bg-blue-50">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Online Admission Enquiry
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Student Name"
            value={formData.studentName}
            onChange={(e) =>
            setFormData({ ...formData, studentName: e.target.value })
  }
  className="w-full border rounded-lg p-3"
/>
          <input
            type="text"
            placeholder="Father Name"
            value={formData.fatherName}
            onChange={(e) =>
                setFormData({ ...formData, fatherName: e.target.value })
  }
  className="w-full border rounded-lg p-3"
/>
          <input
            type="text"
            placeholder="Mother Name"
            value={formData.motherName}
            onChange={(e) =>
                setFormData({ ...formData, motherName: e.target.value })
  }
  className="w-full border rounded-lg p-3"
/>
          <input
            type="tel"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={(e) =>
                setFormData({ ...formData, mobile: e.target.value })
  }
  className="w-full border rounded-lg p-3"
/>
          <select
  value={formData.studentClass}
  onChange={(e) =>
    setFormData({ ...formData, studentClass: e.target.value })
  }
  className="w-full border rounded-lg p-3"
>
  <option value="">Select Class</option>
  <option>Play Group</option>
  <option>LKG</option>
  <option>UKG</option>
  <option>Class I</option>
  <option>Class II</option>
  <option>Class III</option>
  <option>Class IV</option>
  <option>Class V</option>
</select>
          <textarea
            placeholder="Address"
            rows={4}
            value={formData.address}
            onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
  }
  className="w-full border rounded-lg p-3"
/>
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-900"
        >
        Submit Admission Enquiry
</button>
        </form>

      </div>
    </section>
  );
}