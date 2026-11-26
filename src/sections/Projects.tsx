import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import { Heading, Photo } from '../components/UI'
export default function Projects() {
  const [filter, setFilter] = useState('精选项目')
  return (
    <section id="works" className="works section">
      <div className="wrap">
        <Heading en="PROJECTS" zh="项目作品" />
        <div className="filters" aria-label="作品筛选">
          {['精选项目', '全部'].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {projects
            .filter((p) => filter === '全部' || p.featured)
            .map((p) => (
              <Link className="project" key={p.slug} to={'/projects/' + p.slug}>
                <div className={p.coverMeta ? 'cover native-cover' : 'cover'}>
                  <Photo
                    src={p.cover}
                    alt={
                      p.name +
                      (p.coverIsPlaceholder ? ' · 抽象占位封面' : ' · 项目封面')
                    }
                    {...p.coverMeta}
                  />
                  {p.coverIsPlaceholder && <small>素材待更新</small>}
                </div>
                <p className="kicker">
                  {p.category} <i /> {p.english}
                </p>
                <h3>
                  {p.name}
                  <ArrowUpRight size={22} />
                </h3>
                {(p.cardSummary || p.summary) && (
                  <p>{p.cardSummary || p.summary}</p>
                )}
              </Link>
            ))}
        </div>
      </div>
    </section>
  )
}
