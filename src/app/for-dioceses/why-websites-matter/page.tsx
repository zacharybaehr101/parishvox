import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Why Great Parish Websites Matter',
  description:
    'The parish website is the front door: the seven questions every newcomer asks, the OCIA path, giving, vocations, multilingual welcome, and real faces instead of empty buildings — what strong parish sites do, and what any parish can borrow.',
};

const VERBS = [
  {
    verb: 'Hear',
    body: 'Before anyone walks in, they listen from a distance: a homily they can play, a word of welcome in the pastor’s voice, a site that sounds like a living community rather than a filing cabinet. Strong sites let a stranger hear the parish before they ever visit it.',
  },
  {
    verb: 'Worship',
    body: 'Mass times that are current and easy to find. Confession and adoration hours stated plainly. What to expect if you have never been, or have not been in years. Worship is the center of parish life; the website’s first job is helping someone get to it without anxiety.',
  },
  {
    verb: 'Grow',
    body: 'The path in: how a person becomes Catholic, what OCIA looks like, when it starts, and a first step that takes two minutes. Bible studies, formation, sacramental preparation — named, dated, and open to the curious, not hidden behind insider vocabulary.',
  },
  {
    verb: 'Connect',
    body: 'Real faces, not facades: photos of actual parishioners at actual events, ministries with a human door to knock on, a newcomer welcome that goes beyond a registration form. People join people. A site full of empty-building photography tells a stranger the building is beautiful and nobody is home.',
  },
  {
    verb: 'Serve',
    body: 'The parish turned outward: food pantry hours, service opportunities, help for a family in crisis, the urgent path to a priest for the sick and dying stated where a panicked visitor looks first. A great site makes mercy findable at 2 a.m.',
  },
];

const QUESTIONS = [
  'Where are the bathrooms — and is there a changing table?',
  'What should I wear?',
  'Who do I ask if I need help?',
  'How do I become Catholic?',
  'Is there a cry room, or anything for my children during Mass?',
  'What if I don’t know what I’m doing at Mass?',
  'Can I receive Communion?',
];

export default function WhyWebsitesMatterPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="badge">For Dioceses</span>
          <h1 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>
            Why great parish websites matter
          </h1>
          <p>
            Most parishes were built for a world where people found the church by driving past
            it. That world is gone. Today the first visit is almost always a screen: a family
            new to town, a lapsed Catholic thinking about coming back, a seeker who has never
            set foot in a church — each of them meets the parish first as a website, usually
            on a phone, often at night, and decides in about a minute whether this looks like
            a place where they would be welcome.
          </p>
          <p>
            That minute is not marketing. It is hospitality. And unlike so much of parish
            life, it is hospitality that can be prepared in advance, by name, for the exact
            questions a stranger is already asking.
          </p>
        </div>

        <div className="panel" style={{ marginBottom: '2rem' }}>
          <h2 style={{ marginTop: 0 }}>The seven questions every newcomer asks</h2>
          <p style={{ maxWidth: '65ch' }}>
            Across the 9,102 parish websites ParishVox has analyzed, the same seven questions
            decide whether a first visit feels possible. They are not theological. They are
            human:
          </p>
          <ul className="points">
            {QUESTIONS.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
          <p style={{ maxWidth: '65ch', marginTop: '1rem' }}>
            A parish that answers these plainly, in one findable place, has done something
            quietly evangelical: it has told a nervous stranger, before they arrive,{' '}
            <em>we thought about you, and there is room for you here.</em> The strongest
            examples we have found gather all seven answers into a single welcoming guide —
            see the exemplars in our{' '}
            <Link href="/solutions/newcomer-faq">newcomer FAQ guide</Link>, and{' '}
            <Link href="/faq-score">how the FAQ score works</Link>.
          </p>
        </div>

        <h2>Five verbs for a parish website</h2>
        <p style={{ maxWidth: '65ch' }}>
          Our framework borrows its spine from <em>Evangelii Gaudium</em> (§28), which
          describes the parish as a place where people <strong>hear</strong> the word,{' '}
          <strong>worship</strong>, <strong>grow</strong>, <strong>connect</strong>, and{' '}
          <strong>serve</strong>. A great parish website does all five — and a diocese
          looking at its parishes together can see, verb by verb, where the welcome is strong
          and where a little help would go a long way.
        </p>
        <div className="grid" style={{ marginBottom: '2rem' }}>
          {VERBS.map((v) => (
            <div key={v.verb} className="card">
              <h3>{v.verb}</h3>
              <p>{v.body}</p>
            </div>
          ))}
        </div>

        <h2>The doors a website opens</h2>

        <h3>The OCIA door</h3>
        <p style={{ maxWidth: '65ch' }}>
          Somewhere in every diocese tonight, someone is typing “how to become Catholic” into
          a phone. The parish whose site answers with a warm page, a clear picture of the
          journey, and a two-minute first step is the parish that person walks into. Becoming
          Catholic deserves its own page and its own welcome — not a line buried among seven
          sacrament pages.
        </p>

        <h3>Giving, without friction or embarrassment</h3>
        <p style={{ maxWidth: '65ch' }}>
          Generosity follows belonging, and belonging starts with being able to participate.
          A clear giving path — easy to find, easy to complete, gracious to the visitor who
          is told plainly they need not put anything in the basket — serves the parish
          budget and the newcomer&rsquo;s dignity at the same time.
        </p>

        <h3>Vocations, visible</h3>
        <p style={{ maxWidth: '65ch' }}>
          A young man or woman discerning a vocation is looking for a sign that their parish
          takes that call seriously: a vocations page, seminarians and sisters prayed for by
          role and pictured with joy, a door to a conversation. What a parish puts on its
          homepage is what it teaches its children to want.
        </p>

        <h3>Welcome in the languages of the neighborhood</h3>
        <p style={{ maxWidth: '65ch' }}>
          Many parishes already celebrate Mass in Spanish, Vietnamese, Polish, or ASL. The
          question is whether a family searching in that language can find the door. Printing
          the signed or Spanish Mass in the main Sunday schedule, with its language named —
          not footnoted in a ministry list — tells a whole community it was expected.
        </p>

        <h3>When it matters most</h3>
        <p style={{ maxWidth: '65ch' }}>
          Weather closures, a funeral, a family crisis, an urgent need for a priest: in those
          moments the website is either the fastest, clearest voice the parish has, or a
          source of confusion. A site with a visible alert path and a plainly stated urgent
          contact serves people on their hardest days, which is when the Church&rsquo;s
          welcome counts most.
        </p>

        <h3>The bulletin, broken into findable pieces</h3>
        <p style={{ maxWidth: '65ch' }}>
          The weekly bulletin holds a parish&rsquo;s living detail — events, ministries,
          needs, invitations. Left as a single PDF, almost none of it can be found by a
          search engine or a stranger. Broken into individual, dated, findable pieces, the
          same content becomes the parish&rsquo;s ongoing invitation, week after week,
          without anyone writing a word more.
        </p>

        <div className="panel" style={{ margin: '2rem 0' }}>
          <h2 style={{ marginTop: 0 }}>Faces, not facades</h2>
          <p style={{ maxWidth: '65ch' }}>
            If there is one sentence to carry back to a parish, it is this one. Real
            photographs of real parishioners — at Mass, at the picnic, at the food pantry,
            faces visible and glad — do more welcoming work than any stock image or
            empty-building shot ever will. A stranger is not looking for a beautiful building.
            They are looking for people they might belong among, and wondering whether anyone
            there looks like them.
          </p>
        </div>

        <h2>What this means for a diocese</h2>
        <p style={{ maxWidth: '65ch' }}>
          No diocesan office can rebuild a hundred parish websites, and it shouldn&rsquo;t
          have to. What it can do is see them whole — which parishes already welcome
          beautifully and can be borrowed from, which need one small fix, and which need a
          hand — and then encourage, equip, and celebrate accordingly. That is the work
          ParishVox exists to support: invitation, not critique; borrowing, not ranking;
          every parish a little more welcoming than it was last year.
        </p>
        <p style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Link className="btn" href="/for-dioceses">
            Diocese license &amp; Deep Dive options
          </Link>
          <Link className="btn secondary" href="/solutions">
            Free best-practice guides
          </Link>
          <Link className="btn secondary" href="/exemplars">
            Exemplar parishes
          </Link>
        </p>
      </div>
    </section>
  );
}
