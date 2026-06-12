import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { CtaSection } from "@/components/sections/CtaSection";
import { Container } from "@/components/ui/Container";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <>
      <section className="relative w-full overflow-hidden bg-black py-20 text-white md:py-28 lg:py-32">
        <div className="absolute inset-0 opacity-30">
          <Image src={post.image} alt="" fill className="object-cover" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />
        <Container className="relative">
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm text-techup-accent hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <span className="mb-4 inline-block rounded-full bg-techup-accent px-3 py-1 text-xs font-bold uppercase text-black">
            {post.category}
          </span>
          <h1 className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-bold leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-gray-400">{post.date}</p>
        </Container>
      </section>

      <article className="w-full py-12 md:py-20 lg:py-24">
        <Container>
          <div className="relative mb-10 aspect-video overflow-hidden rounded-2xl">
            <Image src={post.image} alt={post.title} fill className="object-cover" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-techup-text">
            {post.content.map((paragraph) => (
              <p key={paragraph.slice(0, 20)}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </article>

      <CtaSection />
    </>
  );
}
