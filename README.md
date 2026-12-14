# Griobot — marketing site

A standalone, single-page marketing site for [griobot.com](https://griobot.com/home), built to explain
the membership product, its plans, rewards and payout promises in plain language.

Open `index.html` directly in a browser — there is no build step, no dependencies and no server required.

## Files

```
index.html          All page content and sections
assets/styles.css   Design system, layout, animations, responsive rules
assets/app.js       Nav, scroll reveals, budget matcher, parallax, FAQ behaviour
assets/mark.png     Griobot robot mark (from griobot.com/brand/mark.png)
assets/favicon.png  Favicon (from griobot.com/brand/favicon.png)
```

## What the page covers

| Section | What it explains |
| --- | --- |
| Hero | Positioning, ₱50 welcome bonus, key numbers (₱300 top-up, ₱100 withdrawal, 24/7) |
| How it works | Register → top up → activate a plan → daily credit → withdraw |
| Plans | Starter (₱0–300), Growth (₱300–1,000), Pro (₱1,000–5,000), Elite (₱5,000+) plus a budget matcher |
| Rewards | Daily plan credits, check-in, gift codes, lottery, team cashback, support |
| Referral | 30% / 2% / 1% across three levels, paid on first purchases only |
| Payouts | GCash & Maya, 24/7 requests, ₱100 minimum, ₱50,000 max, 5% + ₱5 fee, unlimited count |
| App | Android APK v1.0.0, 3.1 MB, Android 5.1+ |
| FAQ | The six questions new members ask most |

Every claim comes from the live platform configuration and public `about` / withdrawal / referral copy,
including the bonus amount, plan price tiers, fee structure, payout limits and referral percentages.

## Editing

- **Brand colours** — `:root` in `assets/styles.css` (`--brand: #3060F5`, `--gold: #FFC83D`).
- **Copy** — edit the sections directly in `index.html`.
- **CTAs** — every sign-up button points at your referral link
  `https://ph-gr.com/register?code=HNFPR8`; login and the APK point at `https://griobot.com`.
- **Plan tiers** — update both the plan cards and the `TIERS` map plus slider range in `assets/app.js`.

## Notes

- **Vercel Web Analytics** is wired in `index.html` with the framework-free snippet
  (`window.va` stub + `/_vercel/insights/script.js`). The `@vercel/analytics/next`
  import only applies to Next.js, which this static project does not use.
  Enable it under **Project → Analytics → Enable** after the first deploy.
- Custom events sent by `assets/app.js`: `register_click` (every referral CTA,
  with its page section) and `apk_download`.
- Plan earnings rates and terms are intentionally not invented: the page states they are shown inside
  the app before activation.
- A risk disclaimer sits in the footer, since daily credits are not a bank deposit or a guaranteed return.
- The site is responsive down to 360 px and respects `prefers-reduced-motion`.
