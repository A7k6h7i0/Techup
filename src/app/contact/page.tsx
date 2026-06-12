"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { images } from "@/data/images";
import { siteConfig } from "@/data/site";
import { PageHero } from "@/components/sections/PageHero";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Container } from "@/components/ui/Container";

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" subtitle="Get in touch with our team. We'd love to hear from you." />

      <section className="w-full py-16 md:py-24 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <AnimateIn>
              <h2 className="font-heading text-3xl font-bold text-black">Send us a message</h2>
              <p className="mt-4 text-lg text-techup-text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec
                ullamcorper mattis, pulvinar dapibus leo.
              </p>

              <form
                className="mt-8 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="rounded-xl border border-gray-200 px-4 py-3 text-black outline-none transition-colors focus:border-techup-accent"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="rounded-xl border border-gray-200 px-4 py-3 text-black outline-none transition-colors focus:border-techup-accent"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-black outline-none transition-colors focus:border-techup-accent"
                />
                <textarea
                  rows={5}
                  placeholder="Your Message"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-black outline-none transition-colors focus:border-techup-accent"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-techup-accent px-7 py-3 text-sm font-bold uppercase tracking-wide text-black transition-colors hover:bg-techup-accent-dark"
                >
                  Send Message
                </button>
              </form>
            </AnimateIn>

            <AnimateIn direction="right" delay={0.2}>
              <div className="relative mb-8 aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl lg:rounded-3xl">
                <Image
                  src={images.contactOffice}
                  alt="Contact office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-6">
                {[
                  { icon: Mail, text: siteConfig.email },
                  { icon: MapPin, text: siteConfig.address },
                  { icon: Phone, text: siteConfig.phone },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-techup-mint-light">
                      <Icon className="h-5 w-5 text-techup-accent" />
                    </div>
                    <span className="text-techup-text">{text}</span>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </Container>
      </section>
    </>
  );
}
