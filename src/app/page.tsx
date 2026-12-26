import Image from 'next/image';
import { FiArrowUpRight, FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import Contact from '../pages/Contact';

export default function HomePage() {
  return (
    <>
      <main className="portfolio" id="home">
        <header>
          <a href="#home" className="brand">
            Arthur Dutra<span>.</span>
          </a>
          <nav>
            <a href="#projects">Work</a>
            <a href="#about">Experience</a>
            <a href="#contact">
              Contact <FiArrowDown />
            </a>
          </nav>
        </header>
        <div className="intro">
          <div>
            <div className="status">Open to work</div>
            <h1>
              Full-stack
              <br />
              developer<span>.</span>
            </h1>
            <p>
              I’m Arthur Dutra. I build software for restaurant teams at{' '}
              <a href="#projects">Barley</a>. Previously, I worked on marketplace APIs at Panvel and
              automation tools at Dell.
            </p>
            <div className="actions">
              <a className="primary" href="#contact">
                <FiMail /> Get in touch
              </a>
              <a href="https://github.com/Notdutra">
                <FiGithub /> GitHub
              </a>
              <a href="https://linkedin.com/in/arthursdutra/">
                <FiLinkedin /> LinkedIn
              </a>
            </div>
          </div>
          <Image
            className="portrait"
            src="/images/profile.webp"
            alt="Arthur Dutra"
            width={800}
            height={1067}
            priority
            sizes="(max-width: 720px) 84px, 365px"
          />
        </div>
        <article id="projects">
          <div>
            <small>Featured project</small>
            <h2>
              <Image src="/images/barley-icon.png" width={46} height={46} alt="" />
              Barley
            </h2>
            <p>
              Restaurant managers can assign opening tasks, spot low stock and see what’s left for
              the next shift. Staff check off work on their phones.
            </p>
            <p className="stack">Next.js · TypeScript · PostgreSQL · Stripe</p>
            <div className="actions">
              <a className="primary" href="https://usebarley.app/signup">
                Start free trial <FiArrowUpRight />
              </a>
              <a href="https://usebarley.app/#product">
                Try the demo <FiArrowUpRight />
              </a>
            </div>
          </div>
          <a href="https://usebarley.app/#product">
            <Image
              src="/images/projects/barley.png"
              alt="Try Barley’s interactive opening checklist demo"
              width={1214}
              height={740}
              sizes="(max-width:720px) 90vw, 540px"
              unoptimized
            />
          </a>
        </article>
        <div className="rows">
          <h2>More work</h2>
          <a href="https://listdiff.notdutra.dev/">
            <strong>List Diff</strong>Compare two lists to find missing, moved or mistyped entries.
            <FiArrowUpRight />
          </a>
          <a href="https://pomodori.notdutra.dev/">
            <strong>Pomodori</strong>Customize focus sessions, breaks and sound alerts.
            <FiArrowUpRight />
          </a>
        </div>
        <div className="rows" id="about">
          <h2>Experience</h2>
          <div>
            <strong>Barley</strong>I build the shift tools, restaurant accounts and subscription
            billing with React, Supabase and Stripe.<time>Current</time>
          </div>
          <div>
            <strong>Panvel</strong>Built and tested product search and filtering APIs in Java and
            Spring Boot for the online marketplace.<time>Apr 2022 – Apr 2023</time>
          </div>
          <div>
            <strong>Dell Technologies</strong>Built automation and text analysis tools as an intern,
            then worked on internal Salesforce applications with Apex.
            <time>Jun 2020 – Jun 2021</time>
          </div>
          <div>
            <strong>PUCRS</strong>Studied software engineering in Brazil, including algorithms,
            databases and discrete mathematics.<time>Feb 2019 – Jan 2022</time>
          </div>
        </div>
      </main>
      <Contact />
    </>
  );
}
