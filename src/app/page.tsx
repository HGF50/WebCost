import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  ContactSection,
  MethodSection,
  Presentation,
  ServicesPreview,
  WorkPreview,
} from "@/components/home/Sections";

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
      <MethodSection />
      <ContactSection />
    </>
  );
}
