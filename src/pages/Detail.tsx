import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { articles } from '../data/articles'
import { External, Photo } from '../components/UI'
function Back({
  to = '/#home',
  text = '返回首页',
}: {
  to?: string
  text?: string
}) {
  return (
    <Link to={to} className="back">
      <ArrowLeft size={16} />
      {text}
    </Link>
  )
}
export function Missing({ homePath = '/' }: { homePath?: string }) {
  useEffect(() => {
    document.title = '页面未找到 · ' + profile.name
  }, [])
  return (
    <div className="detail wrap">
      <p className="kicker">404 / PAGE NOT FOUND</p>
      <h1>页面未找到</h1>
      <p>这个地址尚无公开内容。</p>
      <Back to={`${homePath}#home`} />
    </div>
  )
}
export function ProjectDetail({ homePath = '/' }: { homePath?: string }) {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  const [error, setError] = useState(false)
  useEffect(() => {
    setError(false)
    document.title = (p?.name || '页面未找到') + ' · ' + profile.name
  }, [p])
  if (!p) return <Missing homePath={homePath} />
  const worksPath = `${homePath}#works`
  if (p.presentation) {
    const isMusic = p.presentation === 'music'

    return (
      <article className="detail wrap">
        <Back to={worksPath} text="返回项目作品" />
        <p className="kicker">{p.english.toUpperCase()} / {p.category}</p>
        <h1>{p.name}</h1>
        <p>{p.summary}</p>
        <section className="detail-block">
          <h2>{isMusic ? '试听作品' : '观看短片'}</h2>
          {error ? (
            <p>视频暂时无法播放。<a href={p.video}>打开视频文件</a></p>
          ) : (
            <video
              className={`media-project-player media-project-player--${p.presentation}`}
              aria-label={p.name}
              controls
              playsInline
              preload="metadata"
              poster={isMusic ? undefined : p.cover}
              src={p.video}
              onError={() => setError(true)}
            />
          )}
        </section>
      </article>
    )
  }
  const hasWork = Boolean(p.work?.length)
  const sections = [
    ['项目背景', p.background],
    ['问题分析', p.problem],
    ['设计过程', p.process],
    ['核心功能', p.features],
    ['技术实现', p.implementation],
  ].filter(([, content]) => content || !hasWork)

  return (
    <article className="detail wrap">
      <Back to={worksPath} text="返回项目作品" />
      <p className="kicker">
        {p.english.toUpperCase()} / {p.category}
      </p>
      <h1>{p.name}</h1>
      <p>{p.summary || '项目栏目已预留，详细资料待补充。'}</p>
      <figure
        className={p.coverMeta ? 'detail-cover native-cover' : 'detail-cover'}
      >
        <Photo src={p.cover} alt={p.name + '封面'} {...p.coverMeta} />
        {p.coverIsPlaceholder && <figcaption>概念封面 · 素材待更新</figcaption>}
      </figure>
      <div className="detail-layout">
        <aside>
          <h2>项目档案</h2>
          <dl>
            {[
              ['项目时间', p.date],
              ['项目状态', p.status],
              ['个人角色', p.role],
              ['使用技术', p.tech.join('、')],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v || '待补充'}</dd>
              </div>
            ))}
          </dl>
          <div className="project-links">
            <External url={p.demo}>在线体验</External>
            <External url={p.faq || ''}>问答库</External>
            <External url={p.github}>GitHub 仓库</External>
          </div>
        </aside>
        <div>
          {sections.map(([k, v]) => (
            <section className="detail-block" key={k}>
              <h2>{k}</h2>
              <p>{v || '内容待补充'}</p>
            </section>
          ))}
          {!!p.painPoints?.length && (
            <section className="detail-block">
              <h2>项目痛点</h2>
              <ul className="project-work">
                {p.painPoints.map(({ title, description }) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {hasWork && (
            <section className="detail-block">
              <h2>{p.workHeading || '主要工作'}</h2>
              <ul className="project-work">
                {p.work?.map(({ title, description }) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="detail-block">
            <h2>项目成果</h2>
            {Array.isArray(p.result) && p.result.length ? (
              <ul className="project-results">
                {p.result.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>{p.result || '内容待补充'}</p>
            )}
          </section>
          {(p.future || !hasWork) && (
            <section className="detail-block">
              <h2>未来规划</h2>
              <p>{p.future || '内容待补充'}</p>
            </section>
          )}
          <section className="detail-block">
            <h2>图片与视频</h2>
            <div className="photos">
              {p.images.map((image, index) =>
                typeof image === 'string' ? (
                  <Photo key={image} src={image} alt={`项目图片 ${index + 1}`} />
                ) : (
                  <figure className="project-screenshot" key={image.src}>
                    <Photo
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                    />
                    <figcaption>
                      <span>{image.caption}</span>
                      <a href={image.src} target="_blank" rel="noopener noreferrer">
                        查看截图原图
                      </a>
                    </figcaption>
                  </figure>
                ),
              )}
            </div>
            {p.video && !error ? (
              <video
                controls
                playsInline
                preload="metadata"
                src={p.video}
                onError={() => setError(true)}
              />
            ) : (
              (!p.images.length || error) && <p>影像素材待更新</p>
            )}
          </section>
        </div>
      </div>
      <Back to={worksPath} text="返回项目作品" />
    </article>
  )
}
export function ArticleDetail() {
  const { slug } = useParams()
  const a = articles.find((x) => x.slug === slug)
  useEffect(() => {
    document.title = (a?.title || '页面未找到') + ' · ' + profile.name
  }, [a])
  if (!a) return <Missing />
  return (
    <article className="detail article wrap">
      <Back to="/#insights" text="返回个人思想与文章" />
      <p className="kicker">
        {a.category} · {a.date}
      </p>
      <h1>{a.title}</h1>
      <p className="lead">{a.summary}</p>
      {a.cover && <Photo src={a.cover} alt={a.title} />}
      <div className="article-body">
        {a.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <External url={a.url}>阅读原文</External>
    </article>
  )
}
