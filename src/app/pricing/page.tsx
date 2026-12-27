import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'ParishVox plans: Free, Parish Starter and Parish Plus for one parish, the annual Diocese License and one-time Diocese Deep Dive, Agency, and Agency + Platform with the "Website by" credit.',
};

const TIERS = [
  {
    name: 'Free',
    price: '$0',
    period: '',
    blurb: 'The library: best practices, open to all.',
    features: [
      'All 12 Solutions best-practice guides',
      'Exemplar Playbook and search',
      'Profile teasers (headline + first borrow idea)',
      'Claim one parish — audit alerts, first in the re-audit queue',
    ],
    featured: false,
    cta: 'Get started',
    href: '/sign-up',
  },
  {
    name: 'Parish Starter',
    price: '$15',
    period: '/yr',
    blurb: 'For one parish — its staff, pastor, and volunteers.',
    features: [
      'Full profile of your parish, all tabs',
      'Favorites (your Imitation list)',
      'To-Do / Idea list (💡) with done-tracking',
      'Re-audit alerts for your parish',
    ],
    featured: false,
    cta: 'Get started',
    href: '/sign-up',
  },
  {
    name: 'Parish Plus',
    price: '$149',
    period: '/yr',
    blurb: 'Diocese-level features for a single parish.',
    features: [
      'Everything in Parish Starter',
      'Compare your parish with others',
      'Diocese and national benchmarks',
      'Data export',
      'Quarterly re-check and priority re-audit',
    ],
    featured: false,
    cta: 'Get started',
    href: '/sign-up',
  },
  {
    name: 'Diocese License',
    price: '$1,200',
    period: '/yr and up',
    blurb: 'Every parish in the diocese included — annual invoice, not seats.',
    features: [
      'Under 50 parishes $1,200/yr · 50–100 $2,400/yr',
      '100–200 parishes $4,800/yr · 200+ $7,500/yr',
      'All-parish claim access for the whole diocese',
      'Your own criteria as a checklist report, delivered instantly',
      'Completion commitment — your remaining parishes analyzed',
      'Benchmark export + quarterly re-check digest',
      'Founding offer: 20% off year one for the first 20 dioceses',
    ],
    featured: true,
    cta: 'See diocese options',
    href: '/for-dioceses',
  },
  {
    name: 'Diocese Deep Dive',
    price: '$4,950',
    period: ' one-time and up',
    blurb: 'A one-time deep dive of every parish website — and their social channels.',
    features: [
      'Under 50 parishes $4,950 · 50–100 $7,950',
      '100–200 parishes $12,950 · 200+ $19,950',
      'Every parish website plus social channels',
      'Custom-criteria checklist and benchmark report',
      'Start a license within 90 days: first year credited from the Deep Dive fee',
    ],
    featured: false,
    cta: 'See diocese options',
    href: '/for-dioceses',
  },
  {
    name: 'Agency',
    price: '$349',
    period: '/mo',
    blurb: 'For agencies and consultants working across dioceses.',
    features: [
      'Full profiles in all dioceses',
      'Unlimited favorites and compares',
      'Per-client collections and share links',
      'Full corpus export',
      '12 on-demand audits per year (extras $150 each)',
      '15 seats per client workspace',
    ],
    featured: false,
    cta: 'Get started',
    href: '/sign-up',
  },
  {
    name: 'Agency + Platform',
    price: '$549',
    period: '/mo',
    blurb: 'For website hosts and design shops: Agency, plus your credit on your work.',
    features: [
      'Everything in Agency',
      'Small “Website by / Site design by” logo, name, and link credit on every profile of a parish you host or designed',
      'A public portfolio page listing all your parishes',
      'Verified-host badge — credits never affect scores or findings',
    ],
    featured: false,
    cta: 'Get started',
    href: '/sign-up',
  },
];

export default function PricingPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h1 style={{ fontSize: '2rem' }}>Pricing</h1>
          <p>
            Free teaches; membership shows — and membership is scoped. A parish pays for
            depth in its own profile, a diocese brings every one of its parishes along,
            and agencies, who work across dioceses, pay for the whole corpus.
          </p>
        </div>
        <div className="pricing-grid">
          {TIERS.map((t) => (
            <div key={t.name} className={`price-card${t.featured ? ' featured' : ''}`}>
              <span className="badge">{t.name}</span>
              <div className="price" style={{ marginTop: '0.5rem' }}>
                {t.price}
                {t.period && (
                  <span style={{ fontSize: '0.9rem', color: 'var(--ink-light)' }}>{t.period}</span>
                )}
              </div>
              <p style={{ fontSize: '0.9rem' }}>{t.blurb}</p>
              <ul>
                {t.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a className={`btn${t.featured ? '' : ' secondary'}`} href={t.href}>
                {t.cta}
              </a>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--ink-light)' }}>
          Plans are granted manually for now — create a free account, then contact us and
          we&apos;ll set your plan and your parish or diocese. Diocese licenses and Deep
          Dives are invoiced annually or one-time, the way diocesan offices already buy
          services. Coverage note: a diocese license includes every parish we&apos;ve
          analyzed there today, plus a completion commitment for the rest. Diocesan
          offices: see <a href="/for-dioceses">the diocese license and Deep Dive options</a>{' '}
          — every parish included, your own criteria as a checklist report.
        </p>
      </div>
    </section>
  );
}
