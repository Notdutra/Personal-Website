import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import Header from '../../components/Header';
import ShiftSwap from './ShiftSwap';
import './case.css';

const title = 'Building Barley solo';
const description =
  'How I built a restaurant app while working behind the bar, from finding a lime margarita on an iPad to fixing a shift swap that could double-book a coworker.';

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
            Our bar recipes used to live in a PDF on an iPad. When I searched for “lime” to make a
            lime margarita, Apple Books found every mention of lime juice, lime syrup and lime
            wedges along the way.
          </p>
          <p>
            I looked up almost every drink I made, so that got old fast. In{' '}
            <a href="https://usebarley.app/">Barley</a>, I made it easy to search by name and switch
            to ingredients when I wanted to. I could type <kbd>lime m</kbd> and press{' '}
            <kbd>Space</kbd> to finish “Margarita.”
          </p>
          <p>
            I’m Barley’s only developer. For several months, my coworkers and I used it at the
            restaurant where I work behind the bar. Here’s one bug I missed when I built the
            scheduling tool.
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
        <h2>Two shifts, one person</h2>
        <div>
          <p>
            In my first version I checked whether Sam was free when Alex asked for cover. But Sam
            could pick up a patio shift before the manager got around to approving the swap. My code
            would have put Sam on the patio and behind the bar at the same time.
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
        <h2>Counting 9.8 bottles</h2>
        <div>
          <p>
            On a busy night I’d put the empties in a bucket and count them later. I didn’t want to
            scroll through Excel on my phone to find each bottle, so I built a{' '}
            <a href="https://usebarley.app/features/inventory">barcode scanner</a> into Barley.
          </p>
          <p>
            Nine unopened bottles and one that’s about 80% full count as 9.8. I put separate buttons
            for whole bottles and tenths on the screen that opens when I scan a label. That way I
            can take four bottles or four tenths off the count without opening a keyboard.
          </p>
          <p>
            The restaurant still needed the spreadsheet. I added an export so I could paste the
            counts back into Excel when I was done.
          </p>
        </div>
      </section>
      <section className="chapter">
        <h2>One number at a time</h2>
        <div>
          <p>
            My stepdad, Ricardo, manages the restaurant. I’d ask him to show me how he did a job in
            Excel, build a version for his phone and ask him to try it. If I had to stand beside him
            explaining where to tap, I wasn’t done.
          </p>
          <p>
            Take <a href="https://usebarley.app/features/tip-outs">tip-outs</a>. At the end of the
            night, a server would read numbers off a long receipt while Ricardo typed them into the
            computer. Then the next server would come over.
          </p>
          <p>
            I built the phone version around the receipt. The screen asks for “Net sales,” the
            server finds “Net sales” on the printout and enters that number. Barley walks them
            through the rest, applies the restaurant’s formula and gives the manager everyone’s
            numbers in one place.
          </p>
        </div>
      </section>
      <section className="chapter">
        <h2>Remembering to clean the grills</h2>
        <div>
          <p>
            Some jobs never made it into a spreadsheet. Someone would mention that the grills needed
            cleaning next week, and then somebody had to remember to bring it up again.
          </p>
          <p>
            I built recurring checklists so weekly and monthly jobs showed up alongside the usual
            opening and closing tasks on the day they were due. When we used Barley, people learning
            a shift could see what needed doing without waiting for a reminder.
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
