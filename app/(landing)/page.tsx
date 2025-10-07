import { InputForm } from "../(landing)/components/waitlist-form"
import { WaitlistWrapper } from "../(landing)/components/box"
import type { Metadata } from "next"
import { VideoText } from "@/components/ui/video-text"

export const metadata: Metadata = {
  title: {
    default: "Join Our Waitlist",
    template: "%s | Waitlist",
  },
  description: "Be the first to know when we launch. Join our exclusive waitlist for early access.",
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

export default function Home() {
  // Static content to replace dynamic Basehub data
  const waitlistData = {
    title: "Join Our Waitlist",
    subtitle:
      "Be the first to know when we launch. Enter your email below to get early access and exclusive updates.",
    buttonCopy: {
      idle: "Join Waitlist",
      success: "Success!",
      loading: "Joining...",
    },
    emailInput: {
      name: "email",
      type: "email",
      placeholder: "Enter your email",
      required: true,
    },
  }

  return (
    <WaitlistWrapper>
      {/* Heading */}
      <div className="space-y-1">
        <div className="relative h-[120px] w-full overflow-hidden">
          <VideoText src="https://cdn.magicui.design/ocean-small.webm" fontSize={12}>
            {waitlistData.title}
          </VideoText>
        </div>
        <div className="text-slate-10 [&>p]:tracking-tight text-pretty">
          <p>{waitlistData.subtitle}</p>
        </div>
      </div>
      {/* Form */}
      <div className="px-1 flex flex-col w-full self-stretch">
        <InputForm buttonCopy={waitlistData.buttonCopy} {...waitlistData.emailInput} />
      </div>
    </WaitlistWrapper>
  )
}
