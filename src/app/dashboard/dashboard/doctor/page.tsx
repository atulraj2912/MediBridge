import React from "react";

export default function DoctorDashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-green-700 mb-4">Doctor Dashboard</h1>
        <p className="mb-6 text-gray-700">Welcome, Doctor! Here you can view your upcoming appointments, patient list, and notifications.</p>
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-green-50 rounded-lg p-4 shadow">
            <h2 className="text-xl font-semibold text-green-600">Upcoming Appointments</h2>
            <ul className="list-disc ml-6 text-gray-600">
              <li>John Doe - 21 Sep 2025, 10:00 AM</li>
              <li>Jane Smith - 22 Sep 2025, 11:30 AM</li>
            </ul>
          </div>
          <div className="bg-green-50 rounded-lg p-4 shadow">
            <h2 className="text-xl font-semibold text-green-600">Patient List</h2>
            <ul className="list-disc ml-6 text-gray-600">
              <li>John Doe</li>
              <li>Jane Smith</li>
            </ul>
          </div>
          <div className="bg-green-50 rounded-lg p-4 shadow">
            <h2 className="text-xl font-semibold text-green-600">Notifications</h2>
            <ul className="ml-6 text-gray-600">
              <li>New prescription request from John Doe</li>
              <li>Lab results available for Jane Smith</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
