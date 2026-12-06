import Image from 'next/image';
import { BuyButton } from '@/components/BuyButton';
import { StatBadge } from '@/components/StatBadge';
import { ProductGallery } from '@/components/ProductGallery';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Buy Stink Farm — Pre-order $19.99 (Save $2 off $21.99 retail) | The Bluffing Card Game',
  description:
    'Pre-order Stink Farm for $19.99 + shipping and save $2 off the future $21.99 retail price. The bluffing card game for families, ages 6–100. 62 cards, 2–6 players, 15–30 min.',
  alternates: {
    canonical: '/buy',
  },
  openGraph: {
    title: 'Buy Stink Farm — Pre-order $19.99 (Save $2)',
    description:
      'Pre-order Stink Farm for $19.99 + shipping and save $2 off the future $21.99 retail price. The bluffing card game for families, ages 6–100.',
    url: 'https://www.stinkfarmgame.com/buy',
    type: 'website',
    images: [
      {
        url: '/images/box/Stink Farm - 2.0 Box Top.png',
        width: 1200,
        height: 1200,
        alt: 'Stink Farm card game box — pre-order now',
      },
    ],
  },
};

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Stink Farm',
  description:
    'The hilarious bluffing card game for the whole family. Play animal cards face-down and dare others to call your bluff.',
  image: 'https://www.stinkfarmgame.com/images/box/Stink%20Farm%20-%202.0%20Box%20Top.png',
  brand: {
    '@type': 'Brand',
    name: 'Stink Farm',
  },
  offers: {
    '@type': 'Offer',
    url: 'https://www.stinkfarmgame.com/buy',
    priceCurrency: 'USD',
    price: '19.99',
    availability: 'https://schema.org/PreOrder',
    shippingDetails: [
      {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: '4.99', currency: 'USD' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          transitTime: { '@type': 'QuantitativeValue', minValue: 5, maxValue: 10, unitCode: 'd' },
        },
      },
      {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: '8.99', currency: 'USD' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          transitTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 3, unitCode: 'd' },
        },
      },
    ],
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'US',
      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: 60,
      returnMethod: 'https://schema.org/ReturnByMail',
      returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
      itemCondition: 'https://schema.org/NewCondition',
      customerRemorseReturnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
      itemDefectReturnFees: 'https://schema.org/FreeReturn',
      refundType: 'https://schema.org/FullRefund',
    },
  },
};

// 11 animals (A–K) + Wild + all 8 action cards (A–Z) = 20 cards
const CARD_GALLERY = [
  { file: 'Alpaca 2 (fav).png', alt: 'Alpaca card — fluffy outside, stinky inside' },
  { file: 'Bull 1 (fav 1).png', alt: 'Bull card — the powerhouse of the farmyard' },
  { file: 'Chicken 2 (fav).png', alt: 'Chicken card — feathers and fibs' },
  { file: 'Duck 2 (fav).png', alt: 'Duck card — quacking up with bluffs' },
  { file: 'Elk 2 (fav).png', alt: 'Elk card — big rack, bigger bluffs' },
  { file: 'Fish 2 (fav 1).png', alt: 'Fish card — smells like a bluff' },
  { file: 'Goat 1 (fav).png', alt: 'Goat card — chewing through your bluffs' },
  { file: 'Hog 4 (fav 2).png', alt: 'Hog card — wallowing in deception' },
  { file: 'Insect 1 (fav 1).png', alt: 'Insect card — the tiny troublemaker' },
  { file: 'Jackrabbit 1 (fav).png', alt: 'Jackrabbit card — fast and sneaky' },
  { file: 'Kitten 1 (fav).png', alt: 'Kitten card — if stink were cute' },
  { file: 'Wild 1.png', alt: 'Wild card — play as any animal' },
  { file: 'Bale Blocker 1.png', alt: 'Bale Blocker action card — block a challenge' },
  { file: 'Barn Burner 1.png', alt: 'Barn Burner action card — burn it all down' },
  { file: 'Farmer Favor 1.png', alt: 'Farmer Favor action card' },
  { file: 'Fortified Fence 1.png', alt: 'Fortified Fence action card' },
  { file: 'Out to Pasture 1.png', alt: 'Out to Pasture action card' },
  { file: 'Picky Pitchfork 1.png', alt: 'Picky Pitchfork action card' },
  { file: 'Plop Plow 1.png', alt: 'Plop Plow action card' },
  { file: 'Stink Sniffer 1.png', alt: 'Stink Sniffer action card — sniff out the bluffer' },
];

export default function BuyPage() {
  return (
    <>
      <BreadcrumbSchema crumbs={[{ name: 'Home', path: '/' }, { name: 'Buy', path: '/buy' }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      {/* Product Hero */}
      <section className="bg-gradient-to-b from-cream to-white py-16 md:py-24 pb-24 md:pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Product Image Gallery */}
            <ProductGallery />

            {/* Product Details */}
            <div className="md:sticky md:top-24">
              <div className="inline-block bg-grass-green text-white font-headline text-sm px-4 py-1 rounded-full mb-4">
                Pre-Order Now — Ships Within 6 Weeks
              </div>
              <h1 className="font-headline text-4xl md:text-5xl text-near-black mb-2">
                Stink Farm
              </h1>
              <p className="font-headline text-2xl text-barn-red mb-4">
                The Bluffing Card Game
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <StatBadge icon="👨‍👩‍👧‍👦" label="Players" value="2–6" />
                <StatBadge icon="🎂" label="Ages" value="6–100" />
                <StatBadge icon="⏱️" label="Minutes" value="15–30" />
                <StatBadge icon="🃏" label="Cards" value="62" iconImage="/images/cards/Back of stink and action cards.png" />
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex flex-wrap items-baseline gap-3 mb-1">
                  <span className="line-through text-gray-400 text-lg">$21.99</span>
                  <span className="font-headline text-5xl text-barn-red">$19.99</span>
                  <span className="text-green-600 font-body text-sm font-semibold">
                    Pre-order price — Save $2!
                  </span>
                </div>
                <span className="font-body text-gray-500">+ shipping from $4.99</span>
              </div>

              {/* Description */}
              <div className="font-body text-near-black leading-relaxed mb-8 space-y-3">
                <p>
                  Stink Farm is the bluffing card game where you outbluff your farmyard rivals! Play animal cards face-down and declare the current animal — or bluff like a boss.
                </p>
                <p>
                  If they catch your bluff, you Scoop the Pile. If they&apos;re wrong, they do. First player to play all their cards wins!
                </p>
              </div>

              {/* What's in the box */}
              <div className="bg-cream rounded-xl p-4 mb-8 border border-cream-dark">
                <h2 className="font-headline text-lg text-near-black mb-2">
                  What&apos;s in the Box 📦
                </h2>
                <ul className="font-body text-sm text-gray-600 space-y-1">
                  <li>✅ 62 hilariously illustrated cards (46 Stink + 16 Action)</li>
                  <li>✅ 11 animal types in alphabetical order (Alpaca–Kitten)</li>
                  <li>✅ Action cards (Bale Blocker, Barn Burner, Stink Sniffer…)</li>
                  <li>✅ 2 Wild cards</li>
                  <li>✅ 6 Cheat sheets (animal order guide for all players)</li>
                </ul>
              </div>

              {/* CTA */}
              <BuyButton
                label="Pre-Order Now — $19.99 (Save $2)"
                source="buy-page"
                className="bg-barn-red text-white hover:bg-barn-red-dark w-full justify-center text-2xl mb-3"
              />

              <div className="flex items-center justify-center gap-2 text-gray-500 font-body text-sm">
                <span>🔒</span>
                <span>Secure checkout via Stripe · 100% satisfaction guarantee</span>
              </div>

              {/* Shipping info */}
              <div className="mt-4 bg-hay-gold bg-opacity-10 rounded-xl p-4 border border-hay-gold border-opacity-30">
                <p className="font-body text-sm text-gray-600">
                  <strong className="text-near-black">Pre-orders close December 31, 2026.</strong>{' '}
                  Your game ships within 6 weeks of your order, or sooner if available. This is a
                  pre-order; it will not ship immediately. You can cancel for a full refund before shipment.
                  Choose USPS
                  First Class ($4.99, 5–10 business days) or USPS Priority Mail ($8.99, 2–3
                  business days) at checkout. Transit times begin after shipment.
                </p>
                <p className="font-body text-sm text-gray-600 mt-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Image src="/images/us-flag.svg" alt="US flag" width={20} height={14} className="inline-block rounded-sm" />
                    <strong className="text-near-black">Made in the USA</strong>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky mobile buy bar — hidden on md+ since button is already visible */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-cream-dark px-4 py-3 flex items-center gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col leading-tight">
          <div className="flex items-baseline gap-2">
            <span className="line-through text-gray-400 text-base">$21.99</span>
            <span className="font-headline text-barn-red text-xl">$19.99</span>
          </div>
          <span className="text-green-600 font-body text-sm font-semibold leading-none">
            Pre-order price — Save $2!
          </span>
          <span className="font-body text-gray-400 text-xs">+ shipping</span>
        </div>
        <BuyButton
          label="Pre-Order Now — $19.99 (Save $2)"
          source="buy-page-sticky"
          className="bg-barn-red text-white hover:bg-barn-red-dark flex-1 justify-center text-lg"
        />
      </div>

      {/* Card Gallery */}
      <section id="card-lineup" className="bg-cream-dark py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-headline text-4xl text-barn-red text-center mb-4 flex items-center justify-center gap-3">
            <span className="relative inline-block w-12 h-12" aria-hidden="true">
              <Image src="/images/animals/Fortified Fence.png" alt="" fill className="object-contain" style={{ transform: 'scaleX(-1)' }} sizes="48px" />
            </span>
            Meet the Farmyard
            <span className="relative inline-block w-12 h-12" aria-hidden="true">
              <Image src="/images/animals/Fortified Fence.png" alt="" fill className="object-contain" sizes="48px" />
            </span>
          </h2>
          <p className="font-body text-gray-600 text-center mb-10">
            62 cards featuring 11 animals + action cards. Every turn is a potential bluff.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {CARD_GALLERY.map((card) => (
              <div
                key={card.file}
                className="card-hover"
                style={{ width: 'calc((100% - 1.5rem) / 3)', maxWidth: '160px', minWidth: '80px' }}
              >
                <div className="relative rounded-xl overflow-hidden shadow-md border-2 border-white">
                  <Image
                    src={`/images/cards/${card.file}`}
                    alt={card.alt}
                    width={675}
                    height={1050}
                    className="w-full h-auto"
                    style={{ aspectRatio: '675/1050' }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="font-body text-center text-gray-500 text-sm mt-6">
            Your deck is packed with pure farmyard stink — manure not included 😉
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-headline text-4xl text-barn-red text-center mb-10 flex items-center justify-center gap-3">
            <span className="relative inline-block w-12 h-12" aria-hidden="true">
              <Image src="/images/animals/Picky Pitchfork.png" alt="" fill className="object-contain" style={{ transform: 'scaleX(-1)' }} sizes="48px" />
            </span>
            Frequently Asked Questions
            <span className="relative inline-block w-12 h-12" aria-hidden="true">
              <Image src="/images/animals/Picky Pitchfork.png" alt="" fill className="object-contain" sizes="48px" />
            </span>
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'How long does shipping take?',
                a: 'Pre-orders close December 31, 2026. Your game ships within 6 weeks of your order, or sooner if available. This is a pre-order, not an immediate shipment. At checkout, choose USPS First Class ($4.99, 5–10 business days) or USPS Priority Mail ($8.99, 2–3 business days). Transit times begin after shipment. You can cancel for a full refund before shipment.',
              },
              {
                q: 'Do you ship internationally?',
                a: 'Currently we ship within the United States only. International shipping is coming soon!',
              },
              {
                q: 'Is this appropriate for young kids?',
                a: 'Yes! Stink Farm is designed for ages 6 and up. Kids often out-bluff the adults. It\'s simple enough to learn in 5 minutes.',
              },
              {
                q: 'How many players can play?',
                a: '2–6 players. Strategy shifts with the headcount — a 2-player game is two hogs scrapping for the same slop bucket, while a 6-player game is pure farmyard pandemonium. Every count is a different experience.',


              },
              {
                q: 'Can I return it?',
                a: 'Return an unused game in its original packaging within 60 days of delivery for a refund of the product price; return shipping is the customer\'s responsibility. If your order arrives damaged, defective, or incorrect, contact hello@stinkfarmgame.com within 60 days for a replacement or full refund. Pre-orders may be cancelled for a full refund before shipment.',
              },
            ].map((faq, i) => (
              <div key={i} className="bg-cream rounded-xl p-6 border border-cream-dark">
                <h3 className="font-headline text-xl text-near-black mb-2">{faq.q}</h3>
                <p className="font-body text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
