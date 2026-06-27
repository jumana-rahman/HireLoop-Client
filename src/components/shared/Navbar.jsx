"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { useState } from "react";
import Image from "next/image";
import { signOut, useSession } from "@/lib/auth-client";
import { toast } from "react-toastify";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {data: session, isPending} = useSession();
  // console.log("Session data in Navbar", session, "Is Pending", isPending);
  const user = session?.user;

  const router = useRouter();

  const handleSignOut= async () => {
    await signOut();
    router.push("/login");
    toast.success("Logged Out!")
    router.refresh();
  }

  const navLinks = [
    { name: "Browse Jobs", href: "/jobs" },
    { name: "Company", href: "/company" },
    { name: "Pricing", href: "/plans" },
  ];

  const dashboardLinks = {
    seeker: "/dashboard/seeker",
    recruiter: "/dashboard/recruiter",
    admin: "/dashboard/admin",
  }

  if(user?.email){
    navLinks.push(
      {
        name: "Dashboard",
        href: dashboardLinks[user?.role || "seeker"]
      }
    )
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 md:px-6 py-4">
  <div className="mx-auto max-w-7xl">
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 sm:px-6 md:px-8 py-4 backdrop-blur-xl">

      {/* Logo */}
        <Link href="/" className="flex items-center">
            <Image
                src="/logo.png"
                alt="HireLoop Logo"
                width={140}
                height={40}
                priority
            />
        </Link>

      {/* Desktop Menu */}
      <div className="hidden items-center gap-8 md:flex">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`relative text-sm font-medium transition ${
              pathname === link.href
                ? "text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {link.name}
            {pathname === link.href && (
              <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-violet-500" />
            )}
          </Link>
        ))}

        <div className="h-5 w-px bg-white/20" />

        {
          user ? 
          <>
            Hi, {user.name} 
            <Button onClick={handleSignOut} className={`text-white`}>Sign out</Button>
          </>
          :
          <Link
          href="/login"
          className={`text-sm font-medium transition ${
            pathname === "/login"
              ? "text-violet-400"
              : "text-gray-400 hover:text-violet-400"
          }`}
        >
          Sign In
        </Link>}

        <Button className="bg-linear-to-r from-violet-600 to-indigo-600 px-6 text-white rounded-lg">
          <Link href={"/signup"}>
            Get Started
          </Link>
        </Button>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {isMenuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>
    </div>

    {/* Mobile Menu */}
    {isMenuOpen && (
      <div className="mt-2 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl md:hidden">
        <div className="flex flex-col p-4">

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`py-3 text-sm font-medium ${
                pathname === link.href
                  ? "text-violet-400"
                  : "text-gray-300"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <div className="my-3 h-px bg-white/10" />

          <Link
            href="/login"
            onClick={() => setIsMenuOpen(false)}
            className={`py-3 text-sm font-medium ${
              pathname === "/login"
                ? "text-violet-400"
                : "text-gray-300"
            }`}
          >
            Sign In
          </Link>

          <Button className="mt-3 bg-linear-to-r from-violet-600 to-indigo-600 text-white rounded-lg">
            <Link href={"/signup"}>
              Get Started
            </Link>
          </Button>
        </div>
      </div>
    )}
  </div>
</nav>
  );
}