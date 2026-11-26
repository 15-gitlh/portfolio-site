import { useState } from 'react'
import { Copy, Mail, ArrowUp, Phone, Check } from 'lucide-react'
import { profile } from '../data/profile'
import { socials } from '../data/socials'
import { External, Mark, Photo, Star } from '../components/UI'
export default function Contact() {
  const [copied, setCopied] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('邮箱已复制')
    } catch {
      setCopied('请选中上方邮箱地址复制')
    }
  }
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <p className="kicker">
          <i /> GET IN TOUCH
        </p>
        <div className="contact-grid">
          <div>
            <h2>
              LET’S
              <br />
              <em>CREATE</em>
              <br />
              THE FUTURE<span>.</span>
            </h2>
            <p>保持热爱，探索未知，一起创造更多可能。</p>
          </div>
          <div className="contact-info">
            <Star className="contact-star" />
            <h3>期待与你交流、学习与合作。</h3>
            <a className="email-address" href={'mailto:' + profile.email}>
              {profile.email}
            </a>
            <div className="contact-buttons">
              <a className="button light" href={'mailto:' + profile.email}>
                <Mail size={16} />
                发送邮件
              </a>
              <button className="button ghost" onClick={copy}>
                {copied === '邮箱已复制' ? (
                  <Check size={16} />
                ) : (
                  <Copy size={16} />
                )}
                复制邮箱
              </button>
            </div>
            <p className="copy-status" role="status">
              {copied}
            </p>
            <div className="contact-more">
              <p><Phone size={15} aria-hidden="true" /> 电话 <a className="text-link" href={'tel:' + profile.phone}>{profile.phone}</a></p>
              <p>微信扫码联系</p>
              <a href={profile.wechatQr} target="_blank" rel="noopener noreferrer" aria-label="打开微信二维码原图">
                <Photo src={profile.wechatQr} alt="林琪焜的微信二维码" width={888} height={1131} />
              </a>
            </div>
            <details className="contact-more">
              <summary>社交平台</summary>
              <div className="contact-socials">
                {socials.map((s) =>
                  s.url ? (
                    <External key={s.name} url={s.url}>
                      {s.name}
                    </External>
                  ) : (
                    <span key={s.name}>{s.name} · 待更新</span>
                  ),
                )}
              </div>
            </details>
          </div>
        </div>
        <footer>
          <span>
            <Mark />
            {profile.name} © {new Date().getFullYear()}
          </span>
          <a href="#home">
            返回顶部 <ArrowUp size={16} />
          </a>
        </footer>
      </div>
    </section>
  )
}
