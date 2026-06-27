"use client";
import { useSession } from '@/lib/auth-client';
import React from 'react';
import {
  FileText,
  Persons,
  Thunderbolt,
  CircleCheck,
} from "@gravity-ui/icons";
import { motion } from "framer-motion";
import DashboardStats from '@/components/dashboard/DashboardStats';

const RecruiterPage = () => {
    const {data: session, isPending} = useSession();

    if(isPending){
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {[...Array(4)].map((_, i) => (
                    <div
                        key={i}
                        className="h-32 animate-pulse rounded-xl border border-default-200 bg-default-100"
                    />
                    ))}
                </div>

                <div className="h-80 animate-pulse rounded-xl border border-default-200 bg-default-100" />
            </div>
        );
    }

    const stats = [
        {
            title: "Total Job Posts",
            value: 48,
            icon: <FileText width={18} height={18} />,
        },
        {
            title: "Total Applicants",
            value: "1,284",
            icon: <Persons width={18} height={18} />,
        },
        {
            title: "Active Jobs",
            value: 18,
            icon: <Thunderbolt width={18} height={18} />,
        },
        {
            title: "Jobs Closed",
            value: 32,
            icon: <CircleCheck width={18} height={18} />,
        },
    ];

    const user = session?.user;
    console.log('Session data in RecruiterPage: ', session);
    return (
        <div className='max-w-7xl mx-auto px-5'>
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                >
                <h1 className="pb-2 pl-3 text-2xl font-bold">
                    Welcome Back, {user?.name}
                </h1>

                <p className="pl-3 text-default-500 pb-6">
                    Here&apos;s an overview of your dashboard.
                </p>
            </motion.div>
            <DashboardStats stats={stats} />
        </div>
    );
};

export default RecruiterPage;