import { getJobById } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';
import { redirect } from 'next/navigation';
import React from 'react';
import JobApply from './JobApply';
import { getApplicationByApplicant } from '@/lib/api/applications';
import Link from 'next/link';
import { ArrowLeft, CrownDiamond } from '@gravity-ui/icons';
import { getPlanById } from '@/lib/api/plans';

const ApplePage = async ({ params }) => {
    const { id } = await params;
    const user = await getUserSession();

    if (!user) {
        redirect(`/login?redirect=/jobs/${id}/apply`);
    }

    if (user.role !== 'seeker') {
        return (
            <div className='w-full min-h-screen bg-black flex flex-col justify-center items-center text-white p-6'>
                <div className="max-w-md w-full bg-[#121212] border border-[#27272a] rounded-[24px] p-8 text-center shadow-xl">
                    <p className='text-zinc-200 text-xl font-bold mb-2'>Access Denied</p>
                    <p className='text-zinc-400 text-sm m-0 leading-relaxed'>
                        Only job seekers can apply for positions. Please sign in with a seeker account to proceed.
                    </p>
                    <Link href="/jobs" className="mt-6 inline-flex items-center gap-2 text-white font-medium text-sm bg-zinc-800 hover:bg-zinc-700 px-5 h-10 rounded-xl transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Jobs</span>
                    </Link>
                </div>
            </div>
        );
    }

    const applications = await getApplicationByApplicant(user.id);

    const plan = await getPlanById(user?.plan || 'seeker_free');

    const job = await getJobById(id);
    const hasReachedLimit = applications.length >= plan.maxApplicationPerMonth;

    return (
        <div className="min-h-screen bg-black text-white pt-24 pb-16 px-4 md:px-8">
            <div className="max-w-2xl mx-auto flex flex-col gap-8">
                
                {/* Back to Job Details Navigation */}
                <Link 
                    href={`/jobs/${id}`} 
                    className="inline-flex items-center gap-2 text-zinc-400 hover:text-white text-sm transition-colors self-start"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to job details</span>
                </Link>

                {/* Subscription Quota Usage Card */}
                <div className={`border rounded-[24px] p-6 shadow-md transition-all ${
                    hasReachedLimit 
                        ? 'bg-amber-500/5 border-amber-500/20' 
                        : 'bg-[#121212] border-[#27272a]'
                }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                                Monthly Usage ({plan.name})
                            </span>
                            <h2 className="text-xl font-bold text-white m-0 flex items-center gap-2">
                                <span>Applied so far:</span>
                                <span className={hasReachedLimit ? "text-amber-400" : "text-white"}>
                                    {applications.length}
                                </span>
                                <span className="text-zinc-600 font-normal">/</span>
                                <span className="text-zinc-400 font-normal">{plan.maxApplicationPerMonth}</span>
                            </h2>
                        </div>

                        {/* Upgrade CTA Panel */}
                        <div className="flex flex-col gap-1 sm:items-end">
                            <p className="text-xs text-zinc-400 m-0">Need more submissions?</p>
                            <Link 
                                href="/plans" 
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors group mt-0.5"
                            >
                                <CrownDiamond className="w-4 h-4 text-amber-400" />
                                <span>View Premium Plans</span>
                                <span className="transform group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                            </Link>
                        </div>
                    </div>

                    {/* Simple visual progress status line */}
                    <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-4 overflow-hidden">
                        <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                                hasReachedLimit ? 'bg-amber-500' : 'bg-white'
                            }`}
                            style={{ width: `${Math.min((applications.length / plan.maxApplicationPerMonth) * 100, 100)}%` }}
                        />
                    </div>
                </div>

                {/* Application Form Control Layer */}
                {hasReachedLimit ? (
                    <div className="bg-[#121212] border border-dashed border-amber-500/20 rounded-[24px] p-8 text-center flex flex-col items-center gap-3">
                        <p className="text-amber-400 font-medium text-lg m-0">Monthly Limit Reached</p>
                        <p className="text-zinc-400 text-sm max-w-md m-0 leading-relaxed">
                            You have consumed your limit of {plan.maxApplicationPerMonth} applications for this billing cycle under the {plan.name}. Please upgrade your account layout to submit additional applications.
                        </p>
                        <Link 
                            href="/plans" 
                            className="mt-2 bg-white text-black font-semibold h-11 px-6 rounded-full text-sm inline-flex items-center justify-center hover:bg-zinc-200 transition-colors"
                        >
                            Upgrade Subscription
                        </Link>
                    </div>
                ) : (
                    /* Render standard form component */
                    <JobApply applicant={user} job={job} />
                )}
                
            </div>
        </div>
    );
};

export default ApplePage;