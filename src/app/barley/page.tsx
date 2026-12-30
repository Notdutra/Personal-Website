import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import Header from '../../components/Header';
import ShiftSwap from './ShiftSwap';
import './case.css';

const title = 'Building Barley solo';
const description =
  'I built a restaurant app while working behind the bar. See how we handled tip-outs on a phone and try a shift swap that could double-book a coworker.';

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
            <Image src="/images/barley-icon.png" alt="" width={34} height={34} /> Engineering case
            study
          </small>
          <h1>
            Building Barley solo<span>.</span>
          </h1>
          <p>
            My stepdad, Ricardo, manages the restaurant where I bartend. At the end of the night, a
            server would read numbers off a long receipt while Ricardo typed them into the computer.
            Then the next server would come over.
          </p>
          <p>
            I built a way for servers to do their own tip-outs on their phones. It’s part of{' '}
            <a href="https://usebarley.app/">Barley</a>, the restaurant app I develop on my own. Our
            team used it for several months.
          </p>
          <p>
            A tip-out used to take two people. A shift swap actually needs three. That’s where I ran
            into a scheduling bug.
          </p>
        </div>
        <ShiftSwap />
      </div>
      <dl className="facts">
        <div>
          <dt>My role</dt>
          <dd>Solo full-stack developer</dd>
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
      <section className="chapter">
        <h2>What I missed in the first version</h2>
        <div>
          <p>
            I checked whether Sam was free when Alex asked for cover. But Sam could pick up a patio
            shift before the manager got around to approving the swap. My code would have put Sam on
            the patio and behind the bar at the same time.
          </p>
          <p>
            I kept the early check because it helps Alex decide who to ask. I added a second one in
            PostgreSQL, in the same transaction that moves the shift to Sam. If the shifts overlap,
            Alex keeps the shift and the request stays open.
          </p>
          <ol className="flow" aria-label="How Barley approves a shift swap">
            <li>
              <b>Manager’s phone</b>Sends the request ID and the version the manager reviewed.
            </li>
            <li>
              <b>Next.js</b>Checks who’s signed in and whether they can approve swaps for that
              location.
            </li>
            <li>
              <b>PostgreSQL</b>Locks the request and shift, checks for changes and saves the
              decision with the new assignment.
            </li>
          </ol>
          <p>
            There’s another wrinkle. If I agree to work until 10 and somebody changes the shift to
            midnight, I haven’t agreed to that. Barley keeps the hours I saw when I said yes. If the
            published shift changes, we have to ask again.
          </p>
        </div>
      </section>
      <section className="chapter">
        <h2>One number at a time</h2>
        <div>
          <p>
            I’d ask Ricardo to show me how he did a job in Excel, build a version for his phone and
            ask him to try it. If I had to stand beside him explaining where to tap, I wasn’t done.
          </p>
          <p>
            For <a href="https://usebarley.app/features/tip-outs">tip-outs</a>, the part worth
            keeping was the math. The restaurant already had a way of splitting tips. What the
            server had in front of them was a receipt.
          </p>
          <p>
            So the phone asks for one number at a time. It says “Net sales,” you find “Net sales” on
            the receipt and type it in. Barley applies the restaurant’s formula, and the manager can
            review everyone’s numbers together.
          </p>
        </div>
      </section>
      <section className="chapter">
        <h2>Remembering to clean the grills</h2>
        <div>
          <p>
            Cleaning the grills was the kind of job someone would mention a week ahead. Whether it
            got done depended on somebody remembering to bring it up again.
          </p>
          <p>
            I made those jobs repeat on a schedule. During the months we used Barley, the team could
            see what was due that day, including the weekly and monthly jobs that were easy to
            forget. It also gave people learning a new shift a list to work from.
          </p>
        </div>
      </section>
      <section className="chapter">
        <h2>One codebase, separate restaurants</h2>
        <div>
          <p>
            As the only developer, I wanted one app to maintain. I use Next.js and PostgreSQL on
            Supabase, with access scoped to the restaurant, location and staff role.
          </p>
          <p>
            Say a manager has two tabs open and switches locations in one of them. The checklist in
            the other tab still belongs to the first location. I make the server reject that stale
            update, even though the manager has access to both places.
          </p>
          <p>
            I use two test restaurants to check that a user can update their own records and can’t
            read or change the other restaurant’s data.
          </p>
        </div>
      </section>
      <section className="chapter">
        <h2>What I’d do differently</h2>
        <div>
          <p>
            Working solo, I can play all three people in a shift swap in about ten seconds. That’s
            handy for testing the buttons. It’s a terrible way to find out what happens when a
            manager takes half a day to get back to someone.
          </p>
          <p>
            I’d write that slower scenario first. Leave the approval screen open, give Sam an
            overlapping shift in another tab, then come back and hit Approve. Alex should still have
            the shift, Sam should only have one booking, and the manager should be able to see why.
          </p>
        </div>
      </section>
      <aside className="study-end">
        <div>
          <h2>Try Barley</h2>
          <p>
            Try building a weekly schedule or tap the opening checklist to check off a task. Both
            previews use sample data and work without an account.
          </p>
          <div className="actions">
            <a className="primary" href="https://usebarley.app/features/scheduling">
              Try the schedule <FiArrowUpRight />
            </a>
            <a href="https://usebarley.app/signup">
              Start free trial <FiArrowUpRight />
            </a>
          </div>
        </div>
        <a href="https://usebarley.app/features/checklists">
          <Image
            src="/images/projects/barley.png"
            width={1216}
            height={742}
            alt="Try the opening checklist with two of four tasks complete"
            unoptimized
          />
        </a>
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
