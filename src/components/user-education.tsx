import React from "react";
import { Info } from "lucide-react";

const EDUCATION_TIPS = [
  "Wash your hands regularly with soap and water.",
  "Drink clean water and eat nutritious food.",
  "Keep vaccinations up to date for children and adults.",
  "Seek medical help for persistent symptoms.",
  "Practice safe food handling and storage.",
  "Protect yourself from mosquito bites to prevent malaria and dengue.",
  "Take care of mental health—talk to someone if you feel stressed or anxious.",
  "Attend regular health checkups and screenings.",
  "Follow preventive care advice from healthcare professionals.",
  "Know emergency contact numbers for your area.",
];

const VACCINATION_REMINDERS = [
  "Polio drops for children under 5 years.",
  "Measles, Mumps, and Rubella (MMR) vaccine for children.",
  "Tetanus and Diphtheria booster for adults.",
  "COVID-19 vaccination as per government guidelines.",
];

export default function UserEducation() {
  return (
    <div className="w-full max-w-md mx-auto p-4 border rounded shadow bg-white">
      <h2 className="text-lg font-bold mb-2 text-blue-700 flex items-center"><Info className="mr-2" />Health Tips & Reminders</h2>
      <div className="mb-4">
        <strong>General Health Tips:</strong>
        <ul className="list-disc ml-4">
          {EDUCATION_TIPS.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>
      </div>
      <div className="mb-4">
        <strong>Vaccination Reminders:</strong>
        <ul className="list-disc ml-4">
          {VACCINATION_REMINDERS.map((reminder, idx) => (
            <li key={idx}>{reminder}</li>
          ))}
        </ul>
      </div>
      <div className="mb-2 text-green-700">
        <strong>Preventive Care:</strong> Follow advice from healthcare professionals and attend regular checkups.
      </div>
    </div>
  );
}
