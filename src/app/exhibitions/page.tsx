import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ExhibitionsView } from "@/components/exhibitions/ExhibitionsView";

const description =
  "Exhibitions by Grace Chen, including “With Love,” a solo show presented May 3–9, 2024, with installation photographs documenting the work on display.";

export const metadata: Metadata = {
  title: "Exhibitions",
  description,
  alternates: { canonical: "/exhibitions" },
  openGraph: {
    title: "Exhibitions · Grace Chen",
    description,
    url: "/exhibitions",
  },
};

export default function ExhibitionsPage() {
  return (
    <PageShell hideFooter>
      <ExhibitionsView />
    </PageShell>
  );
}
