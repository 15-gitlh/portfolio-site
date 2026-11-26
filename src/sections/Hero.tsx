import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin, Pause, Play } from 'lucide-react'
import cadetVideo from '../assets/hero-cadet-loop.mp4'
import cadetPoster from '../assets/hero-cadet-poster.webp'
import { profile } from '../data/profile'
import { Star, ui } from '../components/UI'

export default function Hero() {
  const reduced = useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  async function toggleVideo() {
    const player = video.current
    if (!player) return
    if (player.paused) {
      try {
        await player.play()
      } catch {
        setVideoFailed(true)
      }
    } else {
      player.pause()
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <div className="hero-stage">
          <motion.div
            className="hero-copy"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="hello">
              <i />
              HELLO, WORLD.
            </p>
            <div className="name-line">
              <h1>{profile.name}</h1>
              <Star className="name-star" />
            </div>
            <div className="manifesto">
              <em>STAY CURIOUS.</em>
              <span>KEEP CREATING.</span>
            </div>
            <p className="hero-line">保持好奇，持续创造。</p>
            <div className="intro-lines">
              <p>{profile.roles.join(' / ')}</p>
              <p>
                {profile.university} · {profile.major}
              </p>
            </div>
            <div className="hero-buttons">
              <a className="button primary" href="#works">
                {ui.explore}
                <ArrowDownRight size={18} />
              </a>
              <a className="button outline" href="#contact">
                {ui.contact}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
          <div className="hero-foot">
            <a href="#about">
              <span className="scroll-icon">
                <ArrowDown size={14} />
              </span>
              SCROLL TO EXPLORE
            </a>
            <span>
              <MapPin size={13} /> {profile.locationEn}
            </span>
          </div>
          <div className="hero-character-stage">
            <div className="hero-character-frame">
              {reduced || videoFailed ? (
                <img className="hero-character" src={cadetPoster} width={1160} height={528} alt="卡通宇航员" />
              ) : (
                <video
                  ref={video}
                  className="hero-character"
                  src={cadetVideo}
                  poster={cadetPoster}
                  width={1160}
                  height={528}
                  aria-label="卡通宇航员转头并戴上头盔的动画"
                  muted
                  autoPlay
                  loop
                  playsInline
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onError={() => setVideoFailed(true)}
                />
              )}
            </div>
            {!reduced && !videoFailed && (
              <button
                className="hero-animation-control"
                type="button"
                aria-label={playing ? '暂停宇航员动画' : '播放宇航员动画'}
                onClick={toggleVideo}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="keyword-strip" aria-label="个人品牌关键词">
        {profile.keywords.map((k) => (
          <span key={k}>
            <Star />
            {k.toUpperCase()}
          </span>
        ))}
      </div>
    </section>
  )
}
