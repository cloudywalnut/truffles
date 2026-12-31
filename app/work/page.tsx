import type { Metadata } from "next";
import { PageHead } from "@/components/ui/PageHead";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { pageText } from "@/content/pages";

const text = pageText.work;
export const metadata: Metadata = { title: "Work", description: text.description };

export default function WorkPage() {
  return (
    <>
      <PageHead title={text.title}>{text.intro}</PageHead>
      <div className="wrap work">
        <ProjectGrid />
      </div>
    </>
  );
}
