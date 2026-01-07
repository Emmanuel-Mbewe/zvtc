"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/* ================= HERO SLIDER DATA ================= */
const slides = [
  {
    image: "/images/academics.jpg",
    title: "Excellence in Education",
    subtitle: "Building strong academic foundations for future success",
  },
  {
    image: "/images/Admission.jpg",
    title: "Modern Learning Environment",
    subtitle: "Qualified teachers, modern facilities, quality learning",
  },
  {
    image: "/images/Departments.jpg",
    title: "Shaping Responsible Citizens",
    subtitle: "Discipline, integrity, leadership, and innovation",
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-gray-800">
      {/* ================= HERO SLIDER ================= */}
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

              <div className="flex flex-col sm:flex-row gap-4">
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

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${
                index === current ? "bg-yellow-400" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-blue-900 mb-6">
              About Dreams Secondary School
            </h2>
            <p className="text-lg mb-4 leading-relaxed">
              Dreams Secondary School is a centre of academic excellence
              dedicated to nurturing learners intellectually, morally, and
              socially. We prepare students for national examinations and life
              beyond school.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Through committed teachers, structured discipline, and a
              supportive environment, we help learners discover their talents
              and achieve their dreams.
            </p>
            <Link
              href="/about"
              className="text-blue-700 font-semibold hover:underline"
            >
              Read more →
            </Link>
          </div>

          <div className="bg-blue-50 p-8 rounded-2xl shadow">
            <h3 className="text-2xl font-semibold text-blue-900 mb-4">
              Our Core Values
            </h3>
            <ul className="space-y-3 text-lg">
              <li>✔ Academic Excellence</li>
              <li>✔ Discipline & Integrity</li>
              <li>✔ Respect & Responsibility</li>
              <li>✔ Innovation & Creativity</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= HIGHLIGHTS ================= */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-blue-900 mb-14">
            Explore Our School
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Academics",
                image: "/images/academics.jpg",
                link: "/academics",
              },
              {
                title: "Admissions",
                image: "/images/admissions.jpg",
                link: "/admissions",
              },
              {
                title: "Departments",
                image: "/images/departments.jpg",
                link: "/departments",
              },
              {
                title: "News & Events",
                image: "/images/news.jpg",
                link: "/news",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className="group relative overflow-hidden rounded-2xl shadow-lg"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-blue-900/60 group-hover:bg-blue-900/75 transition"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATISTICS ================= */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">
            Our School at a Glance
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-5xl font-extrabold text-yellow-400">500+</h3>
              <p className="text-lg mt-2">Students</p>
            </div>
            <div>
              <h3 className="text-5xl font-extrabold text-yellow-400">30+</h3>
              <p className="text-lg mt-2">Teachers</p>
            </div>
            <div>
              <h3 className="text-5xl font-extrabold text-yellow-400">10+</h3>
              <p className="text-lg mt-2">Departments</p>
            </div>
            <div>
              <h3 className="text-5xl font-extrabold text-yellow-400">95%</h3>
              <p className="text-lg mt-2">Pass Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="py-20 bg-yellow-500 text-blue-900">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Begin Your Journey With Us
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Enrol at Dreams Secondary School and be part of a community that
            values excellence, discipline, and success.
          </p>
          <Link
            href="/admissions"
            className="px-10 py-4 bg-blue-900 text-white rounded-full text-lg font-semibold hover:bg-blue-800 transition"
          >
            Apply for Admission
          </Link>
        </div>
      </section>
    </div>
  );
}
