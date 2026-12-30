import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { MaintenancePageView } from "@/features/maintenance";

export const metadata: Metadata = {
  title: `Maintenance — ${SITE_METADATA.name}`,
  description:
    "Dinesh Kumar is temporarily unavailable during scheduled maintenance. Please check back shortly or write to hello@Dinesh.Kumar.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenancePage() {
  return <MaintenancePageView />;
}
