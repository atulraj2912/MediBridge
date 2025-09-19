import React, { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [role, setRole] = useState<string | null>(null);

  if (role === "patient") {
    window.location.href = "/(dashboard)/dashboard/(patient)";
    return null;
  }
  if (role === "doctor") {
    window.location.href = "/(dashboard)/dashboard/doctor";
    return null;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-green-100 p-8">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md flex flex-col items-center">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">Welcome to MediBridge Demo</h1>
        <p className="mb-6 text-gray-700 text-center">Choose your role to login:</p>
        <div className="flex flex-col gap-4 w-full">
          <button
            className="w-full py-3 px-6 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            onClick={() => setRole("patient")}
          >
            Login as Patient
          </button>
          <button
            className="w-full py-3 px-6 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition"
            onClick={() => setRole("doctor")}
          >
            Login as Doctor
          </button>
        </div>
      </div>
    </main>
  );
}
