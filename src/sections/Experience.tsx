import { experiences, experienceDirections, experienceIntro } from '../data/experiences'
import { External, Heading, Pending, Photos, Tags } from '../components/UI'

export default function Experience() {
  return (
    <section id="experience" className="section practice" aria-label="工作与实践经历">
      <div className="wrap">
        <Heading en="WORK & PRACTICE" zh="工作与实践经历" />
        <div className="practice-intro">
          <p className="practice-headline">{experienceIntro.headline}</p>
          <p className="practice-description">{experienceIntro.description}</p>
        </div>
        {experiences.length ? (
          <div className="practice-list">
            {experiences.map((entry, index) => {
              const fields = [
                ['起止时间', [entry.start, entry.end].filter(Boolean).join(' — ')],
                ['个人角色', entry.role],
                ['工作内容', entry.work],
                ['个人贡献', entry.contribution],
                ['实践成果', entry.result],
              ].filter(([, value]) => value)
              return (
                <article key={`${entry.name}-${entry.organization ?? ''}`} className="practice-entry">
                  <p className="kicker">{String(index + 1).padStart(2, '0')} / {entry.track}</p>
                  <h3>{entry.name}</h3>
                  {entry.organization && (
                    <p className="practice-role">
                      <span className="sr-only">{entry.organizationLabel ?? '所在机构'} </span>
                      {entry.organization}
                    </p>
                  )}
                  <p className="practice-description">{entry.description}</p>
                  {fields.length > 0 && (
                    <dl className="practice-fields">
                      {fields.map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {entry.images.length > 0 && <Photos items={entry.images} />}
                  <External url={entry.url}>查看相关资料</External>
                </article>
              )
            })}
          </div>
        ) : (
          <>
            <Pending>预留记录方向</Pending>
            <Tags items={experienceDirections} />
          </>
        )}
      </div>
    </section>
  )
}
