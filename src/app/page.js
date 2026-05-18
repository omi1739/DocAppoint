"use client";

import { useState, useEffect } from "react";
import { Calendar, Users, ShieldCheck, ArrowRight, Star, Clock, MapPin, Stethoscope, Award, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";


export default function Home() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const res = await fetch(`${apiUrl}/appointments`);
        if (!res.ok) throw new Error("Failed to fetch doctors");
        const data = await res.json();
        setAppointments(data || []);
      } catch (err) {
        console.error("Error fetching doctors on homepage:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent dark:from-blue-900/10 pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 -left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="flex flex-col gap-6 text-center lg:text-left">
            <div className="mx-auto lg:mx-0 inline-flex items-center px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium w-fit">
              #1 Healthcare Platform
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-tight">
              Your Health, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                Our Priority.
              </span>
            </h1>
            <p className="text-lg text-foreground/60 max-w-xl mx-auto lg:mx-0">
              Book appointments with top-rated doctors near you. Experience seamless healthcare management with DocAppoint&apos;s modern and intuitive platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
              <Link href="/appointments" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all">
                Book Appointment
                <ArrowRight size={18} />
              </Link>
              <Link href="/appointments" className="inline-flex items-center justify-center px-6 py-3 border border-foreground/20 hover:bg-foreground/5 rounded-xl font-semibold transition-all">
                Browse Doctors
              </Link>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-8 mt-8 text-foreground/70">
              <div className="flex flex-col items-center lg:items-start gap-1">
                <span className="text-3xl font-bold text-foreground">10k+</span>
                <span className="text-sm">Active Patients</span>
              </div>
              <div className="w-px h-10 bg-foreground/10" />
              <div className="flex flex-col items-center lg:items-start gap-1">
                <span className="text-3xl font-bold text-foreground">500+</span>
                <span className="text-sm">Verified Doctors</span>
              </div>
            </div>
          </div>
          
          <div className="relative h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl bg-foreground/5 border border-foreground/10 backdrop-blur-md">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/10 flex items-center justify-center">
              <div className="text-center p-8 bg-background/60 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl">
                 <Image src="/logo.png" alt="DocAppoint Logo" width={120} height={120} className="mx-auto mb-4 rounded-full" />
                 <h3 className="text-3xl font-bold text-foreground tracking-tight">DocAppoint</h3>
                 <p className="text-foreground/60 mt-2 font-medium">Modern Healthcare Solution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services/Features Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose DocAppoint?</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">We provide the best features to make your healthcare journey as smooth as possible.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Calendar size={32} className="text-blue-500" />, title: "Easy Scheduling", desc: "Book appointments instantly without waiting in queues. Choose your preferred time." },
            { icon: <Users size={32} className="text-blue-500" />, title: "Top Specialists", desc: "Access a wide network of experienced and highly-rated healthcare professionals." },
            { icon: <ShieldCheck size={32} className="text-blue-500" />, title: "Secure Records", desc: "Your medical data and appointment history are kept strictly confidential and secure." },
          ].map((feature, idx) => (
            <div key={idx} className="bg-foreground/5 backdrop-blur-sm border border-foreground/10 rounded-2xl p-8 text-center items-center flex flex-col gap-4 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="p-4 bg-blue-500/10 rounded-2xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
              <p className="text-foreground/60">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top Rated Doctors Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Top Rated Doctors</h2>
            <p className="text-foreground/60 max-w-xl text-lg">Consult with our most highly recommended specialists based on patient reviews.</p>
          </div>
          <Link href="/appointments" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:opacity-80 transition-opacity">
            View All Doctors <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          /* Premium Skeleton loader for cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((idx) => (
              <div key={idx} className="bg-white/5 dark:bg-white/[0.02] border border-white/10 dark:border-white/5 rounded-3xl p-5 flex flex-col gap-4 animate-pulse">
                <div className="h-48 w-full bg-foreground/10 rounded-2xl" />
                <div className="h-6 w-3/4 bg-foreground/10 rounded-lg" />
                <div className="h-4 w-1/2 bg-foreground/10 rounded-lg" />
                <div className="h-10 w-full bg-foreground/10 rounded-xl mt-4" />
              </div>
            ))}
          </div>
        ) : error || appointments.length === 0 ? (
          /* Fallback list */
          <div className="w-full bg-white/5 dark:bg-white/[0.02] border border-white/10 dark:border-white/5 rounded-3xl p-12 text-center flex flex-col items-center gap-4 shadow-xl">
            <p className="text-foreground/60">Could not retrieve live specialist profiles right now.</p>
            <Link
              href="/appointments"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
            >
              Browse All Appointments
            </Link>
          </div>
        ) : (
          /* Doctor Cards Grid showing exactly 4 */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {appointments.slice(0, 4).map((doc) => (
              <div
                key={doc._id}
                className="group bg-white/5 dark:bg-white/[0.02] backdrop-blur-md border border-white/10 dark:border-white/5 rounded-3xl overflow-hidden shadow-xl hover:shadow-blue-500/10 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full"
              >
                {/* Doctor headshot area */}
                <div className="relative h-48 w-full bg-foreground/5 overflow-hidden">
                  <Image
                    src={doc.image || "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=500"}
                    alt={doc.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-transparent to-transparent" />
                  
                  {/* Specialty badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-2.5 py-1 text-[11px] font-bold bg-blue-600/80 backdrop-blur-md text-white rounded-lg uppercase tracking-wider">
                      {doc.specialty}
                    </span>
                  </div>

                  {/* Experience badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 backdrop-blur-md border border-emerald-500/35 text-emerald-600 dark:text-emerald-400 rounded-md flex items-center gap-1">
                      <Award size={10} />
                      {doc.experience}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-foreground tracking-tight line-clamp-1 group-hover:text-blue-500 transition-colors">
                      {doc.name}
                    </h3>
                    
                    {/* Hospital & Location */}
                    <div className="flex items-start gap-1.5 text-xs text-foreground/70 mt-2 min-h-[32px]">
                      <Stethoscope size={13} className="text-blue-500 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{doc.hospital}</span>
                    </div>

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

                  {/* Card Footer details */}
                  <div className="mt-6 pt-4 border-t border-foreground/10 dark:border-white/5 flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-bold text-foreground/40 tracking-wider">Consult Fee</span>
                      <span className="text-base font-extrabold text-blue-500">
                        ৳ {doc.fee}
                      </span>
                    </div>

                    <Link href="/appointments" className="flex items-center justify-center gap-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer">
                      Book Now
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden text-white shadow-2xl">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl" />
          <div className="relative z-10 flex flex-col items-center gap-6">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">Ready to prioritize your health?</h2>
            <p className="text-white/80 max-w-2xl text-lg">Join thousands of patients who have already experienced the future of healthcare booking with DocAppoint.</p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link href="/register" className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 rounded-xl font-bold shadow-lg hover:scale-105 transition-transform">
                Create Account
              </Link>
              <Link href="/about" className="inline-flex items-center justify-center px-8 py-3 border border-white/50 hover:bg-white/10 text-white rounded-xl font-bold transition-colors">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
