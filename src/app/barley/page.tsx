import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import Header from '../../components/Header';
import BusinessDay from './BusinessDay';
import './case.css';

const title = 'Building Barley for restaurant teams';
const description =
  'How I built a multi-tenant restaurant app that keeps late-night tasks on the right business day, handles conflicting edits and processes subscription events.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/barley/' },
  openGraph: {
    title,
    description,
    type: 'article',
    url: '/barley/',
    images: ['/images/projects/barley.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/projects/barley.png'],
  },
};

export default function BarleyCaseStudy() {
  return (
    <main className="portfolio study">
      <Header />
      <div className="study-intro">
        <div>
          <small>
            <Image src="/images/barley-icon.png" alt="" width={34} height={34} /> Barley ·
            Engineering case study
          </small>
          <h1>
            What day is a 1 a.m. close<span>?</span>
          </h1>
          <p>
            A cook finishes Monday’s closing checklist early Tuesday morning. When the manager opens
            Monday’s report, that work should be there.
          </p>
          <p>
            I founded <a href="https://usebarley.app/">Barley</a> to help restaurant teams manage
            shifts, inventory and daily tasks. Getting the date right meant asking when each kitchen
            ends its day.
          </p>
        </div>
        <BusinessDay />
      </div>
      <dl className="facts">
        <div>
          <dt>My role</dt>
          <dd>Founder & full-stack developer</dd>
        </div>
        <div>
          <dt>Development</dt>
          <dd>August 2025 – present</dd>
        </div>
        <div>
          <dt>Core stack</dt>
          <dd>Next.js, TypeScript, Supabase, PostgreSQL, Stripe</dd>
        </div>
      </dl>
      <div className="chapter">
        <h2>One minute, two business days</h2>
        <div>
          <p>
            I use each location’s time zone and closing cutoff to calculate its business date. A
            fixed offset would drift by an hour when daylight saving time changes.
          </p>
          <p>
            Take a restaurant in Edmonton that rolls over at 4 a.m. A check at 3:59 a.m. on July 15
            belongs to July 14. One minute later, the same action belongs to July 15. The example
            above lets you try both sides of that boundary.
          </p>
          <p>
            I wrote Vitest cases for both times, summer and winter dates, and the same instant in
            different time zones. That gives me a precise way to catch a change that could move a
            late close onto tomorrow’s list.
          </p>
        </div>
      </div>
      <div className="chapter">
        <h2>One app, separate restaurants</h2>
        <div>
          <p>
            I chose a multi-tenant Next.js app so every restaurant can use the same release. The
            tradeoff is that every operation has to respect the boundaries between restaurants,
            locations and roles.
          </p>
          <ol className="flow">
            <li>
              <b>React</b>Staff submit a task or photo from a phone.
            </li>
            <li>
              <b>Next.js</b>The server checks the session, active location and permission.
            </li>
            <li>
              <b>PostgreSQL</b>Queries through Supabase stay scoped to the restaurant.
            </li>
          </ol>
          <p>
            For example, a manager can switch locations with an old checklist still open in another
            tab. If that tab sends a completion for the wrong location, the server rejects it. The
            manager has to refresh, but the record stays with the right team.
          </p>
          <p>
            My integration tests use two test restaurants. They check that one cannot read or change
            the other’s records, and that an authorized update still works.
          </p>
        </div>
      </div>
      <div className="chapter">
        <h2>When two managers edit the same task</h2>
        <div>
          <p>
            Imagine two managers looking at the same opening list. One reassigns a task while the
            other still has the old version open. Accepting both saves would silently erase the
            first manager’s change.
          </p>
          <p>
            I tied each save to the version the manager saw. When the versions differ, Barley shows
            the updated assignment for review. That extra step gives the second manager a chance to
            make an informed decision.
          </p>
          <p>
            I also use Playwright to exercise first-shift tasks at phone, tablet and desktop widths,
            including keyboard navigation.
          </p>
        </div>
      </div>
      <div className="chapter">
        <h2>Handling payment retries</h2>
        <div>
          <p>
            Stripe can deliver a subscription event more than once. I verify the webhook signature
            and link the restaurant and subscription in a single database transaction. If the write
            fails, a later delivery can retry. If it succeeds, another copy of the event does no
            extra work.
          </p>
          <p>
            For delayed payments, Barley waits for payment confirmation. The tests cover duplicate
            deliveries, failed writes and a customer finishing checkout before the payment clears.
          </p>
        </div>
      </div>
      <aside className="study-end">
        <div>
          <h2>Try an opening shift</h2>
          <p>
            Check off a task in the sample restaurant and watch the team’s progress update. No
            account needed.
          </p>
          <div className="actions">
            <a className="primary" href="https://usebarley.app/features/checklists">
              Try the checklist <FiArrowUpRight />
            </a>
            <a href="https://usebarley.app/signup">
              Start free trial <FiArrowUpRight />
            </a>
          </div>
        </div>
        <Image
          src="/images/projects/barley.png"
          width={1214}
          height={740}
          alt="Barley’s sample opening shift with two of four tasks complete"
          unoptimized
        />
      </aside>
      <div className="actions">
        <Link href="/#contact">
          Get in touch <FiArrowRight />
        </Link>
        <a href="/Arthur-Dutra-Resume.pdf" download>
          <FiDownload /> Download résumé
        </a>
      </div>
    </main>
  );
}
