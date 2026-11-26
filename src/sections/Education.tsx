import { education } from '../data/education'
import { Heading, Photo } from '../components/UI'
export default function Education() {
  return (
    <section className="wrap section education" id="education">
      <Heading zh="教育背景" en="EDUCATION" />
      <div className="edu-list">
        {education.map((e) => (
          <article key={e.school}>
            {e.logo && <Photo src={e.logo} alt={e.school + '校徽'} />}
            <p className="kicker">{e.level}</p>
            <h3>{e.school}</h3>
            <p>
              {[e.faculty, e.major, e.location].filter(Boolean).join(' · ')}
            </p>
            {e.achievements.length > 0 && <p>{e.achievements.join('、')}</p>}
            <details>
              <summary>学习档案</summary>
              {e.photo && <Photo src={e.photo} alt={e.school} />}
              <dl>
                {[
                  ['入学时间', e.start],
                  ['毕业时间', e.end],
                  ['主修课程', e.courses.join('、')],
                  ['校园经历', e.activities.join('、')],
                  ['专业方向', e.directions.join('、')],
                  ['自主学习', e.selfStudy.join('、')],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v || '待补充'}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </article>
        ))}
      </div>
    </section>
  )
}
