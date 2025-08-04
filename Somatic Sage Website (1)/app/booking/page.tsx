import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import LogoPatternBackground from "../components/logo-pattern-background"

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] relative">
      {/* Global Logo Pattern Background */}
      <LogoPatternBackground variant="sage" intensity="ultra-light" size="medium" />

      {/* Header */}
      <header className="bg-[#FAF7F2] border-b border-[#E6D6C0] py-6 relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center space-x-2 text-[#33305B] hover:text-[#A7B99C] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            <div className="flex items-center space-x-3">
              <Image src="/somatic-sage-logo.png" alt="Somatic Sage Logo" width={32} height={32} className="w-8 h-8" />
              <div className="text-2xl font-bold text-[#33305B]">Somatic Sage</div>
            </div>
          </div>
        </div>
      </header>

      {/* Booking Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#33305B] mb-4">Schedule Your Discovery Call</h1>
            <p className="text-xl text-[#33305B]/70 leading-relaxed max-w-2xl mx-auto">
              Take the first step toward nervous system regulation and healing. This complimentary 60-minute call will
              help us explore how we can work together.
            </p>
          </div>

          {/* What to Expect */}
          <div className="bg-[#F2E3DC]/95 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-[#E6D6C0]/50 relative z-20">
            <h2 className="text-2xl font-semibold text-[#33305B] mb-6">What to Expect in Your Discovery Call</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#A7B99C] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[#33305B]/80">Discuss your current challenges and goals</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#C97B63] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[#33305B]/80">Explore your nervous system patterns</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#A7B99C] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[#33305B]/80">Learn about trauma-informed approaches</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#C97B63] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[#33305B]/80">Understand my coaching methodology</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#A7B99C] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[#33305B]/80">Determine if we're a good fit to work together</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#C97B63] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-[#33305B]/80">Feel safe, grounded, and empowered in your body</p>
                </div>
              </div>
            </div>
          </div>

          {/* Calendly Widget */}
          <div className="bg-white/98 backdrop-blur-sm rounded-2xl shadow-lg border border-[#E6D6C0] overflow-hidden relative z-20">
            <iframe
              src="https://calendly.com/gopi-somaticsagecoaching/call?embed_domain=v0.dev&embed_type=Inline&hide_gdpr_banner=1"
              width="100%"
              height="800"
              frameBorder="0"
              scrolling="yes"
              title="Schedule a Somatic Sage Coaching Call"
              className="rounded-2xl"
              style={{
                border: "none",
                minHeight: "800px",
              }}
              allow="microphone; camera"
            />
          </div>

          {/* Contact Info */}
          <div className="text-center mt-8 p-6 bg-white/95 backdrop-blur-sm rounded-2xl border border-[#E6D6C0] relative z-20">
            <p className="text-[#33305B]/70 mb-2">Having trouble with scheduling?</p>
            <p className="text-[#33305B]">
              Email me directly at{" "}
              <a href="mailto:gopi@somaticsagecoaching.com" className="text-[#C97B63] hover:underline">
                gopi@somaticsagecoaching.com
              </a>{" "}
              or{" "}
              <a
                href="https://calendly.com/gopi-somaticsagecoaching/call"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C97B63] hover:underline"
              >
                open Calendly directly
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
