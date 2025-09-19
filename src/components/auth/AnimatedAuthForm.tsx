"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AnimatedAuthForm() {
  // Next.js router for redirect
  const router = useRouter();
  const [active, setActive] = useState(false);
  const [role, setRole] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [showRoleSelect, setShowRoleSelect] = useState(false);
  const [loggedInRole, setLoggedInRole] = useState("");
  const [message, setMessage] = useState("");

  // Removed custom CSS variables helper

  // Registration logic removed for demo login.

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    setShowRoleSelect(true);
    setMessage("");
  };

  // Registration logic removed for demo login.

  return (
  <div>
      {!loggedInRole ? (
  <div>
          <h2>Login as</h2>
          <div>
            <button onClick={() => {
              router.push("/dashboard/dashboard/(patient)");
            }}>Patient</button>
            <button onClick={() => {
              router.push("/dashboard/dashboard/doctor");
            }}>Doctor</button>
          </div>
        </div>
      ) : (
        <div>
          <h2>Logged in as {loggedInRole.charAt(0).toUpperCase() + loggedInRole.slice(1)}</h2>
          <div>Welcome! You are now viewing the {loggedInRole} dashboard.</div>
          <button onClick={() => {setLoggedInRole("");}}>Logout</button>
        </div>
      )}
    </div>
  );
}
