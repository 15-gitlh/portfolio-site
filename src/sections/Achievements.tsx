import { achievements } from '../data/achievements'
import { certificates } from '../data/certifications'
import { Heading, Pending } from '../components/UI'
import Record from '../components/Record'
import Certifications from '../components/Certifications'

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements" aria-label="竞赛与荣誉">
      <div className="wrap">
        <Heading en="ACHIEVEMENTS" zh="竞赛与荣誉" />
        {certificates.length > 0 && <Certifications />}
        {achievements.length ? (
          achievements.map((a) => (
            <Record
              key={a.name}
              title={a.name}
              fields={[
                ['主办单位', a.organizer],
                ['赛事级别', a.level],
                ['获奖等级', a.award],
                ['获奖时间', a.date],
                ['参赛项目', a.project],
                ['个人贡献', a.contribution],
              ]}
              images={a.certificate ? [a.certificate] : []}
            />
          ))
        ) : (
          <Pending>竞赛获奖记录待补充。</Pending>
        )}
      </div>
    </section>
  )
}
