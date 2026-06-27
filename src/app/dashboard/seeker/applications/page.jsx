import { getApplicationByApplicant } from '@/lib/api/applications';
import { getUserSession } from '@/lib/core/session';
import React from 'react';
import ApplicationsTable from '@/components/dashboard/ApplicationsTable'; // Adjust path as needed

const ApplicationsPage = async () => {
    const user = await getUserSession();
    const jobs = await getApplicationByApplicant(user.id) || [];

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">Applications</h1>
                    <p className="text-small text-default-500">
                        Manage and track your submitted job applications.
                    </p>
                </div>
                <div className="bg-default-100 text-default-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                    Total: {jobs.length}
                </div>
            </div>

            {/* Render the Hero UI Table */}
            <ApplicationsTable jobs={jobs} />
        </div>
    );
};

export default ApplicationsPage;