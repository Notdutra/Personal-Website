import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import Header from '../../components/Header';
import { Recipes, Stock, Tasks, Tips } from './BarDemos';
import './case.css';

const title = 'Building Barley solo';
const description =
  'I built a restaurant app while working behind the bar. Try the recipe search, count bottles, check off recurring jobs and walk through a server tip-out.';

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
            I looked up almost every drink I made. Our bar recipes lived in a PDF on an iPad, so
            searching for a lime margarita meant typing out the whole name or scrolling past every
            mention of lime juice, lime syrup and lime wedges.
          </p>
          <p>
            In <a href="https://usebarley.app/">Barley</a>, I made ingredient search optional. I
            could type <kbd>lime m</kbd> and press <kbd>Space</kbd> to finish “Margarita.” When I
            needed three servings, I could triple the recipe right there.
          </p>
          <p>
            I’m Barley’s only developer. For several months, my coworkers and I used it at the
            restaurant where I work behind the bar. These four examples use sample data.
          </p>
          <div className="demo-links" aria-label="Try the examples" role="group">
            <a href="#recipes">Recipes</a>
            <a href="#inventory">Inventory</a>
            <a href="#tasks">Tasks</a>
            <a href="#tips">Tip-outs</a>
          </div>
        </div>
        <Recipes />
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
        <div>
          <h2>Counting 9.8 bottles</h2>
          <p>
            On a busy night I’d put the empties in a bucket and count them later. I didn’t want to
            scroll through Excel on my phone to find each bottle, so I built a{' '}
            <a href="https://usebarley.app/features/inventory">barcode scanner</a> into Barley.
          </p>
          <p>
            Nine sealed bottles and one about 80% full came to 9.8. I put buttons for whole bottles
            and tenths right on the screen that opened after a scan. I could take four bottles or
            four tenths off the count without opening a keyboard.
          </p>
          <p>
            One thing I had to account for was scanning two bottles in quick succession. If the
            first lookup comes back last, Barley ignores it. Otherwise I could end up changing the
            count on the wrong bottle.
          </p>
          <p>
            The restaurant still needed the spreadsheet, so I added an export and pasted the counts
            back into Excel at the end.
          </p>
        </div>
        <Stock />
      </section>
      <section className="chapter">
        <div>
          <h2>Remembering to clean the grills</h2>
          <p>
            Some jobs never made it into a spreadsheet. Someone would mention that the grills needed
            cleaning next week. A week later, somebody had to remember to bring it up again.
          </p>
          <p>
            I built <a href="https://usebarley.app/features/checklists">recurring checklists</a>.
            Weekly and monthly jobs showed up alongside the usual opening and closing tasks on the
            day they were due. People learning the job could see what needed doing without waiting
            for someone to tell them.
          </p>
          <p>
            The trick was keeping the task separate from each time it came due. Checking off
            Monday’s list shouldn’t change Tuesday’s, and I still wanted to be able to look back at
            Monday.
          </p>
        </div>
        <Tasks />
      </section>
      <section className="chapter">
        <div>
          <h2>One receipt, one person</h2>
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
            through the rest and puts everyone’s totals in one place for the manager.
          </p>
          <p>
            Each restaurant sets its own formula. I save the rules that applied on the day of the
            tip-out in PostgreSQL. If the split changes next month, last month’s numbers stay put.
          </p>
        </div>
        <Tips />
      </section>
      <aside className="study-end">
        <div>
          <h2>Try Barley</h2>
          <p>
            Explore the opening checklist with sample data, or start a trial to set up your own
            restaurant.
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
