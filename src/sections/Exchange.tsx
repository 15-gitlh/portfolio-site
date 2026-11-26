import { publicAsset } from '../publicAsset'
import { Maximize2 } from 'lucide-react'
import { Heading, Photo } from '../components/UI'
import { campusExchange, learningExchanges, schoolMarks, teachingReview } from '../data/exchanges'

export default function Exchange() {
  const { interviewCount, schools, collage } = campusExchange

  return (
    <section id="exchange" className="section exchange">
      <div className="wrap">
        <Heading en="EXCHANGES" zh="交流探索" />
        <article>
          <header className="exchange-intro">
            <p className="exchange-count">累计访谈在校大学生 <strong>{interviewCount}</strong></p>
          </header>
          <div className="exchange-layout">
            <ul className="exchange-schools" aria-label="交流涉及的学校">
              {schools.map((school) => {
                const hasWideMark = school === '浙江传媒学院'
                return (
                  <li key={school} className={hasWideMark ? 'exchange-school-wide-mark' : undefined}>
                    <Photo
                      src={hasWideMark
                        ? publicAsset('/images/school-marks/cuz-official.jpg')
                        : publicAsset(`/images/school-marks/${school}.${schoolMarks[school] ?? 'svg'}`)}
                      alt=""
                      width={hasWideMark ? 1712 : 52}
                      height={hasWideMark ? 298 : 52}
                    />
                    <span>{school}</span>
                  </li>
                )
              })}
            </ul>
            <a
              className="exchange-collage"
              href={collage.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="放大查看跨校交流拼图（新标签页）"
            >
              <Photo {...collage} />
            </a>
          </div>
        </article>
        <section
          id="learning-from-others"
          className="exchange-learning"
          aria-labelledby="exchange-learning-title"
        >
          <header className="exchange-intro">
            <h3 id="exchange-learning-title">向成功的人学习</h3>
          </header>
          <ul className="exchange-people">
            {learningExchanges.map(({ name, description, photo, photoPosition }) => (
              <li className="exchange-person" key={name}>
                <a
                  className="exchange-person-photo"
                  href={photo.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`查看与 ${name} 的完整合照（新标签页）`}
                >
                  <Photo {...photo} style={{ objectPosition: photoPosition }} />
                  <span className="exchange-photo-icon" aria-hidden="true">
                    <Maximize2 size={16} />
                  </span>
                </a>
                <h4>{name}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section id="teaching-review" className="exchange-learning" aria-labelledby="teaching-review-title">
          <header className="exchange-intro">
            <h3 id="teaching-review-title">在教学中复盘</h3>
            <p className="exchange-count">月累计为大学生解惑 <strong>{teachingReview.monthlyCount}</strong></p>
          </header>
          <ul className="exchange-schools teaching-review-grid">
            {teachingReview.topics.map((topic, index) => {
              const src = publicAsset(`/images/teaching-review-${index + 1}.jpg`)
              return (
                <li key={topic}>
                  <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`查看${topic}交流截图（新标签页）`}>
                    <Photo src={src} alt={`${topic}的交流记录`} />
                  </a>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </section>
  )
}
