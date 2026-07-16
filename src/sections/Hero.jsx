import CareerConstellation from '../components/CareerConstellation.jsx'
import { POSITIONING_LINES } from '../content/positioning.js'

/* [SEC-1-HERO] */

/*
  [HERO-TAGS] 핵심 역량 태그 3개.
  프레임워크 명칭(SWOT/STP/BM)은 프로젝트 본문에서 보여주고,
  여기서는 결과 중심의 역량으로 표현한다.
*/
const TAGS = [
  '시장·정책 리서치',
  '근거 기반 전략 문서화',
  '데이터 구조화·분석(SQLD·ADsP)',
]

export default function Hero() {
  return (
    <section id="hero" className="section hero">
      {/* 배경/비주얼 레이어 */}
      <div className="hero__bg" aria-hidden="true" />

      <div className="container">
        <div className="grid hero__grid">
          <div className="hero__content">
            {/* [HERO-NAME] */}
            <div className="hero__name">
              <h1 className="section__title hero__title">박다운</h1>
              <p className="hero__role">Strategy Manager 지원</p>
            </div>

            {/* [HERO-POSITIONING] */}
            <p className="hero__positioning-text">
              {POSITIONING_LINES.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < POSITIONING_LINES.length - 1 && <br />}
                </span>
              ))}
            </p>

            {/* [HERO-TAGS] */}
            <ul className="hero__tag-list">
              {TAGS.map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>

            {/* [HERO-CTA] — [SEC-2-SIGNATURE-PROJECT]로 스크롤 이동 */}
            <div className="hero__cta">
              <a
                className="btn btn--primary hero__cta-button"
                href="#signature-project"
              >
                핵심 프로젝트 보기
              </a>
            </div>
          </div>

          {/* Hero 비주얼 — 경력 타임라인 (보조 인터랙션) */}
          <div className="hero__visual">
            <CareerConstellation />
          </div>
        </div>
      </div>
    </section>
  )
}
