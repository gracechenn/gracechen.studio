import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ArtworkSections } from "@/components/artwork/ArtworkSections";
import { artworkSections } from "@/data/artworkCategories";

const description =
  "Explore the full body of work by Grace Chen: oil paintings of seascapes and gardens, figure and still-life illustrations, and hand-sewn textile pieces.";

export const metadata: Metadata = {
  title: "Artwork",
  description,
  alternates: { canonical: "/artwork" },
  openGraph: {
    title: "Artwork · Grace Chen",
    description,
    url: "/artwork",
  },
};

export default function ArtworkPage() {
  return (
    <PageShell>
      <ArtworkSections sections={artworkSections} />
    </PageShell>
  );
}
