import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a project review | Ayan AI Studio",
  description: "Describe your current challenge and the outcome you want. Request a recommendation by email.",
};

export default function StartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
