import type { Metadata } from "next";
import { projects } from "./projects/projects";
import ProjectBrowser from "./projects/project-browser";
import HomeV2 from "./v2/home-v2";

export const metadata: Metadata = {
  title: "Folarin Folarin — Product Designer",
  description: "Selected work across fintech, design systems, and brand.",
};

export default function Home() {
  return (
    <>
      <main className="home home-v1">
        <ProjectBrowser projects={projects} />
      </main>
      <HomeV2 />
    </>
  );
}
