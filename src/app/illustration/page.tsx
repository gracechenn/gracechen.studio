import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CategoryGallery } from "@/components/artwork/CategoryGallery";
import { illustrationColumns } from "@/data/artworkCategories";

const description =
  "Illustrations and digital studies by Grace Chen — figure drawings, portrait studies, and value sketches exploring light, form, and everyday character.";

export const metadata: Metadata = {
  title: "Illustration",
  description,
  alternates: { canonical: "/illustration" },
  openGraph: {
    title: "Illustration · Grace Chen",
    description,
    url: "/illustration",
  },
};

export default function IllustrationPage() {
  return (
    <PageShell>
      <CategoryGallery columns={illustrationColumns} />
    </PageShell>
  );
}
