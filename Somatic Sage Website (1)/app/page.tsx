import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Brain, Heart, Shield, Eye, Target, Leaf } from "lucide-react"
import Link from "next/link"
import LogoPatternBackground from "./components/logo-pattern-background"
import SmoothScrollNav from "./components/smooth-scroll-nav"

export default function SomaticSagePage() {
  return (
    <div id="top" className="min-h-screen bg-[#FAF7F2] relative">
      {/* Global Logo Pattern Background */}
      <LogoPatternBackground variant="sage" intensity="ultra-light" size="medium" />

      {/* Navigation */}
      <nav className="bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E6D6C0] sticky top-0 z-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Image
                src="/somatic-sage-logo.png"
                alt="Somatic Sage Logo - Brain with Heart"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <div className="text-2xl font-bold text-[#33305B]">Somatic Sage</div>
            </div>
            <div className="hidden md:flex space-x-8">
              <SmoothScrollNav href="#services" className="text-[#33305B] hover:text-[#A7B99C] transition-colors">
                Areas of Focus
              </SmoothScrollNav>
              <SmoothScrollNav href="#approach" className="text-[#33305B] hover:text-[#A7B99C] transition-colors">
                Approach
              </SmoothScrollNav>
              <Link href="/booking" className="text-[#33305B] hover:text-[#A7B99C] transition-colors">
                Contact
              </Link>
            </div>
            <Link href="/booking">
              <Button className="bg-[#C97B63] hover:bg-[#C97B63]/90 text-white">Book Discovery Call</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-[#33305B] leading-tight">
                  Regulate. Heal.
                  <span className="text-[#A7B99C]"> Expand.</span>
                </h1>
                <p className="text-xl text-[#33305B]/80 leading-relaxed">
                  Empowering high-functioning individuals to regulate their nervous systems, heal trauma responses, and
                  expand awareness through neuroscience-informed, somatic, and mindfulness-based coaching.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/booking">
                  <Button size="lg" className="bg-[#C97B63] hover:bg-[#C97B63]/90 text-white px-8 py-3">
                    Start Your Journey
                  </Button>
                </Link>
                <Link href="/booking">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-[#A7B99C] text-[#A7B99C] hover:bg-[#A7B99C] hover:text-white px-8 py-3 bg-transparent"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/new-coach-photo.png"
                  alt="Somatic Sage Coach - warm, approachable professional headshot"
                  width={600}
                  height={800}
                  className="object-cover w-full h-[600px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#A7B99C]/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Message */}
      <section className="py-16 bg-[#F2E3DC] relative z-10">
        {/* Subtle overlay pattern for this section */}
        <LogoPatternBackground variant="clay" intensity="ultra-light" size="small" />
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-20">
          <h2 className="text-3xl font-bold text-[#33305B] mb-6">You are not broken. You can rewire your reality.</h2>
          <p className="text-lg text-[#33305B]/80 leading-relaxed">
            Through embodiment, nervous system literacy, and awareness-based change, we create integrative healing that
            honors your strength and resilience.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#33305B] mb-4">Areas of Focus</h2>
            <p className="text-xl text-[#33305B]/70 max-w-3xl mx-auto">
              Grounded in neuroscience and somatic wisdom, our approach addresses the whole person through
              evidence-based practices.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white/95 backdrop-blur-sm border-[#E6D6C0] hover:shadow-lg transition-all hover:bg-white relative z-20">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#A7B99C]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Brain className="w-8 h-8 text-[#A7B99C]" />
                </div>
                <h3 className="text-xl font-semibold text-[#33305B] mb-4">Neuroscience</h3>
                <p className="text-[#33305B]/70">
                  Understanding how your brain works to create lasting change through neuroplasticity and evidence-based
                  interventions.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-[#E6D6C0] hover:shadow-lg transition-all hover:bg-white relative z-20">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#C97B63]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-[#C97B63]" />
                </div>
                <h3 className="text-xl font-semibold text-[#33305B] mb-4">Mind-Body Connection</h3>
                <p className="text-[#33305B]/70">
                  Integrating somatic awareness to heal the disconnect between mind and body, creating wholeness and
                  embodied presence.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-[#E6D6C0] hover:shadow-lg transition-all hover:bg-white relative z-20">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#A7B99C]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-[#A7B99C]" />
                </div>
                <h3 className="text-xl font-semibold text-[#33305B] mb-4">Trauma Responses</h3>
                <p className="text-[#33305B]/70">
                  Compassionate, trauma-informed approaches to understanding and healing nervous system dysregulation
                  with safety and care.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-[#E6D6C0] hover:shadow-lg transition-all hover:bg-white relative z-20">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#C97B63]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="w-8 h-8 text-[#C97B63]" />
                </div>
                <h3 className="text-xl font-semibold text-[#33305B] mb-4">Awareness</h3>
                <p className="text-[#33305B]/70">
                  Cultivating deep self-awareness and conscious choice-making to break unconscious patterns and create
                  intentional living.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-[#E6D6C0] hover:shadow-lg transition-all hover:bg-white relative z-20">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#A7B99C]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-[#A7B99C]" />
                </div>
                <h3 className="text-xl font-semibold text-[#33305B] mb-4">Accountability</h3>
                <p className="text-[#33305B]/70">
                  Supportive guidance and gentle accountability to help you maintain momentum and achieve sustainable
                  transformation.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-[#E6D6C0] hover:shadow-lg transition-all hover:bg-white relative z-20">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#C97B63]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-8 h-8 text-[#C97B63]" />
                </div>
                <h3 className="text-xl font-semibold text-[#33305B] mb-4">Mindfulness & Meditation</h3>
                <p className="text-[#33305B]/70">
                  Practical mindfulness and meditation techniques to cultivate presence, reduce stress, and enhance
                  overall well-being.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="py-20 bg-[#F2E3DC] relative z-10">
        {/* Subtle overlay pattern for this section */}
        <LogoPatternBackground variant="rose" intensity="ultra-light" size="small" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#33305B] mb-8">A Grounded, Integrative Approach</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-[#A7B99C] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-[#33305B] mb-2">Embodiment</h3>
                    <p className="text-[#33305B]/70">
                      Reconnecting with your body's wisdom and innate healing capacity through somatic practices and
                      nervous system regulation.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-[#C97B63] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-[#33305B] mb-2">Nervous System Literacy</h3>
                    <p className="text-[#33305B]/70">
                      Understanding your unique nervous system patterns and learning practical tools for regulation and
                      resilience.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-[#A7B99C] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-[#33305B] mb-2">Awareness-Based Change</h3>
                    <p className="text-[#33305B]/70">
                      Creating sustainable transformation through conscious awareness rather than force or willpower
                      alone.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 bg-[#C97B63] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-semibold text-[#33305B] mb-2">Integrative Healing</h3>
                    <p className="text-[#33305B]/70">
                      Honoring all aspects of your being - mind, body, and spirit - in a holistic approach to wellness
                      and growth.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-[#E6D6C0] relative z-20">
              <blockquote className="text-lg text-[#33305B] italic leading-relaxed mb-6">
                "Healing happens in relationship - with ourselves, our bodies, and our capacity for presence. Through
                gentle, trauma-informed guidance, we create the safety needed for your nervous system to remember its
                natural state of regulation and resilience."
              </blockquote>
              <div className="text-[#A7B99C] font-medium">— Somatic Sage Philosophy</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#33305B] mb-6">Ready to Begin Your Healing Journey?</h2>
          <p className="text-xl text-[#33305B]/70 mb-8 leading-relaxed">
            Take the first step toward nervous system regulation, trauma healing, and expanded awareness. You deserve to
            feel safe, grounded, and empowered in your body.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="bg-[#C97B63] hover:bg-[#C97B63]/90 text-white px-8 py-4">
                Schedule Discovery Call
              </Button>
            </Link>
            <Link href="/booking">
              <Button
                size="lg"
                variant="outline"
                className="border-[#A7B99C] text-[#A7B99C] hover:bg-[#A7B99C] hover:text-white px-8 py-4 bg-transparent"
              >
                Learn About Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#33305B] text-white py-12 relative z-10">
        {/* Subtle overlay pattern for footer */}
        <LogoPatternBackground variant="neutral" intensity="ultra-light" size="small" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/somatic-sage-logo.png"
                  alt="Somatic Sage Logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 brightness-0 invert"
                />
                <h3 className="text-2xl font-bold text-[#A7B99C]">Somatic Sage</h3>
              </div>
              <p className="text-white/80 leading-relaxed">
                Empowering high-functioning individuals through neuroscience-informed, somatic, and mindfulness-based
                coaching.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <SmoothScrollNav
                  href="#services"
                  className="block text-white/80 hover:text-[#A7B99C] transition-colors"
                >
                  Areas of Focus
                </SmoothScrollNav>
                <SmoothScrollNav
                  href="#approach"
                  className="block text-white/80 hover:text-[#A7B99C] transition-colors"
                >
                  Approach
                </SmoothScrollNav>
                <a href="#contact" className="block text-white/80 hover:text-[#A7B99C] transition-colors">
                  Contact
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <p className="text-white/80 mb-2">gopi@somaticsagecoaching.com</p>
              <p className="text-white/80">
                <Link href="/booking" className="hover:text-[#A7B99C] transition-colors underline">
                  Schedule your discovery call today
                </Link>
              </p>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2025 Somatic Sage. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
