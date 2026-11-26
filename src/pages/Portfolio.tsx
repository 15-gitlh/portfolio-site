import { publicAsset } from '../publicAsset'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy, Mail, Mouse, Pause, Play } from 'lucide-react'
import { profile } from '../data/profile'
import { designCapabilities, designMetrics, designProjects, designRoles } from '../data/portfolio'

const poster = publicAsset('/images/portfolio-orbit.webp')
const film = publicAsset('/videos/portfolio-orbit.webm')

function PortfolioHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [motionOverride, setMotionOverride] = useState<boolean>()
  const [playing, setPlaying] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const allowMotion = motionOverride ?? !reducedMotion

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => {
      setReducedMotion(media.matches)
      setMotionOverride(undefined)
    }
    updatePreference()
    media.addEventListener('change', updatePreference)
    const video = videoRef.current
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 })
    if (video) observer.observe(video)
    return () => {
      media.removeEventListener('change', updatePreference)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || videoFailed) return
    if (allowMotion && visible) {
      void video.play().catch(() => setPlaying(false))
    } else {
      video.pause()
    }
  }, [allowMotion, visible, videoFailed])

  function toggleMotion() {
    const video = videoRef.current
    setMotionOverride(!playing)
    if (playing) {
      video?.pause()
    } else {
      void video?.play().catch(() => setPlaying(false))
    }
  }

  return (
    <section className="folio-hero" id="home" aria-labelledby="folio-title">
      <video
        className="folio-hero-film"
        ref={videoRef}
        src={film}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setVideoFailed(true)}
      />
      <div className="folio-hero-shade" aria-hidden="true" />
      <div className="folio-wrap folio-hero-inner">
        <div className="folio-hero-copy">
          <p className="folio-kicker" lang="en">Design Portfolio</p>
          <h1 id="folio-title" lang="en" aria-label={profile.englishName}>
            <span>LIN</span>
            <span>QIKUN<span className="folio-title-period">.</span></span>
          </h1>
          <p className="folio-hero-roles">
            {designRoles.map((role) => <span key={role}>{role}</span>)}
          </p>
          <div className="folio-actions">
            <Link className="folio-button folio-button-primary" to="/portfolio#works">查看作品</Link>
            <Link className="folio-button" to="/portfolio#contact">联系我</Link>
          </div>
        </div>
        <div className="folio-hero-rail">
          <Link to="/portfolio#about" className="folio-scroll-link">
            <Mouse size={15} aria-hidden="true" /> 向下浏览
          </Link>
          <div className="folio-hero-meta">
            <span lang="en">{profile.locationEn}</span>
            {!videoFailed && (
              <button type="button" onClick={toggleMotion} aria-label={playing ? '暂停背景视频' : '播放背景视频'}>
                {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function PortfolioAbout() {
  return (
    <section id="about" className="folio-section folio-about" aria-labelledby="folio-about-title">
      <div className="folio-wrap">
        <div className="folio-section-heading">
          <p className="folio-kicker" lang="en">Profile</p>
          <h2 id="folio-about-title">个人经历</h2>
        </div>
        <div className="folio-about-grid">
          <figure className="folio-portrait">
            <img src={profile.portrait} alt={profile.name} {...profile.portraitDimensions} loading="lazy" />
            <figcaption><span>{profile.name}</span><span lang="en">{profile.englishName}</span></figcaption>
          </figure>
          <div className="folio-about-content">
            <div>
              <h3>你好，我是{profile.name}。</h3>
              <p>我在{profile.city}学习与创作，就读于{profile.university}{profile.major}专业。我的作品横跨 AI 应用、教育工具和影像创作，关注界面是否清楚、工具是否好用，以及视觉能否帮助人理解内容。</p>
            </div>
            <dl className="folio-experience">
              <div><dt>学习与实践</dt><dd>从家教中的学习问题出发，设计英语单词工作台和家庭作业陪伴工具，并尝试用 AI 构建校园问答与文旅导览体验。</dd></div>
              <div><dt>联系邮箱</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
            </dl>
            <dl className="folio-metrics">
              {designMetrics.map(({ value, label }) => (
                <div key={label}><dt>{label}</dt><dd>{String(value).padStart(2, '0')}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function PortfolioWorks() {
  return (
    <section id="works" className="folio-section folio-works" aria-labelledby="folio-works-title">
      <div className="folio-wrap">
        <div className="folio-section-heading folio-works-heading">
          <div>
            <p className="folio-kicker" lang="en">Selected Work</p>
            <h2 id="folio-works-title">精选作品</h2>
          </div>
          <Link className="folio-text-link" to="/#works">查看全部项目</Link>
        </div>
        <div className="folio-work-grid">
          {designProjects.map(({ project, title, label }) => (
            <article className={`folio-project folio-project--${project.slug}`} key={project.slug}>
              <Link to={`/portfolio/projects/${project.slug}`} aria-labelledby={`folio-work-${project.slug}`}>
                <div className="folio-project-image">
                  <img src={project.cover} alt={project.coverMeta?.alt ?? ''} width={project.coverMeta?.width} height={project.coverMeta?.height} loading="lazy" />
                </div>
                <div className="folio-project-caption">
                  <p className="folio-project-type">{label}</p>
                  <h3 id={`folio-work-${project.slug}`}>{title}</h3>
                  <p className="folio-project-summary">{project.cardSummary || project.summary}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PortfolioCapabilities() {
  return (
    <section id="capabilities" className="folio-section folio-capabilities" aria-labelledby="folio-capabilities-title">
      <div className="folio-wrap">
        <div className="folio-section-heading">
          <p className="folio-kicker" lang="en">Capabilities</p>
          <h2 id="folio-capabilities-title">个人优势</h2>
        </div>
        <div className="folio-capability-grid">
          {designCapabilities.map(({ icon: Icon, title, english, description }) => (
            <article className="folio-capability" key={title}>
              <Icon size={30} strokeWidth={1.35} aria-hidden="true" />
              <div>
                <p lang="en">{english}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PortfolioContact() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  return (
    <footer id="contact" className="folio-contact" aria-labelledby="folio-contact-title">
      <div className="folio-wrap folio-contact-inner">
        <div className="folio-contact-body">
          <div>
            <p className="folio-kicker" lang="en">Contact</p>
            <h2 id="folio-contact-title" lang="en">LET’S<br />TALK<span>.</span></h2>
            <p>欢迎交流设计、AI 项目和合作机会。</p>
          </div>
          <div className="folio-contact-card">
            <p>联系邮箱</p>
            <a className="folio-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="folio-actions">
              <a className="folio-button folio-button-primary" href={`mailto:${profile.email}`}><Mail size={16} aria-hidden="true" /> 写邮件</a>
              <button type="button" className="folio-button" onClick={copyEmail}>
                {copyStatus === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copyStatus === 'copied' ? '已复制' : '复制邮箱'}
              </button>
            </div>
            <p className="sr-only" role="status">
              {copyStatus === 'copied' ? '邮箱已复制' : copyStatus === 'failed' ? '复制失败，请手动选中邮箱地址复制。' : ''}
            </p>
            {copyStatus === 'failed' && <p className="folio-copy-error">请手动选中邮箱地址复制。</p>}
            <dl className="folio-contact-channels">
              <div><dt>电话</dt><dd><a href={`tel:${profile.phone}`}>{profile.phone}</a></dd></div>
              <div>
                <dt>微信</dt>
                <dd>
                  <details>
                    <summary>扫码联系</summary>
                    <a href={profile.wechatQr} target="_blank" rel="noopener noreferrer" aria-label="打开微信二维码原图">
                      <img src={profile.wechatQr} alt={`${profile.name}的微信二维码`} width={888} height={1131} loading="lazy" />
                    </a>
                  </details>
                </dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="folio-footer-rail">
          <p>© {new Date().getFullYear()} <span lang="en">{profile.englishName}</span></p>
          <Link to="/portfolio#home">返回顶部</Link>
        </div>
      </div>
    </footer>
  )
}

export default function Portfolio() {
  return (
    <>
      <PortfolioHero />
      <PortfolioAbout />
      <PortfolioWorks />
      <PortfolioCapabilities />
      <PortfolioContact />
    </>
  )
}
