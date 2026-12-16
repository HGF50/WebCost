import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  ApproachStrip,
  Presentation,
  ServicesPreview,
  WorkPreview,
} from "@/components/home/Sections";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "WebCost — Digital Studio | Sites web, e-commerce et applications",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Presentation />
      <ServicesPreview />
      <WorkPreview />
      <ApproachStrip />
      <CtaBand />
    </>
  );
}
