"use client";

export default function StatCard({
  icon,
  title,
  value,
}) {
  return (
    <div className="rounded-xl border border-default-200 bg-content1 p-5 transition-all duration-300 hover:border-primary/40 hover:shadow-md">
      <div className="flex flex-col gap-4">
        {/* Icon */}
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-default-100 text-default-600">
          {icon}
        </div>

        {/* Content */}
        <div>
          <p className="text-xs text-default-500">{title}</p>
          <h3 className="mt-1 text-2xl font-semibold">{value}</h3>
        </div>
      </div>
    </div>
  );
}