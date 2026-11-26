import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Globe2, Menu, MoonStar, X, ArrowUpRight } from 'lucide-react'
import { profile, navigation } from '../data/profile'
import { portfolioEnabled } from '../data/portfolio'
import { Mark } from './UI'
export default function Header() {
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    setOpen(false)
  }, [pathname, hash])
  useEffect(() => {
    const track = () => {
      setScrolled(scrollY > 32)
      if (pathname !== '/') return
      const ids = [...navigation.map((x) => x.id), 'contact']
      setActive(
        ids
          .filter(
            (id) =>
              (document.getElementById(id)?.getBoundingClientRect().top ??
                Infinity) <=
              innerHeight * 0.33,
          )
          .pop() || 'home',
      )
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    return () => window.removeEventListener('scroll', track)
  }, [pathname])
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        document.getElementById('menu-trigger')?.focus()
      }
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])
  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}${portfolioEnabled ? ' has-portfolio-switch' : ''}`}>
      <div className="header-inner">
        <Link className="brand" aria-label="返回首页" to="/#home">
          <Mark />
          <span>
            {profile.name}
            <small>{profile.englishName}</small>
          </span>
        </Link>
        <nav
          id="primary-navigation"
          aria-label="主导航"
          className={open ? 'main-nav is-open' : 'main-nav'}
        >
          {navigation.map((n) => (
            <Link
              lang="zh-CN"
              onClick={() => setOpen(false)}
              key={n.id}
              to={'/#' + n.id}
              aria-current={
                pathname === '/' && active === n.id ? 'location' : undefined
              }
            >
              {n.zh}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <span className="lang" title="当前为中文，英文版待开放">
            <Globe2 size={15} /> 中 <b>/</b>{' '}
            <span aria-label="英文版待开放">EN</span>
          </span>
          {portfolioEnabled && (
            <Link className="resume-version-link" to="/portfolio" aria-label="切换至暗色作品集">
              <MoonStar size={15} aria-hidden="true" />
              <span>暗色版</span>
            </Link>
          )}
          <Link className="nav-contact" to="/#contact">
            联系我 <ArrowUpRight size={16} />
          </Link>
          <button
            className="menu-trigger"
            id="menu-trigger"
            aria-controls="primary-navigation"
            aria-expanded={open}
            aria-label={open ? '关闭导航' : '打开导航'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
