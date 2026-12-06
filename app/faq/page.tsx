import Image from 'next/image';
import { BuyButton } from '@/components/BuyButton';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ — Stink Farm, the Bluffing Card Game',
  description:
    'What is a bluffing game? How is Stink Farm different from Liar’s Dice or Exploding Kittens? Answers to the most common questions about Stink Farm.',
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    title: 'FAQ — Stink Farm, the Bluffing Card Game',
    description:
      'What is a bluffing game, and how does Stink Farm compare to other family card games? Get the answers here.',
    url: 'https://www.stinkfarmgame.com/faq',
    type: 'website',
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

const faqs = [
  {
    q: 'What is a bluffing game?',
    a: 'A bluffing game is a card or dice game where players deceive each other about what they’re actually holding or doing, and other players decide whether to call the bluff. Classic examples include Poker, Liar’s Dice, Coup, and BS. Stink Farm takes that same core mechanic — play cards face-down, declare what you played, dare someone to call you out — and wraps it in a farmyard theme built for the whole family, not just card sharks.',
  },
  {
    q: 'How is Stink Farm different from Liar’s Dice or Exploding Kittens?',
    a: 'Liar’s Dice is a pure bluffing game with dice and no theme or player-vs-player card interaction beyond calling bluffs. Exploding Kittens is a push-your-luck card game with almost no bluffing at all. Stink Farm sits in between: it keeps the classic "play face-down and dare someone to call you" bluffing mechanic from games like BS, but adds action cards (Barn Burner, Stink Sniffer, Bale Blocker, and more) that let you attack, defend, and swing momentum.',
  },
  {
    q: 'What ages is Stink Farm suitable for?',
    a: 'Stink Farm is designed for ages 6–100. Kids as young as 6 pick up the rules in about 5 minutes, and adults enjoy the strategy and bluffing psychology just as much — in our experience, kids often out-bluff the grown-ups.',
  },
  {
    q: 'How many players can play, and how long does a game take?',
    a: 'Stink Farm plays 2–6 players, with games typically running 15–30 minutes. A 2-player game feels like two hogs scrapping over the same slop bucket; a full 6-player game is pure farmyard pandemonium. Every player count plays differently.',
  },
  {
    q: 'Is Stink Farm educational?',
    a: 'Yes, informally. Bluffing games build real skills: reading facial expressions and body language, managing your own "tells," probability and risk assessment (is this bluff worth calling?), and quick decision-making under social pressure. Poker players in particular use Stink Farm as a fun, low-stakes way to introduce kids to bluffing and calling instincts before they ever sit at a real table.',
  },
  {
    q: 'What’s included in the box?',
    a: 'The Stink Farm deck includes 62 cards: 11 different farm animals (played face-down as your bluff) plus 8 unique action cards that let you attack, defend, or flip the tide of the round — Barn Burner, Stink Sniffer, Bale Blocker, Farmer Favor, and more.',
  },
  {
    q: 'Where is Stink Farm made?',
    a: 'Stink Farm cards are printed by a US printing company. That decision took more time and cost more than sourcing overseas, but it mattered to us — read more about why on our Story page.',
  },
  {
    q: 'How long does shipping take, and do you ship internationally?',
    a: 'We ship within the United States only. Pre-orders close December 31, 2026. Your game ships within 6 weeks of your order, or sooner if available; this is not an immediate shipment. At checkout, choose USPS First Class ($4.99, 5–10 business days) or USPS Priority Mail ($8.99, 2–3 business days). Transit times begin after shipment. You can cancel your pre-order for a full refund before shipment.',
  },
  {
    q: 'Can I return Stink Farm if I’m not happy with it?',
    a: 'Yes. Return an unused game in its original packaging within 60 days of delivery for a refund of the product price; return shipping is the customer’s responsibility. If your order arrives damaged, defective, or incorrect, contact hello@stinkfarmgame.com within 60 days for a replacement or full refund. Pre-orders may be cancelled for a full refund before shipment.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BreadcrumbSchema crumbs={[{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-cream to-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-headline text-5xl md:text-6xl text-barn-red mb-4 flex items-center justify-center gap-4">
            <span className="relative inline-block w-14 h-14" aria-hidden="true">
              <Image src="/images/animals/Picky Pitchfork.png" alt="" fill className="object-contain" style={{ transform: 'scaleX(-1)' }} sizes="56px" />
            </span>
            Frequently Asked Questions
            <span className="relative inline-block w-14 h-14" aria-hidden="true">
              <Image src="/images/animals/Picky Pitchfork.png" alt="" fill className="object-contain" sizes="56px" />
            </span>
          </h1>
          <p className="font-body text-xl text-gray-600">
            Everything you want to know about Stink Farm, bluffing games, and how it all works.
          </p>
        </div>
      </section>

      {/* FAQ list */}
      <section className="bg-white py-12">
        <div className="max-w-3xl mx-auto px-4">
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-cream rounded-xl p-6 border border-cream-dark">
                <h2 className="font-headline text-xl text-near-black mb-2">{faq.q}</h2>
                <p className="font-body text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-barn-red py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl text-white mb-4">Still Have Questions?</h2>
          <p className="font-body text-red-100 text-lg mb-8">
            Email us at hello@stinkfarmgame.com, or just go ahead and pre-order — you&rsquo;ll figure the rest out in five minutes flat.
          </p>
          <BuyButton
            label="Pre-Order Stink Farm — $19.99 (Save $2)"
            source="faq-page"
            className="bg-white text-barn-red hover:bg-cream text-2xl"
          />
        </div>
      </section>
    </>
  );
}
