"use client";

import React from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function DoctorDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <main className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex flex-col items-center justify-center p-8">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl">
          <h1 className="text-3xl font-bold text-green-700 mb-4">Loading...</h1>
          <p>Please wait while we fetch your data.</p>
        </div>
      </main>
    );
  }

  if (!session) {
    return null;
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img 
                src={session.user?.image || "/avatar.jpg"} 
                alt="Profile"
                className="w-16 h-16 rounded-full"
              />
              <div>
                <h1 className="text-3xl font-bold text-green-700">
                  Welcome, Dr. {session.user?.name}
                </h1>
                <p className="text-gray-600">{session.user?.email}</p>
              </div>
            </div>
            <button 
              onClick={handleSignOut}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Sign Out
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-green-600">5</div>
            <div className="text-gray-600">Today's Appointments</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">12</div>
            <div className="text-gray-600">Active Patients</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-600">8</div>
            <div className="text-gray-600">Recent Prescriptions</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-orange-600">$2,450</div>
            <div className="text-gray-600">Monthly Revenue</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-green-600 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 border border-green-200 rounded-lg hover:bg-green-50 transition text-center">
                <div className="text-2xl mb-2">👥</div>
                <div className="text-sm font-medium">View All Patients</div>
              </button>
              <button className="p-4 border border-green-200 rounded-lg hover:bg-green-50 transition text-center">
                <div className="text-2xl mb-2">📅</div>
                <div className="text-sm font-medium">Schedule Appointment</div>
              </button>
              <button className="p-4 border border-green-200 rounded-lg hover:bg-green-50 transition text-center">
                <div className="text-2xl mb-2">💊</div>
                <div className="text-sm font-medium">Write Prescription</div>
              </button>
              <button className="p-4 border border-green-200 rounded-lg hover:bg-green-50 transition text-center">
                <div className="text-2xl mb-2">📋</div>
                <div className="text-sm font-medium">Patient Records</div>
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-green-600 mb-4">Recent Activity</h2>
            <div className="space-y-3">
              <div className="border border-green-200 rounded-lg p-3">
                <p className="text-sm"><strong>John Doe</strong> - General Checkup completed</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
              <div className="border border-green-200 rounded-lg p-3">
                <p className="text-sm"><strong>Jane Smith</strong> - Prescription updated</p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
              <div className="border border-green-200 rounded-lg p-3">
                <p className="text-sm"><strong>Mike Johnson</strong> - Appointment scheduled</p>
                <p className="text-xs text-gray-500">6 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
