import { useState } from 'react'
import { representativeWorks, socials, type RepresentativeWork } from '../data/socials'
import { External, Heading, Photo } from '../components/UI'

function WorkVideo({ work }: { work: RepresentativeWork }) {
  const [failed, setFailed] = useState(false)
  const { title, track, description, video, poster, width, height } = work

  return (
    <figure className="brand-work">
      <div className="brand-player" style={{ aspectRatio: `${width} / ${height}` }}>
        {failed ? (
          <Photo src={poster} alt={`《${title}》的视频封面`} width={width} height={height} />
        ) : (
          <video
            src={video}
            poster={poster}
            width={width}
            height={height}
            controls
            playsInline
            preload="none"
            aria-label={`播放《${title}》`}
            onError={() => setFailed(true)}
          >
            <a href={video}>下载视频</a>
          </video>
        )}
      </div>
      <figcaption>
        <p className="brand-track">{track}</p>
        <h3>{title}</h3>
        <p className="brand-description">{description}</p>
        {failed && <p role="status">视频暂时无法播放。</p>}
      </figcaption>
    </figure>
  )
}

export default function PersonalBrand() {
  const platforms = socials.filter((s) => s.avatar || s.intro || s.url || s.works.length)

  return (
    <section id="brand" className="section wrap" aria-label="自媒体与个人品牌">
      <Heading en="PERSONAL BRAND" zh="自媒体与个人品牌" />
      <div className="brand-works">
        {representativeWorks.map((work) => (
          <WorkVideo key={work.video} work={work} />
        ))}
      </div>
      {platforms.length > 0 && (
        <div className="social-list">
          {platforms.map((s) => (
            <div key={s.name}>
              {s.avatar && <Photo src={s.avatar} alt={s.name + '头像'} />}
              <h3>{s.name}</h3>
              <p>{s.intro}</p>
              {s.url && <External url={s.url}>访问主页</External>}
              {s.works.map((w) => (
                <External key={w.url} url={w.url}>
                  {w.name}
                </External>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
