/* [SEC-5-CONTACT] */

/*
  개인정보(이메일·전화번호)와 이력서 파일은 최종 검수 후 실제 값으로 채운다.
  value 와 href 를 채우면 링크로 렌더링되고, 비어 있으면 '입력 예정'으로 표시된다.
  - email  : value 'name@example.com',           href 'mailto:name@example.com'
  - phone  : value '010-0000-0000',              href 'tel:01000000000'
  - resume : value '이력서 내려받기 (PDF)',       href '/이력서.pdf' (public/ 에 파일 배치)
*/
const CONTACT_ITEMS = [
  { key: 'email', label: '이메일', value: null, href: null },
  { key: 'phone', label: '전화번호', value: null, href: null },
  { key: 'resume', label: '이력서', value: null, href: null, download: true },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <p className="section__label">Contact</p>
        <h2 className="section__title">함께 고민하고 싶습니다</h2>
        <p className="section__body contact__lead">
          기술이 닿지 않는 곳을 먼저 찾는 일에 대해 이야기 나눌 수 있다면
          좋겠습니다.
        </p>

        <ul className="contact__list">
          {CONTACT_ITEMS.map(({ key, label, value, href, download }) => (
            <li key={key} className="card contact__item">
              <p className="contact__label">{label}</p>
              {href && value ? (
                <a
                  className="contact__value"
                  href={href}
                  {...(download ? { download: '' } : {})}
                >
                  {value}
                </a>
              ) : (
                <p className="contact__pending">입력 예정</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
