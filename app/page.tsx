import Link from "next/link";

import { ContactForm } from "@/components/ContactForm";

/** Public site name — update here if you rebrand before launch. */
const SITE_NAME = "Virtual Address Korea";

/** PayPal payment links (ncp) — one per pricing card. */
const PAYPAL_PAYMENT_LINK_BY_NAME: Record<string, string> = {
  "Address Only": "https://www.paypal.com/ncp/payment/PK3BM7SQYV7GJ",
  "Mail Receive": "https://www.paypal.com/ncp/payment/A7S9B5UP5H5J2",
  "Scan & Email": "https://www.paypal.com/ncp/payment/ZLZWM565KZ6T6",
};

const forwardingCard = {
  label: "Forwarding",
  priceLabel: "Custom",
  features: [
    "International forwarding",
    "Shipping billed separately",
    "Based on destination and parcel details",
  ],
  cta: "Ask about forwarding",
};

const trustPoints = [
  {
    title: "Dedicated Korean mailing address",
    body: "Use a consistent South Korea address for letters, documents, and light parcels—without renting an office.",
  },
  {
    title: "Handled with care",
    body: "Mail is received securely and processed on a predictable schedule you can rely on.",
  },
  {
    title: "Scan or forward",
    body: "Get scans to your inbox, or consolidate and ship worldwide with transparent forwarding fees.",
  },
  {
    title: "Built for remote work",
    body: "Ideal when you need a credible local presence while you operate from anywhere.",
  },
];

const steps = [
  {
    step: "01",
    title: "Pick your plan",
    body: "Choose address-only, receive, or scan & email—add forwarding when you need it.",
  },
  {
    step: "02",
    title: "Get your Korea address",
    body: "We assign your mailbox details and onboarding notes for banks, clients, or marketplaces.",
  },
  {
    step: "03",
    title: "We receive your mail",
    body: "Letters and approved items arrive at your address; we notify you when something lands.",
  },
  {
    step: "04",
    title: "You decide what happens next",
    body: "Hold, scan, shred, or forward internationally—shipping billed at cost plus a simple handling fee.",
  },
];

const plans = [
  {
    name: "Address Only",
    price: "$10",
    period: "/month",
    blurb:
      "A South Korea address for correspondence and forms where a local address is accepted—no mail handling included. Suitability for any filing is confirmed case by case.",
    features: ["Dedicated Korea address", "Onboarding checklist", "Best when you mainly need an address on file"],
    cta: "Start with Address Only",
    highlight: false,
  },
  {
    name: "Mail Receive",
    price: "$20",
    period: "/month",
    blurb: "We accept your letters and small parcels, hold them safely, and notify you on arrival.",
    features: ["Everything in Address Only", "Secure receipt & storage", "Arrival notifications"],
    cta: "Choose Mail Receive",
    highlight: true,
  },
  {
    name: "Scan & Email",
    price: "$30",
    period: "/month",
    blurb: "Open, scan, and deliver PDFs to your inbox—forward originals when you need them.",
    features: ["Everything in Mail Receive", "High-quality scans", "Organized delivery to email"],
    cta: "Get Scan & Email",
    highlight: false,
  },
];

const faqs = [
  {
    q: "Is this a real address?",
    a: "Yes—you receive a dedicated South Korea mailing address you can use where a local address is required. Availability and permitted use cases are confirmed during onboarding.",
  },
  {
    q: "Do you accept parcels?",
    a: "Letters and small parcels are supported depending on size and contents. Oversized or restricted items may be declined—ask before shipping anything unusual.",
  },
  {
    q: "Can I use it for company registration?",
    a: "Sometimes—for correspondence or where a mailing address is enough. Registered office and incorporation rules vary by authority and entity type; we do not guarantee suitability for business registration. We will discuss your case and only proceed if expectations are realistic.",
  },
  {
    q: "How fast do you scan mail?",
    a: "Standard processing is typically within one business day of receipt. Rush handling may be available on request.",
  },
  {
    q: "Do you forward internationally?",
    a: "Yes. Forwarding is billed separately: carrier shipping at cost plus a straightforward handling fee—quoted before we ship.",
  },
];

export default function VirtualKoreaAddressLandingPage() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <span className="text-sm font-semibold tracking-tight text-white">{SITE_NAME}</span>
          <nav className="flex items-center gap-3 text-sm">
            <Link href="#pricing" className="hidden text-white/70 transition hover:text-white sm:inline">
              Pricing
            </Link>
            <Link href="#faq" className="hidden text-white/70 transition hover:text-white sm:inline">
              FAQ
            </Link>
            <a
              href="https://t.me/Survaround"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-950 transition hover:bg-white/90"
            >
              Get started on Telegram
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(120, 119, 198, 0.35), transparent), radial-gradient(ellipse 60% 40% at 100% 0%, rgba(56, 189, 248, 0.12), transparent)",
            }}
          />
          <div className="relative mx-auto max-w-5xl">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-white/45">South Korea · Virtual address</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl sm:leading-[1.06]">
              A South Korea mailing address for mail you can actually use—wherever you are.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              Receive letters and approved items at a Korean address, get optional scans to your inbox, and forward
              worldwide with clear fees. Built for remote founders, sellers, and clients who need a trusted local
              presence—without the overhead of an office.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-semibold text-neutral-950 shadow-lg shadow-black/20 transition hover:bg-white/90"
              >
                Request your Korea address
              </a>
              <a
                href="https://t.me/Survaround"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
              >
                Get started on Telegram
              </a>
            </div>
            <p className="mt-6 text-sm text-white/45">USD pricing · English support · No Korean text required on your side</p>
          </div>
        </section>

        <section className="border-t border-white/10 bg-white/[0.02] px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="text-sm font-medium uppercase tracking-[0.22em] text-white/45">Why teams choose this</div>
            <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Premium handling, straightforward terms.
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {trustPoints.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-white/10 bg-neutral-900/60 p-6 backdrop-blur-sm"
                >
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-sm font-medium uppercase tracking-[0.22em] text-white/45">How it works</div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Four steps. No guesswork.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {steps.map((item) => (
              <div key={item.step} className="relative rounded-[28px] border border-white/10 bg-white/5 p-7">
                <span className="text-xs font-semibold uppercase tracking-widest text-sky-400/90">{item.step}</span>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="pricing"
          className="relative border-y border-white/10 bg-[#0b0f14] px-4 py-24 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] sm:px-6 lg:px-8"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(56,189,248,0.08),transparent)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-sm font-medium uppercase tracking-[0.22em] text-white/50">Pricing</div>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Plans that scale with your mail volume.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
                  Start lean with an address only, upgrade when you need receipt and scanning. Forwarding is always
                  separate—quoted upfront so there are no surprises.
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`flex flex-col rounded-[28px] border p-7 ${
                    plan.highlight
                      ? "border-white/25 bg-white shadow-2xl shadow-black/35 ring-1 ring-white/20"
                      : "border-white/12 bg-[#161b22] shadow-xl shadow-black/50"
                  }`}
                >
                  {plan.highlight ? (
                    <span className="w-fit rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-neutral-900">
                      Most popular
                    </span>
                  ) : (
                    <span className="h-6" aria-hidden />
                  )}
                  <h3
                    className={`mt-4 text-xl font-semibold ${plan.highlight ? "text-neutral-950" : "text-white"}`}
                  >
                    {plan.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span
                      className={`text-4xl font-semibold tracking-tight ${plan.highlight ? "text-neutral-950" : "text-white"}`}
                    >
                      {plan.price}
                    </span>
                    <span className={plan.highlight ? "text-neutral-500" : "text-white/50"}>{plan.period}</span>
                  </div>
                  <p
                    className={`mt-4 text-sm leading-6 ${plan.highlight ? "text-neutral-600" : "text-white/65"}`}
                  >
                    {plan.blurb}
                  </p>
                  <ul className={`mt-6 flex-1 space-y-3 text-sm ${plan.highlight ? "text-neutral-700" : "text-white/80"}`}>
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${plan.highlight ? "bg-sky-600" : "bg-sky-400/80"}`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  {PAYPAL_PAYMENT_LINK_BY_NAME[plan.name] ? (
                    <a
                      href={PAYPAL_PAYMENT_LINK_BY_NAME[plan.name]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-neutral-950 px-5 py-3.5 text-sm font-semibold text-white ring-1 ring-black/10 transition hover:bg-neutral-900"
                    >
                      Subscribe
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                        plan.highlight
                          ? "bg-neutral-950 text-white hover:bg-neutral-900"
                          : "border border-white/20 bg-transparent text-white hover:bg-white/10"
                      }`}
                    >
                      {plan.cta}
                    </a>
                  )}
                </div>
              ))}

              <div className="flex flex-col rounded-[28px] border border-white/12 bg-[#161b22] p-7 shadow-xl shadow-black/50">
                <span className="h-6" aria-hidden />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">{forwardingCard.label}</p>
                <div className="mt-2 text-4xl font-semibold tracking-tight text-white">{forwardingCard.priceLabel}</div>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-white/80">
                  {forwardingCard.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {forwardingCard.cta}
                </a>
              </div>
            </div>

            <p className="mt-10 max-w-4xl text-sm leading-6 text-white/45">
              Virtual office / business-style address option: for mail and correspondence—not a promise of a statutory
              registered office or incorporation address unless we confirm it in writing for your specific case. Details
              on request. Forwarding: carrier shipping at cost plus a handling fee; optional consolidation—quoted before we
              ship.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-7 sm:p-8">
              <div className="text-sm font-medium uppercase tracking-[0.22em] text-white/45">Who it&apos;s for</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Built for people who work across borders.</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Digital nomads", "Remote founders", "E-commerce sellers", "International clients needing a Korea address"].map(
                  (item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-neutral-900/70 p-4 text-sm text-white/80">
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/5 p-7 sm:p-8">
              <div className="text-sm font-medium uppercase tracking-[0.22em] text-white/45">Why South Korea</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
                A practical base for mail handling and international business presence.
              </h2>
              <div className="mt-8 space-y-4">
                {["Fast mail handling", "Trusted location", "Useful for business presence", "International convenience"].map(
                  (item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-neutral-900/70 p-4 text-sm text-white/80">
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-sm font-medium uppercase tracking-[0.22em] text-white/45">FAQ</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Clear answers before you start.</h2>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-semibold text-white">{item.q}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-white/10 bg-white p-7 text-neutral-950 shadow-2xl shadow-black/20 sm:p-10">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-sm font-medium uppercase tracking-[0.22em] text-neutral-500">CONTACT</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Request your Korea address or ask about setup.
              </h2>
              <p className="mt-4 text-base leading-7 text-neutral-700">
                Send a short message with your intended use, expected mail volume, and whether you need scanning,
                forwarding, or a business-style address option.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <a
                href="https://t.me/Survaround"
                target="_blank"
                rel="noreferrer"
                className="rounded-3xl border border-neutral-800 bg-neutral-950 p-6 text-white transition hover:bg-neutral-800"
              >
                <div className="text-sm font-medium text-white/70">Telegram</div>
                <div className="mt-2 text-lg font-semibold">Get started on Telegram</div>
                <div className="mt-2 text-xl font-semibold">@Survaround</div>
              </a>

              <a
                href="mailto:volkrist@koreamailbox.store?subject=Korea%20address%20%E2%80%94%20setup%20question"
                className="rounded-3xl border border-neutral-200 bg-white p-6 transition hover:bg-neutral-50"
              >
                <div className="text-sm font-medium text-neutral-500">Email</div>
                <div className="mt-2 text-lg font-semibold text-neutral-950">Ask about setup</div>
                <div className="mt-2 text-xl font-semibold text-neutral-950 underline-offset-4 hover:underline">
                  volkrist@koreamailbox.store
                </div>
              </a>
            </div>

            <div className="mx-auto mt-12 max-w-xl">
              <h3 className="text-center text-xl font-semibold tracking-tight text-neutral-950">Get in touch</h3>
              <p className="mt-2 text-center text-sm text-neutral-600">We reply as soon as we can.</p>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-white/45 sm:flex-row">
          <span>© {new Date().getFullYear()} {SITE_NAME}</span>
          <a href="https://t.me/Survaround" className="text-white/70 transition hover:text-white">
            Get started on Telegram · @Survaround
          </a>
        </div>
      </footer>
    </div>
  );
}
