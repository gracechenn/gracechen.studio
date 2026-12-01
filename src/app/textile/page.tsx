import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CategoryGallery } from "@/components/artwork/CategoryGallery";
import { textileColumns } from "@/data/artworkCategories";

const description =
  "Textile works by Grace Chen — hand-sewn and quilted fabric pieces that translate her paintings into soft, tactile, large-scale compositions.";

export const metadata: Metadata = {
  title: "Textile",
  description,
  alternates: { canonical: "/textile" },
  openGraph: {
    title: "Textile · Grace Chen",
    description,
    url: "/textile",
  },
};

export default function TextilePage() {
  return (
    <PageShell>
      <CategoryGallery columns={textileColumns} />
    </PageShell>
  );
}
