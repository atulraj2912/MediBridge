import React from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleGoogleLogin = async () => {
    // Redirect to Google OAuth endpoint (replace with your backend endpoint)
    window.location.href = "/api/auth/google";
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-green-100 p-8">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md flex flex-col items-center">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">Login to MediBridge</h1>
        <button
          className="w-full py-3 px-6 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
          onClick={handleGoogleLogin}
        >
          Login with Google
        </button>
      </div>
    </main>
  );
}
