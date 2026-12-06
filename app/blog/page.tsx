import Link from 'next/link';
import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { EmailSignup } from '@/components/EmailSignup';
import { posts } from '@/lib/blog-posts';

export const metadata: Metadata = {
  title: 'Blog — Stink Farm',
  description:
    'Bluffing game strategy, family game night picks, and the story behind Stink Farm — the farmyard bluffing card game for ages 6–100.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog — Stink Farm',
    description:
      'Bluffing game strategy, family game night picks, and the story behind Stink Farm.',
    url: 'https://www.stinkfarmgame.com/blog',
    type: 'website',
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <BreadcrumbSchema crumbs={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }]} />
      <section className="bg-gradient-to-b from-cream to-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl md:text-6xl text-barn-red mb-4">
            The Stink Farm Blog
          </h1>
          <p className="font-body text-xl text-gray-600">
            Bluffing strategy, game night picks, and stories from the farmyard.
          </p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block bg-cream rounded-xl p-6 border border-cream-dark hover:border-barn-red transition-colors"
            >
              <h2 className="font-headline text-2xl text-barn-red mb-2">{post.title}</h2>
              <p className="font-body text-gray-600 leading-relaxed">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-cream py-12" aria-label="Stink Farm email updates">
        <div className="max-w-2xl mx-auto px-4">
          <EmailSignup variant="light" />
        </div>
      </section>
    </>
  );
}
