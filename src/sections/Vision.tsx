import { vision } from '../data/vision'
import { Fold } from '../components/UI'
export default function Vision() {
  return (
    <Fold
      id="vision"
      en="Vision"
      zh="未来规划与发展目标"
      summary={vision.some((x) => x.goal) ? '发展规划' : '目标待补充'}
    >
      <div className="vision-list">
        {vision.map((v) => (
          <p key={v.title}>
            <strong>{v.title}</strong>
            {v.goal || '待补充'}
          </p>
        ))}
      </div>
    </Fold>
  )
}
