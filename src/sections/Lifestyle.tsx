import { lifestyle, interestOptions } from '../data/lifestyle'
import { Fold, Tags, Pending, Photo } from '../components/UI'
export default function Lifestyle() {
  return (
    <Fold
      id="lifestyle"
      en="Lifestyle"
      zh="兴趣与生活方式"
      summary={lifestyle.length ? '生活相册' : '生活记录待更新'}
    >
      {lifestyle.length ? (
        lifestyle.map((l) => (
          <article key={l.name}>
            {l.photo && <Photo src={l.photo} alt={l.name} />}
            <h3>{l.name}</h3>
            <p>{l.note}</p>
          </article>
        ))
      ) : (
        <>
          <Pending>可选记录方向，个人兴趣待确认。</Pending>
          <Tags items={interestOptions} />
        </>
      )}
    </Fold>
  )
}
