import Hero from './sections/Hero.jsx'
import KiznoteProblem from './sections/KiznoteProblem.jsx'
import KiznoteEvidence from './sections/KiznoteEvidence.jsx'
import KiznoteStrategy from './sections/KiznoteStrategy.jsx'
import SipSap from './sections/SipSap.jsx'
import WhySilvia from './sections/WhySilvia.jsx'
import Experience from './sections/Experience.jsx'
import Support from './sections/Support.jsx'
import Contact from './sections/Contact.jsx'

/*
  내비게이션은 7개 앵커로 압축한다.
  키즈노트는 문제→근거→전략 3개 섹션으로 이어지지만, 첫 섹션(문제)로만 링크한다.
*/
const SECTIONS = [
  { id: 'hero', label: '박다운' },
  { id: 'kiznote-problem', label: '키즈노트' },
  { id: 'sipsap', label: 'Sip Sap' },
  { id: 'experience', label: '실무 역량' },
  { id: 'support', label: '기획·구현 역량' },
  { id: 'why-silvia', label: 'Why 실비아헬스' },
  { id: 'contact', label: 'Contact' },
]

export default function App() {
  return (
    <>
      <nav className="nav">
        <div className="container">
          <ul className="nav__list">
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a className="nav__link" href={`#${id}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main>
        {/* [SEC-1-HERO] */}
        <Hero />

        {/* [SEC-2..4-KIZNOTE] 문제 → 판단 근거 → 전략 제안 */}
        <KiznoteProblem />
        <KiznoteEvidence />
        <KiznoteStrategy />

        {/* [SEC-5-SIPSAP] 가정을 다시 검토한 미니 케이스 */}
        <SipSap />

        {/* [SEC-6-EXPERIENCE] 실무 역량 — 파트론 */}
        <Experience />

        {/* [SEC-7-SUPPORT] 기획·구현 역량 */}
        <Support />

        {/* [SEC-8-WHY-SILVIA] */}
        <WhySilvia />

        {/* [SEC-9-CONTACT] */}
        <Contact />
      </main>
    </>
  )
}
