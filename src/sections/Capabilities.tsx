import { aiCapabilities, strengths } from '../data/skills'
import { Heading } from '../components/UI'

export default function Capabilities() {
  return (
    <section className="section wrap" id="capabilities">
      <Heading en="CAPABILITIES" zh="能力与探索方向" />
      <section className="ai-capabilities" id="ai-capabilities" aria-labelledby="ai-capabilities-heading">
        <h3 id="ai-capabilities-heading">AI 核心能力 <span lang="en">AI Capabilities</span></h3>
        <ol className="ai-capability-list" role="list">
          {aiCapabilities.map(({ name, english, description, keywords }, index) => (
            <li key={name}>
              <span className="ai-capability-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h4>{name}</h4>
                <p className="ai-capability-en" lang="en">{english}</p>
              </div>
              <div className="ai-capability-copy">
                <p>{description}</p>
                <p className="ai-capability-keywords">{keywords}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="strengths" id="strengths" aria-labelledby="strengths-heading">
        <h3 id="strengths-heading">个人优势</h3>
        <ul className="strengths-list">
          {strengths.map(([name, english]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span lang="en">{english}</span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
