import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/DashboardView";

export const metadata: Metadata = {
  title: "Patient dashboard · Spine & Joint Clinic",
  description: "Track your recovery, pain trend, appointments, and rehab plan in one place.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
