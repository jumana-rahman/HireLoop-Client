import JobCard from "@/components/jobs/JobCard";
import JobFilters from "@/components/jobs/JobFilters";
import { getJobs } from "@/lib/api/jobs";

export default async function JobsPage({ searchParams }) {
    
    // Await searchParams as required in recent Next.js versions
    const params = await searchParams;
    const searchQuery = (params.search || "").toLowerCase();
    const typeQuery = params.jobType || "all";
    const workplaceQuery = params.workplace || "all";

    const data = await getJobs();
    const jobs = Array.isArray(data) ? data : data?.jobs ?? [];

    // Server-side filtering logic
  const filteredJobs = jobs.filter((job) => {
    // 1. Text Search matching Title or Company Name
    const matchesSearch =
      !searchQuery ||
      job.jobTitle?.toLowerCase().includes(searchQuery) ||
      job.companyName?.toLowerCase().includes(searchQuery);

    // 2. Job Type Match
    const matchesType = typeQuery === "all" || job.jobType === typeQuery;

    // 3. Remote vs Onsite Match
    const matchesWorkplace =
      workplaceQuery === "all" ||
      (workplaceQuery === "remote" && job.isRemote === true) ||
      (workplaceQuery === "onsite" && job.isRemote === false);

    return matchesSearch && matchesType && matchesWorkplace;
  });

  return (
    <div className="p-8 bg-black min-h-screen text-white">
      {/* Top Header section */}
      <div className="max-w-7xl mx-auto mb-6 pt-36">
        <h1 className="text-3xl font-bold mb-1">Find Your Next Role</h1>
        <p className="text-gray-400 text-sm">
          Showing {filteredJobs.length} of {jobs.length} listings
        </p>
      </div>

      {/* Embedded Search and Selector Component */}
      <JobFilters />

      {/* Grid Display Layer */}
      {filteredJobs.length > 0 ? (
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center items-stretch">
          {filteredJobs.map((jobItem) => (
            <JobCard
            key={jobItem._id}
            job={jobItem}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 max-w-7xl mx-auto border border-dashed border-[#27272a] rounded-[24px]">
          <p className="text-[#a1a1aa] text-lg">No job opportunities match your selected criteria.</p>
        </div>
      )}
    </div>

    // <div className="p-8 bg-black min-h-screen text-white">
    //   {/* Page Header section */}
    //   <div className="max-w-7xl mx-auto mb-8 pt-36">
    //     <h1 className="text-3xl font-bold mb-2">Available Job Openings</h1>
    //     <p className="text-gray-400 text-sm">Total jobs listed: {jobs.length}</p>
    //   </div>

    //   {/* Responsive Grid Layout */}
    //   <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center items-stretch">
    //     {jobs && jobs.map((jobItem) => (
    //       <JobCard
    //         key={jobItem._id}
    //         job={jobItem}
    //       />
    //     ))}
    //   </div>
    // </div>
  );
}