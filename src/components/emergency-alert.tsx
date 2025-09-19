import React from "react";
import { Phone } from "lucide-react";

const EMERGENCY_CONTACTS = [
  { label: "Ambulance", number: "102" },
  { label: "Police", number: "100" },
  { label: "Fire", number: "101" },
  { label: "National Health Helpline", number: "1075" },
];

export default function EmergencyAlert() {
  return (
    <div className="w-full max-w-md mx-auto p-4 border rounded shadow bg-white">
      <h2 className="text-lg font-bold mb-2 text-red-600">Emergency Help</h2>
      <p className="mb-2 text-sm text-muted-foreground">
        If you or someone else is experiencing a medical emergency, call the appropriate number below immediately. Stay calm and follow instructions from emergency responders.
      </p>
      <ul className="mb-4">
        {EMERGENCY_CONTACTS.map((contact) => (
          <li key={contact.label} className="mb-2 flex items-center">
            <Phone className="mr-2 text-red-500" />
            <span className="font-semibold mr-2">{contact.label}:</span>
            <a href={`tel:${contact.number}`} className="text-blue-600 underline">{contact.number}</a>
          </li>
        ))}
      </ul>
      <div className="text-sm text-green-700">
        <strong>Immediate Advice:</strong>
        <ul className="list-disc ml-4">
          <li>Check for responsiveness and breathing.</li>
          <li>Provide first aid if trained.</li>
          <li>Do not move the person unless necessary.</li>
          <li>Stay on the line with emergency services.</li>
        </ul>
      </div>
    </div>
  );
}
