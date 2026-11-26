import {
  useEffect,
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
} from 'react'
import { Plus } from 'lucide-react'
import { messages, locales } from '../data/locale'
export const ui = messages[locales.current]
export function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 38" className="mark">
      <path
        d="M5 4h8l-3 21h13l-1 8H0zM21 4h8l-3 13L36 4h4L27 23l7 10h-9l-8-12z"
        fill="currentColor"
      />
    </svg>
  )
}
export function Star({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="8">
        {[0, 30, 60, 90, 120, 150].map((v) => (
          <path key={v} d="M30 2v56" transform={'rotate(' + v + ' 30 30)'} />
        ))}
      </g>
    </svg>
  )
}
export function Photo({
  src,
  alt,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  return src && !failed ? (
    <img
      src={src}
      alt={alt || ''}
      loading="lazy"
      {...props}
      onError={() => setFailed(true)}
    />
  ) : (
    <span
      role="img"
      aria-label={alt || ui.materials}
      className={'media-fallback ' + (props.className || '')}
    >
      {ui.materials}
    </span>
  )
}
export function Heading({ en, zh }: { en: string; zh: string }) {
  return (
    <div className="heading">
      <p className="kicker">
        <i />
        {en}
      </p>
      <h2>{zh}</h2>
    </div>
  )
}
export function Fold({
  id,
  en,
  zh,
  children,
  summary,
}: {
  id: string
  en: string
  zh: string
  children: ReactNode
  summary: string
}) {
  return (
    <section id={id} className="archive-row">
      <details>
        <summary>
          <span className="archive-title">
            {zh}
            <small>{en}</small>
          </span>
          <span className="archive-note">{summary}</span>
          <Plus className="plus" size={22} />
        </summary>
        <div className="fold-body">{children}</div>
      </details>
    </section>
  )
}
export function Pending({ children }: { children?: ReactNode }) {
  return <p className="pending">{children || ui.empty}</p>
}
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  )
}
export function External({
  url,
  children,
}: {
  url: string
  children: ReactNode
}) {
  return /^https?:\/\//i.test(url) ? (
    <a
      className="text-link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ) : null
}
export function Photos({ items }: { items: string[] }) {
  return (
    <div className="photos">
      {items.map((x, i) => (
        <Photo key={x} src={x} alt={'相关图片 ' + (i + 1)} />
      ))}
    </div>
  )
}
