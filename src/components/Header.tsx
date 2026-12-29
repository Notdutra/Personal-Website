import Link from 'next/link';
import { FiArrowDown } from 'react-icons/fi';

export default function Header() {
  return (
    <header>
      <Link href="/" className="brand">
        Arthur Dutra<span>.</span>
      </Link>
      <nav aria-label="Main">
        <Link href="/#projects">Work</Link>
        <Link href="/#about">Experience</Link>
        <Link href="/#contact">
          Contact <FiArrowDown aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
