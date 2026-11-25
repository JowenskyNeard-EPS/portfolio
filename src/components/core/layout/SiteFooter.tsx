import styles from './SiteFooter.module.css'

import { FooterLink } from '@/components/core/layout/FooterLink'
import { personal } from '@/content/personal'

export const SiteFooter = () => (
  <footer className={styles.footer}>
    <p className={styles.copyright}>
      © {new Date().getFullYear()} {personal.name}
    </p>
    <nav aria-label="Footer links">
      <ul className={styles.links}>
        <FooterLink
          href={`mailto:${personal.email}`}
          label={`Email ${personal.email}`}
          icon="mail"
        >
          <span className={styles.emailText} aria-hidden="true">
            {personal.email}
          </span>
        </FooterLink>
        <FooterLink
          href={personal.github}
          label="GitHub profile"
          icon="github"
          external
        />
        <FooterLink
          href={personal.linkedin}
          label="LinkedIn profile"
          icon="linkedin"
          external
        />
        <FooterLink
          href={personal.resume.href}
          label="Download resume"
          icon="file"
          download={personal.resume.downloadAs}
        />
      </ul>
    </nav>
  </footer>
)
