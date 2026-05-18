"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Search, Clock, MapPin, Award, DollarSign, Stethoscope, ChevronRight, SlidersHorizontal } from "lucide-react";

export default function AppointmentsList({ initialAppointments }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Dynamically extract unique specialties from appointments data
  const specialties = useMemo(() => {
    const list = new Set(initialAppointments.map((app) => app.specialty));
    return ["All", ...Array.from(list)];
  }, [initialAppointments]);

  // Filter and sort appointments
  const filteredAppointments = useMemo(() => {
    let result = [...initialAppointments];

    // Search query filter (matches name, specialty, or hospital)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (app) =>
          app.name.toLowerCase().includes(query) ||
          app.specialty.toLowerCase().includes(query) ||
          app.hospital.toLowerCase().includes(query)
      );
    }

    // Specialty filter
    if (selectedSpecialty !== "All") {
      result = result.filter((app) => app.specialty === selectedSpecialty);
    }

    // Sort sorting logic
    if (sortBy === "fee-low-high") {
      result.sort((a, b) => a.fee - b.fee);
    } else if (sortBy === "fee-high-low") {
      result.sort((a, b) => b.fee - a.fee);
    } else if (sortBy === "experience") {
      // Extract numeric value from "25 years", etc.
      const getExp = (str) => parseInt(str) || 0;
      result.sort((a, b) => getExp(b.experience) - getExp(a.experience));
    }

    return result;
  }, [initialAppointments, searchQuery, selectedSpecialty, sortBy]);

  return (
    <div className="flex flex-col gap-10">
      {/* Search and Filters panel */}
      <div className="w-full bg-white/5 dark:bg-white/[0.02] backdrop-blur-md border border-white/10 dark:border-white/5 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search input container */}
        <div className="relative w-full md:w-96">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input
            type="text"
            placeholder="Search by doctor, specialty, hospital..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-foreground/5 focus:bg-foreground/10 border border-foreground/10 focus:border-blue-500/50 rounded-2xl text-sm outline-none transition-all placeholder:text-foreground/40 text-foreground"
          />
        </div>

        {/* Filters and sorting group */}
        <div className="flex flex-wrap gap-3 w-full md:w-auto justify-end">
          <div className="flex items-center gap-2 bg-foreground/5 px-3 py-1.5 rounded-2xl border border-foreground/5">
            <SlidersHorizontal size={14} className="text-foreground/60" />
            <span className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">Sort By</span>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 bg-foreground/5 hover:bg-foreground/10 border border-foreground/10 focus:border-blue-500/50 rounded-2xl text-sm outline-none transition-all text-foreground cursor-pointer"
          >
            <option value="default" className="bg-background text-foreground">Recommended</option>
            <option value="experience" className="bg-background text-foreground">Highest Experience</option>
            <option value="fee-low-high" className="bg-background text-foreground">Fee: Low to High</option>
            <option value="fee-high-low" className="bg-background text-foreground">Fee: High to Low</option>
          </select>
        </div>
      </div>

      {/* Specialty Pill Badges */}
      <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
        {specialties.map((spec) => (
          <button
            key={spec}
            onClick={() => setSelectedSpecialty(spec)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
              selectedSpecialty === spec
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                : "bg-foreground/5 hover:bg-foreground/10 border border-foreground/10 text-foreground/80"
            }`}
          >
            {spec}
          </button>
        ))}
      </div>

      {/* Doctor Cards Grid */}
      {filteredAppointments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAppointments.map((doc) => (
            <div
              key={doc._id}
              className="group bg-white/5 dark:bg-white/[0.02] backdrop-blur-md border border-white/10 dark:border-white/5 rounded-3xl overflow-hidden shadow-xl hover:shadow-blue-500/10 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full"
            >
              {/* Doctor Headshot area */}
              <div className="relative h-48 w-full bg-foreground/5 overflow-hidden">
                <Image
                  src={doc.image || "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=500"}
                  alt={doc.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  priority={true}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-transparent" />
                
                {/* Specialty Floating Pill */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-2.5 py-1 text-[11px] font-bold bg-blue-600/80 backdrop-blur-md text-white rounded-lg uppercase tracking-wider">
                    {doc.specialty}
                  </span>
                </div>

                {/* Experience Floating Pill */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 backdrop-blur-md border border-emerald-500/35 text-emerald-600 dark:text-emerald-400 rounded-md flex items-center gap-1">
                    <Award size={10} />
                    {doc.experience}
                  </span>
                </div>
              </div>

              {/* Card Body content */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-foreground tracking-tight line-clamp-1 group-hover:text-blue-500 transition-colors">
                    {doc.name}
                  </h3>
                  
                  {/* Hospital with icon */}
                  <div className="flex items-start gap-1.5 text-xs text-foreground/70 mt-2 min-h-[32px]">
                    <Stethoscope size={13} className="text-blue-500 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{doc.hospital}</span>
                  </div>

                  {/* Location with icon */}
                  <div className="flex items-center gap-1.5 text-xs text-foreground/60 mt-1">
                    <MapPin size={13} className="text-foreground/40 shrink-0" />
                    <span className="line-clamp-1">{doc.location}</span>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-white/10 dark:bg-white/5 my-3 w-full" />

                  {/* Availability slots */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] uppercase font-bold text-foreground/40 tracking-wider">Availability</span>
                    <div className="flex flex-wrap gap-1">
                      {doc.availability && doc.availability.length > 0 ? (
                        doc.availability.map((time, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium bg-foreground/5 hover:bg-foreground/10 border border-foreground/5 text-foreground/80 rounded-md"
                          >
                            <Clock size={9} />
                            {time}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-foreground/40 italic">Not available</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card footer details & CTA button */}
                <div className="mt-6 pt-4 border-t border-foreground/10 dark:border-white/5 flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-foreground/40 tracking-wider">Consult Fee</span>
                    <span className="text-base font-extrabold text-blue-500">
                      ৳ {doc.fee}
                    </span>
                  </div>

                  <button className="flex items-center justify-center gap-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer">
                    Book Now
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty search state */
        <div className="w-full bg-white/5 dark:bg-white/[0.02] border border-white/10 dark:border-white/5 rounded-3xl p-16 text-center flex flex-col items-center gap-4 shadow-xl">
          <div className="p-4 bg-red-500/10 text-red-500 rounded-full">
            <Search size={32} />
          </div>
          <h3 className="text-2xl font-bold text-foreground">No specialists found</h3>
          <p className="text-foreground/60 max-w-md">
            We couldn&apos;t find any doctor matching &quot;{searchQuery}&quot; under specialty &quot;{selectedSpecialty}&quot;. Try broadening your search terms.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedSpecialty("All");
            }}
            className="mt-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
