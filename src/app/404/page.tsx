import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Page Not Found - Forever Smiles",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  notFound();
}
