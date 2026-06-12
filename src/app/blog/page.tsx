import Image from "next/image";
import { images } from "@/data/images";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { Container } from "@/components/ui/Container";
import { CtaSection } from "@/components/sections/CtaSection";

export default function BlogPage() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-techup-mint-bg py-16 md:py-24 lg:py-28">
        <div className="absolute inset-0 opacity-20">
          <Image src={images.blogHero} alt="" fill className="object-cover" sizes="100vw" />
        </div>
        <Container className="relative text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-techup-accent">Blog</p>
          <h1 className="font-heading text-[clamp(2rem,5vw,3.75rem)] font-bold text-black">
            Our Company news
          </h1>
        </Container>
      </section>
      <BlogGrid showHeading={false} />
      <CtaSection />
    </>
  );
}
