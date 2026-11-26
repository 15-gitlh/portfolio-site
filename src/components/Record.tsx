import type { ReactNode } from 'react'
import { Photos, External } from './UI'
export default function Record({
  title,
  fields,
  images = [],
  url = '',
  children,
}: {
  title: string
  fields: [string, string][]
  images?: string[]
  url?: string
  children?: ReactNode
}) {
  return (
    <article className="record">
      <h3>{title}</h3>
      <dl>
        {fields
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
      </dl>
      <Photos items={images} />
      <External url={url}>查看相关资料</External>
      {children}
    </article>
  )
}
