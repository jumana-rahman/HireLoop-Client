"use client";

import React, { useState } from 'react';
import { Form, Button, TextField, Label, Input, Description, FieldError, Card } from '@heroui/react';
import { Paperclip, FileText, LayoutList, Check, ArrowUpRight } from '@gravity-ui/icons';
import { submitApplication } from '@/lib/actions/applications';
import { toast } from 'react-toastify';

const JobApply = ({ job, applicant }) => {
  const [resumeLink, setResumeLink] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Simple state submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const applicationPayload = {
      jobId: job?._id?.$oid || job?.id,
      jobTitle: job?.jobTitle,
      companyName: job?.companyName,
      applicantId: applicant?._id || applicant?.id,
      applicantName: applicant?.name || "Anonymous Applicant",
      applicantEmail: applicant?.email,
      resumeLink,
      coverLetter,
      notes,
      status: 'Applied',
      appliedAt: new Date().toISOString()
    };

    // Simulate standard server/API action latency delay
    setTimeout(() => {
      console.log('Submitted Application Details:', applicationPayload);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);

    const res = await submitApplication(applicationPayload);

    if (res?.insertedId) {
        toast.success('Application submitted successfully!');

        setResumeLink('');
        setCoverLetter('');
        setNotes('');

        setIsSuccess(true);
    }
  };

  const handleReset = () => {
    setResumeLink('');
    setCoverLetter('');
    setNotes('');
    setIsSuccess(false);
  };

  if (isSuccess) {
    return (
      <Card className="max-w-2xl mx-auto bg-[#121212] border border-[#27272a] text-white p-8 rounded-[24px] text-center flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-2">
          <Check className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold">Application Submitted!</h3>
        <p className="text-zinc-400 text-sm max-w-md m-0">
          Your application for <span className="text-white font-medium">{job?.jobTitle}</span> at <span className="text-white font-medium">{job?.companyName}</span> has been processed successfully.
        </p>
        <Button 
          onClick={handleReset}
          className="mt-4 bg-zinc-800 text-white rounded-xl h-10 px-6 hover:bg-zinc-700 transition-colors"
        >
          Submit Another Application
        </Button>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto bg-[#121212] border border-[#27272a] text-white p-6 md:p-8 rounded-[24px] shadow-xl">
      
      {/* Header Info Banner Summary */}
      <div className="mb-8">
        <span className="text-xs font-semibold tracking-wider text-zinc-500 uppercase block mb-1">
          Applying For Position
        </span>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white m-0">
          {job?.jobTitle || "Data Engineer"}
        </h2>
        <p className="text-zinc-400 font-medium text-sm mt-1 m-0">
          {job?.companyName || "Netflix"} &bull; {job?.location}
        </p>
      </div>

      {/* Hero UI Form Layer */}
      <Form onSubmit={handleSubmit} onReset={handleReset} className="flex flex-col gap-6">
        
        {/* Applicant Profile Insight Info (Read-only reference block) */}
        <div className="bg-[#1e1e1f] border border-[#27272a] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <Label className="text-xs text-zinc-500 font-medium block mb-0.5">Applicant Profile</Label>
            <span className="text-sm font-semibold text-zinc-200 block">{applicant?.name || "John Doe"}</span>
            <span className="text-xs text-zinc-400 block">{applicant?.email || "johndoe@example.com"}</span>
          </div>
          <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-medium self-start sm:self-center">
            Profile Synced
          </span>
        </div>

        {/* 1. Resume Link TextField (Required Input) */}
        <TextField isRequired className="w-full">
          <Label className="text-sm font-medium text-zinc-300 mb-1.5 flex items-center gap-1.5">
            <Paperclip className="w-4 h-4 text-zinc-400" />
            <span>Resume Link</span>
          </Label>
          <Input 
            type="url"
            placeholder="https://cloud-storage.com/your-resume.pdf"
            value={resumeLink}
            onChange={(e) => setResumeLink(e.target.value)}
            className="w-full h-11 px-4 bg-[#1e1e1f] border border-[#27272a] rounded-xl text-white text-sm focus:outline-none focus:border-zinc-400 transition-colors"
          />
          <Description className="text-xs text-zinc-500 mt-1">
            Provide a publicly viewable direct share link (Google Drive, Dropbox, Notion, etc.).
          </Description>
          <FieldError className="text-xs text-red-400 mt-1 block font-medium">
            Please enter a valid application resume link URL.
          </FieldError>
        </TextField>

        {/* 2. Optional Cover Letter TextField */}
        <TextField className="w-full">
          <Label className="text-sm font-medium text-zinc-300 mb-1.5 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-zinc-400" />
            <span>Cover Letter Summary <span className="text-zinc-600 font-normal">(Optional)</span></span>
          </Label>
          <Input 
            placeholder="Briefly state why you're a phenomenal fit for this position..."
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            className="w-full h-11 px-4 bg-[#1e1e1f] border border-[#27272a] rounded-xl text-white text-sm focus:outline-none focus:border-zinc-400 transition-colors"
          />
        </TextField>

        {/* 3. Optional Multi-line Notes TextField */}
        <TextField className="w-full">
          <Label className="text-sm font-medium text-zinc-300 mb-1.5 flex items-center gap-1.5">
            <LayoutList className="w-4 h-4 text-zinc-400" />
            <span>Additional Notes <span className="text-zinc-600 font-normal">(Optional)</span></span>
          </Label>
          {/* Note: Standard text elements handle rows styling gracefully inside layout */}
          <textarea
            rows={3}
            placeholder="Available start dates, visa dependencies, portfolio links, or questions..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-4 bg-[#1e1e1f] border border-[#27272a] rounded-xl text-white text-sm focus:outline-none focus:border-zinc-400 transition-colors resize-none leading-relaxed"
          />
        </TextField>

        {/* Form Interactive Actions Row */}
        <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-[#27272a]">
          <Button 
            type="reset" 
            variant="flat" 
            className="bg-transparent text-zinc-400 hover:text-white rounded-full font-medium px-5 h-11 transition-colors"
          >
            Clear Fields
          </Button>
          
          <Button 
            type="submit" 
            isLoading={isSubmitting}
            disabled={isSubmitting}
            className="bg-white text-black font-semibold h-11 px-6 rounded-full flex items-center gap-2 hover:bg-zinc-200 transition-colors disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Sending...' : 'Submit Application'}</span>
            {!isSubmitting && <ArrowUpRight className="w-4 h-4" />}
          </Button>
        </div>

      </Form>
    </Card>
  );
};

export default JobApply;