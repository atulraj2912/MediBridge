import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Mock prescriptions data - replace with database query
  const prescriptions = [
    {
      id: 1,
      medication: "Paracetamol 500mg",
      dosage: "2x daily",
      prescribedBy: "Dr. Smith",
      date: "2025-09-15",
      refills: 2,
      userId: session.user.id
    },
    {
      id: 2,
      medication: "Vitamin D",
      dosage: "1x daily", 
      prescribedBy: "Dr. Lee",
      date: "2025-09-10",
      refills: 5,
      userId: session.user.id
    }
  ];

  // Filter prescriptions for current user
  const userPrescriptions = prescriptions.filter(presc => presc.userId === session.user.id);

  return NextResponse.json(userPrescriptions);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  
  // Mock prescription creation - replace with database insertion
  const newPrescription = {
    id: Date.now(),
    ...body,
    userId: session.user.id,
    date: new Date().toISOString().split('T')[0]
  };

  return NextResponse.json(newPrescription, { status: 201 });
}