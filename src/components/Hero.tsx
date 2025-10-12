"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const relationshipStartDate = new Date("2024-10-12T00:00:00");
  const [elapsed, setElapsed] = useState({
    years: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = now.getTime() - relationshipStartDate.getTime();
  
      const totalSeconds = Math.floor(diff / 1000);
  
      const start = new Date(relationshipStartDate);
      let years = now.getFullYear() - start.getFullYear();
  
      const anniversaryThisYear = new Date(start);
      anniversaryThisYear.setFullYear(now.getFullYear());
      if (now < anniversaryThisYear) {
        years--;
      }
  
      const lastAnniversary = new Date(start);
      lastAnniversary.setFullYear(start.getFullYear() + years);
      const diffSinceLastAnniversary = now.getTime() - lastAnniversary.getTime();
  
      const days = Math.floor(diffSinceLastAnniversary / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffSinceLastAnniversary / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diffSinceLastAnniversary / (1000 * 60)) % 60);
      const seconds = Math.floor((diffSinceLastAnniversary / 1000) % 60);
  
      setElapsed({ years, days, hours, minutes, seconds });
    }, 1000);
  
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gradient-to-b from-pink-50 to-white">
      <Image
        src="/memories/hero-photo.jpg"
        alt="Victor e Amanda"
        width={256}
        height={256}
        priority
        className="w-56 h-56 md:w-64 md:h-64 rounded-full shadow-lg object-cover mb-6"
      />

      <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4">
        Victor ❤️ Amanda
      </h1>

      <p className="text-lg md:text-xl text-gray-600 max-w-md mb-6">
        Uma história de amor que se tornou realidade.
      </p>

      <div className="bg-white/70 backdrop-blur-sm px-6 py-4 rounded-xl shadow-md border border-pink-100">
        <p className="text-pink-700 font-medium text-lg">
          Estamos juntos há:
        </p>
        <p className="text-2xl font-bold text-pink-600 mt-2">
          {elapsed.years > 0 && `${elapsed.years} ano${elapsed.years > 1 ? "s" : ""}, `}
          {elapsed.days} dias, {elapsed.hours}h {elapsed.minutes}m {elapsed.seconds}s
        </p>
      </div>
    </section>
  );
}