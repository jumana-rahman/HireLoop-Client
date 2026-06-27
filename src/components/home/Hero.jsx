"use client";

import Image from "next/image";
import { FiSearch, FiMapPin, FiBriefcase, FiStar } from "react-icons/fi";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";

export default function Hero() {
  const stats = [
    { icon: FiBriefcase, value: "50K", label: "Active Jobs" },
    { icon: HiOutlineBuildingOffice2, value: "12K", label: "Companies" },
    { icon: FiSearch, value: "2M", label: "Job Seekers" },
    { icon: FiStar, value: "97%", label: "Satisfaction Rate" },
  ];

  return (
    <section
      className="relative overflow-hidden bg-black pt-40 bg-center bg-cover"
      style={{
        backgroundImage: "url('/globe.png')",
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Top Badge */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur-md">
            <span>💼</span>
            <span className="font-semibold text-white">50,000+</span>
            <span className="text-white/40">NEW JOBS THIS MONTH</span>
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Find Your Dream Job Today
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm text-gray-300 md:text-base">
            HireLoop connects top talent with world-class companies.
            Browse thousands of curated opportunities and land your next role —
            faster.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mx-auto mt-10 max-w-4xl relative z-10">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl md:flex-row">

            <div className="flex flex-1 items-center gap-3 px-5 py-4">
              <FiSearch className="text-gray-400 text-lg" />
              <input
                type="text"
                placeholder="Job title, skill or company"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />
            </div>

            <div className="hidden w-px bg-white/10 md:block" />

            <div className="flex flex-1 items-center gap-3 px-5 py-4">
              <FiMapPin className="text-gray-400 text-lg" />
              <input
                type="text"
                placeholder="Location or Remote"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />
            </div>

            <button className="m-2 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-500">
              <FiSearch className="text-lg" />
            </button>
          </div>

          {/* Tags */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-gray-400">Trending Position</span>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-gray-300">
              Product Designer
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-gray-300">
              AI Engineering
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-gray-300">
              Dev-ops Engineer
            </span>
          </div>
        </div>

        {/* Center Text */}
        <div className="mt-28 text-center">
          <h2 className="text-3xl font-medium leading-tight text-white">
            Assisting over 15,000 job seekers
            <br />
            find their dream positions.
          </h2>
        </div>

        {/* Stats Cards */}
        <div className="mt-16 grid gap-4 md:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-black/60 p-6 backdrop-blur-xl"
              >
                <Icon className="mb-8 h-5 w-5 text-white/80" />

                <h3 className="text-5xl font-bold text-white">
                  {item.value}
                </h3>

                <p className="mt-3 text-sm text-gray-400">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}