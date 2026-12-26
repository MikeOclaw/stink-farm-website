import Stripe from 'stripe';

let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (_stripe) return _stripe;

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error('STRIPE_SECRET_KEY environment variable is not set');
  }

  _stripe = new Stripe(key, {
    apiVersion: '2023-10-16',
    typescript: true,
  });

  return _stripe;
}

export const PRODUCT_CONFIG = {
  name: 'Stink Farm — The Bluffing Card Game',
  description:
    'Pre-order: ships within 6 weeks of your order, or sooner if available. 62-card bluffing game for 2–6 players, ages 6–100. USPS transit begins after shipment.',
  price: 1759, // $17.59 introductory price (20% off planned $21.99 regular price)
  currency: 'usd',
  images: ['https://stinkfarmgame.com/images/logo/stink-farm-logo-checkout.png'],
};
