

import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Button, Card, Separator } from '@heroui/react';
import { CircleCheck, Envelope, ArrowLeft, Check } from '@gravity-ui/icons';
import { stripe } from '@/lib/stripe';
import { createSubscription } from '@/lib/actions/subscriptions';

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id)
    throw new Error('Please provide a valid session_id (`cs_test_...`)');

  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ['line_items', 'payment_intent'],
  });

  const { status, customer_details, amount_total, metadata, currency } = session;
  const customerEmail = customer_details?.email;

  if (status === 'open') {
    return redirect('/');
  }

  // Format total paid cleanly (Stripe passes amounts in cents)
  const formattedTotal = amount_total 
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format(amount_total / 100)
    : null;

  if (status === 'complete') {
    const subsInfo = {
        email: customerEmail,
        planId: metadata.planId,
    }

    // update the user table about the new plan
    const result = await createSubscription(subsInfo);

    return (
      <div className="pt-36 min-h-screen bg-black">
            <div className=" text-white flex flex-col items-center justify-center p-4 md:p-8">
                <Card className="max-w-md w-full bg-[#121212] border border-[#27272a] rounded-[24px] p-6 md:p-8 text-center shadow-2xl flex flex-col items-center">
                
                {/* Animated/Glowing Success Icon */}
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                    <CircleCheck className="w-7 h-7" />
                </div>

                {/* Heading */}
                <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white m-0">
                    Payment Successful!
                </h1>
                <p className="text-zinc-400 text-sm mt-2 m-0 max-w-xs">
                    Thank you for your purchase. Your account features have been instantly provisioned.
                </p>

                {/* Mini Invoice Summary Block */}
                {formattedTotal && (
                    <div className="w-full bg-[#1e1e1f] border border-[#27272a] rounded-xl p-4 my-6 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-zinc-400">
                        <Check className="w-4 h-4" />
                        <span>Amount Paid:</span>
                    </div>
                    <span className="font-bold text-white text-base">{formattedTotal}</span>
                    </div>
                )}

                {/* Explanatory details text */}
                <p className="text-sm text-zinc-300 leading-relaxed m-0 text-left w-full">
                    We appreciate your business! A confirmation receipt and invoice email will be delivered to{' '}
                    <span className="text-white font-semibold underline decoration-zinc-600">{customerEmail}</span> shortly.
                </p>

                <Separator className="bg-[#27272a] my-6 w-full" />

                {/* Support Info Footer */}
                <div className="flex items-start gap-2 text-xs text-zinc-500 text-left w-full mb-6">
                    <Envelope className="w-4 h-4 shrink-0 mt-0.5 text-zinc-600" />
                    <p className="m-0">
                    Have questions regarding your premium features or billing invoice cycle? Let us know at{' '}
                    <a href="mailto:orders@example.com" className="text-zinc-300 hover:text-white font-medium underline transition-colors">
                        orders@example.com
                    </a>.
                    </p>
                </div>

                {/* Dynamic Core Redirect Buttons */}
                <div className="w-full flex flex-col gap-2">
                    <Link href="/jobs" className="w-full">
                        <Button
                            className="w-full bg-white text-black font-semibold h-11 rounded-xl text-sm hover:bg-zinc-200 transition-all"
                        >
                            Go to Job Listings
                        </Button>
                    </Link>

                    <Link href="/" className="w-full">
                        <Button
                            variant="flat"
                            className="w-full bg-transparent text-zinc-400 hover:text-white h-11 rounded-xl text-sm flex items-center justify-center gap-2 transition-all"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Return Home</span>
                        </Button>
                    </Link>
                </div>

                </Card>
            </div>
      </div>
    );
  }
}