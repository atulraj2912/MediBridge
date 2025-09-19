import React from "react";

export default function PatientDashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">Patient Dashboard</h1>
        <p className="mb-6 text-gray-700">Welcome, Patient! Here you can view your appointments, prescriptions, and personal details.</p>
        export default function PatientDashboard() {
          return (
            <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center p-8">
              <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl">
                <h1 className="text-3xl font-bold text-blue-700 mb-4">Patient Dashboard</h1>
                <p className="mb-6 text-gray-700">Welcome, Patient! Here you can view your appointments, prescriptions, and personal details.</p>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-blue-50 rounded-lg p-4 shadow">
                    <h2 className="text-xl font-semibold text-blue-600">Upcoming Appointments</h2>
                    <ul className="list-disc ml-6 text-gray-600">
                      <li>Dr. Smith - 21 Sep 2025, 10:00 AM</li>
                      <li>Dr. Lee - 25 Sep 2025, 2:30 PM</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4 shadow">
                    <h2 className="text-xl font-semibold text-blue-600">Prescriptions</h2>
                    <ul className="list-disc ml-6 text-gray-600">
                      <li>Paracetamol 500mg - 2x daily</li>
                      <li>Vitamin D - 1x daily</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4 shadow">
                    <h2 className="text-xl font-semibold text-blue-600">Personal Details</h2>
                    <ul className="ml-6 text-gray-600">
                      <li>Name: John Doe</li>
                      <li>Age: 29</li>
                      <li>Blood Group: O+</li>
                    </ul>
                  </div>
                </div>
              </div>
            </main>
          );
        }
        <div className="grid grid-cols-1 gap-4">
