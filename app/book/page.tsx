import type { Metadata } from "next";
import { BookingView } from "@/components/booking/BookingView";

export const metadata: Metadata = {
  title: "Book a consultation · Spine & Joint Clinic",
  description: "Book a spine & joint specialist consultation in about two minutes.",
};

export default function BookPage() {
  return <BookingView />;
}
