"use client";

import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaPinterestP, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* Left Side */}
          <div className="max-w-sm">
            {/* logo image */}
            <Image
              src="/logo.png"
              alt="HireLoop"
              width={150}
              height={40}
              className="mb-6"
            />

            {/* <Link href="/" className="text-3xl font-bold">
              <span className="text-blue-500">hire</span>
              <span className="text-orange-500">loop</span>
            </Link> */}

            <p className="mt-6 text-sm leading-7 text-gray-500">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>
          </div>

          {/* Right Side Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-20">
            {/* Product */}
            <div>
              <h3 className="text-blue-500 font-medium mb-6">Product</h3>

              <ul className="space-y-4">
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Job discovery
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Worker AI
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Companies
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Salary data
                  </Link>
                </li>
              </ul>
            </div>

            {/* Navigations */}
            <div>
              <h3 className="text-blue-500 font-medium mb-6">Navigations</h3>

              <ul className="space-y-4">
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Help center
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Career library
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-blue-500 font-medium mb-6">Resources</h3>

              <ul className="space-y-4">
                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Brand Guideline
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    Newsroom
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-900 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Icons Left */}
          <div className="flex items-center gap-3">
            <Link
              href="https://www.facebook.com"
              target="_blank"
              className="w-10 h-10 rounded bg-zinc-900 flex items-center justify-center hover:bg-blue-600 transition-all duration-300"
            >
              <FaFacebookF size={16} />
            </Link>

            <Link
              href="https://www.pinterest.com"
              target="_blank"
              className="w-10 h-10 rounded bg-zinc-900 flex items-center justify-center hover:bg-blue-600 transition-all duration-300"
            >
              <FaPinterestP size={16} />
            </Link>

            <Link
              href="https://www.linkedin.com"
              target="_blank"
              className="w-10 h-10 rounded bg-zinc-900 flex items-center justify-center hover:bg-blue-600 transition-all duration-300"
            >
              <FaLinkedinIn size={16} />
            </Link>
          </div>

          {/* Copyright + Links Right */}
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 text-sm">
            <p className="text-gray-500">
              Copyright 2024 – Programming Hero
            </p>

            <div className="flex items-center gap-3">
              <Link
                href="#"
                className="hover:text-white transition-colors duration-300"
              >
                Terms & Policy
              </Link>

              <span className="text-gray-700">•</span>

              <Link
                href="#"
                className="hover:text-white transition-colors duration-300"
              >
                Privacy Guideline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}