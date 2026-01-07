"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  {
    image: "/images/academics.jpg",
    title: "Excellence in Education",
    subtitle: "Preparing students for academic and life success",
  },
  {
    image: "/images/Admissions.jpg",
    title: "Modern Learning Environment",
    subtitle: "Well-equipped classrooms and experienced teachers",
  },
  {
    image: "/images/Departments.jpg",
    title: "Shaping Future Leaders",
    subtitle: "Discipline, integrity, and innovation",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-blue-900/70"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
              {slide.title}
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl text-gray-200">
              {slide.subtitle}
            </p>

            <div className="flex gap-4 flex-col sm:flex-row">
              <Link
                href="/admissions"
                className="px-8 py-3 bg-yellow-500 text-blue-900 rounded-full font-semibold hover:bg-yellow-600 transition"
              >
                Apply Now
              </Link>
              <Link
                href="/about"
                className="px-8 py-3 border-2 border-white rounded-full font-semibold hover:bg-white hover:text-blue-900 transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-yellow-400" : "bg-white/50"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}
