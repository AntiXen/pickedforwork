"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

export type FinderJob = {
  hub: string;
  job: string;
  accent: string;
  ink: string;
  tasks: { task: string; pick: string; why: string; href: string }[];
};

// "I'm a [job] and I need to [task]" -> the pick from that guide's verdict.
// Data comes from each post's `finder` frontmatter, so it grows as posts are added.
export function ToolFinder({ jobs }: { jobs: FinderJob[] }) {
  const [jobIdx, setJobIdx] = useState(0);
  const [taskIdx, setTaskIdx] = useState(0);
  const job = jobs[jobIdx];
  const result = useMemo(() => job?.tasks[taskIdx] ?? job?.tasks[0], [job, taskIdx]);

  if (!job || !result) return null;

  return (
    <div className="finder">
      <p className="finder-sentence">
        <span>I'm a</span>
        <label className="sr-only" htmlFor="finder-job">Your job</label>
        <select
          id="finder-job"
          value={jobIdx}
          onChange={(e) => {
            setJobIdx(Number(e.target.value));
            setTaskIdx(0);
          }}
        >
          {jobs.map((j, i) => (
            <option key={j.hub} value={i}>
              {j.job}
            </option>
          ))}
        </select>
        <span>and I need to</span>
        <label className="sr-only" htmlFor="finder-task">Your task</label>
        <select id="finder-task" value={taskIdx} onChange={(e) => setTaskIdx(Number(e.target.value))}>
          {job.tasks.map((t, i) => (
            <option key={t.task} value={i}>
              {t.task}
            </option>
          ))}
        </select>
      </p>
      <Link
        href={result.href}
        className="finder-result"
        key={`${jobIdx}-${taskIdx}`}
        style={{ ["--block" as string]: job.accent, ["--block-ink" as string]: job.ink }}
      >
        <span className="finder-initial" aria-hidden="true">
          {result.pick.charAt(0)}
        </span>
        <span className="finder-body">
          <span className="finder-label">Our pick</span>
          <span className="finder-pick">{result.pick}</span>
          <span className="finder-why">{result.why}</span>
        </span>
        <span className="finder-cta">
          Read the verdict <ArrowRight size={16} aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
