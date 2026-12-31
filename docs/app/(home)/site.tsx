import Link from 'next/link'
import { stackPages } from '../../lib/stacks'
import styles from './landing.module.css'
import { Icon } from './lucide-icon'

export const githubUrl = 'https://github.com/nick-keller/electron-appstack'

// Sister project: the same boilerplate for Tauri
export const tauriForgeUrl = 'https://tauriforge.com'

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <span className={styles.brandMark} aria-hidden>
          <Icon name="layers" size={18} />
        </span>
        Electron AppStack
      </Link>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/#features">Features</Link>
        <Link href="/compare">Compare</Link>
        <Link href="/#faq">FAQ</Link>
        <Link href="/doc">Docs</Link>
        <a href={githubUrl}>GitHub</a>
        <Link href="/doc/getting-started" className={styles.navCta}>
          Get started
        </Link>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div>
          <strong className={styles.brand}>
            <span className={styles.brandMark} aria-hidden>
              <Icon name="layers" size={18} />
            </span>
            Electron AppStack
          </strong>
          <p>The free, production-ready fullstack Electron boilerplate.</p>
        </div>
        <nav aria-label="Footer">
          <strong>Product</strong>
          <Link href="/doc/getting-started">Getting started</Link>
          <Link href="/doc">Documentation</Link>
          <Link href="/doc/licensing">Licensing</Link>
          <Link href="/doc/releasing">Releasing</Link>
          <Link href="/compare">Comparison</Link>
          <Link href="/doc/license">License</Link>
          <a href={githubUrl}>GitHub</a>
          <a href={tauriForgeUrl}>Tauri version: TauriForge</a>
        </nav>
        <nav aria-label="Boilerplates by stack">
          <strong>Boilerplates by stack</strong>
          {stackPages.map((page) => (
            <Link key={page.id} href={page.path}>
              {page.keyword}
            </Link>
          ))}
        </nav>
        <nav aria-label="Rankings by stack">
          <strong>Rankings</strong>
          <Link href="/best-electron-boilerplate">Best Electron boilerplates</Link>
          {stackPages.map((page) => (
            <Link key={page.id} href={page.rankingPath}>
              {page.ranking.title}
            </Link>
          ))}
        </nav>
      </div>
      <p className={styles.copyright}>© {new Date().getFullYear()} Electron AppStack</p>
    </footer>
  )
}
