"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Select, Label, ListBox, TextField, InputGroup } from "@heroui/react";
import { Magnifier } from "@gravity-ui/icons";

export default function JobFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Component state driven initially by existing URL parameters
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [jobType, setJobType] = useState(searchParams.get("jobType") || "all");
  const [workplace, setWorkplace] = useState(searchParams.get("workplace") || "all");

  // Debounce search input to avoid updating URL on every single keystroke
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      updateFilters();
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [search, jobType, workplace]);

  const updateFilters = () => {
    const params = new URLSearchParams();
    
    if (search) params.set("search", search);
    if (jobType !== "all") params.set("jobType", jobType);
    if (workplace !== "all") params.set("workplace", workplace);

    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="w-full max-w-7xl mx-auto mb-10 p-6 bg-[#121212] border border-[#27272a] rounded-[24px] flex flex-col md:flex-row gap-4 items-end">
      
      {/* Search Title Field */}
      <div className="w-full md:flex-1">
        <TextField>
          <Label className="text-xs text-[#a1a1aa] font-medium mb-1.5 block">Search Jobs</Label>
          <InputGroup className="bg-[#1e1e1f] border border-[#27272a] rounded-xl text-white h-11 transition-all focus-within:border-white">
            <InputGroup.Prefix className="pl-3 flex items-center justify-center">
              <Magnifier className="w-4 h-4 text-[#a1a1aa]" />
            </InputGroup.Prefix>
            <InputGroup.Input 
              placeholder="Job title, keywords, or company..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-sm w-full h-full text-white px-3 focus:outline-none"
            />
          </InputGroup>
        </TextField>
      </div>

      {/* Job Type Select Dropdown */}
      <div className="w-full md:w-[220px]">
        <Select 
          selectedKey={jobType} 
          onSelectionChange={(key) => setJobType(key)}
        >
          <Label className="text-xs text-[#a1a1aa] font-medium mb-1.5 block">Job Type</Label>
          <Select.Trigger className="w-full h-11 px-4 bg-[#1e1e1f] border border-[#27272a] rounded-xl flex items-center justify-between text-white text-sm hover:border-[#3f3f46]">
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover className="bg-[#18181b] border border-[#27272a] rounded-xl shadow-xl p-1 min-w-[220px]">
            <ListBox>
              <ListBox.Item id="all" className="p-2 text-white hover:bg-[#27272a] rounded-lg cursor-pointer text-sm">
                <Label>All Types</Label>
              </ListBox.Item>
              <ListBox.Item id="full-time" className="p-2 text-white hover:bg-[#27272a] rounded-lg cursor-pointer text-sm">
                <Label>Full-time</Label>
              </ListBox.Item>
              <ListBox.Item id="part-time" className="p-2 text-white hover:bg-[#27272a] rounded-lg cursor-pointer text-sm">
                <Label>Part-time</Label>
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>

      {/* Workplace Select Dropdown */}
      <div className="w-full md:w-[220px]">
        <Select 
          selectedKey={workplace} 
          onSelectionChange={(key) => setWorkplace(key)}
        >
          <Label className="text-xs text-[#a1a1aa] font-medium mb-1.5 block">Workplace</Label>
          <Select.Trigger className="w-full h-11 px-4 bg-[#1e1e1f] border border-[#27272a] rounded-xl flex items-center justify-between text-white text-sm hover:border-[#3f3f46]">
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover className="bg-[#18181b] border border-[#27272a] rounded-xl shadow-xl p-1 min-w-[220px]">
            <ListBox>
              <ListBox.Item id="all" className="p-2 text-white hover:bg-[#27272a] rounded-lg cursor-pointer text-sm">
                <Label>All Workplaces</Label>
              </ListBox.Item>
              <ListBox.Item id="remote" className="p-2 text-white hover:bg-[#27272a] rounded-lg cursor-pointer text-sm">
                <Label>Remote Only</Label>
              </ListBox.Item>
              <ListBox.Item id="onsite" className="p-2 text-white hover:bg-[#27272a] rounded-lg cursor-pointer text-sm">
                <Label>Onsite Only</Label>
              </ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>

    </div>
  );
}