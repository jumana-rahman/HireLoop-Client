import { getJobById } from '@/lib/api/jobs';
import React from 'react';
import { Button, Chip, Separator } from '@heroui/react';
import { 
  FileDollar, 
  Briefcase, 
  Calendar, 
  CircleCheck, 
  Star, 
  ArrowLeft, 
  MapPin
} from '@gravity-ui/icons';
import Link from 'next/link';
import Image from 'next/image';

const JobDetailPage = async ({ params }) => {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
        <p className="text-xl text-zinc-400 mb-4">Job listings details not found.</p>
        <Button as={Link} href="/jobs" variant="flat" className="bg-zinc-800 text-white rounded-xl">
          Back to Listings
        </Button>
      </div>
    );
  }

  // Destructure with default fallbacks
  const {
    jobTitle = "Unknown Position",
    jobType = "Full-time",
    minSalary,
    maxSalary,
    currency = "USD",
    location = "Remote",
    deadline,
    responsibilities = "",
    requirements = "",
    benefits = "",
    isRemote = false,
    companyName = "Company",
    companyLogo = "",
  } = job;

  // Currency utility helper
  const currencySymbol = currency === "USD" ? "$" : currency === "EUR" ? "€" : `${currency} `;

  // Helper formatting for salary numbers
  const formatSalary = (val) => {
    if (!val) return "";
    const num = Number(val);
    return num >= 1000 ? `${(num / 1000).toFixed(0)}k` : val;
  };

  // Safe fallback date formatter
  const formatDeadlineDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const dateObj = new Date(dateString);
      return dateObj.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white mt-32 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Back Link Button */}
        <Link 
          href="/jobs" 
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all jobs</span>
        </Link>

        {/* Hero Section Card/Container */}
        <div className="bg-[#121212] border border-[#27272a] rounded-[24px] p-6 md:p-8 mb-8 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            
            {/* Left side info section */}
            <div className="flex flex-row items-center gap-5">
              {companyLogo && (
                <Image
                  alt={`${companyName} Logo`}
                  src={companyLogo}
                  className="w-16 h-16 md:w-20 md:h-20 object-contain bg-white p-3 rounded-[20px]"
                  width={80}
                  height={80}
                />
              )}
              <div className="flex flex-col gap-1">
                <h1 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight m-0">
                  {jobTitle}
                </h1>
                <p className="text-lg text-zinc-400 font-medium m-0">
                  {companyName}
                </p>
              </div>
            </div>

            {/* Right side Apply Button */}
            <Link
            href={`/jobs/${id}/apply`} 
              className="w-full md:w-auto bg-white text-black font-semibold py-4 px-6 rounded-full text-[16px] hover:bg-zinc-200 transition-colors"
            >
              Apply Now
            </Link>
          </div>

          <Separator className="my-6 bg-[#27272a]" />

          {/* Quick Stats Badges Layer */}
          <div className="flex flex-wrap gap-3">
            <Chip className="h-9 px-3 bg-[#1e1e1f] border border-[#27272a] text-[#e4e4e7] text-sm rounded-full" variant="flat">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-zinc-400" />
                <span>{location} {isRemote && <span className="text-zinc-500 ml-0.5">(Remote)</span>}</span>
              </div>
            </Chip>

            {minSalary && maxSalary && (
              <Chip className="h-9 px-3 bg-[#1e1e1f] border border-[#27272a] text-[#e4e4e7] text-sm rounded-full" variant="flat">
                <div className="flex items-center gap-1.5">
                  <FileDollar className="w-4 h-4 text-zinc-400" />
                  <span>{currencySymbol}{formatSalary(minSalary)} – {currencySymbol}{formatSalary(maxSalary)} / yr</span>
                </div>
              </Chip>
            )}

            <Chip className="h-9 px-3 bg-[#1e1e1f] border border-[#27272a] text-[#e4e4e7] text-sm rounded-full capitalize" variant="flat">
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-zinc-400" />
                <span>{jobType.replace('-', ' ')}</span>
              </div>
            </Chip>

            <Chip className="h-9 px-3 bg-[#1e1e1f] border border-[#27272a] text-[#e4e4e7] text-sm rounded-full" variant="flat">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-zinc-400" />
                <span>Deadline: {formatDeadlineDate(deadline)}</span>
              </div>
            </Chip>
          </div>
        </div>

        {/* Detailed Layout Sections */}
        <div className="flex flex-col gap-8 bg-[#121212] border border-[#27272a] rounded-[24px] p-6 md:p-8">
          
          {/* Responsibilities Subsection */}
          {responsibilities && (
            <div className="flex flex-col gap-3">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Star className="w-5 h-5 text-zinc-400" />
                <span>Role Responsibilities</span>
              </h3>
              <p className="text-zinc-300 leading-relaxed text-base m-0 pl-7">
                {responsibilities}
              </p>
            </div>
          )}

          {responsibilities && requirements && <Separator className="bg-[#27272a]" />}

          {/* Requirements Subsection */}
          {requirements && (
            <div className="flex flex-col gap-3">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <CircleCheck className="w-5 h-5 text-zinc-400" />
                <span>Core Requirements</span>
              </h3>
              <p className="text-zinc-300 leading-relaxed text-base m-0 pl-7">
                {requirements}
              </p>
            </div>
          )}

          {requirements && benefits && <Separator className="bg-[#27272a]" />}

          {/* Benefits Subsection */}
          {benefits && (
            <div className="flex flex-col gap-3">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-zinc-400" />
                <span>Perks & Benefits</span>
              </h3>
              <p className="text-zinc-300 leading-relaxed text-base m-0 pl-7">
                {benefits}
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default JobDetailPage;