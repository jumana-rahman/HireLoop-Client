"use client";

import React from "react";
import { Card, Chip, Link } from "@heroui/react";
import { FileDollar, ArrowRight, MapPin } from "@gravity-ui/icons";
import Image from "next/image";

export default function JobCard({job}) {
  // Destructure variables from props with fallbacks
  const {
    _id,
    jobTitle = "Position Title",
    companyName = "Company Name",
    companyLogo = "",
    minSalary,
    maxSalary,
    currency = "USD",
    location = "Location",
    isRemote = false,
    deadline,
    responsibilities,
    requirements,
  } = job;

  // Guard clause in case the prop isn't passed or is loading
  if (!job) return null;

  // Format currency symbols cleanly
  const currencySymbol = currency === "USD" ? "$" : currency === "EUR" ? "€" : `${currency} `;

  // Helper to safely format annual salary into readable (k) format
  const formatSalary = (val) => {
    if (!val) return "";
    const num = Number(val);
    return num >= 1000 ? `${(num / 1000).toFixed(0)}k` : val;
  };

  // Safe fallback date formatting (without adding heavy dependencies)
  const formatDeadlineDate = (dateString) => {
    if (!dateString) return "";
    try {
      const dateObj = new Date(dateString);
      return dateObj.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch (e) {
      return dateString;
    }
  };

  // Safely extract the ID string depending on your MongoDB data hydration setup
  const jobId = job._id?.$oid || job._id;

  return (
    <Card className="max-w-105 w-full bg-[#121212] border border-[#27272a] text-white p-6 rounded-[24px] shadow-xl">
      {/* Header section containing Company logo, Job Title, and Company Name */}
      <Card.Header className="flex flex-row items-center gap-4 p-0 mb-5">
        {companyLogo && (
          <Image
            alt={`${companyName} logo`}
            src={companyLogo}
            className="w-14 h-14 object-contain bg-white p-2 rounded-full"
            width={56}
            height={56}
          />
        )}
        <div className="flex flex-col">
          <Card.Title className="text-2xl font-bold tracking-tight text-white m-0 leading-tight">
            {jobTitle}
          </Card.Title>
          <Card.Description className="text-md text-[#a1a1aa] m-0 mt-0.5 font-medium">
            {companyName}
          </Card.Description>
        </div>
      </Card.Header>

      {/* Content containing metadata tags and role summaries */}
      <Card.Content className="p-0 mb-6 flex flex-col gap-4">
        {/* Badges / Chips Row */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Location details */}
          <Chip
            startContent={<MapPin className="w-4 h-4 text-[#d4d4d8] mr-0.5" />}
            className="h-9 px-3 bg-[#1e1e1f] border border-[#27272a] text-[#e4e4e7] text-sm rounded-full"
            variant="flat"
          >
            {location} {isRemote && <span className="text-[#a1a1aa] ml-1">(Remote)</span>}
          </Chip>

          {/* Salary info */}
          {minSalary && maxSalary && (
            <Chip
              startContent={<FileDollar className="w-4 h-4 text-[#d4d4d8] mr-0.5" />}
              className="h-9 px-3 bg-[#1e1e1f] border border-[#27272a] text-[#e4e4e7] text-sm rounded-full"
              variant="flat"
            >
              {currencySymbol}{formatSalary(minSalary)} – {currencySymbol}{formatSalary(maxSalary)} /year
            </Chip>
          )}
        </div>

        {/* Dynamic Context Paragraphs */}
        <div className="text-sm text-[#d4d4d8] leading-relaxed flex flex-col gap-2">
          {responsibilities && (
            <p className="m-0">
              Join our team to {responsibilities.charAt(0).toLowerCase() + responsibilities.slice(1)}
            </p>
          )}
          {requirements && (
            <p className="m-0 text-[#a1a1aa]">
              <strong className="text-[#e4e4e7] font-medium">Requirements:</strong> {requirements}
            </p>
          )}
          {deadline && (
            <p className="m-0 text-xs text-[#71717a] mt-1">
              Apply before: {formatDeadlineDate(deadline)}
            </p>
          )}
        </div>
      </Card.Content>

      {/* Footer section acting as the Action Link */}
      <Card.Footer className="p-0 flex justify-start">
        <Link
          href={`/jobs/${jobId}`}
          className="inline-flex items-center gap-2 text-white font-semibold text-[16px] hover:text-[#e4e4e7] transition-colors"
        >
          <span>Apply Now</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </Card.Footer>
    </Card>
  );
}