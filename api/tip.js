import { getStripe, siteUrl } from "../lib/stripe.js";
import { readJsonBody, sendJson } from "../lib/http.js";

const TIPS = {
  coffee: {
    amount: 500,
    name: "A coffee",
    description: "$5 for a coffee",
  },
  website: {
    amount: 1000,
    name: "Website costs",
    description: "$10 to help with website costs",
  },
  development: {
    amount: 2500,
    name: "More development",
    description: "$25 to help fund more development",
  },
  custom: {
    name: "Choose your own amount",
    description: "Choose your own amount",
  },
};

const CUSTOM_LOOKUP_KEY = "assemblydsp_tip_custom";

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.end();
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed." });
    return;
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    sendJson(res, 503, { error: "Coffee payments are not set up yet." });
    return;
  }

  const body = await readJsonBody(req);
  const choice = String(body?.choice || "");
  const tip = TIPS[choice];
  if (!tip) {
    sendJson(res, 400, { error: "Choose $5, $10, $25, or your own amount." });
    return;
  }

  try {
    const stripe = getStripe();
    const base = siteUrl(req);
    const lineItem = tip.amount
      ? {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: tip.amount,
            product_data: {
              name: tip.name,
              description: tip.description,
              metadata: { product: "tip", choice },
            },
          },
        }
      : { quantity: 1, price: await customPriceId(stripe) };

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [lineItem],
      success_url: `${base}/thanks.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/#smash`,
      billing_address_collection: "auto",
      customer_creation: "always",
      metadata: {
        product: "tip",
        plugin: "",
        choice,
        brand: "assembly-dsp",
      },
      payment_intent_data: {
        description: tip.description,
        metadata: {
          product: "tip",
          choice,
        },
      },
    });

    if (!session.url) {
      sendJson(res, 500, { error: "Checkout could not be started." });
      return;
    }

    sendJson(res, 200, { url: session.url });
  } catch (err) {
    console.error("[tip]", err);
    sendJson(res, 500, { error: "Checkout could not be started." });
  }
}

async function customPriceId(stripe) {
  const existing = await stripe.prices.list({
    lookup_keys: [CUSTOM_LOOKUP_KEY],
    active: true,
    limit: 1,
  });
  if (existing.data[0]) return existing.data[0].id;

  const price = await stripe.prices.create({
    currency: "usd",
    lookup_key: CUSTOM_LOOKUP_KEY,
    transfer_lookup_key: true,
    custom_unit_amount: {
      enabled: true,
      preset: 500,
      minimum: 100,
      maximum: 100000,
    },
    product_data: {
      name: "Choose your own amount",
      metadata: { product: "tip", choice: "custom", brand: "assembly-dsp" },
    },
    metadata: { product: "tip", choice: "custom" },
  });
  return price.id;
}
