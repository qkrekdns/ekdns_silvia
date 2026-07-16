import Hero from './sections/Hero.jsx'
import SignatureProject from './sections/SignatureProject.jsx'
import WhySilvia from './sections/WhySilvia.jsx'
import Credentials from './sections/Credentials.jsx'
import Contact from './sections/Contact.jsx'

const SECTIONS = [
  { id: 'hero', label: '박다운' },
  { id: 'signature-project', label: '핵심 프로젝트' },
  { id: 'why-silvia', label: 'Why 실비아헬스' },
  { id: 'credentials', label: '역량 근거' },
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

        {/* [SEC-2-SIGNATURE-PROJECT] */}
        <SignatureProject />

        {/* [SEC-3-WHY-SILVIA] */}
        <WhySilvia />

        {/* [SEC-4-CREDENTIALS] */}
        <Credentials />

        {/* [SEC-5-CONTACT] */}
        <Contact />
      </main>
    </>
  )
}
