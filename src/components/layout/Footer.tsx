import { Globe, Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { footerAbout, footerServices, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <Container className="py-16 md:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <Link href="/" className="font-heading text-2xl font-bold">
              Tech<span className="text-techup-accent">Up</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <div className="mt-6 flex gap-4">
              {[Share2, MessageCircle, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-techup-accent hover:text-black"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h6 className="mb-5 text-sm font-bold uppercase tracking-widest text-techup-accent">
              Services
            </h6>
            <ul className="space-y-3">
              {footerServices.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="mb-5 text-sm font-bold uppercase tracking-widest text-techup-accent">
              About
            </h6>
            <ul className="space-y-3">
              {footerAbout.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 transition-colors hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="mb-5 text-sm font-bold uppercase tracking-widest text-techup-accent">
              We accept all major credit cards for fast and easy payment.
            </h6>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="h-4 w-4 shrink-0 text-techup-accent" />
                {siteConfig.email}
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin className="h-4 w-4 shrink-0 text-techup-accent" />
                {siteConfig.address}
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="h-4 w-4 shrink-0 text-techup-accent" />
                {siteConfig.phone}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          {siteConfig.copyright}
        </div>
      </Container>
    </footer>
  );
}
