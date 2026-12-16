import type { CatalogTheme } from '@dotm4x/ui-themes/options'
import type { Mode } from '@dotm4x/ui-themes/theme'
import { ChartLine, Folder, Home, Settings, Users } from '@dotm4x/ui/icons'
import type { ReactElement } from 'react'

import { useGoogleFonts } from '#/components/playground/theme/use-google-fonts.ts'

const sections = [
  { label: 'Overview', icon: Home },
  { label: 'Analytics', icon: ChartLine },
  { label: 'Projects', icon: Folder },
  { label: 'Team', icon: Users },
  { label: 'Settings', icon: Settings },
] as const

/** A miniature product screen, using the same theme tokens as the full preview. */
export function ThemePreview({ item, mode }: { item: CatalogTheme; mode: Mode }): ReactElement {
  useGoogleFonts(item.theme.shared)

  return (
    <div
      aria-hidden="true"
      inert
      className="theme-preview"
      data-mode={mode}
      data-theme="default"
      style={{ ...item.theme.shared, ...item.theme[mode] }}
    >
      <div className="theme-preview__side">
        <strong className="theme-preview__brand">dotm4x / ui</strong>
        <div className="theme-preview__links">
          {sections.map(({ label, icon: Icon }, index) => (
            <div className="theme-preview__link" data-active={index === 0} key={label}>
              <Icon />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="theme-preview__main">
        <div className="theme-preview__top">
          <strong>Overview</strong>
          <span className="theme-preview__avatar">A</span>
        </div>
        <div className="theme-preview__body">
          <div className="theme-preview__intro">
            <div>
              <strong>Good evening</strong>
              <span>Here’s what’s happening today.</span>
            </div>
            <span className="theme-preview__action">+ New project</span>
          </div>
          <div className="theme-preview__metrics">
            {[
              ['Users', '12,480'],
              ['Projects', '56'],
              ['Sessions', '87,420'],
            ].map(([label, value]) => (
              <div className="theme-preview__metric" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <div className="theme-preview__insights">
            <div className="theme-preview__chart">
              <strong>Users over time</strong>
              <svg viewBox="0 0 300 76" preserveAspectRatio="none" focusable="false">
                <path className="theme-preview__gridline" d="M0 18H300 M0 38H300 M0 58H300" />
                <path
                  className="theme-preview__area"
                  d="M0 65C18 65 24 53 43 55S72 40 94 43 123 30 145 33 169 24 192 26 222 12 246 16 275 8 300 5V76H0Z"
                />
                <path
                  className="theme-preview__line"
                  d="M0 65C18 65 24 53 43 55S72 40 94 43 123 30 145 33 169 24 192 26 222 12 246 16 275 8 300 5"
                />
              </svg>
            </div>
            <div className="theme-preview__projects">
              <strong>Top projects</strong>
              {['Design system', 'Dashboard', 'Mobile app'].map((project) => (
                <span key={project}>{project}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
