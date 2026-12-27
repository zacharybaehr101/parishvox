import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'For Dioceses',
  description:
    'A ParishVox license for your whole diocese: every parish included, your own criteria turned into a checklist report, a completion commitment for the parishes not yet analyzed, and an annual invoice instead of another subscription.',
};

const BANDS = [
  { parishes: 'Under 50 parishes', license: '$1,200', deepDive: '$4,950' },
  { parishes: '50–100 parishes', license: '$2,400', deepDive: '$7,950' },
  { parishes: '100–200 parishes', license: '$4,800', deepDive: '$12,950' },
  { parishes: '200+ parishes', license: '$7,500', deepDive: '$19,950' },
];

const INCLUDED = [
  {
    title: 'Every parish included — not a seat count',
    body: 'The license covers your whole diocese. Parish staff claim their own parish and see its full profile, what it does well, and what it can borrow from neighbors; your office sees every parish. Nobody counts seats, and no parish is left outside because it could not pay its own way.',
  },
  {
    title: 'Your criteria, turned into a checklist',
    body: 'Tell us what you want your parishes’ websites to have and do — Spanish Mass visible in the schedule, online giving, an OCIA page with a clear first step, a vocations link, whatever your pastoral priorities are. We turn that into a checklist with listed items for every parish, and the report comes back instantly, generated from the audit data already on file. Criteria that fall outside our current audit dimensions need a targeted re-scan of your parishes, which we schedule with you — we would rather say that plainly than guess.',
  },
  {
    title: 'A completion commitment',
    body: 'Coverage is honest: today a diocese gets every parish we have already analyzed there, and not every parish is analyzed yet. A licensed diocese jumps the audit queue — the remaining located parishes in your diocese are analyzed within a set window, so “all our parishes” becomes true on a schedule you can plan around, not someday.',
  },
  {
    title: 'Benchmarks without rankings',
    body: 'See your diocese whole: how your parishes welcome newcomers, publish bulletins, invite giving, and open the OCIA door — with a benchmark export your office can work from. We never rank parishes against each other. The point is never a league table; it is showing each parish the good work already happening down the road that it can borrow.',
  },
  {
    title: 'A quarterly re-check digest',
    body: 'Parish websites change — a redesign here, a new pastor there, a bulletin that quietly goes stale. Each quarter you get a digest of what changed across your diocese, so encouragement and help can go where they will do the most good.',
  },
];

export default function ForDiocesesPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="badge">For Dioceses</span>
          <h1 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>
            Every parish in your diocese, welcomed well online
          </h1>
          <p>
            ParishVox has analyzed <strong>9,102 parish websites</strong> and{' '}
            <strong>187 cathedrals</strong> across a national roster of 17,047 parishes —
            what each site publishes, how it welcomes a stranger, and what other parishes can
            borrow from it. A diocese license puts that whole picture to work for your
            parishes: all of them included, measured against the criteria you set, for about{' '}
            <strong>$30 per parish per year</strong>.
          </p>
          <p>
            It is an annual license, invoiced — a line in the communications budget, not
            another subscription on a credit card. And it is a human project: a person sets
            the framework, reviews the work, and stands behind what is published, with AI
            doing the reading at scale inside that framework.{' '}
            <Link href="/about">How that works</Link>.
          </p>
        </div>

        <div className="panel" style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ marginTop: 0 }}>Why this matters for a diocese</h2>
          <p style={{ maxWidth: '65ch' }}>
            For most people, the first encounter with a parish is no longer the church door —
            it is a search result on a phone, late at night, from someone wondering about Mass
            times, what to wear, whether there is a cry room, or how a person becomes
            Catholic. A parish website is the front porch of the parish, and across a diocese
            those porches are where welcome either happens or quietly doesn&rsquo;t. We wrote
            the full case — the newcomer questions, the OCIA door, giving, vocations,
            multilingual welcome, and real faces instead of empty buildings — in{' '}
            <Link href="/for-dioceses/why-websites-matter">
              why great parish websites matter
            </Link>
            .
          </p>
        </div>

        <h2>What the license includes</h2>
        <div className="grid" style={{ marginBottom: '2rem' }}>
          {INCLUDED.map((item) => (
            <div key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>

        <h2>Pricing by diocese size</h2>
        <p style={{ maxWidth: '65ch' }}>
          One annual price for the whole diocese, banded by parish count. Broken out, that is
          roughly $30 per parish per year — the best per-parish value we offer. A parish
          joining on its own pays $15 a year for Starter or $149 a year for Plus-level
          features; under a diocese license, every parish gets the full feature set for
          about $30.
        </p>
        <table className="table" style={{ marginBottom: '1rem' }}>
          <thead>
            <tr>
              <th>Diocese size</th>
              <th>Annual license</th>
              <th>One-time Deep Dive</th>
            </tr>
          </thead>
          <tbody>
            {BANDS.map((b) => (
              <tr key={b.parishes}>
                <td>{b.parishes}</td>
                <td>
                  <strong>{b.license}</strong> / year
                </td>
                <td>
                  <strong>{b.deepDive}</strong> one-time
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ maxWidth: '65ch' }}>
          <strong>Founding dioceses:</strong> the first 20 dioceses to license get{' '}
          <strong>20% off the first year</strong> — a year-one breakout of about $24 per
          parish, with every parish included from the start.
        </p>

        <div className="panel" style={{ margin: '2rem 0' }}>
          <h2 style={{ marginTop: 0 }}>Prefer to start with a Deep Dive?</h2>
          <p style={{ maxWidth: '65ch' }}>
            The <strong>Diocese Deep Dive</strong> is a one-time project: every parish website
            in your diocese audited or refreshed, <strong>plus their social channels</strong>,
            your custom-criteria checklist, and a benchmark report for your office. It is
            priced as a project (see the table above) for dioceses that want the full picture
            once, in hand, before committing to anything annual.
          </p>
          <p style={{ maxWidth: '65ch' }}>
            And if the Deep Dive persuades you: start a license within 90 days and the first
            year of the license is credited from the Deep Dive fee, up to the license price.
            The project becomes the on-ramp, and the annual plan — the thing that keeps the
            picture current — is the palatable part.
          </p>
        </div>

        <h2>Honest coverage, stated plainly</h2>
        <p style={{ maxWidth: '65ch' }}>
          Of the 17,047 parishes on the national roster, 14,173 have a verified website on
          file and 9,102 have a full published analysis today. Your license includes every
          parish we have analyzed in your diocese right now, every future analysis there
          automatically, and the completion commitment for the rest. Parishes not yet
          analyzed show as not yet analyzed — in your reports and in ours. We would rather
          show a gap honestly than fill it with a guess.
        </p>

        <h2>How to start</h2>
        <p style={{ maxWidth: '65ch' }}>
          Create a free account, then contact us with your diocese and parish count.
          We&rsquo;ll confirm your band, set up all-parish claim access for your office and
          your parishes, take your criteria list, and invoice annually — no card, no
          auto-renewing subscription. Founding pricing applies to the first 20 dioceses.
        </p>
        <p style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Link className="btn" href="/sign-up">
            Create a free account
          </Link>
          <Link className="btn secondary" href="/for-dioceses/why-websites-matter">
            Why great parish websites matter
          </Link>
          <Link className="btn secondary" href="/pricing">
            All plans
          </Link>
        </p>
      </div>
    </section>
  );
}
