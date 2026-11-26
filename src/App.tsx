import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import { PortfolioHeader } from './components/PortfolioHeader'
import { ProjectDetail, ArticleDetail, Missing } from './pages/Detail'
import { profile } from './data/profile'
import { portfolioEnabled } from './data/portfolio'
export default function App() {
  const { pathname, hash, key } = useLocation()
  const route = pathname.toLowerCase()
  const isPortfolio = portfolioEnabled && (route === '/portfolio' || route.startsWith('/portfolio/'))
  useEffect(() => {
    if (pathname === '/') document.title = profile.name + ' · 个人品牌与作品集'
    if (isPortfolio && (route === '/portfolio' || route === '/portfolio/'))
      document.title = profile.name + ' · 设计作品集'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isPortfolio ? '#0a0a11' : '#f9faf6')
    if (hash) {
      const id = decodeURIComponentSafe(hash.slice(1))
      const el = document.getElementById(id)
      if (el) {
        if (id === 'insights')
          el.querySelector('details')?.setAttribute('open', '')
        const frame = requestAnimationFrame(() => el.scrollIntoView())
        return () => cancelAnimationFrame(frame)
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, route, isPortfolio])
  return (
    <>
      <a className="skip-link" href="#content">
        跳转至正文
      </a>
      <div className={isPortfolio ? 'portfolio' : undefined}>
        {isPortfolio ? <PortfolioHeader /> : <Header />}
        <main id="content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/articles/:slug" element={<ArticleDetail />} />
            {portfolioEnabled ? (
              <>
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/portfolio/projects/:slug" element={<ProjectDetail homePath="/portfolio" />} />
                <Route path="/portfolio/*" element={<Missing homePath="/portfolio" />} />
              </>
            ) : (
              <Route path="/portfolio/*" element={<Navigate to="/" replace />} />
            )}
            <Route path="*" element={<Missing />} />
          </Routes>
        </main>
      </div>
    </>
  )
}
function decodeURIComponentSafe(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}
