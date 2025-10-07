import { WaitlistWrapper } from "../components/box"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About envAI",
  description:
    "Your environmental co-pilot. Automate permits, ensure compliance, and streamline environmental reporting with AI-powered solutions.",
  openGraph: {
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  icons: ["/favicon.ico"],
}

export default function AboutPage() {
  return (
    <WaitlistWrapper>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="space-y-3">
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
            Something is brewing...
          </h1>
        </div>

        <div className="space-y-4 text-left text-slate-11 leading-relaxed text-base">
          <p>
            We're building something different. Something that understands the weight of
            environmental responsibility and the{" "}
            <strong className="text-slate-12 font-bold">friction it creates</strong>.
          </p>

          <p>
            The pieces you know, but{" "}
            <strong className="text-slate-12 font-bold">rebuilt from the ground up</strong>.
            Tailored to you. Secured beyond question. Fast in ways you haven't seen.
          </p>

          <p className="text-lg font-semibold text-slate-12">The wait is almost over.</p>
        </div>

        {/* CTA */}
        <div className="pt-4 space-y-3">
          <p className="text-sm text-slate-10">
            Ready to streamline your environmental compliance?
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-2.5 bg-slate-12 text-slate-1 rounded-lg font-medium hover:bg-slate-11 transition-colors"
          >
            Join the Waitlist
          </Link>
        </div>
      </div>
    </WaitlistWrapper>
  )
}
