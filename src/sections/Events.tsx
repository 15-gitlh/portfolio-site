import { events } from '../data/events'
import { Fold, Pending } from '../components/UI'
import Record from '../components/Record'
export default function Events() {
  return (
    <Fold
      id="events"
      en="Events"
      zh="行业会议与交流"
      summary={events.length ? '查看交流记录' : '交流记录待更新'}
    >
      {events.length ? (
        events.map((e) => (
          <Record
            key={e.name}
            title={e.name}
            fields={[
              ['举办地点', e.location],
              ['时间', e.date],
              ['个人感悟', e.reflection],
            ]}
            images={e.images}
            url={e.url}
          />
        ))
      ) : (
        <Pending>会议、技术交流及企业参访记录待补充。</Pending>
      )}
    </Fold>
  )
}
