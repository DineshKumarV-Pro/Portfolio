import type { Metadata } from "next";
import { InsightsListing } from "@/components/insights-listing";

export const metadata: Metadata = {
  title: "Insights — Dinesh Kumar",
  description:
    "Working notes and draft templates on engineering, product building, and interface systems.",
};

export default function InsightsPage() {
  return <InsightsListing />;
}
