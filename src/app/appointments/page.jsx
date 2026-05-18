import React from "react";
import AppointmentsList from "./AppointmentsList";

// Force Next.js to render this page dynamically at runtime rather than static pre-rendering
export const dynamic = "force-dynamic";

const fetchAppointments = async () => {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const res = await fetch(`${apiUrl}/appointments`, {
      cache: "no-store", // Ensure we always fetch fresh data
    });
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    const data = await res.json();
    return data || [];
  } catch (error) {
    console.error("Failed to fetch appointments:", error.message);
    return []; // Return empty array on failure, component handles empty state elegantly
  }
};

const AllAppointmentPage = async () => {
  const appointments = await fetchAppointments();

  return (
    <div className="relative min-h-screen py-16 px-6 lg:px-8 overflow-hidden">
      {/* Decorative Glow Orbs matching standard theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent dark:from-blue-900/5 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/10 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-600/10 dark:bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Page Hero Header */}
        <div className="flex flex-col gap-4 text-center mb-12">
          <div className="mx-auto inline-flex items-center px-3.5 py-1 rounded-full bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
            Our Specialists
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
            Book an{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              Appointment
            </span>
          </h1>
          
          <p className="text-base text-foreground/60 max-w-xl mx-auto">
            Browse premium qualified healthcare specialists, check real-time availability, and secure your slot with ease.
          </p>
        </div>

        {/* List & Filters Grid */}
        <AppointmentsList initialAppointments={appointments} />
      </div>
    </div>
  );
};

export default AllAppointmentPage;