"use client";

import React from 'react';
import { Table, Link, Tooltip, Chip } from '@heroui/react';
import { ArrowUpRightFromSquare, Envelope, Calendar, FileText } from '@gravity-ui/icons';

const ApplicationsTable = ({ jobs }) => {
  // Helper to format date cleanly
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Table aria-label="Job Applications Table" className="mt-4">
      <Table.ScrollContainer>
        <Table.Content>
          <Table.Header>
            <Table.Column>JOB TITLE</Table.Column>
            <Table.Column>COMPANY</Table.Column>
            <Table.Column>APPLICANT</Table.Column>
            <Table.Column>RESUME</Table.Column>
            <Table.Column>NOTES & COVER LETTER</Table.Column>
            <Table.Column>APPLIED DATE</Table.Column>
          </Table.Header>
          <Table.Body emptyContent={"No applications found."}>
            {jobs.map((job) => (
              <Table.Row key={job._id?.$oid || job._id}>
                {/* Job Title */}
                <Table.Cell className="font-semibold text-foreground">
                  {job.jobTitle}
                </Table.Cell>

                {/* Company Name */}
                <Table.Cell>
                  <Chip size="sm" variant="flat" color="primary">
                    {job.companyName}
                  </Chip>
                </Table.Cell>

                {/* Applicant Details */}
                <Table.Cell>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium text-small">{job.applicantName}</span>
                    <span className="text-tiny text-default-400 flex items-center gap-1">
                      <Envelope size={12} /> {job.applicantEmail}
                    </span>
                  </div>
                </Table.Cell>

                {/* Resume Link */}
                <Table.Cell>
                  {job.resumeLink ? (
                    <Link
                      isExternal
                      href={job.resumeLink}
                      size="sm"
                      className="flex items-center gap-1 text-primary hover:underline"
                    >
                      View Resume <ArrowUpRightFromSquare size={14} />
                    </Link>
                  ) : (
                    <span className="text-default-400 text-small">No Resume</span>
                  )}
                </Table.Cell>

                {/* Notes & Cover Letter Tooltip */}
                <Table.Cell>
                  <div className="flex gap-2">
                    {job.coverLetter && (
                      <Tooltip content={`Cover Letter: ${job.coverLetter}`} delay={0} closeDelay={0}>
                        <span className="cursor-pointer text-default-500 hover:text-foreground flex items-center gap-1 text-small">
                          <FileText size={16} /> Cover
                        </span>
                      </Tooltip>
                    )}
                    {job.notes && (
                      <Tooltip content={`Notes: ${job.notes}`} delay={0} closeDelay={0}>
                        <span className="cursor-pointer text-default-400 hover:text-foreground flex items-center gap-1 text-small italic">
                          Notes
                        </span>
                      </Tooltip>
                    )}
                  </div>
                </Table.Cell>

                {/* Applied At Date */}
                <Table.Cell>
                  <span className="text-default-600 text-small flex items-center gap-1.5">
                    <Calendar size={14} className="text-default-400" />
                    {formatDate(job.appliedAt)}
                  </span>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
      <Table.Footer>
        {/* Optional Pagination could go here */}
      </Table.Footer>
    </Table>
  );
};

export default ApplicationsTable;