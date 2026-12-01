import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CategoryGallery } from "@/components/artwork/CategoryGallery";
import { paintingColumns } from "@/data/artworkCategories";

const description =
  "Oil paintings by Grace Chen — seascapes, gardens, still lifes, and quiet everyday scenes painted from photographs of daily life, in rich light and texture.";

export const metadata: Metadata = {
  title: "Painting",
  description,
  alternates: { canonical: "/painting" },
  openGraph: {
    title: "Painting · Grace Chen",
    description,
    url: "/painting",
  },
};

export default function PaintingPage() {
  return (
    <PageShell>
      <CategoryGallery columns={paintingColumns} />
    </PageShell>
  );
}
