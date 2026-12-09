import Link from 'next/link'

import { HeaderLink } from '@/components/core/layout/HeaderLink'
import { personal } from '@/content/personal'

import styles from './SiteHeader.module.css'

const SECTION_LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#work', label: 'Work' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#experience', label: 'Experience' },
] as const

export const SiteHeader = () => (
  <header className={styles.header}>
    <div className={styles.inner}>
      <nav className={styles.nav} aria-label="Sections">
        <ul className={styles.sectionLinks}>
          {SECTION_LINKS.map((link) => (
            <li key={link.href}>
              <Link className={styles.sectionLink} href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              className={styles.sectionLink}
              href={personal.storybook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Storybook (opens in new tab)"
            >
              Storybook
            </a>
          </li>
        </ul>
      </nav>

      <nav className={styles.profileNav} aria-label="Profile links">
        <ul className={styles.links}>
          <HeaderLink
            href={`mailto:${personal.email}`}
            label={`Email ${personal.email}`}
            icon="mail"
          >
            <span className={styles.emailText} aria-hidden="true">
              {personal.email}
            </span>
          </HeaderLink>
          <HeaderLink
            href={personal.github}
            label="GitHub profile"
            icon="github"
            external
          />
          <HeaderLink
            href={personal.linkedin}
            label="LinkedIn profile"
            icon="linkedin"
            external
          />
          <HeaderLink
            href={personal.resume.href}
            label="Download resume"
            icon="file"
            download={personal.resume.downloadAs}
          />
        </ul>
      </nav>
    </div>
  </header>
)
