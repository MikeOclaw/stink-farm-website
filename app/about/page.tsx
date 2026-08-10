import Image from 'next/image';
import Link from 'next/link';
import { BuyButton } from '@/components/BuyButton';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Story — Stink Farm',
  description:
    'Learn how Stink Farm was born. A dad, four boys, and a kitchen table obsession turned into a card game the whole family will love.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'Our Story — Stink Farm',
    description:
      'Learn how Stink Farm was born. A dad, four boys, and a kitchen table obsession turned into a card game the whole family will love.',
    url: 'https://www.stinkfarmgame.com/about',
    type: 'article',
    images: [
      {
        url: '/images/box/Stink Farm - 2.0 Box Top.png',
        width: 1200,
        height: 1200,
        alt: 'Stink Farm card game box',
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema crumbs={[{ name: 'Home', path: '/' }, { name: 'Our Story', path: '/about' }]} />
      {/* Hero */}
      <section className="bg-gradient-to-b from-cream to-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl md:text-6xl text-barn-red mb-4 flex items-center justify-center gap-4">
            <span className="relative inline-block w-14 h-14" aria-hidden="true">
              <Image src="/images/animals/Windmill.png" alt="" fill className="object-contain" style={{ transform: 'scaleX(-1)' }} sizes="56px" />
            </span>
            How Stink Farm Was Born
            <span className="relative inline-block w-14 h-14" aria-hidden="true">
              <Image src="/images/animals/Windmill.png" alt="" fill className="object-contain" sizes="56px" />
            </span>
          </h1>
          <p className="font-body text-xl text-gray-600">
            A dad. Four boys. A kitchen table. And a whole lot of farmyard chaos.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-12">
        <div className="max-w-3xl mx-auto px-4">
          <article className="font-body text-near-black space-y-6 text-lg leading-relaxed">
            <p>
              The game&apos;s creator, Mike, built Stink Farm with his four boys. Mike grew up with a grandfather who never lost his love for
              the country smell. On road trips, he&apos;d roll down every window the moment the
              fields opened up — convinced the whole family needed to breathe it in. His
              grandmother took it one step further: she&apos;d scoop a cow pie right out of
              the field and box it up, so her husband could tuck a little piece of the country
              into his car and enjoy that fresh farm air all week on his commute to the
              printing press factory in the city, where he spent his career running the presses.
              That&apos;s the kind of family this game comes from.
            </p>

            <p>
              Growing up, he loved a bluffing card game called BS. The core mechanic was
              brilliant — play cards face-down, declare what you played, and dare someone to
              call you out. But it always felt like it was missing something. More strategy.
              More chaos. More laughs. And definitely a theme the whole family could get into.
            </p>

            <p>
              The idea was simple:{' '}
              <strong>take the bluffing mechanic everyone loves, give it a farmyard
              makeover, and build something with real strategy and real silliness baked in.</strong>{' '}
              Animals. Action cards. And enough stink for everyone to scoop.
            </p>

            <div className="my-8 relative rounded-2xl overflow-hidden shadow-xl border-4 border-cream-dark">
              <Image
                src="/images/photos/4 players cards face up - top view b.png"
                alt="Four players mid-game with Stink Farm cards spread across the table"
                width={800}
                height={534}
                className="w-full h-auto"
              />
            </div>

            <p>
              The first version of Stink Farm was hand-drawn cards at the kitchen table. Rough,
              fast, and immediately hilarious. They loved shouting &ldquo;Cow Pie!&rdquo; to
              bust each other&apos;s bluffs, and ideas for funny animals and awesome action cards
              were flowing fast. It was rough around the edges, but the fun was undeniable.
            </p>

            <p>
              Over months of playtesting, the game got tighter. New card types. Better balance.
              Actual rules written down instead of &ldquo;you know, the rules.&rdquo; The
              Mike and his four boys didn&apos;t just playtest it — they built it. If a card
              mechanic wasn&apos;t fun, they said so. If a card was boring, it got cut.
            </p>

            <p>
              The 62-card deck you&apos;re holding today is the version that survived every
              kitchen table test. It&apos;s the version that made a teenager put down his phone.
              That made grandparents snort-laugh. That turned a normal Tuesday night into a
              memory.
            </p>

            <p>
              It wasn&apos;t just playtesting around the kitchen table, either. Mike built a
              computer simulation that played out thousands of games of Stink Farm on its own —
              testing card ratios, bluff frequency, and how often calls actually paid off — to see
              how the rules held up at scale, not just across a handful of family game nights. One
              metric he watched closely: the median and maximum number of turns a game ran, to
              make sure Stink Farm stayed in that 15–30 minute sweet spot instead of dragging on
              or ending too fast to build any real tension.
            </p>

            <p>
              Manufacturing had its own gauntlet. Mike made an early decision to work with a U.S.
              printer instead of the cheaper more common route than many indie games take — a
              choice with real extra hurdles (cost, safety testing, minimum runs) that took months
              longer to sort out. It felt right given his grandfather&apos;s decades running the
              presses at a printing factory. Made in America, printed the way his grandfather
              would have appreciated.
            </p>

            <div className="bg-cream rounded-2xl p-6 border-2 border-cream-dark my-8">
              <blockquote className="font-body text-xl italic text-near-black text-center">
                &ldquo;The goal was simple: make something the whole family would actually want
                to play. Something funny. Something strategic. Something packed with opportunities
                to bluff, get busted, and do it all over again.&rdquo;
              </blockquote>
            </div>

            <p>
              Stink Farm is named for the obvious reason. On the farm, things smell. In the
              game, your bluffs smell worse. The person holding the most stink at the end?
              They&apos;ve got some explaining to do.
            </p>

            <p>
              This is a family game, built by a family, tested on a family. If your family is
              anything like ours, you&apos;re about to find out exactly who the biggest bluffer
              in the house is. (Spoiler: it&apos;s probably not who you think.)
            </p>
          </article>
        </div>
      </section>

      {/* Photo row */}
      <section className="bg-cream-dark py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                src: '/images/photos/hand holding cards b.png',
                alt: 'A player carefully choosing which card to bluff with',
              },
              {
                src: '/images/photos/Player perspective b.png',
                alt: 'Player\'s view of a Stink Farm game in progress',
              },
              {
                src: '/images/photos/4 players cards face up - perspective view.png',
                alt: 'Four players in a heated round of Stink Farm',
              },
            ].map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-barn-red py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl text-white mb-4">
            Become Part of the Farmyard Story
          </h2>
          <p className="font-body text-red-100 text-lg mb-8">
            Every detail of Stink Farm — from the card art to the rules to the box design —
            was built with one goal: make something your family actually wants to play again
            and again. We&apos;d love for your kitchen table to be next.
          </p>
          <BuyButton
            label="Pre-Order Stink Farm — $19.99 (Save $2)"
            source="about-page"
            className="bg-white text-barn-red hover:bg-cream text-2xl"
          />
        </div>
      </section>
    </>
  );
}
