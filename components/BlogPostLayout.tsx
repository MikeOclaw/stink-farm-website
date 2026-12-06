import Link from 'next/link';
import { BuyButton } from '@/components/BuyButton';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { EmailSignup } from '@/components/EmailSignup';

export function BlogPostLayout({
  title,
  slug,
  children,
}: {
  title: string;
  slug: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbSchema
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: title, path: `/blog/${slug}` },
        ]}
      />
      <section className="bg-gradient-to-b from-cream to-white py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="font-body text-sm text-barn-red font-semibold mb-3">
            <Link href="/blog" className="hover:underline">
              ← Back to Blog
            </Link>
          </p>
          <h1 className="font-headline text-4xl md:text-5xl text-barn-red mb-4">{title}</h1>
        </div>
      </section>

      <section className="bg-white py-12">
        <article className="max-w-3xl mx-auto px-4 font-body text-near-black space-y-6 text-lg leading-relaxed">
          {children}
        </article>
      </section>

      <section className="bg-cream py-12" aria-label="Stink Farm email updates">
        <div className="max-w-2xl mx-auto px-4">
          <EmailSignup variant="light" />
        </div>
      </section>

      <section className="bg-barn-red py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl text-white mb-4">Ready to Try It Yourself?</h2>
          <p className="font-body text-red-100 text-lg mb-8">
            Grab a deck and find out who the real bluffer in your family is.
          </p>
          <BuyButton
            label="Pre-Order Stink Farm — $19.99 (Save $2)"
            source={`blog-${slug}`}
            className="bg-white text-barn-red hover:bg-cream text-2xl"
          />
        </div>
      </section>
    </>
  );
}
