"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PatientProfile({ patientData }) {
	return (
		<Card>
			<CardHeader>
				<div className="flex items-center space-x-4">
					<Avatar className="size-16">
						<AvatarImage src={patientData.image} alt={patientData.name} />
						<AvatarFallback>{patientData.name.charAt(0)}</AvatarFallback>
					</Avatar>
					<div>
						<CardTitle className="text-2xl">{patientData.name}</CardTitle>
						<div className="text-sm text-muted-foreground">{patientData.email}</div>
					</div>
				</div>
			</CardHeader>
			<CardContent>
				<div className="grid gap-2">
					<div><strong>Gender:</strong> {patientData.gender}</div>
					<div><strong>Blood Type:</strong> {patientData.bloodType}</div>
					<div><strong>Emergency Contact:</strong> {patientData.emergencyContact}</div>
					<div><strong>Chronic Diseases:</strong> {patientData.chronicDiseases.join(", ")}</div>
					<div><strong>Block ID:</strong> {patientData.blockId}</div>
				</div>
			</CardContent>
		</Card>
	)
}
// ...existing code from (patient)/profile.tsx will be copied here