# Colibri Creative

Static website for Marina Ferreira’s digital marketing practice. Open `index.html` or run `python3 -m http.server 8080` and visit http://localhost:8080. No build step is required.

The home page uses web-optimized crops of Marina’s supplied painting and separate transparent layers for the hummingbird. The pause button stops the ongoing animations. Visitors who prefer reduced motion get a still composition.

## Stripe Payment Links

Fixed-price sessions use [Stripe-hosted checkout](https://docs.stripe.com/payment-links). To activate direct payments, create **one-time, quantity-one** links in the business's Stripe Dashboard, then paste the public `https://buy.stripe.com/…` URLs into [js/stripe-links.js](js/stripe-links.js):

| Key | Session | Price (USD) |
| --- | --- | ---: |
| `consultation30` | 30-minute consultation | $45 |
| `consultation60` | 60-minute consultation | $85 |
| `working90` | 90-minute working session | $125 |

Stripe sets the amount and collects payment and email. Verify the amount, currency, and duration on each hosted checkout before publishing. Test with sandbox links first and use live links in production. Never put secret keys into the site. Confirm payment in Stripe before following up with the buyer by email to schedule; the site does not reserve time slots or verify payment.

If a URL is blank or invalid, the corresponding button opens an email to Marina requesting a Stripe link and times. This does not charge the visitor. The complimentary introduction books on [Cal.com](https://cal.com/colibri-creative-agency). Custom projects and monthly advisory options are priced **from** the listed amounts and open a scope inquiry instead of checkout.

## Smoke checks

- Follow Services → Projects, select a tier, and confirm its name and starting price appear in the email subject. `projects.html` also opens Projects.
- Select each paid session and verify its amount and destination, including after switching between 30 and 60 minutes. With no links configured, check the prefilled email instead.
- Use Escape to close the picker. Check the menu, tabs, and pause/play control at both narrow and wide widths.
