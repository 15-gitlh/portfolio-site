import { journey, journeySummary } from '../data/journey'
import { Fold } from '../components/UI'
export default function Journey() {
  return (
    <Fold
      id="journey"
      en="Journey"
      zh="个人成长时间轴"
      summary={journeySummary}
    >
      <ol className="timeline">
        {journey.map((j, i) => (
          <li key={i}>
            <small>
              {j.category} {j.date}
            </small>
            <h3>{j.title}</h3>
            <p>{j.note}</p>
          </li>
        ))}
      </ol>
    </Fold>
  )
}
