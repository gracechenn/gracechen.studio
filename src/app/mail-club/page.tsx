import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { ButtonLink } from "@/components/ui/Button";

const description =
  "Join the Splendid Mail Club — each month Grace Chen mails a mini art print of a recent oil painting, a letter, a calendar, and seasonal goodies. US shipping only.";

export const metadata: Metadata = {
  title: "Splendid Mail Club",
  description,
  alternates: { canonical: "/mail-club" },
  openGraph: {
    title: "Splendid Mail Club · Grace Chen",
    description,
    url: "/mail-club",
  },
};

const ROW_PHOTOS = [
  { src: "/assets/mail-club/mail-club-2.jpg", width: 1200, height: 1600 },
  { src: "/assets/mail-club/mail-club-3.jpg", width: 1200, height: 1600 },
  { src: "/assets/mail-club/mail-club-4.jpg", width: 1200, height: 1600 },
];

const BOTTOM_PHOTO = {
  src: "/assets/mail-club/mail-club-1.jpg",
  width: 1600,
  height: 1600,
};

export default function MailClubPage() {
  return (
    <PageShell>
      <div className="mx-auto w-full max-w-[520px] px-6 pt-10 pb-24 text-center sm:pt-16">
        <h1>
          <Image
            src="/assets/mail-club/splendid-mail-club-wordmark.png"
            alt="The Splendid Mail Club"
            width={621}
            height={111}
            priority
            className="mx-auto h-auto w-full max-w-[360px]"
          />
        </h1>

        <p className="mt-5 type-body-2 text-ink">
          Each month I&rsquo;ll send you a mini art print of one of my latest
          oil paintings, usually of the beach, the ocean, and the scenes that
          make summer feel endless.
        </p>

        <div className="mt-8 flex justify-center">
          <ButtonLink
            href="https://buy.stripe.com/6oU4gs6t807G8s5exZ9fW01"
            target="_blank"
            rel="noopener noreferrer"
          >
            Subscribe
          </ButtonLink>
        </div>

        <div className="mt-10 w-full overflow-hidden rounded-[8px] aspect-[9/14]">
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/assets/mail-club/mail-club.mp4" type="video/mp4" />
          </video>
        </div>

        <section className="mt-12 text-left">
          <h2 className="type-label text-ink">What&rsquo;s inside</h2>
          <p className="mt-3 type-body-2 text-ink">
            An art print, a letter on the inspiration behind the piece, monthly
            calendar, assembly materials, and goodies that change each month.
          </p>

          <div className="relative left-1/2 mt-12 w-screen max-w-[720px] -translate-x-1/2 px-6">
            <div className="grid grid-cols-3 gap-3">
              {ROW_PHOTOS.map((photo) => (
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  className="h-auto w-full rounded-[8px]"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 text-left">
          <h2 className="type-label text-ink">Frequently Asked Questions</h2>
          <div className="mt-3">
            <details className="group border-t border-hairline">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-3 type-body-1 text-ink list-none [&::-webkit-details-marker]:hidden">
                When will my mail arrive?
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">&minus;</span>
              </summary>
              <p className="mt-1 pb-3 type-body-2 text-ink-muted">
                Sign-ups close on the 15th of each month. I&rsquo;ll ship the
                packages during the last week of each month, so it should arrive
                in first week of the next month.
              </p>
            </details>

            <details className="group border-t border-hairline">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-3 type-body-1 text-ink list-none [&::-webkit-details-marker]:hidden">
                Is there tracking?
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">&minus;</span>
              </summary>
              <p className="mt-1 pb-3 type-body-2 text-ink-muted">
                No, everything is sent as regular stamped mail which has no
                tracking number.
              </p>
            </details>

            <details className="group border-t border-hairline">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-3 type-body-1 text-ink list-none [&::-webkit-details-marker]:hidden">
                Do you ship internationally?
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">&minus;</span>
              </summary>
              <p className="mt-1 pb-3 type-body-2 text-ink-muted">
                Sorry :( I currently ship to US only.
              </p>
            </details>

            <details className="group border-t border-hairline">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-3 type-body-1 text-ink list-none [&::-webkit-details-marker]:hidden">
                How do I update my shipping address?
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">&minus;</span>
              </summary>
              <p className="mt-1 pb-3 type-body-2 text-ink-muted">
                You can update it anytime through the{" "}
                <a
                  href="https://billing.stripe.com/p/login/aFacMY3gW6w4fUx61t9fW00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline transition-colors hover:text-ink-muted"
                >
                  customer portal
                </a>
                , or if you run into trouble, email me at{" "}
                <a
                  href="mailto:gracechen567@gmail.com"
                  className="transition-colors hover:text-ink-muted"
                >
                  gracechen567@gmail.com
                </a>{" "}
                and I can help update.
              </p>
            </details>

            <details className="group border-t border-hairline">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-3 type-body-1 text-ink list-none [&::-webkit-details-marker]:hidden">
                When am I billed, and how do I cancel?
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">&minus;</span>
              </summary>
              <p className="mt-1 pb-3 type-body-2 text-ink-muted">
                You&rsquo;re billed $11 on the same day each month, starting the
                day you subscribe. To cancel or make changes, use the link in
                your Stripe receipt. If you cancel, you&rsquo;ll still
                receive mail through the end of the month you&rsquo;ve already
                paid for.
              </p>
            </details>
          </div>
        </section>

        <Image
          src={BOTTOM_PHOTO.src}
          alt=""
          width={BOTTOM_PHOTO.width}
          height={BOTTOM_PHOTO.height}
          className="mx-auto mt-16 h-auto w-full rounded-[8px]"
        />
      </div>
    </PageShell>
  );
}
