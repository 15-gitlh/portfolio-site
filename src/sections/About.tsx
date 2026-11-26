import { Camera, Mail } from 'lucide-react'
import { profile as p } from '../data/profile'
import { Heading, Photo } from '../components/UI'
export default function About() {
  return (
    <section id="about" className="section wrap">
      <Heading en="ABOUT ME" zh="关于我" />
      <div className="about-grid">
        <figure
          className={p.portrait ? 'portrait portrait-with-photo' : 'portrait'}
        >
          {p.portrait ? (
            <Photo
              src={p.portrait}
              alt={p.name + '的正面肖像'}
              {...p.portraitDimensions}
            />
          ) : (
            <>
              <div className="portrait-monogram">
                LQ<span>.</span>
              </div>
              <figcaption>
                <Camera size={16} /> 人物肖像待更新
              </figcaption>
            </>
          )}
        </figure>
        <div className="about-bio">
          <p className="kicker">{p.englishName}</p>
          <h3>{p.name}</h3>
          {p.bio.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <div className="facts">
            {[
              ['所在城市', p.city],
              ['学业阶段', p.degree + ' · ' + p.grade],
              ['个人定位', p.roles.join(' / ')],
              ['发展方向', p.directions.join(' / ')],
            ].map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                {v}
              </div>
            ))}
          </div>
          <a className="inline-link" href={'mailto:' + p.email}>
            <Mail size={15} />
            {p.email}
          </a>
        </div>
      </div>
    </section>
  )
}
