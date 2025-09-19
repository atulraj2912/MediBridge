"use client";

import React from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Chatbot } from "@/components/chatbot";

export default function PatientDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userLocation, setUserLocation] = React.useState<{lat: number, lng: number} | null>(null);

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Get user location on component mount
  React.useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  }, []);

  if (status === "loading") {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center p-8">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-xl">
          <h1 className="text-3xl font-bold text-blue-700 mb-4">Loading...</h1>
          <p>Please wait while we fetch your data.</p>
        </div>
      </main>
    );
  }

  if (!session) {
    return null;
  }

  // Sample dynamic data based on user session
  const appointments = [
    { 
      id: 1,
      doctor: "Dr. Smith",
      date: "21 Sep 2025",
      time: "10:00 AM",
      status: "CONFIRMED",
      type: "General Checkup",
      location: {
        name: "City Medical Center",
        address: "123 Medical Drive, Downtown",
        lat: 40.7128,
        lng: -74.0060
      }
    },
    { 
      id: 2,
      doctor: "Dr. Lee",
      date: "25 Sep 2025",
      time: "2:30 PM",
      status: "PENDING",
      type: "Follow-up",
      location: {
        name: "Health Plaza Clinic",
        address: "456 Health Ave, Midtown",
        lat: 40.7589,
        lng: -73.9851
      }
    }
  ];

  const getDirections = (destination: {lat: number, lng: number, name: string}) => {
    if (!userLocation) {
      alert("Location access required for directions");
      return;
    }
    
    const googleMapsUrl = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${destination.lat},${destination.lng}`;
    window.open(googleMapsUrl, '_blank');
  };

  const prescriptions = [
    { 
      id: 1,
      medication: "Paracetamol 500mg",
      dosage: "2x daily",
      prescribedBy: "Dr. Smith",
      date: "15 Sep 2025",
      refills: 2
    },
    { 
      id: 2,
      medication: "Vitamin D",
      dosage: "1x daily",
      prescribedBy: "Dr. Lee",
      date: "10 Sep 2025",
      refills: 5
    }
  ];

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img 
                src={session.user?.image || "/avatar.jpg"} 
                alt="Profile"
                className="w-16 h-16 rounded-full"
              />
              <div>
                <h1 className="text-3xl font-bold text-blue-700">
                  Welcome, {session.user?.name}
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Appointments */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              Upcoming Appointments
            </h2>
            {appointments.length > 0 ? (
              <div className="space-y-3">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="border border-blue-200 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800">{appointment.doctor}</h3>
                        <p className="text-sm text-gray-600">{appointment.type}</p>
                        <p className="text-sm text-gray-500">
                          {appointment.date} at {appointment.time}
                        </p>
                        <p className="text-sm text-blue-600">
                          📍 {appointment.location.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          {appointment.location.address}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          appointment.status === 'CONFIRMED' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {appointment.status}
                        </span>
                        <button 
                          onClick={() => getDirections(appointment.location)}
                          className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition"
                        >
                          Get Directions
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No upcoming appointments</p>
            )}
          </div>

          {/* Prescriptions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              Current Prescriptions
            </h2>
            {prescriptions.length > 0 ? (
              <div className="space-y-3">
                {prescriptions.map((prescription) => (
                  <div key={prescription.id} className="border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-800">{prescription.medication}</h3>
                    <p className="text-sm text-gray-600">Dosage: {prescription.dosage}</p>
                    <p className="text-sm text-gray-500">
                      Prescribed by {prescription.prescribedBy} on {prescription.date}
                    </p>
                    <p className="text-sm text-blue-600">
                      {prescription.refills} refills remaining
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No active prescriptions</p>
            )}
          </div>

          {/* Personal Health Info */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              Health Information
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Blood Type:</span>
                <span className="font-medium">O+</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Age:</span>
                <span className="font-medium">29 years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Emergency Contact:</span>
                <span className="font-medium">+1 (555) 123-4567</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Insurance:</span>
                <span className="font-medium">Blue Cross</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-blue-600 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition text-center">
                <div className="text-2xl mb-2">📅</div>
                <div className="text-sm font-medium">Book Appointment</div>
              </button>
              <button className="p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition text-center">
                <div className="text-2xl mb-2">💊</div>
                <div className="text-sm font-medium">Request Prescription</div>
              </button>
              <button className="p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition text-center">
                <div className="text-2xl mb-2">📋</div>
                <div className="text-sm font-medium">View Records</div>
              </button>
              <button className="p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition text-center">
                <div className="text-2xl mb-2">💬</div>
                <div className="text-sm font-medium">Contact Doctor</div>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Chatbot Component */}
      <Chatbot />
    </main>
  );
}
