import { AnimatePresence, motion } from 'motion/react'
import {
  CalendarClock,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Moon,
  Newspaper,
  RotateCcw,
  Settings as SettingsIcon,
  Sun,
  X,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'

import { APP_NAME, APP_TAGLINE } from '../data/brand'
import { SUBJECTS } from '../data/curriculum'
import { cx } from '../lib/cx'
import { useTheme } from '../lib/theme'
import { SubjectGlyph } from './SubjectGlyph'

export function Logo() {
  return (
    <Link to="/" className="inline-flex min-w-0 items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-[12px] bg-accent text-white">
        <GraduationCap className="size-5" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-semibold leading-tight tracking-tight">{APP_NAME}</span>
        <span className="block truncate text-[11.5px] text-faint">Agent des impôts · CI</span>
      </span>
    </Link>
  )
}

const linkBase = 'flex h-9 items-center gap-2.5 rounded-control px-3 text-[13.5px] font-medium transition-colors [&_svg]:size-4 [&_svg]:shrink-0'
const linkIdle = 'text-muted hover:bg-surface-2 hover:text-fg'
const linkActive = 'bg-accent-soft text-accent'

function NavItem({ to, end, icon, label, onNavigate }: { to: string; end?: boolean; icon: ReactNode; label: string; onNavigate?: () => void }) {
  return (
    <NavLink to={to} end={end} onClick={onNavigate} className={({ isActive }) => cx(linkBase, isActive ? linkActive : linkIdle)}>
      {icon}
      <span className="min-w-0 truncate">{label}</span>
    </NavLink>
  )
}

function GroupLabel({ children }: { children: ReactNode }) {
  return <p className="px-3 pb-1.5 pt-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-faint">{children}</p>
}

function ThemeButton() {
  const { theme, toggle } = useTheme()
  return (
    <button
      type="button"
      onClick={toggle}
      className={cx(linkBase, linkIdle, 'w-full')}
      aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
      <span>{theme === 'dark' ? 'Mode clair' : 'Mode sombre'}</span>
    </button>
  )
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="px-5 pb-3 pt-5">
        <Logo />
        <p className="mt-3 text-[12px] leading-relaxed text-faint">{APP_TAGLINE}</p>
      </div>
      <nav aria-label="Navigation principale" className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        <div className="pt-2">
          <NavItem to="/" end icon={<LayoutDashboard />} label="Tableau de bord" onNavigate={onNavigate} />
        </div>

        <GroupLabel>Matières</GroupLabel>
        <div className="space-y-0.5">
          {SUBJECTS.map((subject) => (
            <NavItem key={subject.id} to={`/matieres/${subject.id}`} icon={<SubjectGlyph icon={subject.icon} />} label={subject.shortName} onNavigate={onNavigate} />
          ))}
        </div>

        <GroupLabel>Entraînement</GroupLabel>
        <div className="space-y-0.5">
          <NavItem to="/examens-blancs" icon={<CalendarClock />} label="Examens blancs" onNavigate={onNavigate} />
          <NavItem to="/a-revoir" icon={<RotateCcw />} label="À revoir" onNavigate={onNavigate} />
        </div>

        <GroupLabel>Découvrir</GroupLabel>
        <div className="space-y-0.5">
          <NavItem to="/actualites" icon={<Newspaper />} label="Actualités à réviser" onNavigate={onNavigate} />
          <NavItem to="/atlas" icon={<Globe />} label="Économie Atlas" onNavigate={onNavigate} />
        </div>

        <GroupLabel>Réglages</GroupLabel>
        <div className="space-y-0.5">
          <NavItem to="/reglages" icon={<SettingsIcon />} label="Réglages" onNavigate={onNavigate} />
          <ThemeButton />
        </div>
      </nav>
      <div className="border-t border-line px-5 py-3 text-[11.5px] text-faint">Version de travail · Étape 5</div>
    </div>
  )
}

export function Shell() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="min-h-screen lg:pl-[276px]">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-control focus:bg-accent focus:px-3.5 focus:py-2 focus:text-[13px] focus:font-medium focus:text-white"
      >
        Aller au contenu
      </a>

      {/* Navigation latérale sur ordinateur */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[276px] border-r border-line bg-surface lg:block">
        <SidebarContent />
      </aside>

      {/* Navigation mobile : tiroir */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <button type="button" aria-label="Fermer le menu" className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu de navigation"
              className="absolute inset-y-0 left-0 flex w-[290px] max-w-[86vw] flex-col bg-surface shadow-dialog"
              initial={{ x: -32, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -32, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
                className="absolute right-3 top-4 z-10 grid size-9 place-items-center rounded-control text-muted hover:bg-surface-2 hover:text-fg"
              >
                <X className="size-4" aria-hidden />
              </button>
              <SidebarContent onNavigate={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Barre du haut sur mobile */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-line bg-bg/90 px-3 backdrop-blur-xl lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir le menu"
          className="grid size-10 shrink-0 place-items-center rounded-control text-muted hover:bg-surface-2 hover:text-fg"
        >
          <Menu className="size-5" aria-hidden />
        </button>
        <Logo />
      </header>

      <main id="contenu" className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 sm:py-9">
        <Outlet />
      </main>
    </div>
  )
}
