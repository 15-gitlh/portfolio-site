import { publicAsset } from '../publicAsset'
import { Maximize2 } from 'lucide-react'
import { certificates } from '../data/certifications'
import { Photo } from './UI'

export default function Certifications() {
  return (
    <section className="certifications" aria-labelledby="certifications-title">
      <h3 id="certifications-title">技能认证与培训证书</h3>
      <ul className="certification-grid">
        {certificates.map(
          ({
            id,
            name,
            issuer,
            program,
            detail,
            issuedOn,
            validUntil,
          }) => (
            <li className="certification-card" key={id}>
              <a
                className="certification-preview"
                href={publicAsset(`/images/certifications/${id}.webp`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`放大查看证书：${name}（新标签页）`}
              >
                <Photo
                  src={publicAsset(`/images/certifications/${id}-preview.webp`)}
                  alt={name}
                />
                <span className="certification-enlarge" aria-hidden="true">
                  <Maximize2 size={15} />
                </span>
              </a>
              <div className="certification-info">
                <h4>{name}</h4>
                <p>{issuer}</p>
                {program && <p>{program}</p>}
                {detail && <p>{detail}</p>}
                {(issuedOn || validUntil) && (
                  <div className="certification-dates">
                    {issuedOn && (
                      <span>
                        颁发于 <time dateTime={issuedOn}>{issuedOn}</time>
                      </span>
                    )}
                    {validUntil && (
                      <span>
                        有效期至 <time dateTime={validUntil}>{validUntil}</time>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </li>
          ),
        )}
      </ul>
    </section>
  )
}
