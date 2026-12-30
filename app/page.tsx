import type { Metadata } from "next";
import HomeV2 from "./v2/home-v2";

export const metadata: Metadata = {
  title: "Folarin Folarin — Product Designer",
  description: "Selected work across fintech, design systems, and brand.",
};

export default function Home() {
  return (
    <HomeV2 />
  );
}
