"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type BlogGridProps = {
  showHeading?: boolean;
  limit?: number;
};

export function BlogGrid({ showHeading = true, limit }: BlogGridProps) {
  const posts = limit ? blogPosts.slice(0, limit) : blogPosts;

  return (
    <section className="w-full py-16 md:py-24 lg:py-28">
      <Container>
        {showHeading && (
          <SectionHeading eyebrow="Our Blog" title="Our Company news" align="center" />
        )}

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-techup-accent px-3 py-1 text-xs font-bold uppercase text-black">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-bold leading-snug text-black transition-colors group-hover:text-techup-accent">
                    {post.title}
                  </h3>
                  <span className="mt-4 inline-block text-sm font-semibold text-techup-accent">
                    Read More »
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
