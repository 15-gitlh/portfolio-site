import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'

const links = [
  { id: 'about', label: '关于' },
  { id: 'works', label: '作品' },
  { id: 'capabilities', label: '能力' },
]

export function PortfolioHeader() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [location.key])

  return (
    <header className="folio-header" onKeyDown={(event) => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="folio-wrap folio-header-inner">
        <Link className="folio-brand" to="/portfolio#home" aria-label={`${profile.name}，作品集首页`}>
          <span className="folio-monogram" aria-hidden="true">LQ<span>.</span></span>
          <span lang="en">{profile.englishName}</span>
        </Link>
        <nav className="folio-nav" id="folio-navigation" aria-label="作品集导航" data-open={open}>
          {links.map(({ id, label }) => (
            <Link key={id} to={`/portfolio#${id}`} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="folio-header-actions">
          <Link className="folio-version-link" to="/" aria-label="切换至简历版">
            <Sun size={16} aria-hidden="true" />
            <span>简历版</span>
          </Link>
          <Link className="folio-header-contact" to="/portfolio#contact">联系我</Link>
          <button
            type="button"
            className="folio-menu-toggle"
            ref={menuButton}
            aria-expanded={open}
            aria-controls="folio-navigation"
            aria-label={open ? '关闭导航' : '打开导航'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}
