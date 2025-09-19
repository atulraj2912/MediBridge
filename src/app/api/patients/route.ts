import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Mock patient data - replace with database query
  const patients = [
    {
      id: 1,
      name: "John Doe",
      age: 29,
      condition: "Hypertension",
      lastVisit: "2025-09-15",
      nextAppointment: "2025-09-21",
      doctorId: session.user.id
    },
    {
      id: 2,
      name: "Jane Smith", 
      age: 34,
      condition: "Diabetes",
      lastVisit: "2025-09-18",
      nextAppointment: "2025-09-22",
      doctorId: session.user.id
    }
  ];

  // Filter patients for current doctor
  const doctorPatients = patients.filter(patient => patient.doctorId === session.user.id);

  return NextResponse.json(doctorPatients);
}