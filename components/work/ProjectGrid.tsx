"use client";
import { useState } from "react";
import { projects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

const ALL = "All";
const groups = [ALL, ...new Set(projects.flatMap((p) => p.groups))];

export function ProjectGrid() {
  const [group, setGroup] = useState(ALL);
  const shown = group === ALL ? projects : projects.filter((p) => p.groups.includes(group));
  return (
    <>
      <div className="filters" role="group" aria-label="Filter work">
        {groups.map((g) => (
          <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}>
            {g}
          </button>
        ))}
        <p aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>
      </div>
      <div className="cards">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} showTitle />
        ))}
      </div>
    </>
  );
}
