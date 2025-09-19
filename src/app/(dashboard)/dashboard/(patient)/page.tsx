import { redirect } from "next/navigation"
import { PatientDashboardData } from "@/types"
import { Heart, Shield, Zap } from "lucide-react"

import { db } from "@/lib/db"
import { getCurrentUser } from "@/lib/session"

import { DashboardSidebar } from "@/components/sidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { UserAccountNav } from "@/components/user-account-nav"
import { ModeToggle } from "@/components/mode-toggle"

import PatientProfile from "./profile"
import { DashboardHeader } from "@/components/header"

export default async function PatientPage() {
  const user = await getCurrentUser()
  if (!user) return redirect("/login")
  const patientData = await getPatientDataById(user.id)

  return (
    <SidebarProvider>
      <DashboardSidebar user={{
        name: user.name ?? "",
        email: user.email ?? "",
        image: user.image ?? ""
      }} />
      <div className="w-full bg-background">
        <header className="flex h-16 items-center justify-between border-b p-4 pr-12 lg:pr-24">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            {/* You can add MainNav here if needed */}
          </div>
          <div className="flex items-center gap-8">
            <ModeToggle />
            <UserAccountNav
              user={{
                name: user.name,
                image: user.image,
                email: user.email,
              }}
            />
          </div>
        </header>
        <main className="relative min-h-screen overflow-hidden p-4">
          <DashboardHeader
            heading="Patient Profile"
            text="See all things related to you"
          />
          <PatientProfile patientData={patientData} />
        </main>
      </div>
    </SidebarProvider>
  )
}

async function getPatientDataById(
  patientId: string
): Promise<PatientDashboardData> {
  const patientWithUser = await db.patient.findFirst({
    where: {
      userId: patientId,
    },
    include: {
      user: {
        select: {
          name: true,
          email: true,
          image: true,
        },
      },
    },
  })

  if (!patientWithUser) {
    // throw new Error("Patient not found")
  }
  if (!patientWithUser)
    return {
      id: "abc",
      userId: "user123",
      name: "Om Thorat",
      email: "thoratom1104@gmail.com",
      image: "/logo.svg",
      gender: "Male",
      dateOfBirth: new Date("2004-10-26"),
      bloodType: "O+",
      chronicDiseases: ["Hypertension", "Diabetes"],
      emergencyContact: "+1 (555) 123-4567",
      blockId: "0x12345678901234567890",
    }

  return {
    id: patientWithUser.id,
    userId: patientWithUser.userId,
    name: patientWithUser.user.name,
    email: patientWithUser.user.email,
    image: patientWithUser.user.image,
    gender: patientWithUser.gender,
    dateOfBirth: patientWithUser.dateOfBirth,
    bloodType: patientWithUser.bloodType,
    chronicDiseases: patientWithUser.chronicDiseases,
    emergencyContact: patientWithUser.emergencyContact,
    blockId: patientWithUser.blockId,
  }
}
